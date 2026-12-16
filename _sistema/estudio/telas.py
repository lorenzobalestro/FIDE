"""Telas do PC: monitor virtual (Chrome Remote Desktop) e monitores reais. Usado pelo servidor do FIDE
e pelo vigia_telas.pyw, que roda sozinho desde o login do Windows (não depende do FIDE estar aberto)."""
import json
import sys
import threading
import time
from pathlib import Path

_ARQ = Path(__file__).with_name("telas_estado.json")
try:
    dados = json.loads(_ARQ.read_text(encoding="utf-8"))
except Exception:  # noqa: BLE001
    dados = {}


def atividade(tipo, msg):  # o servidor troca por a dele
    print(tipo, msg, file=sys.stderr)


def _monitores_ddc(modo):
    """VCP 0xD6 (power mode): 1 = ligado, 5 = desligado. Devolve quantos monitores aceitaram."""
    import ctypes
    from ctypes import wintypes as w
    u32, dx = ctypes.windll.user32, ctypes.windll.dxva2

    class PM(ctypes.Structure):
        _fields_ = [("h", w.HANDLE), ("desc", w.WCHAR * 128)]

    hs = []
    CB = ctypes.WINFUNCTYPE(w.BOOL, w.HMONITOR, w.HDC, ctypes.POINTER(w.RECT), w.LPARAM)
    cb = CB(lambda h, a, b, c: hs.append(h) or True)
    u32.EnumDisplayMonitors(0, 0, cb, 0)
    ok = 0
    for hm in hs:
        n = w.DWORD()
        if not dx.GetNumberOfPhysicalMonitorsFromHMONITOR(hm, ctypes.byref(n)) or not n.value:
            continue
        arr = (PM * n.value)()
        if not dx.GetPhysicalMonitorsFromHMONITOR(hm, n, arr):
            continue
        for p in arr:
            ok += bool(dx.SetVCPFeature(p.h, 0xD6, modo))
        dx.DestroyPhysicalMonitors(n, arr)
    return ok


def _telas():
    """Lista as saídas de vídeo do Windows: [{nome, desc, id, ativa, principal, virtual}]."""
    import ctypes
    from ctypes import wintypes as w

    class DD(ctypes.Structure):
        _fields_ = [("cb", w.DWORD), ("DeviceName", w.WCHAR * 32), ("DeviceString", w.WCHAR * 128),
                    ("StateFlags", w.DWORD), ("DeviceID", w.WCHAR * 128), ("DeviceKey", w.WCHAR * 128)]

    out, i = [], 0
    while True:
        d = DD(); d.cb = ctypes.sizeof(d)
        if not ctypes.windll.user32.EnumDisplayDevicesW(None, i, ctypes.byref(d), 0):
            break
        i += 1
        if d.StateFlags & 0x8:  # mirroring driver
            continue
        txt = (d.DeviceString + " " + d.DeviceID).lower()
        out.append({"nome": d.DeviceName, "desc": d.DeviceString, "ativa": bool(d.StateFlags & 1),
                    "principal": bool(d.StateFlags & 4), "virtual": "mttvdd" in txt or "virtual display" in txt})
    return out


def vigiar_mouse_fisico():
    """Com o monitor virtual ligado: mouse/teclado FÍSICO do PC religa os monitores reais.
    Usa ganchos de baixo nível (WH_MOUSE_LL/WH_KEYBOARD_LL), que veem tudo mesmo com outro app na frente.
    Input do Chrome Remote Desktop vem por SendInput e chega marcado como INJECTED: é ignorado."""
    import ctypes
    from ctypes import wintypes as w
    u32, k32 = ctypes.windll.user32, ctypes.windll.kernel32
    LRESULT = ctypes.c_ssize_t
    HOOKPROC = ctypes.WINFUNCTYPE(LRESULT, ctypes.c_int, w.WPARAM, w.LPARAM)
    u32.SetWindowsHookExW.argtypes = [ctypes.c_int, HOOKPROC, w.HINSTANCE, w.DWORD]
    u32.SetWindowsHookExW.restype = w.HHOOK
    u32.CallNextHookEx.argtypes = [w.HHOOK, ctypes.c_int, w.WPARAM, w.LPARAM]
    u32.CallNextHookEx.restype = LRESULT

    class MS(ctypes.Structure):
        _fields_ = [("x", w.LONG), ("y", w.LONG), ("dados", w.DWORD), ("flags", w.DWORD), ("t", w.DWORD), ("extra", ctypes.c_size_t)]

    class KB(ctypes.Structure):
        _fields_ = [("vk", w.DWORD), ("scan", w.DWORD), ("flags", w.DWORD), ("t", w.DWORD), ("extra", ctypes.c_size_t)]

    estado = {"ultimo": 0.0}

    def acordar():
        try:
            if so_virtual():
                _monitor_virtual(False)
                atividade("info", "Monitores reais religados (mexeram no mouse/teclado do PC)")
        except Exception as e:  # noqa: BLE001
            print("acordar monitores:", e, file=sys.stderr)

    def fisico():
        contagem["fis"] += 1
        if _modo_virtual[0] and time.time() - estado["ultimo"] > 5 and time.time() - _modo_desde[0] > 5:
            estado["ultimo"] = time.time()
            threading.Thread(target=acordar, daemon=True).start()

    def gancho_mouse(code, wp, lp):
        if code == 0:
            if ctypes.cast(lp, ctypes.POINTER(MS))[0].flags & 0x1:  # LLMHF_INJECTED
                contagem["sim"] += 1
            else:
                fisico()
        return u32.CallNextHookEx(None, code, wp, lp)

    def gancho_teclado(code, wp, lp):
        if code == 0:
            if ctypes.cast(lp, ctypes.POINTER(KB))[0].flags & 0x10:  # LLKHF_INJECTED
                contagem["sim"] += 1
            else:
                fisico()
        return u32.CallNextHookEx(None, code, wp, lp)

    def conferir():  # o botão do FIDE liga/desliga de outro processo: confere o estado real a cada 2 s
        while True:
            try:
                agora = so_virtual()
                if agora and not _modo_virtual[0]:
                    _modo_desde[0] = time.time()
                _modo_virtual[0] = agora
            except Exception:  # noqa: BLE001
                pass
            time.sleep(2)

    threading.Thread(target=conferir, daemon=True).start()
    cbm, cbk = HOOKPROC(gancho_mouse), HOOKPROC(gancho_teclado)
    k32.GetModuleHandleW.restype = w.HMODULE
    mod = k32.GetModuleHandleW(None)
    hm = u32.SetWindowsHookExW(14, cbm, mod, 0)  # WH_MOUSE_LL
    hk = u32.SetWindowsHookExW(13, cbk, mod, 0)  # WH_KEYBOARD_LL
    print("ganchos", bool(hm), bool(hk), file=sys.stderr)
    m = w.MSG()
    while u32.GetMessageW(ctypes.byref(m), None, 0, 0) > 0:
        u32.TranslateMessage(ctypes.byref(m)); u32.DispatchMessageW(ctypes.byref(m))


_modo_virtual = [False]
contagem = {"fis": 0, "sim": 0, "r": None}
_modo_desde = [0.0]  # depois de ligar, 5 s sem acordar (o próprio clique no botão)


def _monitor_virtual(ligar):
    """ligar=True: monitor virtual vira a única tela (os reais ficam sem sinal, ideal p/ Chrome Remote Desktop).
    ligar=False: volta os monitores reais e tira o virtual da área de trabalho. Não precisa de admin."""
    import ctypes, time
    from ctypes import wintypes as w
    u32 = ctypes.windll.user32

    class DM(ctypes.Structure):
        _fields_ = [("dmDeviceName", w.WCHAR * 32), ("dmSpecVersion", w.WORD), ("dmDriverVersion", w.WORD),
                    ("dmSize", w.WORD), ("dmDriverExtra", w.WORD), ("dmFields", w.DWORD),
                    ("x", w.LONG), ("y", w.LONG), ("dmDisplayOrientation", w.DWORD), ("dmDisplayFixedOutput", w.DWORD),
                    ("dmColor", ctypes.c_short), ("dmDuplex", ctypes.c_short), ("dmYResolution", ctypes.c_short),
                    ("dmTTOption", ctypes.c_short), ("dmCollate", ctypes.c_short), ("dmFormName", w.WCHAR * 32),
                    ("dmLogPixels", w.WORD), ("dmBitsPerPel", w.DWORD), ("dmPelsWidth", w.DWORD), ("dmPelsHeight", w.DWORD),
                    ("dmDisplayFlags", w.DWORD), ("dmDisplayFrequency", w.DWORD), ("resto", w.DWORD * 8)]

    POS, LARG, ALT = 0x20, 0x80000, 0x100000
    UPD, NORESET, PRIM = 0x1, 0x10000000, 0x10

    def modo(nome):
        m = DM(); m.dmSize = ctypes.sizeof(m)
        u32.EnumDisplaySettingsW(nome, -1, ctypes.byref(m))  # ENUM_CURRENT_SETTINGS
        if not m.dmPelsWidth:
            u32.EnumDisplaySettingsW(nome, -2, ctypes.byref(m))  # ENUM_REGISTRY_SETTINGS
        if not m.dmPelsWidth:
            m.dmPelsWidth, m.dmPelsHeight = 1920, 1080
        return m

    def principal(nome):
        m = modo(nome); m.x = m.y = 0; m.dmFields = POS | LARG | ALT
        return u32.ChangeDisplaySettingsExW(nome, ctypes.byref(m), None, UPD | NORESET | PRIM, None)

    def tirar(nome):
        m = DM(); m.dmSize = ctypes.sizeof(m); m.dmFields = POS | LARG | ALT
        return u32.ChangeDisplaySettingsExW(nome, ctypes.byref(m), None, UPD | NORESET, None)

    telas = _telas()
    if ligar:
        p0 = next((t for t in telas if t["principal"] and not t["virtual"] and t["ativa"]), None)
        if p0:
            dados["tela_principal"] = p0["nome"]
            _ARQ.write_text(json.dumps(dados), encoding="utf-8")
    virt = [t for t in telas if t["virtual"]]
    if not virt:
        raise ValueError("Monitor virtual não instalado (driver Virtual Display Driver).")
    if ligar:
        _monitores_ddc(5)  # apaga os reais enquanto ainda estão conectados
    # estender tudo primeiro: garante que todas as saídas estão ligadas antes de rearranjar
    u32.SetDisplayConfig(0, None, 0, None, 0x80 | 0x04)  # SDC_APPLY | SDC_TOPOLOGY_EXTEND
    time.sleep(1.5)
    telas = _telas()
    virt = [t for t in telas if t["virtual"]]
    reais = [t for t in telas if not t["virtual"] and t["ativa"]]
    if ligar:
        r = principal(virt[0]["nome"])
        for t in reais:
            tirar(t["nome"])
        for t in virt[1:]:
            tirar(t["nome"])
    else:
        alvo = dados.get("tela_principal")
        alvo = next((t for t in reais if t["nome"] == alvo), reais[0] if reais else None)
        if not alvo:
            raise ValueError("Nenhum monitor real encontrado.")
        r = principal(alvo["nome"])
        for t in virt:
            tirar(t["nome"])
    u32.ChangeDisplaySettingsExW(None, None, None, 0, None)
    time.sleep(1.5)
    for _ in range(3):  # a NVIDIA às vezes deixa uma tela de fora no primeiro lote: tira de novo, uma por vez
        sobra = [t for t in _telas() if t["ativa"] and (t["virtual"] != ligar)]
        if not sobra:
            break
        for t in sobra:
            tirar(t["nome"])
            u32.ChangeDisplaySettingsExW(None, None, None, 0, None)
            time.sleep(1)
    if not ligar:
        _monitores_ddc(1)
    final = _telas()
    _modo_virtual[0] = any(t["virtual"] and t["ativa"] for t in final) and not any(not t["virtual"] and t["ativa"] for t in final)
    _modo_desde[0] = time.time()
    return {"ativo": any(t["virtual"] and t["ativa"] for t in final) and not any(not t["virtual"] and t["ativa"] for t in final),
            "codigo": r, "telas": final}


def so_virtual():
    t = _telas()
    return any(x["virtual"] and x["ativa"] for x in t) and not any(not x["virtual"] and x["ativa"] for x in t)
