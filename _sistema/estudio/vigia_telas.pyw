"""Vigia das telas: com o monitor virtual ligado, mexer no mouse/teclado FÍSICO religa os monitores reais.
Input do Chrome Remote Desktop é ignorado. Roda sozinho desde o login do Windows (atalho em Inicializar)."""
import ctypes
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
ctypes.windll.kernel32.CreateMutexW(None, False, "FideVigiaTelas")
if ctypes.windll.kernel32.GetLastError() == 183:  # já tem um rodando
    sys.exit(0)
sys.stderr = open(AQUI / "vigia_telas.log", "a", encoding="utf-8", buffering=1)
import telas  # noqa: E402

import time  # noqa: E402
telas.atividade = lambda tipo, msg: print(time.strftime("%d/%m %H:%M:%S"), msg, file=sys.stderr)
telas.vigiar_mouse_fisico()
