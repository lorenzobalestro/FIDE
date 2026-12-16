"""Agenda no Business Suite os reels de plano.json, pelo Chrome do perfil FIDE de cada conta (Playwright).
Não precisa de extensão do Claude nem de celular. As contas não são ligadas entre si: cada uma usa o próprio perfil.

Uso:
  python plano.py AAAA-MM-DD 7      (gera plano.json com o que falta)
  python agendar.py [conta ...] [--max N]
Cada reel agendado entra em _sistema/agendamentos.json (via log2.py).
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time
from datetime import date
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent / "bot_dm"))
from playwright.sync_api import sync_playwright  # noqa: E402

import bot_dm  # noqa: E402
import reprogramar  # noqa: E402

BASE = AQUI.parent.parent
CURTO = {v: k for k, v in bot_dm.CONTAS.items()}  # usuario -> nome curto


def mae_de(conta):
    """Conta mãe de uma variação (ou a própria conta)."""
    d = json.loads((BASE / "_sistema" / "estudio" / "dados.json").read_text(encoding="utf-8"))
    for pf in d["perfis"]:
        if any(v.get("conta") == conta for v in pf.get("variacoes") or []):
            return pf["nome"]
    return conta


def legenda(conta):
    f = BASE / "Para postar" / conta / "legenda do post.txt"
    if not f.exists():  # variação nova: começa com a legenda da conta mãe
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text((BASE / "Para postar" / mae_de(conta) / "legenda do post.txt").read_text(encoding="utf-8"), encoding="utf-8")
    return f.read_text(encoding="utf-8").strip()


IDS_ARQ = AQUI / "bs_ids.json"  # business_id/asset_id achados sozinhos (contas novas e variações)


def ids_conta(conta):
    """(business_id, asset_id) do Business Suite da conta: tabela fixa do reprogramar.py ou bs_ids.json."""
    curto = CURTO.get(conta, conta)
    if curto in reprogramar.IDS:
        return reprogramar.IDS[curto]
    try:
        v = json.loads(IDS_ARQ.read_text(encoding="utf-8")).get(conta)
        return tuple(v) if v else None
    except (OSError, ValueError):
        return None


def descobrir_ids(pg, conta):
    """Depois de entrar no Business Suite, o endereço traz business_id e asset_id: guarda pra próxima vez."""
    from urllib.parse import parse_qs, urlparse
    for _ in range(3):
        q = parse_qs(urlparse(pg.url).query)
        b, a = (q.get("business_id") or [""])[0], (q.get("asset_id") or [""])[0]
        if not (b and a):
            html = pg.content()
            mb, ma = re.search(r"business_id=(\d{6,})", html), re.search(r"asset_id=(\d{6,})", html)
            b, a = (mb.group(1) if mb else ""), (ma.group(1) if ma else "")
        if b and a:
            try:
                todos = json.loads(IDS_ARQ.read_text(encoding="utf-8"))
            except (OSError, ValueError):
                todos = {}
            todos[conta] = [b, a]
            IDS_ARQ.write_text(json.dumps(todos, indent=1), encoding="utf-8")
            return (b, a)
        pg.wait_for_timeout(4000)
    raise RuntimeError("não achei o Business Suite dessa conta (falta criar o portfólio ou logar)")


def entrar(pg):
    pg.goto("https://business.facebook.com/latest/")
    pg.wait_for_timeout(6000)
    if "loginpage" in pg.url:
        pg.locator("[role=button],button,a").filter(has_text="Continuar com o Instagram").first.click(force=True)
        pg.wait_for_timeout(12000)


def miniatura(pg, video):
    """Põe o 1º quadro do vídeo (a foto de capa) como miniatura, senão o Meta escolhe um quadro do chat."""
    img = AQUI / "_miniatura.jpg"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", "0.05", "-i", video, "-frames:v", "1", "-q:v", "2", str(img)],
                   check=True)
    rx = re.compile("^(Carregar imagem|Upload image)$")
    pg.get_by_text(rx).first.click()  # aba
    pg.wait_for_timeout(1500)
    with pg.expect_file_chooser() as fc:
        pg.get_by_text(rx).last.click()  # link da área de envio
    fc.value.set_files(str(img))
    pg.wait_for_timeout(4000)
    sv = pg.get_by_role("button", name=re.compile("^(Salvar|Save|Concluir|Done|Aplicar|Apply)$"))
    if sv.count():
        sv.last.click()
        pg.wait_for_timeout(2000)


def agendar_um(pg, ids, item, texto):
    b, a = ids
    pg.goto(f"https://business.facebook.com/latest/reels_composer?asset_id={a}&business_id={b}")
    botao = pg.get_by_text(re.compile("^(Adicionar vídeo|Add Video)$")).first
    botao.wait_for(timeout=60000)
    pg.wait_for_timeout(2000)
    fechar = pg.get_by_role("button", name="Fechar", exact=True)  # camada de boas-vindas que às vezes cobre o composer
    if fechar.count() and fechar.first.is_visible():
        fechar.first.click(force=True)
        pg.wait_for_timeout(2000)
    with pg.expect_file_chooser() as fc:
        botao.click()
    fc.value.set_files(item["path"])
    pg.get_by_text("100%").first.wait_for(timeout=240000)
    pg.wait_for_timeout(2000)
    miniatura(pg, item["path"])
    # legenda (caixa de texto editável)
    caixa = pg.locator("[contenteditable=true]").first
    caixa.click()
    linhas = texto.split("\n")
    for i, l in enumerate(linhas):
        if l:
            pg.keyboard.insert_text(l)
        if i < len(linhas) - 1:
            pg.keyboard.press("Shift+Enter")
    pg.wait_for_timeout(1000)
    for _ in range(2):
        pg.get_by_role("button", name=re.compile("^(Avançar|Next)$")).last.click()
        pg.wait_for_timeout(5000)
    pg.get_by_text(re.compile("^(Programar|Schedule)$")).first.click()
    pg.wait_for_timeout(2500)
    d = date.fromisoformat(item["data"])
    campo = pg.locator("input[placeholder='dd/mm/aaaa'], input[placeholder='mm/dd/yyyy']").first
    ingles = campo.get_attribute("placeholder") == "mm/dd/yyyy"
    campo.click()
    pg.keyboard.press("Control+A")
    pg.keyboard.type(d.strftime("%m/%d/%Y" if ingles else "%d/%m/%Y"))
    pg.keyboard.press("Enter")
    pg.wait_for_timeout(800)
    h, m = item["hora"].split(":")
    campos = (("horas", h), ("minutos", m))
    if ingles:
        hh = int(h)
        campos = (("hours", f"{(hh % 12) or 12:02d}"), ("minutes", m), ("meridiem", "PM" if hh >= 12 else "AM"))
    for nome, val in campos:
        c = pg.locator(f"input[aria-label='{nome}']").first
        c.click()
        pg.keyboard.press("Control+A")
        pg.keyboard.type(val)
        pg.wait_for_timeout(400)
    pg.keyboard.press("Tab")
    pg.wait_for_timeout(800)
    valor = campo.input_value()
    if str(d.day) not in valor or str(d.year) not in valor:
        raise RuntimeError(f"data não pegou: {valor!r}")
    card = pg.get_by_text(re.compile("^(Opções de programação|Scheduling options)$")).first.locator("xpath=ancestor::div[4]").inner_text()
    hm = re.search(r"(?:Entrada da hora|Time input|time)\W*(\d{1,2})\W+(\d{2})", card, re.I)
    hv = (int(h) % 12 or 12) if ingles else int(h)
    if not hm or (int(hm.group(1)), int(hm.group(2))) not in ((hv, int(m)), (int(h), int(m))):
        raise RuntimeError(f"hora não pegou: {hm.groups() if hm else card[-40:]!r}")
    pg.get_by_role("button", name=re.compile("^(Programar|Schedule)$")).last.click()
    # sucesso: sai do composer (vai pra lista) ou aparece aviso de programado
    for _ in range(90):
        pg.wait_for_timeout(1000)
        if "reels_composer" not in pg.url:
            return
        if pg.get_by_text(re.compile("programad[oa]", re.I)).filter(has_not_text="Opções").count() and \
                not pg.get_by_role("button", name="Programar", exact=True).count():
            return
    raise RuntimeError("não confirmou o agendamento em 90 s")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("contas", nargs="*")
    ap.add_argument("--max", type=int, default=999)
    ap.add_argument("--plano", default="plano.json")
    ap.add_argument("--status", default="", help="arquivo de progresso (aba Agendar do app)")
    a = ap.parse_args()
    plano = json.loads((AQUI / a.plano).read_text(encoding="utf-8"))
    st = {"inicio": time.time(), "total": sum(len(v[: a.max]) for k, v in plano.items()
                                              if not a.contas or k in a.contas or CURTO.get(k) in a.contas),
          "feitos": 0, "falhas": 0, "atual": "", "conta": "", "erros": [], "ok": [], "pid": os.getpid(),
          "contas": [k for k in plano if not a.contas or k in a.contas or CURTO.get(k) in a.contas]}

    def progresso(**k):
        if not a.status:
            return
        st.update(k)
        tmp = AQUI / (a.status + ".tmp")
        tmp.write_text(json.dumps(st, ensure_ascii=False), encoding="utf-8")
        tmp.replace(AQUI / a.status)
    progresso()
    resumo = {}
    with sync_playwright() as p:
        for conta, itens in plano.items():
            if a.contas and conta not in a.contas and CURTO.get(conta) not in a.contas:
                continue
            curto = CURTO.get(conta, conta)
            texto = legenda(conta)
            ok = falhas = 0
            progresso(conta=conta, atual="Abrindo o Chrome da conta…")
            ctx = bot_dm.abrir(p, curto, False)
            pg = ctx.pages[0]
            try:
                entrar(pg)
                ids = ids_conta(conta) or descobrir_ids(pg, conta)
                for item in itens[: a.max]:
                    progresso(atual=f"{item['data']} {item['hora']} · {item['arquivo']}")
                    try:
                        agendar_um(pg, ids, item, texto)
                    except Exception as e:  # noqa: BLE001
                        falhas += 1
                        bot_dm.log(f"agendar {conta}: falhou {item['data']} {item['hora']}: {str(e).splitlines()[0]}")
                        st["erros"].append({**item, "erro": str(e).splitlines()[0][:200]})
                        progresso(falhas=st["falhas"] + 1)
                        try:
                            pg.screenshot(path=str(AQUI / f"erro_{curto}.png"))
                        except Exception:  # noqa: BLE001
                            pass
                        if falhas >= 3:
                            break
                        continue
                    ok += 1
                    subprocess.run([sys.executable, str(AQUI / "log2.py"), conta, item["arquivo"], item["data"], item["hora"]],
                                   check=False)
                    bot_dm.log(f"agendar {conta}: {item['data']} {item['hora']} {item['arquivo']}")
                    st["ok"].append(item)
                    progresso(feitos=st["feitos"] + 1)
            finally:
                ctx.close()
            resumo[conta] = (ok, len(itens[: a.max]))
    progresso(acabou=time.time(), atual="")
    for c, (ok, tot) in resumo.items():
        print(f"{c}: {ok}/{tot} agendados")
    if any(ok < tot for ok, tot in resumo.values()):
        sys.exit(1)


if __name__ == "__main__":
    main()
