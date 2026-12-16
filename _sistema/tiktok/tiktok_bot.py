"""Bot do TikTok no S20 (adb): entra em cada conta e fica um tempo rolando o feed, como uma pessoa.

Por dia, cada conta ativa ganha 1 ou 2 sessões em horários sorteados dentro da janela (config.json).
Na sessão: abre o TikTok, troca pra conta, assiste vídeos por tempos variados, curte poucos (2 a 6)
e no máximo 1 comentário curto por dia (às vezes nenhum). Nunca manda DM.

Uso:
  python tiktok_bot.py <conta> [minutos]   roda uma sessão agora (o servidor do Estúdio chama assim)
O plano do dia e o que está acontecendo ficam em estado.json (a tela TikTok do app lê).
"""
import json, os, random, re, subprocess, sys, time
from datetime import datetime, timedelta
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CONFIG, ESTADO = AQUI / "config.json", AQUI / "estado.json"
ADB = __import__("shutil").which("adb") or next((str(a) for a in Path.home().glob("tools/android/scrcpy*/adb.exe")), "adb")
DEV = ["-s", os.environ["ANDROID_SERIAL"]] if os.environ.get("ANDROID_SERIAL") else []  # sem serial: o unico celular ligado
PKG = "com.zhiliaoapp.musically"
ENV = {**os.environ, "MSYS_NO_PATHCONV": "1"}
NOWIN = getattr(subprocess, "CREATE_NO_WINDOW", 0)

PADRAO = {
    "ligado": False,
    "contas": [],                 # [{"nome": "minhaconta", "ativa": true}]  nome = @ no TikTok
    "min_minutos": 8, "max_minutos": 20,
    "sessoes_por_dia": [1, 2],    # sorteia entre os dois
    "janela": [9, 23],            # horas do dia em que pode rodar
    "curtidas": [2, 6],           # por sessão
    "chance_comentar": 0.6,       # chance de fazer 1 comentário no dia
    "dias_aquecer": 14,           # depois de tantos dias aquecendo a conta vira "aquecida" sozinha
    # sem acento/emoji: o "input text" do adb só digita ASCII
    "comentarios": ["kkkkkkk real", "mds kkkkk", "que isso", "kkkkk nao acredito", "eu morrendo aqui kkkk",
                    "verdade demais", "kkkkkk socorro", "isso e muito eu", "amei", "nao aguento kkkk",
                    "pqp kkkkk", "kkkkkkkkkk", "que absurdo kkkk", "muito bom", "chorei kkkkk"],
}


# ---------- arquivos ----------
def ler(arq, padrao):
    try:
        return {**padrao, **json.loads(arq.read_text(encoding="utf-8"))}
    except (OSError, ValueError):
        return dict(padrao)


def gravar(arq, d):
    tmp = arq.with_suffix(".tmp")
    tmp.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(tmp, arq)


def config():
    return ler(CONFIG, PADRAO)


def estado():
    return ler(ESTADO, {"dia": "", "plano": [], "agora": None, "log": [], "comentou": {}, "total": {}})


def logar(txt):
    e = estado()
    e["log"] = (e["log"] + [f"{datetime.now():%d/%m %H:%M} {txt}"])[-80:]
    gravar(ESTADO, e)
    print(txt, flush=True)


def status(**kw):
    e = estado()
    e["agora"] = {**(e.get("agora") or {}), **kw} if kw else None
    gravar(ESTADO, e)


# ---------- plano do dia (o servidor chama planejar() e proxima()) ----------
def promover(c, e):
    """Virada do dia: conta que já aqueceu dias_aquecer dias passa sozinha pra aquecida."""
    mudou = False
    for x in c["contas"]:
        if x.get("ativa", True) and x.get("nome") and len((e.get("total") or {}).get(x["nome"], {}).get("dias", [])) >= int(c.get("dias_aquecer", 5)):
            x["ativa"], x["fase"], mudou = False, "aquecida", True
            e["log"] = (e.get("log", []) + [f"{datetime.now():%d/%m %H:%M} {x['nome']}: aquecida"])[-80:]
    if mudou:
        gravar(CONFIG, c)


def planejar(forcar=False):
    """Sorteia os horários de hoje pra cada conta ativa, sem sessões se sobrepondo."""
    c, e, hoje = config(), estado(), datetime.now().strftime("%Y-%m-%d")
    if e["dia"] == hoje and not forcar:
        return e
    if e["dia"] != hoje:
        promover(c, e)
    ini, fim = c["janela"]
    agora = datetime.now()
    base = agora.replace(hour=ini, minute=0, second=0, microsecond=0)
    base = max(base, agora + timedelta(minutes=2))  # nunca no passado
    limite = agora.replace(hour=fim, minute=0, second=0, microsecond=0)
    sessoes = []
    for ct in [x for x in c["contas"] if x.get("ativa", True) and x.get("nome")]:
        for _ in range(random.randint(*c["sessoes_por_dia"])):
            sessoes.append({"conta": ct["nome"], "min": random.randint(c["min_minutos"], c["max_minutos"])})
    random.shuffle(sessoes)
    plano, livre = [], base
    if sessoes and limite > base:
        folga = max(0, ((limite - base).total_seconds() / 60 - sum(s["min"] for s in sessoes)) / (len(sessoes) + 1))
        for s in sessoes:
            livre += timedelta(minutes=random.uniform(folga * 0.4, folga * 1.6) if folga else 0)
            if livre + timedelta(minutes=s["min"]) > limite:
                break
            plano.append({**s, "hora": livre.strftime("%H:%M"), "status": "esperando"})
            livre += timedelta(minutes=s["min"] + 3)
    e.update(dia=hoje, plano=plano, comentou={} if e["dia"] != hoje else e.get("comentou", {}))
    gravar(ESTADO, e)
    return e


def ajustar_plano():
    """Depois de mudar as contas: tira de hoje as sessões que ainda não rodaram de contas desativadas (aquecidas).
    Conta que voltou a aquecer e não tem nada hoje ganha sessões nos horários livres (sorteia de novo só o que falta)."""
    c, e = config(), planejar()
    ativas = {x["nome"] for x in c["contas"] if x.get("ativa", True) and x.get("nome")}
    e["plano"] = [s for s in e["plano"] if s["status"] != "esperando" or s["conta"] in ativas]
    com_plano = {s["conta"] for s in e["plano"]}
    gravar(ESTADO, e)
    if ativas - com_plano:
        feitos = [s for s in e["plano"] if s["status"] != "esperando"]
        planejar(forcar=True)
        e = estado()
        e["plano"] = feitos + [s for s in e["plano"] if not any(f["conta"] == s["conta"] for f in feitos)]
        gravar(ESTADO, e)


def proxima():
    """Sessão que já deu a hora e ainda não rodou (ou None)."""
    e = planejar()
    agora = datetime.now().strftime("%H:%M")
    for i, s in enumerate(e["plano"]):
        if s["status"] == "esperando" and s["hora"] <= agora:
            return i, s
    return None


def marcar(i, st):
    e = estado()
    if 0 <= i < len(e["plano"]):
        e["plano"][i]["status"] = st
        gravar(ESTADO, e)


def falhou(i, max_tentativas=2, espera_min=(25, 45)):
    """Sessão que deu erro volta pra fila mais tarde (até max_tentativas vezes) em vez de ficar perdida."""
    e = estado()
    if not 0 <= i < len(e["plano"]):
        return
    s = e["plano"][i]
    fim = datetime.now().replace(hour=config()["janela"][1], minute=0, second=0, microsecond=0)
    nova = datetime.now() + timedelta(minutes=random.randint(*espera_min))
    if s.get("tentativas", 0) < max_tentativas and nova + timedelta(minutes=s.get("min", 0)) <= fim:
        s.update(status="esperando", hora=nova.strftime("%H:%M"), tentativas=s.get("tentativas", 0) + 1)
        logar(f"{s['conta']}: vou tentar de novo às {s['hora']}")
    else:
        s["status"] = "erro"
    gravar(ESTADO, e)


# ---------- celular ----------
def sh(*a):
    return subprocess.run([ADB, *DEV, "shell", *a], capture_output=True, text=True, encoding="utf-8",
                          errors="ignore", env=ENV, creationflags=NOWIN).stdout


def tela():
    m = re.search(r"(\d+)x(\d+)", sh("wm", "size").split("Override")[-1])
    return (int(m.group(1)), int(m.group(2))) if m else (1080, 2400)


def ui():
    nos = []
    for _tent in range(3):  # o dump às vezes volta vazio com vídeo rodando: tenta de novo
        sh("uiautomator", "dump", "/sdcard/tt_ui.xml")
        x = subprocess.run([ADB, *DEV, "exec-out", "cat", "/sdcard/tt_ui.xml"], capture_output=True, env=ENV,
                           creationflags=NOWIN).stdout.decode("utf-8", "ignore")
        for m in re.finditer(r'<node [^>]*?text="([^"]*)"[^>]*?content-desc="([^"]*)"[^>]*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', x):
            t, d, a, b, c, f = m.groups()
            nos.append((t, d, (int(a) + int(c)) // 2, (int(b) + int(f)) // 2))
        if nos:
            break
        time.sleep(1)
    return nos


def achar(pred, tentativas=6, espera=1.5):
    for _ in range(tentativas):
        for t, d, x, y in ui():
            if pred(t.lower(), d.lower()) and x > 0:
                return x, y
        time.sleep(espera)
    return None


def toque(x, y, espera=1.2):
    sh("input", "tap", str(int(x)), str(int(y)))
    time.sleep(espera)


def em_frente():
    return PKG in sh("dumpsys", "window").split("mCurrentFocus")[-1][:200]


def tela_ligada():
    return "mWakefulness=Awake" in sh("dumpsys", "power")


def bloqueado():
    w = sh("dumpsys", "window")
    return any(k in w for k in ("mDreamingLockscreen=true", "mShowingLockscreen=true", "isKeyguardShowing=true"))


def acordar():
    """Liga a tela e tira da tela de bloqueio (sem senha: arrastar pra cima resolve)."""
    if not tela_ligada():
        sh("input", "keyevent", "KEYCODE_WAKEUP"); time.sleep(1)
    for _ in range(2):
        if not bloqueado():
            return
        sh("wm", "dismiss-keyguard"); time.sleep(1)
        W, H = tela()
        sh("input", "swipe", str(W // 2), str(int(H * 0.85)), str(W // 2), str(int(H * 0.25)), "250"); time.sleep(1.5)


def esperar_frente(seg=15):
    fim = time.time() + seg
    while time.time() < fim:
        if em_frente():
            return True
        time.sleep(1)
    return False


def abrir_tiktok():
    acordar()
    for _ in range(2):
        sh("monkey", "-p", PKG, "-c", "android.intent.category.LAUNCHER", "1")
        if esperar_frente(15):
            break
        acordar()
    time.sleep(2)
    if not em_frente():
        raise RuntimeError("TikTok não abriu (celular bloqueado?)")


def trocar_conta(nome):
    """Perfil > nome no topo > escolhe a conta na lista. Tenta 3x (popup/tela lenta fecham com voltar)."""
    for k in range(3):
        try:
            return _trocar_conta(nome)
        except RuntimeError as err:
            if k == 2 or "não achei" not in str(err):
                raise
            logar(f"{nome}: não achei a conta, tentando de novo ({k + 2}/3)")
            for _ in range(2):
                sh("input", "keyevent", "KEYCODE_BACK"); time.sleep(1)
            if not em_frente():
                abrir_tiktok()
            time.sleep(3)


def _trocar_conta(nome):
    W, H = tela()
    p = achar(lambda t, d: t == "perfil" or d == "perfil" or t == "profile" or d == "profile")
    toque(*(p or (W * 0.9, H * 0.96)), espera=3)
    # já está nessa conta? (o perfil mostra "@nome")
    if achar(lambda t, d: "@" + nome.lower() in t or "@" + nome.lower() in d, tentativas=5):
        inicio = achar(lambda t, d: t in ("início", "inicio", "home") or d in ("início", "inicio", "home"))
        toque(*(inicio or (W * 0.1, H * 0.96)), espera=3)
        return
    seletor = achar(lambda t, d: ("trocar" in d or "switch" in d or "conta" in d) and len(d) < 60, tentativas=2)
    if not seletor:  # o nome da conta no topo do perfil abre a lista
        seletor = (W // 2, int(H * 0.07))
    toque(*seletor, espera=2.5)
    alvo = achar(lambda t, d: t.strip("@") == nome.lower() or d.strip("@") == nome.lower() or t == "@" + nome.lower(), tentativas=3)
    if not alvo:
        alvo = achar(lambda t, d: nome.lower() in t or nome.lower() in d, tentativas=2)
    if not alvo:
        sh("input", "keyevent", "KEYCODE_BACK")
        raise RuntimeError(f"não achei a conta {nome} na lista de contas do TikTok (está logada?)")
    toque(*alvo, espera=6)
    inicio = achar(lambda t, d: t in ("início", "inicio", "home") or d in ("início", "inicio", "home"))
    toque(*(inicio or (W * 0.1, H * 0.96)), espera=3)


def rolar(W, H):
    x = W // 2 + random.randint(-80, 80)
    y1, y2 = int(H * random.uniform(0.70, 0.80)), int(H * random.uniform(0.20, 0.30))
    sh("input", "swipe", str(x), str(y1), str(x + random.randint(-40, 40)), str(y2), str(random.randint(180, 420)))


def curtir(W, H):
    x, y = W // 2 + random.randint(-120, 120), int(H * random.uniform(0.40, 0.55))
    sh("input", "tap", str(x), str(y)); time.sleep(0.12); sh("input", "tap", str(x), str(y))


def comentar(W, H, texto):
    bt = achar(lambda t, d: "coment" in d or "comment" in d, tentativas=2)
    if not bt:
        return False
    toque(*bt, espera=2.5)
    campo = achar(lambda t, d: "adicionar coment" in t or "add comment" in t or "adicione um coment" in t, tentativas=3)
    if not campo:
        sh("input", "keyevent", "KEYCODE_BACK"); return False
    toque(*campo, espera=1.5)
    for parte in texto.split(" "):  # digita em pedaços, com pausas
        sh("input", "text", parte.replace("'", "").encode("ascii", "ignore").decode() or ".")
        sh("input", "keyevent", "KEYCODE_SPACE"); time.sleep(random.uniform(0.2, 0.7))
    enviar = achar(lambda t, d: d in ("postar", "enviar", "post", "send") or t in ("postar", "enviar"), tentativas=2)
    ok = bool(enviar)
    if enviar:
        toque(*enviar, espera=2)
    sh("input", "keyevent", "KEYCODE_BACK"); time.sleep(0.8); sh("input", "keyevent", "KEYCODE_BACK")
    return ok


def sessao(conta, minutos):
    c = config()
    W, H = tela()
    status(conta=conta, fase="Abrindo o TikTok", inicio=time.time(), minutos=minutos, videos=0, curtidas=0)
    logar(f"{conta}: começou ({minutos} min)")
    abrir_tiktok()
    status(fase=f"Entrando na conta {conta}")
    trocar_conta(conta)
    fim = time.time() + minutos * 60
    meta_curtir = random.randint(*c["curtidas"])
    e = estado()
    vai_comentar = not e.get("comentou", {}).get(conta) and random.random() < c["chance_comentar"]
    hora_comentar = time.time() + random.uniform(0.3, 0.8) * minutos * 60 if vai_comentar else None
    videos = curtidas = 0
    while time.time() < fim:
        if not em_frente():  # alguém mexeu no celular: para pra não atrapalhar
            raise RuntimeError("TikTok saiu da frente (você está usando o celular?)")
        assistir = random.choice([random.uniform(2, 6), random.uniform(5, 14), random.uniform(10, 28)])
        time.sleep(assistir)
        if curtidas < meta_curtir and random.random() < 0.12:
            curtir(W, H); curtidas += 1; time.sleep(random.uniform(1, 3))
        if hora_comentar and time.time() >= hora_comentar:
            hora_comentar = None
            txt = random.choice(c["comentarios"])
            status(fase=f"Comentando: {txt}")
            if comentar(W, H, txt):
                e = estado(); e.setdefault("comentou", {})[conta] = txt; gravar(ESTADO, e)
                logar(f"{conta}: comentou \"{txt}\"")
        rolar(W, H); videos += 1
        status(fase="Rolando o feed", videos=videos, curtidas=curtidas)
    sh("input", "keyevent", "KEYCODE_HOME")
    e = estado()  # soma no total da conta (dias, sessões, minutos) que a tela mostra
    t = e.setdefault("total", {}).setdefault(conta, {"sessoes": 0, "minutos": 0, "videos": 0, "dias": [], "desde": ""})
    hoje = datetime.now().strftime("%Y-%m-%d")
    t["sessoes"] += 1; t["minutos"] += minutos; t["videos"] += videos
    t["desde"] = t["desde"] or hoje
    if hoje not in t["dias"]:
        t["dias"].append(hoje)
    gravar(ESTADO, e)
    logar(f"{conta}: terminou · {videos} vídeos · {curtidas} curtidas")


if __name__ == "__main__":
    conta = sys.argv[1]
    minutos = int(sys.argv[2]) if len(sys.argv) > 2 else random.randint(config()["min_minutos"], config()["max_minutos"])
    try:
        sessao(conta, minutos)
    except Exception as ex:  # noqa: BLE001
        logar(f"{conta}: parou · {str(ex).splitlines()[0][:150]}")
        sh("input", "keyevent", "KEYCODE_HOME")
        sys.exit(1)
    finally:
        status()
