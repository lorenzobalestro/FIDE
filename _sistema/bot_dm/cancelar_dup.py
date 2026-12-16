"""Cancela no Business Suite posts programados específicos de uma conta (os duplicados).
Uso: python cancelar_dup.py conta1 "2026-12-31 10:56" "2027-01-01 03:44" ... [--explorar]
--explorar: abre o menu do 1º post e só imprime as opções (não exclui)."""
import json
import re
import sys

from playwright.sync_api import sync_playwright

import bot_dm
import reprogramar as rp


def chave(pg_row_text):
    m = re.search(r"(\d{1,2}) de (\w+)\s+(\d{2}:\d{2})", pg_row_text)
    if m and m.group(2).lower() in rp.MESES:
        return rp.MESES[m.group(2).lower()], int(m.group(1)), m.group(3)
    m = re.search(r"([A-Z][a-z]{2}) (\d{1,2}), (\d{1,2}):(\d{2})(am|pm)", pg_row_text)
    if m and m.group(1) in rp.MESES_EN:
        h = int(m.group(3)) % 12 + (12 if m.group(5) == "pm" else 0)
        return rp.MESES_EN[m.group(1)], int(m.group(2)), f"{h:02d}:{m.group(4)}"
    return None


def achar_linha(pg, alvo):
    mes, dia = int(alvo[5:7]), int(alvo[8:10])
    hora = alvo[11:]
    rows = pg.locator("[role=row]")
    for i in range(rows.count()):
        if chave(rows.nth(i).inner_text()) == (mes, dia, hora):
            return i
    return None


def abrir_menu(pg, idx):
    row = pg.locator("[role=row]").nth(idx)
    row.scroll_into_view_if_needed()
    row.locator("text=Comente").first.click()
    pg.wait_for_timeout(3500)
    pg.get_by_text(re.compile("^(Detalhes do post|Post details)$")).first.wait_for(timeout=20000)
    pg.get_by_text(re.compile("^(Visão geral do post|Post overview)$")).first.locator(
        "xpath=ancestor::*[.//*[@role='button']][1]").get_by_role("button").first.click()
    pg.wait_for_timeout(1500)


def main():
    conta, alvos = sys.argv[1], [a for a in sys.argv[2:] if not a.startswith("--")]
    explorar = "--explorar" in sys.argv
    feitos = []
    with sync_playwright() as p:
        ctx = bot_dm.abrir(p, conta, False)
        pg = ctx.pages[0]
        try:
            pg.goto("https://business.facebook.com/latest/")
            pg.wait_for_timeout(8000)
            for alvo in alvos:
                rp.carregar(pg, conta)
                idx = achar_linha(pg, alvo)
                if idx is None:
                    print("não achei", alvo)
                    continue
                abrir_menu(pg, idx)
                itens = [m.inner_text() for m in pg.locator("[role=menuitem]").all()]
                if explorar:
                    print("menu:", itens)
                    pg.screenshot(path="explorar_menu.png")
                    return
                pg.locator("[role=menuitem]").filter(has_text=re.compile("Excluir reel|Excluir post|Delete reel|Delete post")).first.click()
                pg.wait_for_timeout(2000)
                d = pg.locator("[role=dialog]").last
                if "--dialogo" in sys.argv:
                    print(d.inner_text().replace("\n", " | "), [b.inner_text() for b in d.get_by_role("button").all()])
                    return
                d.get_by_role("button", name=re.compile("^(Excluir|Delete)$")).last.click()
                pg.wait_for_timeout(4000)
                print("excluído", alvo)
                feitos.append(alvo)
                bot_dm.log(f"cancelar_dup {conta}: excluído {alvo}")
        finally:
            ctx.close()
    print(json.dumps(feitos))


if __name__ == "__main__":
    main()
