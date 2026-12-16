"""Monta o plano de agendamento: 10 reels/dia/conta a partir da ordem embaralhada do Estúdio.

Uso: python plano.py AAAA-MM-DD [dias]
  Gera plano.json (nesta pasta) com {conta: [{conta, data, hora, path, arquivo}]} para `dias` dias a partir da data.
  Pula vídeos já postados, marcados "ruim" ou já presentes em _sistema/agendamentos.json.
  Quando a fila de uma conta acaba (todas as combinações capa × conversa já usadas), recomeça o ciclo:
  reposta os vídeos, sempre os que foram agendados há mais tempo primeiro, em ordem embaralhada.
  Vídeos com mais de 90 s são pulados (o Business Suite recusa).
"""
import json, os, re, sys, datetime, random, subprocess

BASE = str(__import__("pathlib").Path(__file__).resolve().parents[2])
AQUI = os.path.dirname(os.path.abspath(__file__))
HORAS = (json.loads(open(os.path.join(BASE, "_sistema", "contas.json"), encoding="utf-8").read())
         if os.path.exists(os.path.join(BASE, "_sistema", "contas.json")) else {}).get("horarios", {})  # conta -> 8 horarios

# horarios.json (editado na aba Agendar do app) tem prioridade sobre a tabela acima
try:
    HORAS.update(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "horarios.json"), encoding="utf-8")))
except (OSError, ValueError):
    pass

# opções do app: --conta X (só essa conta) e --saida arquivo.json (em vez de plano.json)
args, SO_CONTA, SAIDA = [], None, "plano.json"
_it = iter(sys.argv[1:])
for _a in _it:
    if _a == "--conta":
        SO_CONTA = next(_it)
    elif _a == "--saida":
        SAIDA = next(_it)
    else:
        args.append(_a)
inicio = datetime.date.fromisoformat(args[0])
n_dias = int(args[1]) if len(args) > 1 else 1
DIAS = [(inicio + datetime.timedelta(i)).isoformat() for i in range(n_dias)]

_dur = {}
def duracao(p):
    if p not in _dur:
        try:
            _dur[p] = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                                           capture_output=True, text=True).stdout.strip())
        except Exception:
            _dur[p] = 0.0
    return _dur[p]

os.chdir(BASE)
d = json.load(open("_sistema/estudio/dados.json", encoding="utf-8"))
ag = json.load(open("_sistema/agendamentos.json", encoding="utf-8"))


def horas_variacao(mae, k):
    """Horários padrão da k-ésima variação: os da conta mãe deslocados k×13 min (não posta junto com a mãe)."""
    out = []
    for h in HORAS.get(mae, []):
        m = (int(h[:2]) * 60 + int(h[3:]) + 13 * k) % 1440
        out.append(f"{m // 60:02d}:{m % 60:02d}")
    return sorted(out)


def _min(h):
    return int(h[:2]) * 60 + int(h[3:])


def horarios_do_dia(padrao, existentes):
    """Horários novos de um dia: completa até len(padrao) posts sem ficar perto dos que já existem no dia.
    Dia vazio = os horários padrão. Dia que já tem posts (ex.: agendados quando eram 8/dia) = só os que faltam,
    longe pelo menos min(90 min, espaço entre os horários padrão) de todos os outros."""
    falta = len(padrao) - len(existentes)
    if falta <= 0:
        return []
    if not existentes:
        return list(padrao)
    ms = sorted(_min(h) for h in padrao)
    passo = min([b - a for a, b in zip(ms, ms[1:])] or [90])
    gap = min(90, passo)
    longe = lambda m, outros: all(min(abs(m - o), 1440 - abs(m - o)) >= gap for o in outros)
    ocup = [_min(h) for h in existentes]
    novos = []
    for h in padrao:
        if len(novos) == falta:
            break
        if h not in existentes and longe(_min(h), ocup):
            novos.append(_min(h)); ocup.append(_min(h))
    # não deu com os horários padrão: procura de 5 em 5 min o horário mais longe de todos,
    # dentro da janela da conta (dia todo, ou do 1º horário até 2h depois do último)
    janela = range(ms[0], min(1440, ms[-1] + 121), 5) if ms[-1] - ms[0] < 20 * 60 else range(0, 1440, 5)
    for jan in (janela, range(0, 1440, 5)):  # se na janela da conta não couber, vale o dia todo
        while len(novos) < falta:
            cands = [m for m in jan if longe(m, ocup)]
            if not cands:
                break
            m = max(cands, key=lambda m: min(min(abs(m - o), 1440 - abs(m - o)) for o in ocup))
            novos.append(m); ocup.append(m)
    return [f"{m // 60:02d}:{m % 60:02d}" for m in sorted(novos)]


# alvos: cada conta mãe e cada variação dela (mesmos vídeos da mãe, histórico de posts próprio)
alvos = []
for pf in d["perfis"]:
    alvos.append((pf["nome"], pf, 0))
    for k, v in enumerate(pf.get("variacoes") or [], 1):
        if v.get("conta"):
            alvos.append((v["conta"], pf, k))
plano = {}
for conta, pf, var_k in alvos:
    pr = pf["prontos"]
    if SO_CONTA and conta != SO_CONTA:
        continue
    if var_k and conta not in HORAS:
        HORAS[conta] = horas_variacao(pf["nome"], var_k)
    if conta not in HORAS:
        continue
    ja_tem = {(a["data"], a["hora"]) for a in ag if a.get("conta") == conta}
    usados = {re.sub(r"^\d+\s*-\s*", "", a["arquivo"]) for a in ag if a.get("conta") == conta}
    todos = []
    for r in d["ordem"].get(pf["id"], []):
        v = d["videos"].get(r, {})
        if v.get("marca") == "ruim" or not os.path.exists(r):
            continue
        if duracao(r) > 89.5:  # Business Suite recusa reel com mais de 90 s
            print("pulado (>90s):", r)
            continue
        sub = r[len(pr) + 1:]
        pasta, nome = sub.rsplit("/", 1) if "/" in sub else ("", sub)
        # variação não herda o "postado" da mãe: só conta o que ela mesma já agendou
        todos.append((r, f"{pasta} {nome}" if pasta else nome, None if var_k else v.get("postado")))
    if var_k and todos:
        # cada variação começa num ponto diferente da fila, pra não postar o mesmo vídeo no mesmo dia que as outras
        n = len(todos)
        passo = n * var_k // (len(pf.get("variacoes") or []) + 1)
        todos = todos[passo:] + todos[:passo]
    fila = [(r, c) for r, c, post in todos if not post and c not in usados]
    if len(fila) < len(DIAS) * len(HORAS[conta]):
        # ciclo completo: completa com repostagens, sempre os vídeos usados há mais tempo primeiro (ordem embaralhada no empate)
        ultimo = {}
        for a in ag:
            if a.get("conta") == conta:
                c = re.sub(r"^\d+\s*-\s*", "", a["arquivo"])
                ultimo[c] = max(ultimo.get(c, ""), a["data"] + a["hora"])
        na_fila = {c for _, c in fila}
        resto = [(r, c) for r, c, _ in todos if c not in na_fila]
        random.shuffle(resto)
        resto.sort(key=lambda rc: ultimo.get(rc[1], ""))
        fila += resto
        print(conta, "ciclo completo: repostando", len(resto), "vídeos na ordem do mais antigo")
    itens, i = [], 0
    for dia in DIAS:
        horas_dia = horarios_do_dia(HORAS[conta], sorted(h for dd, h in ja_tem if dd == dia))
        todas = sorted(set(horas_dia) | {h for dd, h in ja_tem if dd == dia})
        for h in horas_dia:
            if i >= len(fila):
                break
            r, chave = fila[i]; i += 1
            itens.append({"conta": conta, "data": dia, "hora": h, "path": os.path.abspath(r), "arquivo": f"{todas.index(h) + 1} - {chave}"})
    plano[conta] = itens
    print(conta, "fila", len(fila), "plano", len(itens))
json.dump(plano, open(os.path.join(AQUI, SAIDA), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
