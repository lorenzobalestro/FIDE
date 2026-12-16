// Estudio de Recortes: janela nativa (Electron). Liga o servidor Python e mostra a interface.
const { app, BrowserWindow, ipcMain, dialog, shell, session, Menu, clipboard, nativeImage } = require("electron");
const { spawn } = require("child_process");
const path = require("path");
const http = require("http");

const ESTUDIO = path.join(__dirname, "..");
const URL = "http://127.0.0.1:8765/";
let servidor = null, janela = null, splash = null;

const get = u => new Promise(res => {
  http.get(URL + u, r => { let d = ""; r.on("data", c => d += c); r.on("end", () => res(d)); }).on("error", () => res(null));
});
const espera = ms => new Promise(r => setTimeout(r, ms));

// tela de carregamento: aparece na hora, enquanto o servidor liga e a interface carrega
function mostrarSplash() {
  splash = new BrowserWindow({ width: 380, height: 300, frame: false, transparent: true, resizable: false, alwaysOnTop: true,
    skipTaskbar: false, show: true, icon: path.join(ESTUDIO, "icone.ico"), title: "FIDE" });
  splash.loadFile(path.join(__dirname, "splash.html"));
}
const splashMsg = t => splash?.webContents.executeJavaScript(`document.getElementById("m").textContent=${JSON.stringify(t)}`).catch(() => {});
function fecharSplash() { if (splash && !splash.isDestroyed()) splash.destroy(); splash = null; }

async function ligarServidor() {
  if ((await get("api/ping"))?.includes("estudio")) return;
  splashMsg("Ligando o servidor…");
  servidor = spawn("python", ["rodar_servidor.py"], { cwd: ESTUDIO, windowsHide: true, stdio: "ignore" });
  for (let i = 0; i < 240; i++) { if ((await get("api/ping"))?.includes("estudio")) return; await espera(250); }
  dialog.showErrorBox("Estúdio de Recortes", "Não consegui ligar o servidor (python rodar_servidor.py).");
  app.quit();
}

// Botão direito: copiar/salvar imagem (capas e miniaturas saem em tamanho grande) e copiar/colar texto.
function urlGrande(u) {
  try {
    const x = new globalThis.URL(u);
    if (x.pathname === "/api/thumb") {
      const f = x.searchParams.get("f") || "";
      if (/\.(png|jpe?g|webp)$/i.test(f)) return URL + "media/" + f.split("/").map(encodeURIComponent).join("/");
      x.searchParams.set("w", "1080");
    }
    return x.toString();
  } catch { return u; }
}
async function baixarImagem(u) {
  const r = await fetch(urlGrande(u));
  if (!r.ok) throw new Error("HTTP " + r.status);
  return nativeImage.createFromBuffer(Buffer.from(await r.arrayBuffer()));
}
function menuBotaoDireito(wc) {
  wc.on("context-menu", (_, p) => {
    const itens = [];
    if (p.mediaType === "image" && p.srcURL) {
      itens.push(
        { label: "Copiar imagem", click: async () => {
          try { clipboard.writeImage(await baixarImagem(p.srcURL)); } catch { wc.copyImageAt(p.x, p.y); } } },
        { label: "Salvar imagem como…", click: async () => {
          const r = await dialog.showSaveDialog(janela, { defaultPath: "capa.png", filters: [{ name: "PNG", extensions: ["png"] }] });
          if (!r.canceled && r.filePath) require("fs").writeFileSync(r.filePath, (await baixarImagem(p.srcURL)).toPNG());
        } },
      );
      const f = (() => { try { return new globalThis.URL(p.srcURL).searchParams.get("f") || decodeURIComponent((p.srcURL.split("/media/")[1] || "")); } catch { return ""; } })();
      if (f) itens.push({ label: "Mostrar na pasta", click: () => shell.showItemInFolder(path.join(ESTUDIO, "..", "..", ...f.split("/"))) });
    }
    if (p.isEditable) {
      if (itens.length) itens.push({ type: "separator" });
      itens.push({ role: "cut", label: "Recortar" }, { role: "copy", label: "Copiar" }, { role: "paste", label: "Colar" }, { role: "selectAll", label: "Selecionar tudo" });
    } else if (p.selectionText) {
      if (itens.length) itens.push({ type: "separator" });
      itens.push({ role: "copy", label: "Copiar" });
    }
    if (itens.length) Menu.buildFromTemplate(itens).popup({ window: janela });
  });
}

function criarJanela() {
  janela = new BrowserWindow({
    width: 1440, height: 920, minWidth: 1100, minHeight: 700, frame: false, show: false,
    backgroundColor: "#0a0d14", icon: path.join(ESTUDIO, "icone.ico"), title: "FIDE",
    webPreferences: { preload: path.join(__dirname, "preload.js"), backgroundThrottling: false, webviewTag: true },
  });
  janela.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: "deny" }; });
  // aba Modelos: links do Pinterest que abririam janela nova abrem dentro do próprio webview
  janela.webContents.on("did-attach-webview", (_, wc) => {
    wc.setWindowOpenHandler(({ url }) => { if (/pinterest\./.test(url)) wc.loadURL(url); else shell.openExternal(url); return { action: "deny" }; });
  });
  menuBotaoDireito(janela.webContents);
  splashMsg("Carregando seus vídeos…");
  janela.loadURL(URL);
  // mostra quando a interface avisar que desenhou a primeira tela (ou em 12 s, no máximo)
  const mostrar = () => { if (!janela.isVisible()) { janela.show(); fecharSplash(); } };
  ipcMain.once("pronto", mostrar);
  setTimeout(mostrar, 12000);
  janela.on("maximize", () => janela.webContents.send("max", true));
  janela.on("close", async e => {
    if (janela.forcarFechar) return;
    e.preventDefault();
    const st = JSON.parse((await get("api/estado")) || "{}").stats || {};
    if (st.rodando + st.na_fila > 0) {
      const r = await dialog.showMessageBox(janela, { type: "question", buttons: ["Continuar aberto", "Fechar mesmo assim"], defaultId: 0,
        message: `Ainda tem ${st.rodando + st.na_fila} vídeo(s) sendo montado(s).`, detail: "Se fechar agora, eles param." });
      if (r.response === 0) return;
    }
    janela.forcarFechar = true; janela.close();
  });
}

ipcMain.on("janela", (_, acao) => {
  if (!janela) return;
  if (acao === "min") janela.minimize();
  if (acao === "max") janela.isMaximized() ? janela.unmaximize() : janela.maximize();
  if (acao === "fechar") janela.close();
});

if (!app.requestSingleInstanceLock()) app.quit();
app.on("second-instance", () => { if (janela && janela.isVisible()) { if (janela.isMinimized()) janela.restore(); janela.focus(); } });
app.setAppUserModelId("Estudio.Recortes");
app.whenReady().then(async () => {
  // aba Modelos: service worker/cache velho do Pinterest trava o webview (tela cinza). Limpa só isso; o login (cookies) fica.
  try { await session.fromPartition("persist:pinterest").clearStorageData({ storages: ["serviceworkers", "cachestorage"] }); } catch {}
  mostrarSplash(); await ligarServidor(); criarJanela();
  // vigia: mantém o servidor vivo enquanto a janela existe (e religa se ele cair)
  let falhas = 0;
  setInterval(async () => {
    if ((await get("api/ping"))?.includes("estudio")) { falhas = 0; return; }
    if (++falhas >= 3 && !religando) { religando = true; falhas = 0;
      servidor = spawn("python", ["rodar_servidor.py"], { cwd: ESTUDIO, windowsHide: true, stdio: "ignore" });
      setTimeout(() => { religando = false; }, 15000); }
  }, 4000);
});
let religando = false;
app.on("window-all-closed", () => { if (servidor) servidor.kill(); app.quit(); });
