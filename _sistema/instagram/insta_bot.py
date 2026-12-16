"""Bot do Instagram no S20 (adb): entra em cada conta e fica um tempo rolando o feed, como uma pessoa.

Por dia, cada conta ativa ganha 1 ou 2 sessões em horários sorteados dentro da janela (config.json).
Na sessão: abre o Instagram (Reels), troca pra conta, assiste vídeos por tempos variados, curte poucos (2 a 6)
e no máximo 1 comentário curto por dia (às vezes nenhum). Nunca manda DM.

Uso:
  python insta_bot.py <conta> [minutos]   roda uma sessão agora (o servidor do Estúdio chama assim)
O plano do dia e o que está acontecendo ficam em estado.json (a tela Instagram do app lê).
"""
import json, os, random, re, shutil, subprocess, sys, time, unicodedata
from datetime import datetime, timedelta
from pathlib import Path

AQUI = Path(__file__).resolve().parent
CONFIG, ESTADO = AQUI / "config.json", AQUI / "estado.json"
BASE = AQUI.parent.parent  # pasta "Recortes teste de fidelidade"
FILA, FEITOS = BASE / "Para postar", BASE / "_arquivo" / "postados pelo bot"
CEL_DIR = "/sdcard/DCIM/FideStu"
USER_CLONE = "95"  # Instagram duplicado (Dual Messenger da Samsung)
ADB = __import__("shutil").which("adb") or next((str(a) for a in Path.home().glob("tools/android/scrcpy*/adb.exe")), "adb")
DEV = ["-s", os.environ["ANDROID_SERIAL"]] if os.environ.get("ANDROID_SERIAL") else []  # sem serial: o unico celular ligado
PKG = "com.instagram.android"
ENV = {**os.environ, "MSYS_NO_PATHCONV": "1"}
NOWIN = getattr(subprocess, "CREATE_NO_WINDOW", 0)

PADRAO = {
    "ligado": False,
    "contas": [],                 # [{"nome": "conta.v2", "ativa": true, "mae": "contamae", "app": 1}]
    "min_minutos": 4, "max_minutos": 10,
    "sessoes_por_dia": [1, 1],    # sorteia entre os dois
    "postar": False,              # liga a postagem (cada conta tem "post": "" | "8" (8 por dia) | "1h" (1 por hora))
    "posts_8": 8,                 # quantos posts no ritmo "por dia"
    "max_por_mae": 6,             # no máximo quantas variações de cada mãe o bot usa
    "dias_aquecer": 2,            # depois de tantos dias aquecendo a conta vira "aquecida" sozinha
    "janela": [9, 23],            # horas do dia em que pode rodar
    "curtidas": [2, 6],           # por sessão
    "chance_comentar": 0.6,       # chance de fazer 1 comentário no dia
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
    return ler(ESTADO, {"dia": "", "plano": [], "agora": None, "log": [], "comentou": {}, "total": {}, "postou": {}, "usados": {}, "dia_usados": []})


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
        if not x.get("demo") and x.get("ativa", True) and x.get("nome") and len((e.get("total") or {}).get(x["nome"], {}).get("dias", [])) >= int(c.get("dias_aquecer", 5)):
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
    for ct in [x for x in em_uso(c) if x.get("ativa", True)]:
        for _ in range(random.randint(*c["sessoes_por_dia"])):
            sessoes.append({"conta": ct["nome"], "min": random.randint(c["min_minutos"], c["max_minutos"])})
    random.shuffle(sessoes)
    posts = slots_post(c, base, limite)
    plano, livre = [], base
    if sessoes and limite > base:
        folga = max(0, ((limite - base).total_seconds() / 60 - sum(s["min"] for s in sessoes)) / (len(sessoes) + 1))
        for s in sessoes:
            livre += timedelta(minutes=random.uniform(folga * 0.4, folga * 1.6) if folga else 0)
            if livre + timedelta(minutes=s["min"]) > limite:
                break
            plano.append({**s, "hora": livre.strftime("%H:%M"), "status": "esperando"})
            livre += timedelta(minutes=s["min"] + 3)
    plano = sorted(plano + posts, key=lambda s: s["hora"])
    if e["dia"] != hoje:
        e["dia_usados"] = []
    e.update(dia=hoje, plano=plano, comentou={} if e["dia"] != hoje else e.get("comentou", {}))
    gravar(ESTADO, e)
    return e


def em_uso(c):
    """Contas que o bot usa (aquecendo ou aquecidas): no máximo max_por_mae por mãe (as primeiras da lista)."""
    out, cont = [], {}
    for x in c["contas"]:
        if x.get("demo") or not (x.get("nome") and (x.get("ativa", True) or x.get("fase") == "aquecida")):
            continue
        m = x.get("mae") or ""
        if m and cont.get(m, 0) >= int(c.get("max_por_mae", 6)):
            continue
        cont[m] = cont.get(m, 0) + 1
        out.append(x)
    return out


def slots_post(c, base, limite):
    """Horários de post de hoje: modo "8" = 8 espalhados na janela; modo "1h" = 1 em cada hora. Nunca 2 colados."""
    if not c.get("postar") or limite <= base:
        return []
    horas = []
    for ct in [x for x in em_uso(c) if x.get("fase") == "aquecida" and x.get("post") in ("8", "1h")]:
        if ct["post"] == "1h":
            h = base.replace(minute=0) + timedelta(hours=1) if base.minute > 50 else base.replace(minute=0)
            while h < limite:
                horas.append((max(h + timedelta(minutes=random.randint(0, 25)), base), ct["nome"]))
                h += timedelta(hours=1)
        else:
            n = int(c.get("posts_8", 8)); bloco = (limite - base) / n
            horas += [(base + bloco * k + bloco * random.uniform(0.1, 0.9), ct["nome"]) for k in range(n)]
    horas.sort()
    out, ult = [], None
    for t, nome in horas:  # afasta pelo menos 4 min um do outro (o celular é um só)
        if ult and t < ult + timedelta(minutes=4):
            t = ult + timedelta(minutes=4)
        if t >= limite:
            continue
        out.append({"conta": nome, "tipo": "post", "min": 0, "hora": t.strftime("%H:%M"), "status": "esperando"})
        ult = t
    return out


def replanejar_posts():
    """Mudou modo de post/liga-desliga: refaz só os posts de hoje que ainda não rodaram, a partir de agora."""
    c, e = config(), planejar()
    agora = datetime.now()
    limite = agora.replace(hour=c["janela"][1], minute=0, second=0, microsecond=0)
    base = max(agora.replace(hour=c["janela"][0], minute=0, second=0, microsecond=0), agora + timedelta(minutes=2))
    resto = [s for s in e["plano"] if s.get("tipo") != "post" or s["status"] != "esperando"]
    e["plano"] = sorted(resto + slots_post(c, base, limite), key=lambda s: s["hora"])
    gravar(ESTADO, e)


def ajustar_plano():
    """Depois de mudar as contas: tira de hoje as sessões que ainda não rodaram de contas desativadas (aquecidas).
    Conta que voltou a aquecer e não tem nada hoje ganha sessões nos horários livres (sorteia de novo só o que falta)."""
    c, e = config(), planejar()
    ativas = {x["nome"] for x in em_uso(c)}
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
        sh("uiautomator", "dump", "/sdcard/ig_ui.xml")
        x = subprocess.run([ADB, *DEV, "exec-out", "cat", "/sdcard/ig_ui.xml"], capture_output=True, env=ENV,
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


def abrir_insta(app=1):
    acordar()
    sh("input", "keyevent", "KEYCODE_HOME"); time.sleep(1)
    user = USER_CLONE if int(app or 1) == 2 else "0"
    comp = sh("cmd", "package", "resolve-activity", "--brief", "--user", user, PKG).strip().splitlines()
    if not comp or "/" not in comp[-1]:
        raise RuntimeError("Instagram duplicado não está instalado (Dual Messenger)" if user != "0" else "Instagram não está instalado")
    for _ in range(2):
        sh("am", "start", "--user", user, "-n", comp[-1].strip())
        if esperar_frente(15):
            break
        acordar()
    time.sleep(2)
    if not em_frente():
        raise RuntimeError("Instagram não abriu (celular bloqueado?)")


def aba(nomes, fx, fy):
    W, H = tela()
    p = achar(lambda t, d: t in nomes or d in nomes, tentativas=3)
    toque(*(p or (W * fx, H * fy)), espera=3)


def trocar_conta(nome):
    """Segura na aba Perfil (abre a lista de contas) > escolhe a conta > vai pros Reels."""
    W, H = tela()
    aba(("perfil", "profile"), 0.9, 0.96)
    if not achar(lambda t, d: t == nome.lower() or t == "@" + nome.lower(), tentativas=2):
        p = achar(lambda t, d: t in ("perfil", "profile") or d in ("perfil", "profile"), tentativas=2) or (W * 0.9, H * 0.96)
        sh("input", "swipe", str(int(p[0])), str(int(p[1])), str(int(p[0])), str(int(p[1])), "900")  # toque longo
        time.sleep(2.5)
        alvo = achar(lambda t, d: t.strip("@") == nome.lower() or d.strip("@").startswith(nome.lower()), tentativas=3)
        if not alvo:
            sh("input", "keyevent", "KEYCODE_BACK")
            raise RuntimeError(f"não achei a conta {nome} na lista de contas do Instagram (está logada?)")
        toque(*alvo, espera=6)
    aba(("reels",), 0.5, 0.96)


def rolar(W, H):
    x = W // 2 + random.randint(-80, 80)
    y1, y2 = int(H * random.uniform(0.70, 0.80)), int(H * random.uniform(0.20, 0.30))
    sh("input", "swipe", str(x), str(y1), str(x + random.randint(-40, 40)), str(y2), str(random.randint(180, 420)))


def curtir(W, H):
    x, y = W // 2 + random.randint(-120, 120), int(H * random.uniform(0.40, 0.55))
    sh("input", "tap", str(x), str(y)); time.sleep(0.12); sh("input", "tap", str(x), str(y))


def comentar(W, H, texto):
    bt = achar(lambda t, d: d.startswith("coment") or d.startswith("comment"), tentativas=2)
    if not bt:
        return False
    toque(*bt, espera=2.5)
    campo = achar(lambda t, d: "adicione um coment" in t or "add a comment" in t or "comente" in t or "coment" in t and "como" in t, tentativas=3)
    if not campo:
        sh("input", "keyevent", "KEYCODE_BACK"); return False
    toque(*campo, espera=1.5)
    for parte in texto.split(" "):  # digita em pedaços, com pausas
        sh("input", "text", parte.replace("'", "").encode("ascii", "ignore").decode() or ".")
        sh("input", "keyevent", "KEYCODE_SPACE"); time.sleep(random.uniform(0.2, 0.7))
    enviar = achar(lambda t, d: t in ("publicar", "post", "enviar") or d in ("publicar", "post", "enviar"), tentativas=2)
    ok = bool(enviar)
    if enviar:
        toque(*enviar, espera=2)
    sh("input", "keyevent", "KEYCODE_BACK"); time.sleep(0.8); sh("input", "keyevent", "KEYCODE_BACK")
    return ok


def fila(conta):
    """Vídeos esperando na pasta Para postar/<@>, na ordem do número do começo do nome."""
    d = FILA / conta
    vs = [f for f in d.glob("*.mp4")] if d.exists() else []
    return sorted(vs, key=lambda f: (int(m.group(1)) if (m := re.match(r"(\d+)", f.name)) else 999, f.name))


def legenda(conta, video):
    """Texto de 'legenda do post.txt' (se tiver '--- Vídeo N ---', pega o do número do vídeo)."""
    try:
        txt = (video.parent / "legenda do post.txt").read_text(encoding="utf-8")
    except OSError:
        return ""
    m = re.match(r"(\d+)", video.name)
    if "--- Vídeo" in txt and m:
        p = re.search(rf"--- Vídeo {m.group(1)} ---\n(.*?)(?=\n--- Vídeo|\Z)", txt, re.S)
        txt = p.group(1) if p else ""
    return txt.strip()


def so_ascii(txt):
    """O 'input text' do adb só digita letras simples: tira acento e emoji."""
    t = unicodedata.normalize("NFKD", txt).encode("ascii", "ignore").decode()
    return re.sub(r"[ \t]+", " ", t).strip()


def digitar(txt):
    for i, linha in enumerate(so_ascii(txt).split("\n")):
        if i:
            sh("input", "keyevent", "KEYCODE_ENTER")
        for parte in linha.split(" "):
            if parte:
                sh("input", "text", re.sub(r"([\\'\"`$&|;<>()*?#~])", r"\\\1", parte))
            sh("input", "keyevent", "KEYCODE_SPACE"); time.sleep(random.uniform(0.05, 0.25))


def print_erro(nome):
    d = AQUI / "erros"; d.mkdir(exist_ok=True)
    arq = d / f"{datetime.now():%Y%m%d-%H%M%S} {nome}.png"
    arq.write_bytes(subprocess.run([ADB, *DEV, "exec-out", "screencap", "-p"], capture_output=True, env=ENV,
                                   creationflags=NOWIN).stdout)


def postar(conta, video):
    """Manda o vídeo pro celular e posta como Reel: + > REEL > 1º da galeria > Avançar > legenda > Compartilhar."""
    W, H = tela()
    nome_cel = f"{CEL_DIR}/fs_{int(time.time())}.mp4"
    sh("mkdir", "-p", CEL_DIR)
    subprocess.run([ADB, *DEV, "push", str(video), nome_cel], capture_output=True, env=ENV, creationflags=NOWIN)
    sh("am", "broadcast", "-a", "android.intent.action.MEDIA_SCANNER_SCAN_FILE", "-d", "file://" + nome_cel)
    time.sleep(3)
    try:
        aba(("perfil", "profile"), 0.9, 0.96)
        criar = achar(lambda t, d: d in ("criar", "create", "novo post", "new post") or d.startswith("criar") or d.startswith("create"), tentativas=3)
        if not criar:
            raise RuntimeError("não achei o botão + (Criar)")
        toque(*criar, espera=3)
        reel = achar(lambda t, d: t in ("reel", "reels") or d in ("reel",), tentativas=3)
        if reel:
            toque(*reel, espera=3)
        # primeiro item da galeria (o mais novo = o que acabamos de mandar)
        item = achar(lambda t, d: ("vídeo" in d or "video" in d) and ("duração" in d or "duration" in d or ":" in d), tentativas=3)
        toque(*(item or (W * 0.17, H * 0.42)), espera=4)
        for _ in range(3):  # 1 ou 2 telas de "Avançar" até a da legenda
            if achar(lambda t, d: "legenda" in t or "caption" in t, tentativas=1, espera=0.5):
                break
            av = achar(lambda t, d: t in ("avançar", "next", "avancar") or d in ("avançar", "next", "avancar"), tentativas=4)
            if not av:
                raise RuntimeError("não achei o botão Avançar")
            toque(*av, espera=4)
        txt = legenda(conta, video)
        if txt:
            campo = achar(lambda t, d: "legenda" in t or "caption" in t, tentativas=3)
            if campo:
                toque(*campo, espera=1.5)
                digitar(txt)
                sh("input", "keyevent", "KEYCODE_BACK"); time.sleep(1)  # fecha o teclado
        ok = achar(lambda t, d: t in ("compartilhar", "share", "ok") or d in ("compartilhar", "share"), tentativas=4)
        if not ok:
            raise RuntimeError("não achei o botão Compartilhar")
        toque(*ok, espera=25)  # espera subir
    except Exception:
        print_erro(conta)
        for _ in range(4):
            sh("input", "keyevent", "KEYCODE_BACK"); time.sleep(0.6)
        raise
    finally:
        sh("rm", "-f", nome_cel)
        sh("am", "broadcast", "-a", "android.intent.action.MEDIA_SCANNER_SCAN_FILE", "-d", "file://" + nome_cel)


def fonte(conta):
    """Pasta de onde a conta tira os vídeos: a da mãe (as variações repostam a mãe), senão a dela."""
    ct = next((x for x in config()["contas"] if x.get("nome") == conta), {})
    return ct.get("mae") or conta


def escolher(conta):
    """Próximo vídeo da mãe que esta conta nunca postou e que nenhuma conta postou hoje."""
    e = estado()
    ja = set(e.get("usados", {}).get(conta, [])) | set(e.get("dia_usados", []))
    return next((v for v in fila(fonte(conta)) if v.name not in ja), None)


def restantes(conta):
    ja = set(estado().get("usados", {}).get(conta, []))
    return sum(v.name not in ja for v in fila(fonte(conta)))


def so_postar(conta):
    """Sessão curta de post: abre, entra na conta, posta 1 vídeo novo, rola um pouquinho e sai."""
    ct = next((x for x in config()["contas"] if x.get("nome") == conta), {})
    video = escolher(conta)
    if not video:
        raise RuntimeError(f"acabaram os vídeos novos em Para postar/{fonte(conta)}")
    W, H = tela()
    status(conta=conta, fase="Abrindo o Instagram pra postar", inicio=time.time(), minutos=2, videos=0, curtidas=0)
    abrir_insta(ct.get("app", 1))
    status(fase=f"Entrando na conta {conta}")
    trocar_conta(conta)
    e = estado(); e.setdefault("dia_usados", []).append(video.name); gravar(ESTADO, e)  # reserva antes de postar
    status(fase=f"Postando {video.name}")
    try:
        postar(conta, video)
    except Exception:
        e = estado(); e["dia_usados"] = [x for x in e.get("dia_usados", []) if x != video.name]; gravar(ESTADO, e)
        raise
    e = estado(); hoje = datetime.now().strftime("%Y-%m-%d")
    e.setdefault("usados", {}).setdefault(conta, []).append(video.name)
    p = e.setdefault("postou", {}).setdefault(conta, {}); p[hoje] = p.get(hoje, 0) + 1
    gravar(ESTADO, e)
    logar(f"{conta}: postou {video.name} ({p[hoje]}º de hoje)")
    for _ in range(random.randint(2, 5)):
        time.sleep(random.uniform(3, 10)); rolar(W, H)
    sh("input", "keyevent", "KEYCODE_HOME")


def postados_hoje(conta):
    return (estado().get("postou") or {}).get(conta, {}).get(datetime.now().strftime("%Y-%m-%d"), 0)


def sessao(conta, minutos):
    c = config()
    ct = next((x for x in c["contas"] if x.get("nome") == conta), {})
    W, H = tela()
    status(conta=conta, fase="Abrindo o Instagram", inicio=time.time(), minutos=minutos, videos=0, curtidas=0)
    logar(f"{conta}: começou ({minutos} min)")
    abrir_insta(ct.get("app", 1))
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
            raise RuntimeError("Instagram saiu da frente (você está usando o celular?)")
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
        status(fase="Rolando os Reels", videos=videos, curtidas=curtidas)
    sh("input", "keyevent", "KEYCODE_HOME")
    e = estado()  # soma no total da conta (dias, sessões, minutos) que a tela mostra
    t = e.setdefault("total", {}).setdefault(conta, {"sessoes": 0, "minutos": 0, "videos": 0, "dias": [], "desde": ""})
    hoje = datetime.now().strftime("%Y-%m-%d")
    t["sessoes"] += 1; t["minutos"] += minutos; t["videos"] += videos
    t["desde"] = t["desde"] or hoje
    if hoje not in t["dias"]:
        t["dias"].append(hoje)
    gravar(ESTADO, e)
    logar(f"{conta}: terminou · {videos} reels · {curtidas} curtidas")


if __name__ == "__main__":
    conta = sys.argv[1]
    if "--postar" in sys.argv:
        try:
            so_postar(conta)
        except Exception as ex:  # noqa: BLE001
            logar(f"{conta}: não conseguiu postar · {str(ex).splitlines()[0][:150]} (print em instagram/erros)")
            sh("input", "keyevent", "KEYCODE_HOME")
            sys.exit(1)
        finally:
            status()
        sys.exit(0)
    minutos = int(sys.argv[2]) if len(sys.argv) > 2 else random.randint(config()["min_minutos"], config()["max_minutos"])
    try:
        sessao(conta, minutos)
    except Exception as ex:  # noqa: BLE001
        logar(f"{conta}: parou · {str(ex).splitlines()[0][:150]}")
        sh("input", "keyevent", "KEYCODE_HOME")
        sys.exit(1)
    finally:
        status()
