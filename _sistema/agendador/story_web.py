"""Agenda stories no Business Suite (story_composer) pelo Chrome do perfil FIDE da conta.

Uso: python story_web.py <curto> <mp4> AAAA-MM-DD HH:MM [--seco]
--seco: preenche tudo e para antes de clicar em Programar (mostra a tela).
"""
import re
import sys
from datetime import date
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent / "bot_dm"))
from playwright.sync_api import sync_playwright  # noqa: E402

import agendar  # noqa: E402
import bot_dm  # noqa: E402
import reprogramar  # noqa: E402


def data_hora(pg, dia, hora):
    d = date.fromisoformat(dia)
    campo = pg.locator("input[placeholder='dd/mm/aaaa'], input[placeholder='mm/dd/yyyy']").first
    campo.wait_for(timeout=15000)
    ingles = campo.get_attribute("placeholder") == "mm/dd/yyyy"
    campo.click()
    pg.keyboard.press("Control+A")
    pg.keyboard.type(d.strftime("%m/%d/%Y" if ingles else "%d/%m/%Y"))
    pg.keyboard.press("Enter")
    pg.wait_for_timeout(800)
    h, m = hora.split(":")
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
    v = campo.input_value()
    if str(d.day) not in v or str(d.year) not in v:
        raise RuntimeError(f"data não pegou: {v!r}")


def um(pg, curto, mp4, dia, hora, seco=False):
    b, a = reprogramar.IDS[curto]
    pg.goto(f"https://business.facebook.com/latest/story_composer?asset_id={a}&business_id={b}")
    bt = pg.get_by_text(re.compile("^(Adicionar foto/vídeo|Add photo/video)$")).first
    bt.wait_for(timeout=60000)
    pg.wait_for_timeout(2000)
    fechar = pg.get_by_role("button", name="Fechar", exact=True)
    if fechar.count() and fechar.first.is_visible():
        fechar.first.click(force=True)
        pg.wait_for_timeout(1500)
    with pg.expect_file_chooser() as fc:
        bt.click()
    fc.value.set_files(mp4)
    pg.wait_for_timeout(4000)
    for _ in range(120):  # espera o envio terminar
        if not pg.get_by_text(re.compile(r"^\d{1,2}%$")).count():
            break
        pg.wait_for_timeout(1000)
    pg.wait_for_timeout(3000)
    pg.get_by_text(re.compile("^(Programar|Schedule)$")).last.click()  # botão do seletor (nunca "Compartilhar agora")
    pg.wait_for_timeout(2500)
    data_hora(pg, dia, hora)
    if seco:
        pg.screenshot(path=str(AQUI / f"story_seco_{curto}.png"))
        print(pg.locator("body").inner_text()[:900])
        return
    fim = pg.get_by_role("button", name=re.compile("^(Programar|Schedule)$")).last
    for _ in range(180):  # espera a mídia terminar de carregar (botão fica cinza até lá)
        if fim.is_enabled() and not pg.get_by_text("Carregando mídia").count():
            break
        pg.wait_for_timeout(1000)
    pg.wait_for_timeout(1500)
    fim.click()
    for _ in range(90):
        pg.wait_for_timeout(1000)
        if "story_composer" not in pg.url:
            return
    raise RuntimeError("não confirmou em 90 s")


if __name__ == "__main__":
    curto, mp4, dia, hora = sys.argv[1:5]
    with sync_playwright() as p:
        ctx = bot_dm.abrir(p, curto, False)
        pg = ctx.pages[0]
        try:
            agendar.entrar(pg)
            try:
                um(pg, curto, mp4, dia, hora, "--seco" in sys.argv)
            except Exception:
                pg.screenshot(path=str(AQUI / f"story_erro_{curto}.png"))
                raise
            if "--seco" not in sys.argv:
                bot_dm.log(f"story {curto}: {dia} {hora} {Path(mp4).name}")
                print("ok")
        finally:
            ctx.close()
