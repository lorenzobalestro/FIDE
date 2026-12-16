// Estúdio de Recortes: interface. Conversa com servidor.py pela API local.
const P = {
  painel: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  camadas: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  fila: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  filme: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4M3 12h18"/>',
  conversa: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  imagem: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  musica: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  texto: '<path d="M4 7V5h16v2M9 19h6M12 5v14"/>',
  pasta: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  config: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  estrela: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  lixo: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  abrir: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1M3 7v10a2 2 0 0 0 2 2h12l4-8H8l-3 8"/>',
  celular: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  refazer: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/>',
  sino: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9M10 20a2 2 0 0 0 4 0"/>',
  baixar: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  seta: '<path d="m9 6 6 6-6 6"/>',
  esq: '<path d="m15 6-6 6 6 6"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  alerta: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  tela: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  olho: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  largura: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M3 12h18"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  embaralhar: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
};
const ic = (n, c = "") => `<svg viewBox="0 0 24 24" class="i ${c}">${P[n] || ""}</svg>`;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const js = v => esc(JSON.stringify(v ?? ""));  // valor seguro dentro de onclick="..."
const media = r => "/media/" + r.split("/").map(encodeURIComponent).join("/");
const thumb = (r, t = 1.5, w = 300, v = "") => `/api/thumb?f=${encodeURIComponent(r)}&t=${t}&w=${w}${v ? "&v=" + Math.round(v) : ""}`;
const nomeArq = r => r.split("/").pop().replace(/\.[^.]+$/, "");
const linhasLeg = l => (l || "").split("|").join("\n");
const durTxt = s => s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}` : "";
function ha(t) {
  const s = Date.now() / 1000 - t;
  if (s < 60) return "Agora";
  if (s < 3600) return `Há ${Math.floor(s / 60)} min`;
  if (s < 86400) return `Há ${Math.floor(s / 3600)} h`;
  return `Há ${Math.floor(s / 86400)} d`;
}
// conexão com o servidor: se ele estiver reiniciando, espera e tenta de novo em vez de dar "Failed to fetch"
const espera = ms => new Promise(r => setTimeout(r, ms));
// imagem gerada pelo servidor (prévia): também tenta de novo se o servidor estiver religando
async function apiBlob(url, corpo) {
  for (let tent = 0; ; tent++) {
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
      conexao(true);
      if (!r.ok) throw new Error("Não consegui gerar a prévia.");
      return await r.blob();
    } catch (e) {
      if (e instanceof TypeError && tent < 8) { conexao(false); await espera(800); continue; }
      throw e instanceof TypeError ? new Error("Sem conexão com o estúdio.") : e;
    }
  }
}
function conexao(ok) {
  document.body.classList.toggle("sem-conexao", !ok);
  const b = $("#reconectando"); if (b) b.classList.toggle("on", !ok);
}
async function api(url, corpo) {
  const post = corpo !== undefined;
  for (let tent = 0; ; tent++) {
    const t0 = Date.now();
    let r;
    try {
      r = await fetch(url, post ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) } : {});
    } catch {
      // POST só é repetido se a conexão foi recusada na hora (servidor fora do ar), para nunca fazer a mesma ação duas vezes
      const recusada = Date.now() - t0 < 1500;
      if (tent < 12 && (!post || recusada)) { conexao(false); await espera(Math.min(400 + tent * 300, 1500)); continue; }
      conexao(false);
      throw new Error(post ? "O estúdio não respondeu. Confira se deu certo e tente de novo." : "Sem conexão com o estúdio. Ele está religando, tente de novo em alguns segundos.");
    }
    conexao(true);
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.erro) throw new Error(j.erro || `O estúdio deu um erro (${r.status}). Tente de novo.`);
    return j;
  }
}
// avisos (toasts): todos fecham no X; erros ficam até fechar, os outros somem sozinhos (pausa com o mouse em cima)
const AV_ICONES = {
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  erro: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>',
  alerta: '<path d="M12 3.5L22 20H2z"/><path d="M12 10v4.5M12 17.5v.01"/>',
  "": '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>'
};
const AV_TITULOS = { ok: "Pronto", erro: "Algo deu errado", alerta: "Atenção", "": "Aviso" };
// ---------- sino: tudo que o app avisa fica guardado aqui (localStorage), o balão só sobe quando importa ----------
const NOT = { lista: (() => { try { return JSON.parse(localStorage.notifs || "[]"); } catch { return []; } })() };
function notificar(msg, tipo = "") {
  tipo = tipo === "aviso" ? "alerta" : (tipo in AV_ICONES ? tipo : "");
  const ult = NOT.lista[0];
  if (ult && ult.msg === msg && Date.now() - ult.t < 60000) { ult.n = (ult.n || 1) + 1; ult.t = Date.now(); }
  else NOT.lista.unshift({ msg, tipo, t: Date.now(), n: 1 });
  NOT.lista.length = Math.min(NOT.lista.length, 100);
  try { localStorage.notifs = JSON.stringify(NOT.lista); } catch { }
  sinoDesenhar();
}
const notNaoLidas = () => NOT.lista.filter(n => n.t > +(localStorage.notifLidas || 0)).length;
function sinoDesenhar() {
  const b = $("#sinoBadge"); if (b) { const n = notNaoLidas(); b.textContent = n > 9 ? "9+" : n; b.hidden = !n; }
  const pn = $("#sinoPainel"); if (pn && !pn.hidden) sinoLista();
}
function sinoLista() {
  const lidas = +(localStorage.notifLidas || 0);
  $("#sinoLista").innerHTML = NOT.lista.length ? NOT.lista.slice(0, 50).map(n => `<div class="sino-it ${n.tipo} ${n.t > lidas ? "nova" : ""}">
    <svg viewBox="0 0 24 24" class="i">${AV_ICONES[n.tipo]}</svg><div><span>${esc(n.msg)}</span><time>${ha(n.t / 1000)}${n.n > 1 ? ` · ×${n.n}` : ""}</time></div></div>`).join("")
    : `<div class="sino-vazio">Nada por aqui.</div>`;
}
function sinoAbrir(ev) {
  ev?.stopPropagation();
  const pn = $("#sinoPainel"); if (!pn) return;
  if (!pn.hidden) return sinoFechar();
  pn.hidden = false; sinoLista();
  localStorage.notifLidas = Date.now(); setTimeout(sinoDesenhar, 1500);  // marca como lidas depois de ver
}
function sinoFechar() { const pn = $("#sinoPainel"); if (pn) pn.hidden = true; sinoDesenhar(); }
function sinoLimpar() { NOT.lista = []; localStorage.notifs = "[]"; localStorage.notifLidas = Date.now(); sinoLista(); sinoDesenhar(); }
document.addEventListener("click", e => { if (!e.target.closest("#sinoWrap")) sinoFechar(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") sinoFechar(); });

function aviso(msg, tipo = "", ms) {
  tipo = tipo === "aviso" ? "alerta" : (tipo in AV_ICONES ? tipo : "");
  notificar(msg, tipo);
  const box = $("#avisos");
  // mesma mensagem repetida: só conta, não empilha
  const igual = [...box.children].find(t => t.dataset.msg === msg && !t.classList.contains("sai"));
  if (igual) { const n = +(igual.dataset.n || 1) + 1; igual.dataset.n = n; igual.querySelector(".toast-n").textContent = "×" + n; igual.querySelector(".toast-n").hidden = false; igual._reinicia?.(); return igual; }
  const fixo = tipo === "erro" && ms === undefined;
  ms = ms ?? (tipo === "alerta" ? 6000 : 3000);
  const d = document.createElement("div");
  d.className = "toast " + tipo; d.dataset.msg = msg;
  d.setAttribute("role", tipo === "erro" ? "alert" : "status");
  d.innerHTML = `<svg viewBox="0 0 24 24" class="toast-ic">${AV_ICONES[tipo]}</svg>
    <div class="toast-corpo"><b>${AV_TITULOS[tipo]}<span class="toast-n" hidden></span></b><span></span></div>
    <button class="toast-x" title="Fechar" aria-label="Fechar aviso"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    ${fixo ? "" : `<i class="toast-tempo" style="animation-duration:${ms}ms"></i>`}`;
  d.querySelector(".toast-corpo > span").textContent = msg;
  const fechar = () => { if (d.classList.contains("sai")) return; d.classList.add("sai"); setTimeout(() => d.remove(), 200); };
  d.querySelector(".toast-x").onclick = fechar;
  if (!fixo) {
    let tm, resta = ms, inicio;
    const corre = () => { inicio = Date.now(); tm = setTimeout(fechar, resta); };
    d.onmouseenter = () => { clearTimeout(tm); resta -= Date.now() - inicio; d.classList.add("pausa"); };
    d.onmouseleave = () => { d.classList.remove("pausa"); corre(); };
    d._reinicia = () => { clearTimeout(tm); resta = ms; const b = d.querySelector(".toast-tempo"); b.style.animation = "none"; b.offsetWidth; b.style.animation = ""; corre(); };
    corre();
  }
  box.appendChild(d);
  // no máximo 4 na tela: some o mais antigo que não é erro (ou o mais antigo de todos)
  const vivos = [...box.children].filter(t => !t.classList.contains("sai"));
  if (vivos.length > 3) { const velho = vivos.find(t => !t.classList.contains("erro")) || vivos[0]; velho.querySelector(".toast-x").click(); }
  return d;
}
async function tentar(fn, ok) {
  try { const r = await fn(); if (ok) aviso(ok, "ok"); return r; } catch (e) { aviso(e.message, "erro"); }
}

// ---------- estado ----------
const S = { estado: null, capas: [], conversas: [], musicas: [], videos: [], legendas: {}, bib: [], q: "", rota: "painel" };
async function carregar(...q) {
  const mapa = { capas: "/api/capas", conversas: "/api/conversas", musicas: "/api/musicas", videos: "/api/videos", legendas: "/api/legendas", bib: "/api/biblioteca" };
  await Promise.all(q.map(async k => { S[k] = await api(mapa[k]); }));
}
// Criar: uma capa + uma ou mais conversas. C.conversa = a conversa em foco (legenda/prévia); cada conversa guarda a sua legenda.
const C = { capa: null, conversa: null, conversas: [], legs: {}, musica_modo: "original", musica: "", estilos: null };
Object.defineProperty(C, "legenda", { get() { return C.legs[C.conversa || "_"] ?? ""; }, set(v) { C.legs[C.conversa || "_"] = v; } });
const L = { capas: new Set(), conversas: new Set(), legenda_modo: "auto", legenda: "", musica_modo: "original", musica: "", estilos: null };

const MENU = [
  ["Início"],
  ["painel", "Painel", "painel"],
  ["Criar"],
  ["criar", "Criar vídeo", "mais"],
  ["lote", "Criar em lote", "camadas"],
  ["fila", "Fila", "fila", () => S.estado ? S.estado.stats.rodando + S.estado.stats.na_fila || "" : ""],
  ["ugc", "UGC · Atendente", "olho", () => { const n = (U.d?.projetos || []).filter(x => x.status === "aprovado").length; return n || ""; }],
  ["Vídeos"],
  ["prontos", "Vídeos prontos", "filme", () => S.estado?.stats.videos ?? ""],
  ["agendar", "Agendar", "calendario", () => { const j = S.estado?.stats.agendando; return j ? `<b class="novo" title="Agendando @${esc(j.conta)}">${j.feitos}/${j.total}</b>` : ""; }],
  ["agendados", "Agendados", "relogio", () => { const n = agNovos(); return n ? `<b class="novo" title="${n} novidade(s)">${n}</b>` : (S.estado?.agendados || []).filter(a => a.status === "agendado" && a.conta === contaAtual()).length || ""; }],
  ["postados", "Postados", "ok", () => S.estado?.stats.postados || ""],
  ["separar", "Para postar (manual)", "baixar", () => S.estado?.stats.separados || ""],
  ["Contas"],
  ["contas", "Contas", "perfil"],
  ["insta", "Bot Instagram", "celular"],
  ["tiktok", "Bot TikTok", "celular"],
  ["interacoes", "Interações", "conversa", () => { const n = S.estado?.stats.interacoes; return n ? `<b class="novo" title="${n} conversa(s) esperando resposta">${n}</b>` : ""; }],
  ["Material"],
  ["conversas", "Conversas", "conversa", () => S.estado ? `${S.estado.stats.conversas}/${S.estado.stats.conversas_total}` : ""],
  ["aprovar", "Aprovar conversas", "ok", () => { const n = S.estado?.stats.aprovar; return n ? `<b class="novo" title="${n} esperando aprovação">${n}</b>` : ""; }],
  ["capas", "Capas", "imagem", () => S.estado?.stats.capas ?? ""],
  ["musicas", "Músicas", "musica", () => S.estado?.stats.musicas ?? ""],
  ["legendas", "Legendas", "texto"],
  ["modelos", "Modelos", "imagem"],
  ["biblioteca", "Organizador", "pasta"],
  ["Sistema"],
  ["config", "Configurações", "config"],
];
const TITULOS = Object.fromEntries(MENU.filter(m => m.length > 1).map(m => [m[0], m[1]]));

let menuAntes = "";
function menu() {
  const h = MENU.map(m => m.length === 1 ? `<div class="grupo">${m[0]}</div>` :
    `<a class="${S.rota === m[0] ? "ativo" : ""}" title="${m[1]}" onclick="ir('${m[0]}')">${ic(m[2])}<span>${m[1]}</span><span class="n">${m[3] ? m[3]() : ""}</span></a>`).join("");
  if (h !== menuAntes) { $("#menu").innerHTML = h; menuAntes = h; }
}
function barraTopo() {
  const st = S.estado?.stats; if (!st) return;
  const ativos = st.rodando + st.na_fila;
  $("#pilula").textContent = ativos ? `${st.rodando} montando · ${st.na_fila} na fila` : "Fila vazia";
  $("#pilula").classList.toggle("on", ativos > 0);
  $("#statusN").textContent = st.rodando;
  $("#statusTxt").textContent = st.na_fila ? `montando · ${st.na_fila} esperando` : "montando agora";
  $("#caixaStatus").classList.toggle("ativo", st.rodando > 0);
}

async function ir(rota) {
  const pl = $("#player"); if (pl) pl.pause(); tocando = null;
  if (legsSujas) salvarLegs(true);
  S.rota = rota; S.q = ""; $("#busca").value = "";
  const md = rota === "modelos"; $("#modelos").hidden = !md; $("#tela").hidden = md;
  location.hash = rota;
  $("#migalha").textContent = TITULOS[rota] || "";
  menu();
  $("#tela").innerHTML = `<div class="carregando"><i></i><i></i><i></i><span>Carregando…</span></div>`;
  await TELAS[rota]();
  $("#tela").scrollTop = 0;
}
function redesenhar() { TELAS[S.rota](true); }
const filtra = (lista, f) => !S.q ? lista : lista.filter(x => f(x).toLowerCase().includes(S.q.toLowerCase()));

// ---------- telas ----------
const TELAS = {};

TELAS.painel = async () => {
  await carregar("videos");
  const st = S.estado.stats;
  const recentes = S.videos.slice(0, 8);
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Painel</h1><p>Resumo de @${esc(contaAtual())}: o que está pronto, agendado e postado.</p></div></div>
  ${(() => { const ag = (S.estado.agendados || []).filter(a => a.conta === contaAtual() && a.status === "agendado");
    const ate = ag.map(a => a.data).sort().pop();
    return kpis([
      ["azul", "filme", st.videos, "vídeos prontos", `${st.bons} aprovados`, "ir('prontos')"],
      ["roxo", "calendario", ag.length, "agendados no Instagram", ate ? `até ${new Date(ate + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}` : "nada agendado", "ir('agendados')"],
      ["bom", "ok", st.postados, "postados", "nesta conta", "ir('postados')"],
      ["amar", "conversa", `${st.conversas}<em>/${st.conversas_total}</em>`, "conversas ativas", `${st.musicas} músicas · ${st.capas} capas`, "ir('conversas')"]]); })()}
  <div class="rapidas">
    ${rapida("mais", "Criar novo vídeo", "Uma capa + uma conversa", "criar")}
    ${rapida("camadas", "Criar em lote", "Várias capas × conversas", "lote")}
    ${rapida("calendario", "Agendar reels", "Programar no Instagram", "agendar")}
    ${rapida("imagem", "Adicionar capa", "Foto nova para a intro", "capas")}
  </div>
  <div class="duas">
    <div class="card"><div class="card-cab"><h3>Vídeos recentes</h3><span class="lnk" onclick="ir('prontos')">Ver todos</span></div>
      ${recentes.length ? recentes.map(v => `
        <div class="linha" onclick="abrirVideo(${js(v.rel)})" style="cursor:pointer">
          <img class="mini" loading="lazy" src="${thumb(v.rel, 1.2, 120)}">
          <div class="meio"><b>${esc((v.legenda || "").split("|")[0].trim() || nomeBonito(v.nome))}</b><small>${v.pasta ? `<span class="chip">${esc(v.pasta)}</span>` : ""}${esc(nomeBonito(v.nome))}</small></div>
          ${v.marca ? `<span class="etiq ${v.marca}">${v.marca === "bom" ? "Aprovado" : "Reprovado"}</span>` : ""}
          <span class="quando">${ha(v.criado)}</span>
          <button class="btn peq" onclick="event.stopPropagation();abrirVideo(${js(v.rel)})">${ic("play")}Abrir</button>
        </div>`).join("") : `<div class="vazio">${ic("filme")}Nenhum vídeo ainda.</div>`}
    </div>
    <div class="card"><div class="card-cab"><h3>Atividade recente</h3></div>
      <div id="ativ">${atividadeHtml()}</div>
    </div>
  </div>`;
};
// "27_060_3mil_mariatestefidel_2026..." -> "#27 · 3mil · mariatestefidel"
function nomeBonito(n) {
  const m = String(n || "").match(/^(\d+)_\d+_([^_]+)_([^_]+)_/);
  return m ? `#${m[1]} · ${m[2]} · @${m[3]}` : String(n || "").replace(/_/g, " ");
}
// cards de números no topo das abas (mesmo padrão da aba Contas): [cor, ícone, valor, rótulo, detalhe]
const kpis = l => `<div class="it-kpis">${l.filter(Boolean).map(([cls, i, b, t, sub, onclick]) => `<div class="it-kpi ${cls} ${onclick ? "clica" : ""}" ${onclick ? `onclick="${onclick}"` : ""}><div class="it-kpi-i">${ic(i)}</div><div><b>${b}</b><span>${t}</span>${sub ? `<small>${sub}</small>` : ""}</div></div>`).join("")}</div>`;
const stat = (i, n, t, azul) => `<div class="card stat"><div class="ic ${azul ? "azul" : ""}">${ic(i)}</div><div><b>${n}</b><small>${t}</small></div></div>`;
const rapida = (i, t, s, r) => `<div class="card rapida" onclick="ir('${r}')"><div class="ic">${ic(i)}</div><div><b>${t}</b><small>${s}</small></div></div>`;
function atividadeHtml() {
  const a = S.estado.atividade;
  if (!a.length) return `<div class="vazio">Nada por aqui ainda.</div>`;
  return a.slice(0, 14).map(x => `<div class="ativ ${x.tipo}"><span class="ic">${ic(x.tipo === "ok" ? "ok" : x.tipo === "erro" ? "alerta" : "info")}</span><span>${esc(x.msg)}</span><time>${ha(x.t)}</time></div>`).join("");
}

// ----- criar (um vídeo) -----
TELAS.criar = async (so) => {
  if (!so) await carregar("capas", "conversas", "musicas", "legendas");
  if (!C.estilos) C.estilos = [...S.estado.config.estilos];
  const capas = S.capas.filter(c => c.ativa);
  const convs = filtra(S.conversas, c => c.chave + c.pasta);
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Criar vídeo</h1><p>Escolha uma capa e uma ou mais conversas. A prévia mostra como fica a abertura.</p></div></div>
  <div class="passos">
    <div>
      ${passo(1, "Capa", "foto da intro (zoom in/out de 3 s)", `<div class="grade peq">${capas.map(c => cardCapa(c, C.capa === c.rel, `escolherCapa(${js(c.rel)})`)).join("")}</div>`)}
      ${passo(2, "Conversas", C.conversas.length ? `${C.conversas.length} escolhida(s) · clique de novo para tirar` : "clique em uma ou várias · passe o mouse para ver", `
        <div class="filtros">${chipsConversa()}</div>
        <div class="grade peq">${convs.filter(filtroConv).map(c => cardConversa(c, C.conversas.includes(c.rel), `escolherConversa(${js(c.rel)})`)).join("")}</div>`)}
      ${passo(3, C.conversas.length > 1 ? "Legendas" : "Legenda", C.conversas.length > 1 ? "uma para cada vídeo · clique na conversa para editar a dela" : "até 3 linhas, com emoji", `
        ${C.conversas.length > 1 ? `<div class="filtros">${C.conversas.map(r => { const c = S.conversas.find(x => x.rel === r); return `<span class="chip ${r === C.conversa ? "on" : ""}" onclick="focarConversa(${js(r)})">${esc(c?.chave || nomeArq(r))}${(C.legs[r] || "").trim() ? "" : ` <span class="falta">sem legenda</span>`}</span>`; }).join("")}</div>` : ""}
        <textarea class="inp" id="legC" placeholder="Testei a fidelidade ✨&#10;Do namorado da minha prima&#10;(olha no que deu) 👀">${esc(C.legenda)}</textarea>
        <div class="faixa" style="margin-top:8px"><button class="btn peq" onclick="sugerir()">${ic("embaralhar")}Sugerir outra</button>
        <span class="dica">Clique numa sugestão para usar. Sugestões da conversa escolhida aparecem primeiro.</span></div>
        <div class="sugs" id="sugs">${sugestoes(C.conversa)}</div>`)}
      ${passo(4, "Música", "", musicaForm(C, "C"))}
    </div>
    <div class="lado-fixo">
      <div class="card"><div class="card-cab"><h3>Prévia da intro</h3></div>
        <div class="previa"><div class="fone"><img id="previaImg" style="display:none"><div class="carreg" id="previaTxt">Escolha uma capa</div></div></div>
        <div class="resumo">
          <div class="r"><span>Capa</span><b>${esc(S.capas.find(c => c.rel === C.capa)?.nome || "—")}</b></div>
          <div class="r"><span>${C.conversas.length > 1 ? "Conversas" : "Conversa"}</span><b>${esc(C.conversas.map(r => S.conversas.find(c => c.rel === r)?.chave || nomeArq(r)).join(", ") || "—")}</b></div>
          <div class="r"><span>Música</span><b id="resMus">${esc(resumoMusica(C))}</b></div>
          <div class="r"><span>Salva em</span><b>${esc(S.estado.perfil.prontos)}/${esc(S.capas.find(c => c.rel === C.capa)?.nome || "…")}</b></div>
          <button class="btn pri" style="width:100%;margin-top:14px;height:42px" onclick="gerarUm()" ${C.capa && C.conversas.length ? "" : "disabled"}>${ic("play")}${C.conversas.length > 1 ? `Montar ${C.conversas.length} vídeos` : "Montar vídeo"}</button>
        </div>
      </div>
    </div>
  </div>`;
  $("#legC").oninput = e => { C.legenda = e.target.value; previa(); };
  ligarHover();
  previa();
};
const passo = (n, t, s, corpo) => `<div class="card passo"><div class="card-cab"><span class="num">${n}</span><h3>${t}</h3><small>${s}</small></div><div class="corpo">${corpo}</div></div>`;
function cardCapa(c, sel, clique) {
  return `<div class="item ${sel ? "sel" : ""}" onclick="${clique}"><div class="tela"><img loading="lazy" src="${thumb(c.rel, 0, 260)}"></div>
    <div class="canto"><span class="check">${ic("check")}</span></div><div class="rod"><b>${esc(c.nome)}</b><small>${esc(c.pasta)}</small></div></div>`;
}
let filtroC = "ativas";
const filtroConv = c => filtroC === "todas" || (filtroC === "ativas" ? c.ativa : c.pasta.startsWith(filtroC));
function chipsConversa() {
  const n = f => S.conversas.filter(c => f === "todas" || (f === "ativas" ? c.ativa : c.pasta.startsWith(f))).length;
  return [["ativas", "Ativas"], ["todas", "Todas"], ["1 - ", "Flavinha"], ["2 - ", "Outros perfis"]]
    .map(([k, t]) => `<span class="chip ${filtroC === k ? "on" : ""}" onclick="filtroC='${k}';redesenhar()">${t}<span class="n">${n(k)}</span></span>`).join("");
}
function cardConversa(c, sel, clique) {
  return `<div class="item ${sel ? "sel" : ""} ${c.ativa ? "" : "apagado"}" onclick="${clique}" data-video="${esc(c.rel)}">
    <div class="tela"><img loading="lazy" src="${thumb(c.rel, 3, 260)}"></div>
    <div class="canto"><span class="check">${ic("check")}</span></div>
    <span class="dur">${durTxt(c.dur)}</span>
    <div class="rod"><b>${esc(c.chave)}</b><small>${c.legendas} legenda(s) · ${esc(c.pasta.replace(/^\d - /, ""))}</small></div></div>`;
}
function ligarHover() {
  document.querySelectorAll("[data-video]").forEach(el => {
    let v;
    el.onmouseenter = () => { v = document.createElement("video"); v.muted = true; v.autoplay = true; v.loop = true; v.src = media(el.dataset.video); el.querySelector(".tela").appendChild(v); };
    el.onmouseleave = () => { v?.remove(); v = null; };
  });
}
function sugestoes(conv) {
  const k = S.conversas.find(c => c.rel === conv)?.chave;
  const lista = [...(S.legendas[k] || []), ...(S.legendas._geral || [])];
  return lista.map(l => `<button class="sug" onclick="usarLeg(this)" data-l="${esc(l)}">${esc(l.split("|").join(" / "))}</button>`).join("") || `<div class="dica">Sem sugestões ainda. Cadastre na tela Legendas.</div>`;
}
function usarLeg(b) { C.legenda = linhasLeg(b.dataset.l); $("#legC").value = C.legenda; previa(); }
function sugerir() {
  const k = S.conversas.find(c => c.rel === C.conversa)?.chave;
  const lista = [...(S.legendas[k] || []), ...(S.legendas._geral || [])];
  if (!lista.length) return aviso("Sem legendas cadastradas.");
  const atual = C.legenda.split("\n").join("|");
  const op = lista.filter(l => l !== atual);
  C.legenda = linhasLeg(op[Math.floor(Math.random() * op.length)] || lista[0]);
  $("#legC").value = C.legenda; previa();
}
function escolherCapa(r) { C.capa = r; redesenhar(); }
function addConversa(r) {
  if (!C.conversas.includes(r)) C.conversas.push(r);
  C.conversa = r;
  const k = S.conversas.find(c => c.rel === r)?.chave;
  if (C.legs[r] === undefined) {
    // primeira legenda da conversa; se a tela tinha uma legenda digitada antes de escolher, aproveita
    if (C.legs._ && C.conversas.length === 1) { C.legs[r] = C.legs._; delete C.legs._; }
    else C.legs[r] = S.legendas[k]?.length ? linhasLeg(S.legendas[k][0]) : "";
  }
}
function escolherConversa(r) {
  if (C.conversas.includes(r)) {
    C.conversas = C.conversas.filter(x => x !== r);
    if (C.conversa === r) C.conversa = C.conversas[C.conversas.length - 1] || null;
  } else addConversa(r);
  redesenhar();
}
function focarConversa(r) { C.conversa = r; redesenhar(); }
let tPrev, urlPrev;
function previa() {
  clearTimeout(tPrev);
  if (!C.capa) return;
  tPrev = setTimeout(async () => {
    $("#previaTxt").textContent = "Gerando prévia…";
    let blob; try { blob = await apiBlob("/api/previa", { capa: C.capa, legenda: C.legenda }); } catch { if ($("#previaTxt")) $("#previaTxt").textContent = "Não deu para gerar a prévia agora."; return; }
    if (urlPrev) URL.revokeObjectURL(urlPrev);
    urlPrev = URL.createObjectURL(blob);
    const img = $("#previaImg"); if (!img) return;
    img.src = urlPrev; img.style.display = "block"; $("#previaTxt").textContent = "";
  }, 350);
}

// formulário de música (usado em criar, lote e refazer)
function musicaForm(o, nome) {
  const modos = [["aleatoria", "Aleatória"], ["original", "Original da conversa"], ["arquivo", "Da pasta"], ["nome", "Pelo nome"]];
  const estilos = ["funk", "sertanejo", "outro"];
  return `<div class="seg">${modos.map(([k, t]) => `<button class="${o.musica_modo === k ? "on" : ""}" onclick="${nome}.musica_modo='${k}';${nome}.musica='';redesenhar()">${t}</button>`).join("")}</div>
  <div style="margin-top:12px">
  ${o.musica_modo === "aleatoria" ? `<div class="faixa">${estilos.map(e => `<span class="chip ${o.estilos.includes(e) ? "on" : ""}" onclick="alternaEstilo(${nome},'${e}')">${e}</span>`).join("")}
     <span class="dica">Sorteia entre as músicas ativas desses estilos (${S.musicas.filter(m => m.ativa && o.estilos.includes(m.estilo)).length}).</span></div>` : ""}
  ${o.musica_modo === "original" ? `<div class="dica">Usa a mesma música do vídeo original, no mesmo ponto da conversa.</div>` : ""}
  ${o.musica_modo === "arquivo" ? `<select class="inp" onchange="${nome}.musica=this.value;atualizaRes()"><option value="">Escolha…</option>${S.musicas.map(m => `<option value="${esc(m.rel)}" ${o.musica === m.rel ? "selected" : ""}>${esc(m.nome)} · ${m.estilo}</option>`).join("")}</select>` : ""}
  ${o.musica_modo === "nome" ? `<input class="inp" placeholder="Ex.: MC Ryan SP Tubarão Te Amo" value="${esc(o.musica)}" oninput="${nome}.musica=this.value;atualizaRes()"><div class="dica">Baixa do YouTube na hora de montar e guarda na pasta Músicas.</div>` : ""}
  </div>`;
}
function alternaEstilo(o, e) { o.estilos = o.estilos.includes(e) ? o.estilos.filter(x => x !== e) : [...o.estilos, e]; redesenhar(); }
function resumoMusica(o) {
  if (o.musica_modo === "aleatoria") return "Aleatória · " + (o.estilos.join(", ") || "todas");
  if (o.musica_modo === "original") return "Original da conversa";
  if (o.musica_modo === "arquivo") return S.musicas.find(m => m.rel === o.musica)?.nome || "—";
  return o.musica || "—";
}
function atualizaRes() { const r = $("#resMus"); if (r) r.textContent = resumoMusica(S.rota === "lote" ? L : C); }
function corpoMusica(o) { return { musica_modo: o.musica_modo, musica: o.musica, estilos: o.estilos }; }
async function gerarUm() {
  const n = C.conversas.length;
  const sem = C.conversas.filter(r => !(C.legs[r] || "").trim()).map(r => S.conversas.find(c => c.rel === r)?.chave || nomeArq(r));
  if (sem.length && !await dialogo({ titulo: n > 1 ? `${sem.length} vídeo(s) sem legenda` : "Montar sem legenda?",
    texto: n > 1 ? `As conversas ${sem.join(", ")} estão sem legenda e a intro delas vai sair só com a foto.` : "A intro vai sair só com a foto, sem texto.", ok: "Montar assim" })) return;
  // um pedido por conversa, cada um com a legenda dela
  let ok = 0;
  for (const conv of C.conversas) {
    if (await tentar(() => api("/api/gerar", { capas: [C.capa], conversas: [conv], legenda_modo: "fixa", legenda: C.legs[conv] || "", ...corpoMusica(C) }))) ok++;
  }
  if (!ok) return;
  aviso(ok > 1 ? `${ok} vídeos na fila. Acompanhe em Fila.` : "Vídeo na fila. Acompanhe em Fila.", "ok");
  C.conversas = []; C.conversa = null; C.legs = {}; redesenhar(); atualizar();
}

// ----- lote -----
TELAS.lote = async (so) => {
  if (!so) await carregar("capas", "conversas", "musicas", "legendas");
  if (!L.estilos) L.estilos = [...S.estado.config.estilos];
  const capas = S.capas.filter(c => c.ativa);
  const convs = filtra(S.conversas, c => c.chave).filter(filtroConv);
  const total = L.capas.size * L.conversas.size;
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Criar em lote</h1><p>Várias capas × várias conversas de uma vez. Cada combinação vira um vídeo.</p></div></div>
  <div class="passos">
    <div>
      ${passo(1, "Capas", `${L.capas.size} escolhida(s)`, `<div class="faixa" style="margin-bottom:10px"><button class="btn peq" onclick="${capas.map(c => `L.capas.add(${js(c.rel)})`).join(";")};redesenhar()">Marcar todas</button><button class="btn peq fant" onclick="L.capas.clear();redesenhar()">Limpar</button></div>
        <div class="grade peq">${capas.map(c => cardCapa(c, L.capas.has(c.rel), `alterna(L.capas,${js(c.rel)})`)).join("")}</div>`)}
      ${passo(2, "Conversas", `${L.conversas.size} escolhida(s)`, `
        <div class="filtros">${chipsConversa()}<span style="flex:1"></span><button class="btn peq" onclick="${convs.map(c => `L.conversas.add(${js(c.rel)})`).join(";")};redesenhar()">Marcar as visíveis</button><button class="btn peq fant" onclick="L.conversas.clear();redesenhar()">Limpar</button></div>
        <div class="grade peq">${convs.map(c => cardConversa(c, L.conversas.has(c.rel), `alterna(L.conversas,${js(c.rel)})`)).join("")}</div>`)}
      ${passo(3, "Legendas", "", `<div class="seg"><button class="${L.legenda_modo === "auto" ? "on" : ""}" onclick="L.legenda_modo='auto';redesenhar()">Automáticas</button><button class="${L.legenda_modo === "fixa" ? "on" : ""}" onclick="L.legenda_modo='fixa';redesenhar()">A mesma para todos</button></div>
        ${L.legenda_modo === "auto" ? `<div class="dica">Cada conversa usa as legendas cadastradas para ela (uma diferente por capa). Sem legenda cadastrada, usa as gerais.</div>` :
          `<textarea class="inp" style="margin-top:12px" oninput="L.legenda=this.value">${esc(L.legenda)}</textarea>`}`)}
      ${passo(4, "Música", "", musicaForm(L, "L"))}
    </div>
    <div class="lado-fixo"><div class="card"><div class="card-cab"><h3>Resumo</h3></div>
      <div class="resumo">
        <div class="r"><span>Capas</span><b>${L.capas.size}</b></div>
        <div class="r"><span>Conversas</span><b>${L.conversas.size}</b></div>
        <div class="r"><span>Legendas</span><b>${L.legenda_modo === "auto" ? "Automáticas" : "Uma só"}</b></div>
        <div class="r"><span>Música</span><b id="resMus">${esc(resumoMusica(L))}</b></div>
        <div class="r"><span>Ao mesmo tempo</span><b>${S.estado.config.paralelo}</b></div>
        <button class="btn pri" style="width:100%;margin-top:14px;height:42px" onclick="gerarLote()" ${total ? "" : "disabled"}>${ic("camadas")}Montar ${total} vídeo(s)</button>
        <div class="dica">Cada vídeo leva uns 20 a 40 segundos.</div>
      </div></div></div>
  </div>`;
  ligarHover();
};
function alterna(set, r) { set.has(r) ? set.delete(r) : set.add(r); redesenhar(); }
async function gerarLote() {
  const ordem = r => S.conversas.findIndex(c => c.rel === r);
  const r = await tentar(() => api("/api/gerar", { capas: [...L.capas], conversas: [...L.conversas].sort((a, b) => ordem(a) - ordem(b)), legenda_modo: L.legenda_modo, legenda: L.legenda, ...corpoMusica(L) }));
  if (r) { aviso(`${r.n} vídeo(s) na fila.`, "ok"); atualizar(); ir("fila"); }
}

// ----- fila -----
TELAS.fila = async () => {
  const f = [...S.estado.fila].reverse();
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Fila</h1><p>Vídeos sendo montados agora e os que estão esperando a vez.</p></div>
    <div class="acoes"><button class="btn" onclick="tentar(()=>api('/api/fila/limpar',{})).then(atualizar)">${ic("check")}Limpar concluídos</button></div></div>
  ${kpis([["amar", "relogio", f.filter(t => t.status === "rodando").length, "montando agora"], ["azul", "fila", f.filter(t => t.status === "fila").length, "esperando a vez"],
    ["bom", "ok", f.filter(t => t.status === "ok").length, "prontos", "nesta sessão"], ["ruim", "alerta", f.filter(t => t.status === "erro").length, "com erro"]])}
  <div class="card">${f.length ? `<table><tr><th>Trabalho</th><th>Situação</th><th>Etapa</th><th>Progresso</th><th></th></tr>
    ${f.map(t => `<tr><td><b>${esc(t.titulo)}</b>${t.legenda ? `<div class="dica" style="margin:2px 0 0">${esc(t.legenda.split("|").join(" / "))}</div>` : ""}${t.erro ? `<div class="dica" style="color:#fca5a5">${esc(t.erro)}</div>` : ""}</td>
      <td><span class="st ${t.status}">${{ fila: "Na fila", rodando: "Montando", ok: "Pronto", erro: "Erro", cancelado: "Cancelado" }[t.status]}</span></td>
      <td class="dica">${esc(t.etapa)}</td><td><div class="barra"><i style="width:${t.progresso}%"></i></div></td>
      <td style="text-align:right">${t.status === "ok" && t.saida_rel ? `<button class="btn peq" onclick="abrirVideo(${js(t.saida_rel)})">${ic("play")}Ver</button>` : ""}
        ${["fila", "rodando"].includes(t.status) ? `<button class="btn peq perigo" onclick="tentar(()=>api('/api/fila/cancelar',{id:${t.id}})).then(atualizar)">${ic("x")}Cancelar</button>` : ""}</td></tr>`).join("")}</table>`
    : `<div class="vazio">${ic("fila")}Nada na fila. Crie um vídeo ou um lote.</div>`}</div>`;
};

// ----- vídeos prontos -----
let filtroP = "", marcaP = "", legLote = "nova", ordemP = false;
const SEL = new Set();
TELAS.prontos = async (so) => {
  if (!so) await carregar("videos", "musicas", "capas", "conversas");
  const pastas = [...new Set(S.videos.map(v => v.pasta))].sort();
  const job = trabalhosVideo(), recente = v => v.refeito && Date.now() / 1000 - v.refeito < 86400;
  const nRefazendo = S.videos.filter(v => job[v.rel]).length, nRefeitos = S.videos.filter(recente).length;
  if (marcaP === "refazendo" && !nRefazendo) marcaP = nRefeitos ? "refeito" : "";
  const passa = v => !marcaP || (marcaP === "sem" ? !v.marca : marcaP === "refazendo" ? job[v.rel] : marcaP === "refeito" ? recente(v) : v.marca === marcaP);
  let vs = S.videos.filter(v => (!filtroP || v.pasta === (filtroP === "__soltos" ? "" : filtroP)) && passa(v));
  if (marcaP === "refeito") vs = [...vs].sort((a, b) => b.refeito - a.refeito);
  vs = filtra(vs, v => v.nome + v.pasta + v.legenda + v.musica);
  const temOrdem = S.videos.some(v => v.ordem);
  if (!temOrdem) ordemP = false;
  if (ordemP) vs = [...vs].sort((a, b) => (a.ordem || 1e9) - (b.ordem || 1e9));
  S.listaAtual = vs.map(v => v.rel);
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Vídeos prontos</h1><p>Tudo que já foi montado nesta conta. Aprove, reprove ou refaça antes de agendar.</p></div>
    <div class="acoes"><button class="btn pri" onclick="embaralhar()" title="Monta a melhor ordem para postar">${ic("embaralhar")}Embaralhar para postar</button>
      <button class="btn" onclick="tentar(()=>api('/api/abrir',{rel:S.estado.perfil.prontos}))">${ic("abrir")}Abrir pasta</button></div></div>
  ${kpis([
    ["azul", "filme", S.videos.length, "vídeos prontos", `${pastas.length} pasta(s)`],
    ["bom", "estrela", S.videos.filter(v => v.marca === "bom").length, "aprovados", "marcados como bons"],
    ["ruim", "x", S.videos.filter(v => v.marca === "ruim").length, "reprovados", "ficam fora do agendamento"],
    ["roxo", "embaralhar", S.videos.filter(v => v.ordem).length, "na ordem de postagem", temOrdem ? "embaralhados" : "ainda não embaralhou"]])}
  <div class="filtros">
    <span class="chip ${!filtroP ? "on" : ""}" onclick="filtroP='';redesenhar()">Todas<span class="n">${S.videos.length}</span></span>
    ${pastas.map(p => `<span class="chip ${filtroP === (p || "__soltos") ? "on" : ""}" onclick="filtroP=${js(p || "__soltos")};redesenhar()">${esc(p || "Soltos")}<span class="n">${S.videos.filter(v => v.pasta === p).length}</span></span>`).join("")}
  </div>
  <div class="filtros">
    <span class="rot">Mostrar</span>
    ${temOrdem ? `<span class="chip ${ordemP ? "on" : ""}" onclick="ordemP=!ordemP;redesenhar()">${ic("embaralhar")}Ordem de postar</span>` : ""}
    ${nRefazendo ? `<span class="chip ${marcaP === "refazendo" ? "on" : ""}" onclick="marcaP='refazendo';redesenhar()">${ic("refazer")}Refazendo<span class="n">${nRefazendo}</span></span>` : ""}
    ${nRefeitos ? `<span class="chip ${marcaP === "refeito" ? "on" : ""}" onclick="marcaP='refeito';redesenhar()">${ic("check")}Refeitos (24 h)<span class="n">${nRefeitos}</span></span>` : ""}
    ${[["", "Qualquer"], ["bom", "Aprovados"], ["ruim", "Reprovados"], ["sem", "Sem marca"]].map(([k, t]) => `<span class="chip ${marcaP === k ? "on" : ""}" onclick="marcaP='${k}';redesenhar()">${t}</span>`).join("")}
  </div>
  ${faixaTrabalho(job)}
  <div class="barra-sel ${SEL.size ? "on" : ""}">
    <span class="sel-n">${SEL.size ? `<b>${SEL.size}</b> selecionado(s)` : "Clique no círculo dos vídeos para selecionar"}</span>
    <button class="btn peq" onclick="selTodos()">${ic("check")}Selecionar ${vs.length} desta tela</button>
    ${SEL.size ? `<button class="btn peq fant" onclick="SEL.clear();redesenhar()">${ic("x")}Limpar</button>` : ""}
    <span style="flex:1"></span>
    ${SEL.size ? `<button class="btn perigo" onclick="apagarSel()">${ic("lixo")}Apagar ${SEL.size}</button>
    <button class="btn" onclick="postar([...SEL],true)">${ic("ok")}Já postei ${SEL.size}</button>
    <button class="btn pri" onclick="separar([...SEL],true).then(()=>ir('separar'))">${ic("baixar")}Mudar ${SEL.size} para Para postar</button>` : ""}
  </div>
  <div class="grade">${vs.map(v => `
    <div class="item ${SEL.has(v.rel) ? "sel" : ""} ${job[v.rel] ? "trabalhando" : ""}" onclick="abrirVideo(${js(v.rel)})"><div class="tela"><img loading="lazy" src="${thumb(v.rel, 1.2, 320, v.criado)}">
      ${job[v.rel] ? `<div class="faixa-job"><span>${job[v.rel].status === "fila" ? "Na fila para refazer" : `${esc(job[v.rel].etapa)} · ${job[v.rel].progresso}%`}</span><i style="width:${job[v.rel].progresso}%"></i></div>` : ""}</div>
      <span class="marcador" title="Selecionar" onclick="event.stopPropagation();selUm(${js(v.rel)})">${ic("check")}</span>
      <span class="apagar-card" title="Apagar este vídeo" onclick="event.stopPropagation();removerVideo(${js(v.rel)})">${ic("lixo")}</span>
      ${ordemP && v.ordem ? `<span class="num-ordem">#${v.ordem}</span>` : ""}
      <div class="canto">${v.separado ? `<span class="etiq bom">Para postar</span>` : ""}${recente(v) && !job[v.rel] ? `<span class="etiq azul">Refeito ${horaTxt(v.refeito)}</span>` : ""}${v.marca ? `<span class="etiq ${v.marca}">${v.marca === "bom" ? "Aprovado" : "Reprovado"}</span>` : ""}</div>
      <span class="dur">${durTxt(v.dur)}</span>
      <div class="rod"><b>${esc(v.nome)}</b><small>${esc(v.pasta || "soltos")} · ${esc(nomeArq(v.musica || "") || "—")}</small></div></div>`).join("") || `<div class="vazio">${ic("filme")}Nenhum vídeo com esse filtro.</div>`}</div>`;
};

async function embaralhar() {
  const tinha = S.videos.some(v => v.ordem);
  if (tinha && !await dialogo({ titulo: "Embaralhar de novo?", texto: "A ordem de postar atual será trocada por uma nova.", ok: "Embaralhar" })) return;
  const r = await tentar(() => api("/api/videos/embaralhar", {}));
  if (!r) return;
  aviso(`Ordem de postar pronta: ${r.n} vídeo(s). Reprovados ficaram de fora.`, "ok");
  ordemP = true; filtroP = ""; marcaP = ""; await carregar("videos"); redesenhar();
}
async function apagarSel() {
  const n = SEL.size;
  if (!await dialogo({ titulo: `Apagar ${n} vídeo(s)?`, texto: "Eles saem dos prontos e vão para _arquivo/descartados/prontos (dá para recuperar).", ok: `Apagar ${n}`, perigo: true })) return;
  const r = await tentar(() => api("/api/videos/remover_lote", { rels: [...SEL] }));
  if (!r) return;
  aviso(`${r.n} vídeo(s) apagado(s).`, "ok");
  SEL.clear(); await carregar("videos"); redesenhar(); atualizar();
}
function selUm(r) { SEL.has(r) ? SEL.delete(r) : SEL.add(r); redesenhar(); }
function selTodos() { (S.listaAtual || []).forEach(r => SEL.add(r)); redesenhar(); }
async function refazerSel() {
  const n = SEL.size;
  if (!await dialogo({ titulo: `Refazer ${n} vídeo(s) no formato novo?`, ok: `Refazer ${n}`,
    texto: `Com o gancho final${legLote === "nova" ? " e uma legenda nova do banco" : ", mantendo a legenda atual"}. Capa, conversa e música continuam as mesmas. O vídeo novo substitui o atual no mesmo lugar e a marca de aprovado/reprovado é zerada. Eles vão para a aba Para postar.` })) return;
  const r = await tentar(() => api("/api/videos/refazer_lote", { rels: [...SEL], legenda: legLote }));
  if (!r) return;
  aviso(`${r.n} vídeo(s) na fila para refazer. Eles ficam marcados aqui e eu aviso quando terminar.` + (r.pulados.length ? ` Pulados: ${r.pulados.join(", ")}` : ""), "ok", 6000);
  SEL.clear(); marcaP = ""; await atualizar(); ir("separar");
}
async function abrirVideo(r) {
  if (!S.videos.length || !S.videos.find(v => v.rel === r)) await carregar("videos");
  if (!S.musicas.length) await carregar("musicas");
  const v = S.videos.find(x => x.rel === r);
  if (!v) return aviso("Vídeo não encontrado.", "erro");
  const R = { musica_modo: v.musica === "original" ? "original" : "arquivo", musica: v.musica === "original" ? "" : v.musica, estilos: [...S.estado.config.estilos] };
  window.R = R;
  const lista = S.listaAtual || [];
  const i = lista.indexOf(r);
  modal(`<div class="modal">
    <video muted src="${media(v.rel)}?v=${Math.round(v.criado)}" controls autoplay></video>
    <div class="info">
      <div class="faixa"><h2 style="flex:1">${esc(v.nome)}</h2>
        ${i > 0 ? `<button class="btn peq fant" onclick="abrirVideo(${js(lista[i - 1])})">${ic("esq")}</button>` : ""}
        ${i >= 0 && i < lista.length - 1 ? `<button class="btn peq fant" onclick="abrirVideo(${js(lista[i + 1])})">${ic("seta")}</button>` : ""}
        <button class="btn peq fant" onclick="fecharModal()">${ic("x")}</button></div>
      <div class="dica" style="margin:0">${esc(v.pasta || "soltos")} · ${durTxt(v.dur)} · ${v.mb} MB</div>
      <div class="dupla">
        <button class="btn bom ${v.marca === "bom" ? "on" : ""}" onclick="marcar(${js(v.rel)},'bom')">${ic("estrela")}Aprovar</button>
        <button class="btn ruim ${v.marca === "ruim" ? "on" : ""}" onclick="marcar(${js(v.rel)},'ruim')">${ic("x")}Reprovar</button>
      </div>
      <label class="campo"><span>Nota</span><input class="inp" value="${esc(v.nota)}" placeholder="Ex.: trocar música" onchange="api('/api/videos/marcar',{rel:${js(v.rel)},nota:this.value});S.videos.find(x=>x.rel===${js(v.rel)}).nota=this.value"></label>
      ${v.capa ? `
      <div class="card" style="padding:12px">
        <div class="dica" style="margin:0 0 8px">Montado com: <b>${esc(S.capas.find(c => c.rel === v.capa)?.nome || nomeArq(v.capa))}</b> + conversa <b>${esc(S.conversas.find(c => c.rel === v.conversa)?.chave || nomeArq(v.conversa))}</b></div>
        <label class="campo"><span>Legenda</span><textarea class="inp" id="refLeg">${esc(linhasLeg(v.legenda))}</textarea></label>
        <label class="campo"><span>Música</span><div id="refMus">${musicaRef(R)}</div></label>
        <button class="btn pri" style="width:100%" onclick="refazer(${js(v.rel)})">${ic("refazer")}Refazer com essas mudanças</button>
      </div>` : `<div class="dica">Esse vídeo foi feito fora do app, então não dá para refazer daqui.</div>`}
      <label class="campo"><span>Legenda do post</span><textarea class="inp" id="postTxt" style="min-height:110px">${esc(textoPost(v))}</textarea></label>
      <button class="btn" onclick="navigator.clipboard.writeText($('#postTxt').value);aviso('Legenda copiada.','ok')">${ic("check")}Copiar legenda do post</button>
      <div class="dupla">
        <button class="btn" onclick="tentar(()=>api('/api/abrir',{rel:${js(v.rel)}}))">${ic("abrir")}Mostrar na pasta</button>
        <button class="btn perigo" onclick="removerVideo(${js(v.rel)})">${ic("lixo")}Remover</button>
      </div>
      ${v.postado ? `<button class="btn" onclick="postar([${js(v.rel)}],false)">${ic("refazer")}Voltar para os prontos</button>`
        : `<div class="dupla"><button class="btn" onclick="separar([${js(v.rel)}],${!v.separado})">${ic("baixar")}${v.separado ? "Tirar de Para postar" : "Separar para postar"}</button>
           <button class="btn pri" onclick="postar([${js(v.rel)}],true)">${ic("ok")}Já postei este</button></div>`}
    </div></div>`);
}
function textoPost(v) {
  const c = S.estado.config, g = (v.legenda || "").split("|").join(" ");
  const corpo = (c.post_texto || "").replace(/\{gancho\}/g, g);
  return [corpo, c.post_hashtags || ""].filter(x => x.trim()).join("\n\n");
}
function musicaRef(R) {
  return `<select class="inp" onchange="R.musica=this.value==='original'?'':this.value;R.musica_modo=this.value==='original'?'original':'arquivo'">
    <option value="original" ${R.musica_modo === "original" ? "selected" : ""}>Original da conversa</option>
    ${["funk", "sertanejo", "outro"].map(e => `<optgroup label="${e}">${S.musicas.filter(m => m.estilo === e).map(m => `<option value="${esc(m.rel)}" ${R.musica === m.rel ? "selected" : ""}>${esc(m.nome)}</option>`).join("")}</optgroup>`).join("")}
  </select>`;
}
async function marcar(r, m) {
  const v = S.videos.find(x => x.rel === r);
  v.marca = v.marca === m ? "" : m;
  await api("/api/videos/marcar", { rel: r, marca: v.marca });
  document.querySelector(".btn.bom")?.classList.toggle("on", v.marca === "bom");
  document.querySelector(".btn.ruim")?.classList.toggle("on", v.marca === "ruim");
  atualizar();
}
async function refazer(r) {
  const R = window.R;
  const ok = await tentar(() => api("/api/videos/refazer", { rel: r, legenda: $("#refLeg").value, musica: R.musica_modo === "original" ? "original" : R.musica }), "Refazendo. O vídeo novo substitui este quando ficar pronto.");
  if (ok) { fecharModal(); atualizar(); }
}
async function removerVideo(r) {
  if (!await dialogo({ titulo: "Apagar este vídeo?", texto: `${nomeArq(r)} sai dos prontos e vai para _arquivo/descartados/prontos (dá para recuperar).`, ok: "Apagar", perigo: true })) return;
  if (!await tentar(() => api("/api/videos/remover", { rel: r }), "Vídeo removido.")) return;
  fecharModal(); SEL.delete(r); S.videos = S.videos.filter(v => v.rel !== r); atualizar(); if (S.rota === "prontos") redesenhar();
}

// trabalhos de video em andamento, por video de saida
function trabalhosVideo() {
  const m = {};
  for (const t of S.estado?.fila || []) if (t.saida_rel && ["fila", "rodando"].includes(t.status)) m[t.saida_rel] = t;
  return m;
}
const horaTxt = t => new Date(t * 1000).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
function faixaTrabalho(job) {
  const ts = Object.values(job); if (!ts.length) return "";
  const rod = ts.filter(t => t.status === "rodando").length;
  const pc = Math.round(ts.reduce((s, t) => s + t.progresso, 0) / ts.length);
  return `<div class="faixa-trab">${ic("refazer", "gira")}<b>Refazendo ${ts.length} vídeo(s)</b><span>${rod} montando agora · ${ts.length - rod} esperando</span>
    <div class="barra"><i style="width:${pc}%"></i></div><a onclick="ir('fila')">Ver fila</a></div>`;
}

// ----- para postar (separados) -----
async function separar(rels, sim) {
  const r = await tentar(() => api("/api/separados/marcar", { rels, separado: sim }));
  if (!r) return;
  aviso(sim ? `${r.n} vídeo(s) separado(s) em Para postar.` : `${r.n} vídeo(s) tirado(s) de Para postar.`, "ok");
  rels.forEach(x => SEL.delete(x)); fecharModal();
  await TELAS[S.rota](); atualizar();
}
TELAS.separar = async (so) => {
  if (!so) await carregar("videos", "capas", "conversas", "musicas");
  const job = trabalhosVideo();
  let vs = S.videos.filter(v => v.separado).sort((a, b) => (a.ordem || 1e9) - (b.ordem || 1e9) || a.separado - b.separado);
  vs = filtra(vs, v => v.nome + v.pasta + v.legenda);
  S.listaAtual = vs.map(v => v.rel);
  const conta = S.estado.perfil.nome, pasta = `Para postar/${conta}`;
  const esperando = vs.filter(v => job[v.rel]).length;
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Para postar · ${esc(conta)}</h1><p>Jeito manual antigo: separa os vídeos numa pasta para postar na mão. Para agendar, use a aba Agendar.</p></div>
    <div class="acoes">
      <button class="btn pri" ${!vs.length || esperando ? "disabled" : ""} onclick="atualizarPasta()" title="${esperando ? "Espere terminar de refazer" : ""}">${ic("refazer")}Atualizar pasta</button>
      <button class="btn" onclick="abrirPastaPostar()">${ic("abrir")}Abrir pasta</button>
      ${vs.length ? `<button class="btn" onclick="jaPosteiTodos()">${ic("ok")}Já postei todos</button>` : ""}</div></div>
  ${faixaTrabalho(Object.fromEntries(Object.entries(job).filter(([r]) => vs.some(v => v.rel === r))))}
  <div class="grade">${vs.map((v, i) => `
    <div class="item ${job[v.rel] ? "trabalhando" : ""}" onclick="abrirVideo(${js(v.rel)})"><div class="tela"><img loading="lazy" src="${thumb(v.rel, 1.2, 320, v.criado)}">
      ${job[v.rel] ? `<div class="faixa-job"><span>${job[v.rel].status === "fila" ? "Na fila para refazer" : `${esc(job[v.rel].etapa)} · ${job[v.rel].progresso}%`}</span><i style="width:${job[v.rel].progresso}%"></i></div>` : ""}</div>
      <span class="num-ordem">#${i + 1}</span>
      <span class="apagar-card alto" title="Tirar de Para postar" onclick="event.stopPropagation();separar([${js(v.rel)}],false)">${ic("x")}</span>
      <div class="canto">${job[v.rel] ? "" : `<span class="etiq bom">Pronto</span>`}</div>
      <span class="dur">${durTxt(v.dur)}</span>
      <div class="rod"><b>${esc(v.nome)}</b><small>${esc(v.pasta || "soltos")} · ${esc(nomeArq(v.musica || "") || "—")}</small></div></div>`).join("") ||
      `<div class="vazio">${ic("baixar")}Nenhum vídeo separado. Em Vídeos prontos, selecione e clique em "Refazer no formato novo" ou "Separar para postar".</div>`}</div>`;
};
async function atualizarPasta() {
  const r = await tentar(() => api("/api/separados/pasta", {}));
  if (!r) return;
  aviso(`Pasta atualizada: ${r.n} vídeo(s) em ${r.pasta}.` + (r.antigos ? ` Os ${r.antigos} arquivo(s) que estavam lá foram para _arquivo/para postar antigos.` : ""), "ok", 8000);
  await atualizar();
  tentar(() => api("/api/abrir", { rel: r.pasta }));
}
async function abrirPastaPostar() {
  if (!S.estado.pasta_postar) return aviso("A pasta ainda não existe. Clique em Atualizar pasta primeiro.", "erro");
  tentar(() => api("/api/abrir", { rel: S.estado.pasta_postar }));
}
async function jaPosteiTodos() {
  const vs = S.videos.filter(v => v.separado);
  if (!await dialogo({ titulo: `Já postou os ${vs.length}?`, texto: "Eles saem de Para postar e dos prontos e vão para a aba Postados.", ok: "Já postei" })) return;
  postar(vs.map(v => v.rel), true);
}

// ----- postados -----
async function postar(rels, sim) {
  const r = await tentar(() => api("/api/videos/postar", { rels, postado: sim }));
  if (!r) return;
  aviso(sim ? `${r.n} vídeo(s) foram para Postados.` : `${r.n} vídeo(s) voltaram para os prontos.`, "ok");
  rels.forEach(x => SEL.delete(x)); fecharModal();
  await TELAS[S.rota](); atualizar();
}
const contaAtual = () => S.estado?.perfil?.nome || "";
let contaP = "";
TELAS.postados = async (so) => {
  if (!so) S.videos = await api("/api/postados");
  contaP = contaAtual();
  let vs = [...S.videos].filter(v => v.conta === contaP).sort((a, b) => (b.postado || 0) - (a.postado || 0));
  vs = filtra(vs, v => v.nome + v.pasta + v.legenda + v.musica);
  S.listaAtual = vs.map(v => v.rel);
  const dia = t => new Date(t * 1000).toLocaleDateString("pt-BR");
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Postados</h1> <p>Vídeos que @${esc(contaP)} já postou. Eles ficam fora dos prontos (e do embaralhar) até você devolver.</p></div>
    <div class="acoes">${vs.length ? `<button class="btn" onclick="devolverTodos()">${ic("refazer")}Devolver todos para os prontos</button>` : ""}</div></div>
  ${(() => { const todos = S.videos.filter(v => v.conta === contaP), agora = Date.now() / 1000;
    const em = d => todos.filter(v => agora - (v.postado || 0) < d * 86400).length;
    return kpis([["bom", "ok", todos.length, "postados", `por @${esc(contaP)}`], ["azul", "relogio", em(1), "nas últimas 24 h"],
      ["roxo", "calendario", em(7), "nos últimos 7 dias", `média de ${(em(7) / 7).toFixed(1).replace(".", ",")} por dia`]]); })()}
  <div class="grade">${vs.map(v => `
    <div class="item" onclick="abrirVideo(${js(v.rel)})"><div class="tela"><img loading="lazy" src="${thumb(v.rel, 1.2, 320)}"></div>
      <div class="canto"><span class="etiq bom">Postado ${dia(v.postado)}</span></div>
      <span class="dur">${durTxt(v.dur)}</span>
      <div class="rod"><b>${esc(v.nome)}</b><small>${esc(v.conta)} · ${esc(v.pasta || "soltos")}</small></div></div>`).join("") || `<div class="vazio">${ic("ok")}Nenhum vídeo postado ainda. Abra um vídeo pronto e clique em "Já postei este".</div>`}</div>`;
};
async function devolverTodos() {
  const vs = S.videos.filter(v => v.conta === contaP);
  if (!await dialogo({ titulo: "Devolver para os prontos?", texto: `Os ${vs.length} vídeo(s) postados${contaP ? " de " + contaP : ""} voltam para os prontos e entram de novo no embaralhar.`, ok: "Devolver" })) return;
  postar(vs.map(v => v.rel), false);
}

// ----- agendados (Instagram, pelo Meta Business Suite) -----
// Lê _sistema/agendamentos.json a cada abertura: outra sessão do Claude escreve nele enquanto agenda.
const AG = { lista: [], conta: "", status: "agendado", dia: "" };  // abre mostrando o que ainda vai postar
const AG_ST = { agendado: ["azul", "relogio", "Agendado"], postado: ["bom", "ok", "Postado"], erro: ["ruim", "alerta", "Erro"] };
function diaAg(d) {
  if (!d) return "Sem data";
  const hoje = new Date(), dt = new Date(d + "T12:00:00");
  const iso = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  const amanha = new Date(hoje); amanha.setDate(hoje.getDate() + 1);
  const ontem = new Date(hoje); ontem.setDate(hoje.getDate() - 1);
  const pre = d === iso(hoje) ? "Hoje · " : d === iso(amanha) ? "Amanhã · " : d === iso(ontem) ? "Ontem · " : "";
  if (isNaN(dt)) return esc(d);
  return pre + dt.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" });
}
const legCurta = l => (l || "").split("\n").map(x => x.trim()).filter(x => x && !x.startsWith("#")).join(" ") || (l || "").trim();
// novidades: item novo ou que mudou de status desde a última vez que a aba foi aberta (fica no localStorage)
const agChave = a => [a.conta, a.arquivo, a.data, a.hora].join("|");
const agLer = k => { try { return JSON.parse(localStorage[k] || "null"); } catch { return null; } };
function agNovos() {
  const visto = agLer("agVisto"); if (!visto) return 0;
  return (S.estado?.agendados || []).filter(a => a.conta === contaAtual() && visto[agChave(a)] !== a.status).length;
}
function agMarcarVisto() {
  localStorage.agVisto = JSON.stringify(Object.fromEntries((S.estado?.agendados || []).map(a => [agChave(a), a.status])));
}
function agAvisar() {
  const ag = S.estado?.agendados; if (!ag) return;
  const postados = ag.filter(a => a.status === "postado").map(agChave);
  let ja = agLer("agAvisados");
  if (!ja) { localStorage.agAvisados = JSON.stringify(postados); ja = postados; }
  if (!agLer("agVisto")) agMarcarVisto();
  const sabidos = new Set(ja);
  const novos = ag.filter(a => a.status === "postado" && !sabidos.has(agChave(a)));
  if (!novos.length) return;
  const porConta = {};
  novos.forEach(a => (porConta[a.conta] = porConta[a.conta] || []).push(a.hora));
  // só vai pro sino (sem balão): postagem automática não precisa interromper ninguém
  Object.entries(porConta).forEach(([c, hs]) => notificar(`Instagram @${c}: ${hs.length === 1 ? `o reel das ${hs[0]} foi postado` : `${hs.length} reels postados (${hs.sort().join(", ")})`}.`, "ok"));
  // guarda TODOS os postados atuais (sem limite fixo, senão os antigos voltam a avisar sem parar)
  localStorage.agAvisados = JSON.stringify(postados);
  if (S.rota === "agendados") TELAS.agendados();
}
TELAS.agendados = async (so) => {
  if (!so) { AG.lista = await api("/api/agendados"); agMarcarVisto(); menu(); }
  if (AG.conta === undefined || AG.conta === null || !AG.ini) { AG.conta = contaAtual(); AG.ini = 1; }
  const todas = AG.lista;
  const contas = [...new Set(todas.map(a => a.conta))].sort();
  const meus = todas.filter(a => !AG.conta || a.conta === AG.conta);
  const hojeIso = isoD(new Date());
  const agora = new Date(), agoraTxt = `${hojeIso} ${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}`;
  const quando = a => `${a.data || ""} ${a.hora || ""}`;
  const futuros = meus.filter(a => a.status === "agendado").sort((a, b) => quando(a).localeCompare(quando(b)));
  const proximo = futuros.find(a => quando(a) >= agoraTxt) || null;
  const nSt = st => meus.filter(a => !st || a.status === st).length;
  const comFiltro = meus.filter(a => !AG.status || a.status === AG.status);
  let dias = [...new Set(comFiltro.map(a => a.data || ""))].sort();
  if (AG.status !== "agendado") dias.reverse();  // postados/tudo: mais recente primeiro
  const total = dias.length, lim = AG.status === "agendado" ? 400 : (AG.mais ? 400 : 10);
  dias = dias.slice(0, lim);
  const ate = futuros.length ? futuros[futuros.length - 1].data : "";
  const segs = [["agendado", "Vão postar"], ["postado", "Postados"], ["erro", "Com erro"], ["", "Tudo"]];
  const nConta = c => todas.filter(a => a.conta === c && a.status === "agendado").length;
  const linha = a => { const x = agInfo(a), [cls, ico, txt] = AG_ST[a.status] || ["", "info", a.status], pr = a.i === (proximo && proximo.i);
    return `<div class="agl-c ${a.status} ${pr ? "prox" : ""}" onclick="agPost(${a.i})">
      <div class="agl-img">${a.rel ? `<img loading="lazy" src="${thumb(a.rel, 1.2, 260)}">` : `<span class="agd3-semimg">${ic("filme")}</span>`}
        <b class="agl-h">${esc(a.hora || "--:--")}</b>
        <span class="etiq ${pr ? "roxo" : cls} agl-st">${ic(pr ? "relogio" : ico)}${pr ? "Próximo" : txt}</span>
        ${x.dur ? `<span class="agl-dur">${x.dur}</span>` : ""}</div>
      <div class="agl-tx"><b>${esc(x.capa)}</b><small>${x.conversa ? "Conversa #" + x.conversa : "—"}${AG.conta ? "" : ` · @${esc(a.conta)}`}</small>
        ${a.obs ? `<span class="etiq amar" title="${esc(a.obs)}">${ic("alerta")}aviso</span>` : ""}</div></div>`; };
  const bloco = d => {
    const doDia = comFiltro.filter(a => (a.data || "") === d).sort((x, y) => String(x.hora).localeCompare(String(y.hora)));
    const t = diaAg(d).split(",")[0], tt = t.charAt(0).toUpperCase() + t.slice(1);
    return `<div class="card agl-dia"><div class="agl-cab"><b>${esc(tt)}</b><small>${esc(dataBR(d))}</small><span class="etiq">${doDia.length} reel${doDia.length > 1 ? "s" : ""}</span></div>
      <div class="agl-grade">${doDia.map(linha).join("")}</div></div>`;
  };
  AG.vis = comFiltro;
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Agendados</h1><p>Reels programados no Instagram, por conta e por dia.</p></div>
    <div class="acoes"><button class="btn" onclick="TELAS.agendados()">${ic("refazer")}Atualizar</button><button class="btn pri" onclick="ir('agendar')">${ic("mais")}Agendar mais</button></div></div>
  ${kpis([["azul", "relogio", futuros.length, "agendados", ate ? `até ${dataBR(ate)}` : "nada na fila", "AG.status='agendado';redesenhar()"],
    ["roxo", "calendario", proximo ? esc(proximo.hora) : "—", "próximo post", proximo ? `${esc(diaAg(proximo.data).split(",")[0])} · @${esc(proximo.conta)}` : "nenhum", proximo ? `agPost(${proximo.i})` : ""],
    ["bom", "ok", nSt("postado"), "já postados", "", "AG.status='postado';redesenhar()"],
    nSt("erro") ? ["ruim", "alerta", nSt("erro"), "com erro", "clique pra ver", "AG.status='erro';redesenhar()"] : null])}
  <div class="agl-filtros"><div class="seg"><button class="${!AG.conta ? "on" : ""}" onclick="AG.conta='';AG.mais=0;redesenhar()">Todas</button>${contas.map(c => `<button class="${AG.conta === c ? "on" : ""}" onclick="AG.conta=${js(c)};AG.mais=0;redesenhar()">@${esc(c)}<span class="n">${nConta(c)}</span></button>`).join("")}</div>
    <div class="seg">${segs.map(([st, t]) => `<button class="${AG.status === st ? "on" : ""}" onclick="AG.status=${js(st)};AG.mais=0;redesenhar()">${t}<span class="n">${nSt(st)}</span></button>`).join("")}</div></div>
  ${dias.length ? dias.map(bloco).join("") + (total > dias.length ? `<button class="btn" onclick="AG.mais=1;redesenhar()">Mostrar os ${total - dias.length} dias anteriores</button>` : "")
    : `<div class="vazio">${ic("calendario")}${meus.length ? "Nada com esse filtro." : "Nenhum post agendado nesta conta."}</div>`}`;
};
// o nome do arquivo vira informação: "2 - capa cabelo 2 13_044_144mil_origem_data_id.mp4"
function agInfo(a) {
  const n = (a.arquivo || "").replace(/\.mp4$/i, "").replace(/^\d+\s*-\s*/, "");
  const m = n.match(/^(.*?)\s+(\d+)_(\d+)(?:_(\d+(?:[.,]\d+)?)(mil|mi|k)(?=_|$))?/i);
  const capa = (m ? m[1] : n).replace(/^capa\s+/i, "");
  const s = Math.round(a.dur || 0);
  return { capa: capa.charAt(0).toUpperCase() + capa.slice(1), conversa: m ? +m[3] : null,
    views: m && m[4] ? `${m[4]} ${m[5].toLowerCase() === "mi" ? "mi" : "mil"}` : "", dur: s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "" };
}
function agTitulo(a) { const x = agInfo(a); return x.conversa ? `Conversa #${x.conversa}` : x.capa; }
function agChips(a) {
  const x = agInfo(a);
  return `<span class="agd3-chip">${ic("imagem")}${esc(x.capa)}</span>${x.dur ? `<span class="agd3-chip">${ic("play")}${x.dur}</span>` : ""}${x.views ? `<span class="agd3-chip quente" title="Views do vídeo original da conversa">${ic("olho")}${esc(x.views)} no original</span>` : ""}`;
}
function agDoDia(d) { return (AG.vis || []).filter(a => (a.data || "") === d).sort((x, y) => String(x.hora).localeCompare(String(y.hora))); }
function agDia(d) {
  const doDia = agDoDia(d); if (!doDia.length) return;
  const tot = doDia.reduce((s, a) => s + (a.dur || 0), 0);
  modal(`<div class="modal simples agd3-modal">
    <div class="agd3-mcab"><div><h2>${diaAg(d)}</h2><small>${doDia.length} reels · ${esc(doDia[0].hora)} – ${esc(doDia[doDia.length - 1].hora)}${tot ? ` · ${Math.round(tot / 60)} min de vídeo` : ""}</small></div>
      <button class="btn peq fant" onclick="fecharModal()">${ic("x")}</button></div>
    <div class="agd3-lista">${doDia.map(a => { const [cls, ico, txt] = AG_ST[a.status] || ["", "info", a.status];
      return `<button class="agd3-post ${a.status} ${a.i === AG.proxI ? "prox" : ""}" onclick="agPost(${a.i})">
        <b class="agd3-h">${esc(a.hora || "--:--")}</b>
        ${a.rel ? `<img loading="lazy" src="${thumb(a.rel, 1.2, 90)}">` : `<span class="agd3-semimg">${ic("filme")}</span>`}
        <span class="agd3-meio"><b>${esc(agTitulo(a))}</b><span class="agd3-chips">${agChips(a)}</span>${a.obs ? `<span class="ag2-obs">${ic("alerta")}${esc(a.obs)}</span>` : ""}</span>
        <span class="etiq ${a.i === AG.proxI ? "roxo" : cls}">${ic(a.i === AG.proxI ? "relogio" : ico)}${a.i === AG.proxI ? "Próximo" : txt}</span></button>`; }).join("")}</div></div>`);
}
function agPost(i) {
  const a = AG.lista.find(x => x.i === i); if (!a) return;
  const [cls, ico, txt] = AG_ST[a.status] || ["", "info", a.status];
  const x = agInfo(a), irmaos = agDoDia(a.data || ""), k = irmaos.findIndex(y => y.i === i);
  const ant = k > 0 ? irmaos[k - 1] : null, prox = k >= 0 && k < irmaos.length - 1 ? irmaos[k + 1] : null;
  const dado = (rot, val) => val ? `<div><small>${rot}</small><b>${val}</b></div>` : "";
  modal(`<div class="modal agd3-pmodal">
    ${a.rel ? `<video src="${media(a.rel)}" controls autoplay muted playsinline></video>` : `<div class="vazio" style="align-self:center;width:300px">${ic("filme")}O arquivo não está mais na pasta.</div>`}
    <div class="info">
      <div class="faixa">
        <h2 style="flex:1">${esc(agTitulo(a))}</h2><button class="btn peq fant" onclick="fecharModal()">${ic("x")}</button></div>
      <div class="agd3-quando"><b>${esc(a.hora)}</b><span>${diaAg(a.data)}</span><span class="etiq ${cls}">${ic(ico)}${txt}</span></div>
      <div class="agd3-dados">${dado("Capa", esc(x.capa))}${dado("Conversa", x.conversa ? "#" + x.conversa : "")}${dado("Duração", x.dur)}${dado("Original", x.views ? esc(x.views) + " views" : "")}${dado("Conta", "@" + esc(a.conta))}${dado("Post do dia", k >= 0 ? `${k + 1} de ${irmaos.length}` : "")}</div>
      ${a.obs ? `<span class="ag2-obs">${ic("alerta")}${esc(a.obs)}</span>` : ""}
      <label class="campo"><span>Legenda do post</span><textarea class="inp" id="agTxt" style="min-height:120px" readonly>${esc(a.legenda)}</textarea></label>
      <div class="agd3-acoes"><button class="btn" onclick="navigator.clipboard.writeText($('#agTxt').value);aviso('Legenda copiada.','ok')">${ic("check")}Copiar legenda</button>
        ${a.rel ? `<button class="btn" onclick="tentar(()=>api('/api/abrir',{rel:${js(a.rel)}}))">${ic("abrir")}Mostrar na pasta</button>` : ""}</div>
      <div class="agd3-nav"><button class="btn fant" ${ant ? `onclick="agPost(${ant.i})"` : "disabled"}>← ${ant ? esc(ant.hora) : "Anterior"}</button>
        <button class="btn fant" ${prox ? `onclick="agPost(${prox.i})"` : "disabled"}>${prox ? esc(prox.hora) : "Próximo"} →</button></div>
      ${a.criado_em ? `<div class="dica" style="margin:0">Agendado em ${esc(new Date(a.criado_em).toLocaleString("pt-BR"))}</div>` : ""}
    </div></div>`);
}
function abrirAgendado(i) { agPost(i); }
// ----- fluxo dos vídeos: Prontos → Agendar → Agendados → Postados (mesmo topo nas 4 abas) -----
function fluxo(rota) {
  const st = S.estado?.stats || {}, c = contaAtual();
  const nAg = (S.estado?.agendados || []).filter(a => a.conta === c && a.status === "agendado").length;
  const job = st.agendando;
  const passos = [
    ["prontos", "filme", "Prontos", st.videos ?? ""],
    ["agendar", "calendario", "Agendar", job ? `${job.feitos}/${job.total}` : ""],
    ["agendados", "relogio", "Agendados", nAg || ""],
    ["postados", "ok", "Postados", st.postados ?? ""],
  ];
  return `<div class="fluxo">${passos.map(([r, i, t, n], k) => `${k ? `<span class="fluxo-seta">${ic("seta")}</span>` : ""}
    <a class="fluxo-passo ${S.rota === r ? "on" : ""} ${r === "agendar" && job ? "vivo" : ""}" onclick="ir('${r}')">${ic(i)}<span>${t}</span>${n !== "" ? `<b>${n}</b>` : ""}</a>`).join("")}
    <span class="fluxo-conta">${ic("perfil")}@${esc(c)}</span></div>`;
}

// ----- agendar: monta a prévia e manda pro Business Suite (agendar.py no Chrome FIDE da conta) -----
const AGD = { d: null, fotos: {}, conta: "", inicio: "", dias: 7, previa: null, lote: null, montando: false, timer: 0, editHoras: false, editLeg: false };
const AGD_DIAS = [1, 3, 7, 14, 30];
const isoD = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
const dataBR = d => d ? new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) : "—";
const somaDias = (d, n) => { const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + n); return isoD(x); };
function agdRedesenhar() { const t = $("#tela"), y = t.scrollTop; TELAS.agendar(true); t.scrollTop = y; }
const agdConta = () => AGD.d?.contas.find(c => c.conta === AGD.conta);
// dias garantidos a partir de hoje (último dia com post agendado)
const agdDiasCob = c => c.ate ? Math.max(0, Math.round((new Date(c.ate + "T12:00:00") - new Date(AGD.d.hoje + "T12:00:00")) / 864e5) + 1) : 0;
const agdNivel = n => n <= 2 ? "ruim" : n <= 5 ? "amar" : "bom";
function agdFoto(conta, cls = "") {
  const x = AGD.d?.contas.find(c => c.conta === conta);
  if (x?.mae) return `<div class="agd2-fwrap ${cls}">${agdFoto(x.mae, cls)}<span class="agd2-vbadge">V${x.k}</span></div>`;
  const f = AGD.fotos[conta];
  return f ? `<img class="agd2-foto ${cls}" src="${media(f)}" loading="lazy">` : `<div class="agd2-foto agd2-sem ${cls}" style="--c:${itCor(conta)}">${esc(conta[0].toUpperCase())}</div>`;
}
TELAS.agendar = async (so) => {
  if (!so) {
    const [d, cts] = await Promise.all([api("/api/agendar"), api("/api/contas").catch(() => [])]);
    AGD.d = d; AGD.fotos = Object.fromEntries(cts.map(c => [c.conta, c.foto])); AGD.prontos = Object.fromEntries(cts.map(c => [c.conta, c.videos]));
    if (!AGD.conta || !agdConta()) AGD.conta = (d.contas.find(c => c.conta === contaAtual() && c.pode) || d.contas.find(c => c.pode) || d.contas[0])?.conta || "";
    const c = agdConta();
    if (c && (!AGD.inicio || AGD.inicio < d.hoje)) AGD.inicio = c.proximo;
  }
  agdVigiar();
  const D = AGD.d, c = agdConta(), job = D.job;
  const pv = AGD.previa && AGD.previa.conta === AGD.conta ? AGD.previa : null;
  const ok = D.contas.filter(x => x.pode);
  const tot = ok.reduce((n, x) => n + x.futuros, 0);
  const semana = ok.filter(x => agdDiasCob(x) >= 7).length;
  const curta = [...ok].sort((a, b) => agdDiasCob(a) - agdDiasCob(b))[0];
  const agora = new Date(), agoraTxt = `${isoD(agora)} ${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}`;
  const prox = (S.estado?.agendados || []).filter(a => a.status === "agendado" && `${a.data} ${a.hora}` > agoraTxt).sort((a, b) => `${a.data} ${a.hora}`.localeCompare(`${b.data} ${b.hora}`))[0];
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Agendar</h1><p>Escolha a conta, marque o período no calendário e confira a prévia antes de mandar pro Instagram.</p></div>
    <div class="acoes"><button class="btn" onclick="TELAS.agendar()">${ic("refazer")}Atualizar</button></div></div>
  <div class="it-kpis">
    <div class="it-kpi azul"><div class="it-kpi-i">${ic("calendario")}</div><div><b>${tot}</b><span>reels na fila do Instagram</span><small>em ${ok.length} contas${D.contas.some(x => x.mae) ? ` · ${D.contas.filter(x => x.mae).length} variações` : ""}</small></div></div>
    <div class="it-kpi bom"><div class="it-kpi-i">${ic("ok")}</div><div><b>${semana}<em>/${ok.length}</em></b><span>contas com 1 semana garantida</span><small>7+ dias agendados</small></div></div>
    ${curta ? `<div class="it-kpi ${agdNivel(agdDiasCob(curta))}"><div class="it-kpi-i">${ic("alerta")}</div><div><b>${agdDiasCob(curta)} ${agdDiasCob(curta) === 1 ? "dia" : "dias"}</b><span>@${esc(curta.conta)}</span><small>conta com menos posts${curta.ate ? ` · até ${dataBR(curta.ate)}` : ""}</small></div></div>` : ""}
    <div class="it-kpi roxo"><div class="it-kpi-i">${ic("relogio")}</div><div><b>${prox ? esc(prox.hora) : "—"}</b><span>próximo post</span><small>${prox ? `@${esc(prox.conta)} · ${diaAg(prox.data).split(" · ")[0].split(",")[0]}` : "nada agendado"}</small></div></div>
  </div>
  ${agdJobHtml(job)}
  <div class="agd2">
    <div class="card agd2-lista">
      <div class="agd2-lcab">Contas<span>${ok.length} de ${D.contas.length} prontas</span></div>
      ${D.contas.map(x => { const n = agdDiasCob(x), nv = agdNivel(n);
        return `<div class="agd2-c ${x.mae ? "sub" : ""} ${x.conta === AGD.conta ? "on" : ""} ${x.pode ? "" : "off"}" onclick="agdTrocar(${js(x.conta)})">
          ${agdFoto(x.conta)}
          <div class="agd2-cn"><b>@${esc(x.conta)}</b><small>${!x.pode ? (x.mae ? "Falta logar o Chrome" : "Não configurada") : x.ate ? `até ${dataBR(x.ate)} · ${x.futuros} posts` : "nada agendado"}</small>
            ${x.pode ? `<span class="agd2-cbar ${nv}"><i style="width:${Math.min(100, n / 14 * 100)}%"></i></span>` : ""}</div>
          ${x.pode ? `<span class="agd2-dias ${nv}">${n}d</span>` : `<span class="agd2-dias">—</span>`}
          ${job.rodando && (job.conta === x.conta || (job.contas || []).includes(x.conta)) ? `<span class="agd2-vivo ${job.conta === x.conta ? "" : "fila"}" title="${job.conta === x.conta ? "Agendando agora" : "Na fila deste agendamento"}"></span>` : ""}
        </div>`; }).join("")}
    </div>
    <div class="agd2-main">${!c ? `<div class="vazio">${ic("perfil")}Nenhuma conta.</div>` : agdPainel(c, job)}</div>
  </div>
  ${AGD.lote && (AGD.lote.mae === AGD.conta || AGD.d.contas.find(x => x.conta === AGD.conta)?.mae === AGD.lote.mae) ? agdLoteHtml(AGD.lote) : pv ? agdPreviaHtml(pv) : ""}`;
};
function agdPainel(c, job) {
  const n = agdDiasCob(c), fim = agdFim(), totPv = c.horas.length * AGD.dias;
  const head = `<div class="card agd2-head">
    ${agdFoto(c.conta, "grande")}
    <div class="agd2-hinfo">
      <div class="agd2-hl1"><b>@${esc(c.conta)}</b>${c.pode ? `<span class="etiq bom">${ic("ok")}Pronta pra agendar</span>` : `<span class="etiq amar">${ic("alerta")}${c.mae ? "Falta logar" : "Não configurada"}</span>`}
        ${c.mae ? `<span class="etiq roxo" onclick="agdTrocar(${js(c.mae)})" style="cursor:pointer" title="Ir para a conta mãe">${ic("camadas")}Variação ${c.k} de @${esc(c.mae)}</span>` : ""}</div>
      <div class="ct2-nums">
        <div><b>${c.futuros}</b><small>Agendados</small></div>
        <div class="${agdNivel(n)}"><b>${n} ${n === 1 ? "dia" : "dias"}</b><small>${c.ate ? `Até ${dataBR(c.ate)}` : "Sem posts"}</small></div>
        <div><b>${c.horas.length}</b><small>Posts por dia</small></div>
        <div><b>${AGD.prontos?.[c.conta] ?? "—"}</b><small>Vídeos prontos</small></div>
      </div>
    </div>
    <div class="ct2-mini">
      <button class="btn fant mini-btn" title="Abrir o Instagram no Chrome da conta" onclick="abrirConta(${js(c.conta)},'perfil')">${ic("perfil")}</button>
      <button class="btn fant mini-btn" title="Abrir o Business Suite da conta" onclick="abrirConta(${js(c.conta)},'business')">${ic("tela")}</button></div>
  </div>`;
  const vars = agdVarsHtml(c);
  if (!c.pode) return head + `<div class="card agd2-bloq"><div class="agd2-bloq-i">${ic("alerta")}</div><div class="agd2-passos"><b>Falta preparar @${esc(c.conta)} para agendar</b>
      <ol><li><span>Abra o Chrome dessa conta e entre no Instagram dela.</span><button class="btn peq" onclick="abrirConta(${js(c.conta)},'perfil')">${ic("perfil")}Abrir Instagram</button></li>
        <li><span>No mesmo Chrome, abra o Business Suite e entre com o Instagram (cria o portfólio dela, separado das outras).</span><button class="btn peq" onclick="abrirConta(${js(c.conta)},'business')">${ic("tela")}Abrir Business Suite</button></li>
        <li><span>Feche o Chrome e clique em Atualizar. A conta fica verde e pronta.</span><button class="btn peq" onclick="TELAS.agendar()">${ic("refazer")}Atualizar</button></li></ol></div></div>` + vars;
  // calendário: 28 dias a partir de hoje
  const hoje = AGD.d.hoje, cel = [];
  const dow0 = new Date(hoje + "T12:00:00").getDay();
  for (let i = 0; i < dow0; i++) cel.push(`<div class="agd2-dia vazio-cel"></div>`);
  for (let i = 0; i < 28; i++) {
    const d = somaDias(hoje, i), q = c.por_dia[d] || 0, cheio = q >= c.horas.length;
    const sel = d >= AGD.inicio && d <= fim;
    const st = cheio ? "cheio" : q ? "parcial" : "livre";
    cel.push(`<div class="agd2-dia ${st} ${sel ? "sel" : ""} ${d === AGD.inicio ? "ini" : ""} ${d === fim ? "fim" : ""}" ${cheio ? `title="Dia completo (${q} posts)"` : `onclick="AGD.inicio=${js(d)};AGD.previa=null;agdRedesenhar()" title="${q ? `${q} de ${c.horas.length} posts · clique para começar aqui` : "Livre · clique para começar aqui"}"`}>
      <span class="agd2-dn">${new Date(d + "T12:00:00").getDate()}</span>
      <span class="agd2-pts">${c.horas.map((_, k) => `<i class="${k < q ? "on" : ""}"></i>`).join("")}</span></div>`);
  }
  return head + `
  <div class="card agd2-plan">
    <div class="agd2-cal">
      <div class="agd2-calcab"><h3>${ic("calendario")}Próximos 28 dias</h3>
        <span class="agd2-leg"><i class="cheio"></i>Completo<i class="parcial"></i>Parcial<i class="livre"></i>Livre<i class="sel"></i>Vai agendar</span></div>
      <div class="agd2-sem">${["D", "S", "T", "Q", "Q", "S", "S"].map(x => `<span>${x}</span>`).join("")}</div>
      <div class="agd2-grade">${cel.join("")}</div>
    </div>
    <div class="agd2-cfg">
      <div class="agd2-campo"><span>Começar em</span><input type="date" class="inp" min="${hoje}" value="${esc(AGD.inicio)}" onchange="AGD.inicio=this.value;AGD.previa=null;agdRedesenhar()"></div>
      <div class="agd2-campo"><span>Duração</span><div class="agd2-seg">${AGD_DIAS.map(d => `<button class="${AGD.dias === d ? "on" : ""}" onclick="AGD.dias=${d};AGD.previa=null;agdRedesenhar()">${d === 1 ? "1 dia" : d + " dias"}</button>`).join("")}</div></div>
      <div class="agd2-total"><b>${totPv}</b><span>reels no máximo</span><small>${dataBR(AGD.inicio)} → ${dataBR(fim)} · horários ocupados são pulados</small></div>
      <button class="btn pri agd2-go" ${AGD.montando || job.rodando ? "disabled" : ""} onclick="agdPrevia()">${AGD.montando ? `<span class="girar">${ic("refazer")}</span>Montando prévia…` : `${ic("olho")}Montar prévia`}</button>
    </div>
  </div>
  <div class="agd2-duas">
    <div class="card agd2-box"><div class="agd2-bcab"><h3>${ic("relogio")}Horários do dia</h3><button class="btn fant mini-btn" onclick="AGD.editHoras=!AGD.editHoras;agdRedesenhar()">${AGD.editHoras ? ic("x") : ic("texto")}</button></div>
      ${AGD.editHoras ? `<textarea class="inp" id="agdHoras" style="min-height:84px" placeholder="01:20, 05:50, 08:20…">${esc(c.horas.join(", "))}</textarea>
        <div class="agd2-bpe"><small>Mínimo 1 h entre posts · até 10 por dia</small><button class="btn pri peq" onclick="agdSalvarHoras()">${ic("check")}Salvar</button></div>`
      : `<div class="agd2-horas">${c.horas.map(h => `<span>${esc(h)}</span>`).join("")}</div>`}</div>
    <div class="card agd2-box"><div class="agd2-bcab"><h3>${ic("texto")}Legenda dos posts</h3><button class="btn fant mini-btn" onclick="AGD.editLeg=!AGD.editLeg;agdRedesenhar()">${AGD.editLeg ? ic("x") : ic("texto")}</button></div>
      ${AGD.editLeg ? `<textarea class="inp" id="agdLeg" style="min-height:110px">${esc(c.legenda)}</textarea>
        <div class="agd2-bpe"><small>Vale para os próximos agendamentos</small><button class="btn pri peq" onclick="agdSalvarLeg()">${ic("check")}Salvar</button></div>`
      : `<div class="agd2-legenda">${esc(c.legenda).replace(/\n/g, "<br>") || "<i>Sem legenda</i>"}</div>`}</div>
  </div>` + vars;
}
// variações da conta (ou irmãs, se a conta aberta é variação) + agendar todas de uma vez
function agdVarsHtml(c) {
  const mae = c.mae || c.conta;
  const fam = AGD.d.contas.filter(x => x.conta === mae || x.mae === mae);
  if (fam.length < 2) return "";
  const prontas = fam.filter(x => x.pode);
  return `<div class="card agd2-vars">
    <div class="agd2-bcab"><h3>${ic("camadas")}Família @${esc(mae)}<small>${fam.length - 1} variação(ões) · mesmos vídeos, cada uma com seus horários e sua ordem</small></h3>
      <button class="btn pri" ${prontas.length && !AGD.d.job.rodando && !AGD.montando ? "" : "disabled"} onclick="agdPreviaLote(${js(mae)})">${ic("calendario")}Agendar ${prontas.length} conta(s) juntas</button></div>
    <div class="agd2-vgrid">${fam.map(x => { const n = agdDiasCob(x);
      return `<div class="agd2-v ${x.conta === c.conta ? "on" : ""} ${x.pode ? "" : "off"}" onclick="agdTrocar(${js(x.conta)})">
        ${agdFoto(x.conta)}<div><b>@${esc(x.conta)}</b><small>${!x.pode ? "falta logar" : x.ate ? `${n} dia(s) · até ${dataBR(x.ate)}` : "nada agendado"}</small></div>
        <span class="agd2-dias ${x.pode ? agdNivel(n) : ""}">${x.pode ? n + "d" : "—"}</span></div>`; }).join("")}</div>
    <div class="dica" style="margin:0">Usa o período escolhido acima (${dataBR(AGD.inicio)} → ${dataBR(agdFim())}). Monta a prévia de cada conta pronta e agenda uma depois da outra.</div>
  </div>`;
}
function agdFim() { return AGD.inicio ? somaDias(AGD.inicio, AGD.dias - 1) : ""; }
function agdTrocar(conta) {
  if (conta === AGD.conta) return;
  AGD.conta = conta; AGD.previa = null; AGD.editHoras = AGD.editLeg = false;
  const c = agdConta(); if (c) AGD.inicio = c.proximo;
  agdRedesenhar();
}
function agdJobHtml(j) {
  if (!j || (!j.rodando && !j.acabou && !j.parou)) return "";
  const pc = j.total ? Math.round((j.feitos + j.falhas) / j.total * 100) : 0;
  const cls = j.rodando ? "azul" : j.falhas || j.parou ? "amar" : "bom";
  const titulo = j.rodando ? "Agendando no Instagram" : j.parou ? "Agendamento parado" : j.falhas ? "Terminou com falhas" : "Tudo agendado";
  return `<div class="card agd2-job ${cls}">
    <div class="agd2-jtopo">
      ${agdFoto(j.conta || "?")}
      <div class="agd2-jinfo"><b>${titulo}</b><small>@${esc(j.conta)}${(j.contas || []).length > 1 ? ` (${j.contas.indexOf(j.conta) + 1} de ${j.contas.length} contas)` : ""} · ${j.rodando && j.atual ? esc(j.atual.replace(/\.mp4$/i, "")) : `${j.feitos} de ${j.total} agendados${j.falhas ? ` · ${j.falhas} falha(s)` : ""}`}</small></div>
      <div class="agd2-jnum"><b>${j.feitos}<em>/${j.total}</em></b><small>${pc}%</small></div>
      ${j.rodando ? `<button class="btn peq perigo" onclick="agdParar()">${ic("x")}Parar</button>` : `<button class="btn peq" onclick="ir('agendados')">${ic("calendario")}Ver em Agendados</button>`}
    </div>
    <div class="agd2-prog"><i style="width:${pc}%"></i></div>
    ${(j.erros || []).length ? `<div class="agd2-erros">${j.erros.slice(-4).map(e => `<div>${ic("alerta")}<b>${dataBR(e.data)} ${esc(e.hora)}</b><span>${esc(e.erro)}</span></div>`).join("")}</div>` : ""}
    ${j.rodando ? `<div class="agd2-jdica">Roda escondido no Chrome da conta, uns 40 s a 1 min por reel. Pode continuar usando o app.</div>` : ""}
  </div>`;
}
function agdPreviaHtml(pv) {
  if (!pv.itens.length) return `<div class="vazio" style="margin-top:18px">${ic("calendario")}Nada para agendar nesse período: todos os horários já têm post.</div>`;
  const dias = [...new Set(pv.itens.map(i => i.data))].sort();
  return `<div class="agd2-previa">
    <div class="agd2-pcab"><div><h2>Prévia</h2><p>${pv.itens.length} reels de @${esc(pv.conta)} · nada foi agendado ainda. Passe o mouse num vídeo para tirar.</p></div></div>
    ${(pv.avisos || []).map(a => `<div class="agd2-aviso">${ic("info")}<span>${esc(a)}</span></div>`).join("")}
    <div class="agd2-semana">${dias.map(d => { const its = pv.itens.filter(i => i.data === d);
      const dt = new Date(d + "T12:00:00");
      return `<div class="agd2-col"><div class="agd2-colcab"><span>${dt.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "")}</span><b>${dt.getDate()}</b><small>${its.length} reels</small></div>
        <div class="agd2-tiles">${its.map(i => `<div class="agd2-tile" title="${esc(i.arquivo)}">
          ${i.rel ? `<img loading="lazy" src="${thumb(i.rel, 1.2, 160)}" onclick="abrirVideo(${js(i.rel)})">` : `<div class="agd2-tsem">${ic("filme")}</div>`}
          <span class="agd2-th">${esc(i.hora)}</span>
          <button class="agd2-tx" title="Tirar da prévia" onclick="agdTirar(${js(i.data)},${js(i.hora)})">${ic("x")}</button></div>`).join("")}</div></div>`; }).join("")}</div>
    <div class="agd2-rodape">
      ${agdFoto(pv.conta)}
      <div class="agd2-rinfo"><b>${pv.itens.length} reels para @${esc(pv.conta)}</b><small>${dataBR(dias[0])} → ${dataBR(dias[dias.length - 1])} · uns ${Math.max(1, Math.round(pv.itens.length * 0.8))} min para subir tudo</small></div>
      <button class="btn" onclick="AGD.previa=null;agdRedesenhar()">Descartar</button>
      <button class="btn pri" ${AGD.d.job.rodando ? "disabled title='Já tem um agendamento rodando'" : ""} onclick="agdRodar()">${ic("check")}Agendar no Instagram</button>
    </div></div>`;
}
async function agdPreviaLote(mae) {
  AGD.montando = true; agdRedesenhar(); aviso("Montando a prévia de cada conta da família…", "", 3000);
  const r = await tentar(() => api("/api/agendar/previa_lote", { conta: mae, inicio: AGD.inicio, dias: AGD.dias }));
  AGD.montando = false;
  if (r) { AGD.lote = { mae, ...r }; AGD.previa = null; }
  agdRedesenhar();
  if (r) setTimeout(() => document.querySelector(".agd2-previa")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
}
function agdLoteHtml(L) {
  const tot = L.lote.reduce((n, x) => n + x.itens.length, 0);
  if (!tot) return `<div class="vazio" style="margin-top:18px">${ic("calendario")}Nada para agendar nesse período em nenhuma conta da família.</div>`;
  return `<div class="agd2-previa">
    <div class="agd2-pcab"><div><h2>Prévia da família @${esc(L.mae)}</h2><p>${tot} reels em ${L.lote.filter(x => x.itens.length).length} contas · nada foi agendado ainda.</p></div></div>
    ${L.fora.length ? `<div class="agd2-aviso">${ic("info")}<span>Ficam de fora (falta logar): ${L.fora.map(c => "@" + esc(c)).join(", ")}</span></div>` : ""}
    <div class="agd2-lote">${L.lote.map((x, i) => { const ds = [...new Set(x.itens.map(it => it.data))].sort();
      return `<div class="card agd2-lrow">
        <div class="agd2-lhead">${agdFoto(x.conta)}<div><b>@${esc(x.conta)}</b><small>${x.itens.length} reels · ${ds.length ? `${dataBR(ds[0])} → ${dataBR(ds[ds.length - 1])}` : "nada a agendar"}</small></div>
          ${x.itens.length ? `<button class="btn fant mini-btn" title="Tirar esta conta do lote" onclick="AGD.lote.lote[${i}].itens=[];agdRedesenhar()">${ic("x")}</button>` : ""}</div>
        <div class="agd2-lstrip">${x.itens.slice(0, 12).map(it => `<div class="agd2-tile mini">${it.rel ? `<img loading="lazy" src="${thumb(it.rel, 1.2, 120)}" onclick="abrirVideo(${js(it.rel)})">` : ""}<span class="agd2-th">${dataBR(it.data)} ${esc(it.hora)}</span></div>`).join("")}
          ${x.itens.length > 12 ? `<div class="agd2-mais">+${x.itens.length - 12}</div>` : ""}</div></div>`; }).join("")}</div>
    <div class="agd2-rodape">
      ${agdFoto(L.mae)}
      <div class="agd2-rinfo"><b>${tot} reels em ${L.lote.filter(x => x.itens.length).length} contas</b><small>Agenda uma conta por vez · uns ${Math.max(1, Math.round(tot * 0.8))} min no total</small></div>
      <button class="btn" onclick="AGD.lote=null;agdRedesenhar()">Descartar</button>
      <button class="btn pri" ${AGD.d.job.rodando ? "disabled" : ""} onclick="agdRodarLote()">${ic("check")}Agendar tudo no Instagram</button>
    </div></div>`;
}
async function agdRodarLote() {
  const L = AGD.lote, lote = L.lote.filter(x => x.itens.length), tot = lote.reduce((n, x) => n + x.itens.length, 0);
  if (!await dialogo({ titulo: `Agendar ${tot} reels em ${lote.length} contas?`, texto: `Abre o Chrome de cada conta escondido, uma por vez, e agenda tudo no Business Suite. Leva uns ${Math.max(1, Math.round(tot * 0.8))} min. Cada reel que der certo aparece em Agendados na hora.`, ok: "Agendar tudo" })) return;
  const r = await tentar(() => api("/api/agendar/rodar_lote", { lote: lote.map(x => ({ conta: x.conta, itens: x.itens })) }));
  if (!r) return;
  aviso(`Agendando ${r.n} reels em ${r.contas.length} contas. Acompanhe aqui.`, "ok");
  AGD.lote = null;
  await atualizar(); TELAS.agendar();
}
async function agdPrevia() {
  AGD.montando = true; redesenhar();
  const r = await tentar(() => api("/api/agendar/previa", { conta: AGD.conta, inicio: AGD.inicio, dias: AGD.dias }));
  AGD.montando = false;
  if (r) { AGD.previa = r; AGD.lote = null; if (!r.itens.length) aviso("Nada para agendar nesse período.", "alerta"); }
  redesenhar();
  if (r?.itens.length) setTimeout(() => document.querySelector(".agd-previa")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
}
function agdTirar(d, h) {
  AGD.previa.itens = AGD.previa.itens.filter(i => !(i.data === d && i.hora === h));
  agdRedesenhar();
}
async function agdRodar() {
  const pv = AGD.previa;
  if (!await dialogo({ titulo: `Agendar ${pv.itens.length} reel(s)?`, texto: `Vai abrir o Chrome de @${pv.conta} escondido e agendar um por um no Business Suite. Leva uns ${Math.max(1, Math.round(pv.itens.length * 0.8))} min. Cada um que der certo aparece em Agendados na hora.`, ok: "Agendar" })) return;
  const r = await tentar(() => api("/api/agendar/rodar", { conta: pv.conta, itens: pv.itens }));
  if (!r) return;
  aviso(`Agendando ${r.n} reel(s) de @${pv.conta}. Pode acompanhar aqui.`, "ok");
  AGD.previa = null;
  await atualizar(); TELAS.agendar();
}
async function agdParar() {
  if (!await dialogo({ titulo: "Parar o agendamento?", texto: "O que já foi agendado continua agendado. O reel que estava subindo agora pode não entrar.", ok: "Parar", perigo: true })) return;
  await tentar(() => api("/api/agendar/parar", {}), "Agendamento parado.");
  TELAS.agendar();
}
async function agdSalvarHoras() {
  const horas = $("#agdHoras").value.split(/[\s,;]+/).map(h => h.trim()).filter(Boolean);
  const r = await tentar(() => api("/api/agendar/horarios", { conta: AGD.conta, horas }), "Horários salvos.");
  if (r) { AGD.editHoras = false; AGD.previa = null; TELAS.agendar(); }
}
async function agdSalvarLeg() {
  const r = await tentar(() => api("/api/agendar/legenda", { conta: AGD.conta, texto: $("#agdLeg").value }), "Legenda salva. Vale para os próximos agendamentos.");
  if (r) TELAS.agendar();
}
// enquanto agenda: atualiza o progresso a cada 4 s (só o card, sem perder o que está na tela)
let agdUltimoFeito = -1;
function agdVigiar() {
  clearInterval(AGD.timer);
  if (!AGD.d?.job?.rodando) return;
  AGD.timer = setInterval(async () => {
    if (S.rota !== "agendar") return clearInterval(AGD.timer);
    const d = await api("/api/agendar").catch(() => null); if (!d) return;
    const antes = AGD.d.job; AGD.d = d;
    const card = document.querySelector(".agd-job");
    if (card) card.outerHTML = agdJobHtml(d.job);
    if (!d.job.rodando) {
      clearInterval(AGD.timer); atualizar();
      (d.job.falhas ? aviso : notificar)(d.job.falhas ? `@${d.job.conta}: ${d.job.feitos} agendado(s), ${d.job.falhas} falha(s).` : `@${d.job.conta}: ${d.job.feitos} reel(s) agendado(s). Já estão em Agendados.`, d.job.falhas ? "alerta" : "ok", 10000);
      redesenharMantendo();
    } else if (antes && d.job.feitos !== antes.feitos) atualizar();
  }, 4000);
}

// ----- automações (tarefas agendadas do Claude, em _sistema/automacoes.json) -----
const AUTO_ST = { ok: ["bom", "OK"], erro: ["ruim", "Erro"], rodando: ["amar", "Rodando"], "nunca rodou": ["", "Nunca rodou"] };
const AUTO_ATRASO = 26 * 3600 * 1000;
function autoProxima(t) {
  if (t.resultado === "rodando") return "rodando agora";
  const [h, m] = String(t.horario || "").split(":").map(Number);
  if (isNaN(h)) return "—";
  const agora = new Date(), prox = new Date(); prox.setHours(h, m || 0, 0, 0);
  const hm = `${String(h).padStart(2, "0")}:${String(m || 0).padStart(2, "0")}`;
  return prox > agora ? `hoje ${hm}` : `amanhã ${hm}`;
}
const autoQuando = t => t.ultima_execucao ? new Date(t.ultima_execucao) : null;
const autoAtrasada = t => { const d = autoQuando(t); return !!d && !isNaN(d) && Date.now() - d > AUTO_ATRASO && t.resultado !== "rodando"; };
function autoProblemas() {
  return (S.estado?.saude || []).filter(t => t.nivel !== "ok");
}
const SAUDE_ST = { ok: ["bom", "OK"], aviso: ["amar", "Atenção"], erro: ["ruim", "Problema"] };
let saudeAberta = false;
function autoCard() {
  const ts = S.estado?.saude || [];
  if (!ts.length) return "";
  const ruins = ts.filter(t => t.nivel !== "ok").length;
  if (!ruins && !saudeAberta) return `<div class="card auto-card fechado" onclick="saudeAberta=true;$('#autoCard').innerHTML=autoCard()">
    <span class="etiq bom">${ic("ok")}Tudo OK</span><b>Saúde do sistema</b><small>${ts.length} itens conferidos sozinhos a cada 5 min</small><span class="lnk">Ver detalhes ${ic("seta")}</span></div>`;
  return `<div class="card auto-card"><div class="card-cab"><h3>${ic("relogio")}Saúde do sistema</h3><span class="lnk" ${ruins ? `style="cursor:default"` : `onclick="saudeAberta=false;$('#autoCard').innerHTML=autoCard()"`}>${ruins ? "Conferido sozinho pelo FIDE a cada 5 min, sem precisar do Claude" : "Recolher"}</span></div>
    ${ts.map(t => { const [cls, txt] = SAUDE_ST[t.nivel] || ["", t.nivel];
      return `<div class="linha auto-linha"><div class="meio"><b>${esc(t.titulo)}</b><small>${esc(t.detalhe || "")}</small></div><span class="etiq ${cls}">${txt}</span></div>`; }).join("")}</div>`;
}
let autoChave = "";
function autoAlertaFechar() { localStorage.autoAlertaFechado = autoChave; autoAlerta(); }
function autoAlerta() {
  const el = $("#alertaAuto"); if (!el) return;
  const ps = autoProblemas();
  const chave = autoChave = ps.map(t => t.id + t.nivel + t.detalhe).join("|");
  const h = ps.length && localStorage.autoAlertaFechado !== chave ? `<div class="auto-alerta">${ic("alerta")}<div><b>${ps.length === 1 ? "Um item precisa de atenção" : `${ps.length} itens precisam de atenção`}</b>
    ${ps.map(t => `<span>${esc(t.titulo)}: ${esc(t.detalhe)}</span>`).join("")}</div>
    <a onclick="ir(ps.some(t => t.id === 'tiktok') ? 'tiktok' : 'painel')">Ver</a>
    <button class="toast-x" title="Fechar (volta se aparecer outro problema)" aria-label="Fechar alerta" onclick="autoAlertaFechar()"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>` : "";
  if (el.innerHTML !== h) el.innerHTML = h;
}


// ----- conversas -----
// ----- contas: cada uma abre o Instagram num Chrome só dela (login separado) -----
// ----- modelos: Pinterest dentro do app (login fica salvo na sessão persist:pinterest) -----
TELAS.modelos = async () => {
  $("#tela").innerHTML = "";
  mdCapasLigar(); mdCapasTick();
  if ($("#mdWeb wv, #mdWeb webview")) return;
  if (!window.estudio && !navigator.userAgent.includes("Electron")) {
    $("#mdWeb").innerHTML = `<div class="vazio" style="padding:40px">O Pinterest só aparece aqui dentro abrindo pelo app FIDE. <a href="https://br.pinterest.com" target="_blank">Abrir no navegador</a></div>`; return;
  }
  const w = document.createElement("webview");
  w.setAttribute("partition", "persist:pinterest");
  w.setAttribute("allowpopups", "");
  w.setAttribute("useragent", navigator.userAgent.replace(/\s*Electron\/\S+/, "").replace(/\s*fide-stu\/\S+/i, ""));
  w.src = "https://br.pinterest.com/";
  $("#mdWeb").appendChild(w);
};
// Painel da direita: perfil -> foto da modelo -> botão Gerar capas -> status ao vivo -> capas prontas
const CP = { perfil: "", foto: null, timer: 0, st: {}, lista: { ref: "", capas: [] }, perfilGerando: "" };
const MOTORES = { gemini: "Gemini", gpt: "ChatGPT" };
function mdTempo(seg) { seg = Math.max(0, Math.round(seg)); return seg < 60 ? `${seg}s` : `${Math.floor(seg / 60)}min ${String(seg % 60).padStart(2, "0")}s`; }
function mdStatusHtml() {
  const st = CP.st || {};
  if (!st.inicio && !st.rodando) return "";
  const n = st.total || 8, f = st.feitas || 0, dec = (Date.now() / 1000) - (st.inicio || Date.now() / 1000);
  const quem = (S.estado?.perfis || []).find(p => p.id === CP.perfilGerando)?.nome;
  const mot = st.motores || {};
  const linhas = Object.keys(MOTORES).map(k => `<div class="md-mot"><span class="md-dot ${/Parou|Falta/.test(mot[k] || "") ? "ruim" : /Terminou/.test(mot[k] || "") ? "ok" : st.rodando ? "vai" : ""}"></span>
      <b>${MOTORES[k]}</b><span>${esc(mot[k] || (st.rodando ? "Esperando…" : "—"))}</span></div>`).join("");
  const rec = (st.recusadas || []).length ? `<div class="md-st" style="color:#fbbf24">A IA recusou ${st.recusadas.length}: ${esc(st.recusadas.join(", "))}. Fotos/roupas mais comportadas costumam passar.</div>` : "";
  if (st.rodando) return `<div class="md-card vai">
      <div class="md-card-top"><b>Gerando capas${quem ? ` de ${esc(quem)}` : ""}</b><span>${f} de ${n} · ${mdTempo(dec)}</span></div>
      <div class="md-barra-p"><i style="width:${Math.max(3, (f / n) * 100)}%"></i></div>${linhas}
      ${rec}<button class="md-bt2 parar" onclick="mdParar()">Parar</button></div>`;
  if (st.falha === "login") return `<div class="md-card ruim"><div class="md-card-top"><b>Não gerou: falta logar</b></div>
      <div class="md-st">Falta login no ${(st.falta_login || ["Gemini", "ChatGPT"]).join(" e no ")}. Clique abaixo, entre na conta, feche a janela e clique em Gerar capas de novo.</div>
      <button class="md-bt2" onclick="mdLogin()">Abrir pra logar</button></div>`;
  if (st.falha && !f) return `<div class="md-card ruim"><div class="md-card-top"><b>Não gerou nenhuma capa</b></div><div class="md-st">${esc(st.falha)}</div>${linhas}${rec}</div>`;
  return `<div class="md-card ok"><div class="md-card-top"><b>${f} de ${n} capas prontas${quem ? ` · ${esc(quem)}` : ""}</b></div>
      ${st.falha ? `<div class="md-st">Algumas não saíram: ${esc(st.falha)}</div>` : ""}${rec}</div>`;
}
function mdCapasRender() {
  const box = $("#mdCapas"); if (!box) return;
  const ps = S.estado?.perfis || [], st = CP.st || {}, L = CP.lista;
  if (!CP.perfil) CP.perfil = S.estado?.perfil?.id || ps[0]?.id || "";
  const nome = ps.find(p => p.id === CP.perfil)?.nome || "";
  const foto = CP.foto?.ver || (L.ref ? `/media/${encodeURI(L.ref)}` : "");
  const pode = !!(CP.foto || L.ref) && !st.rodando;
  box.innerHTML = `
    <div><h3>Capas da modelo</h3><div class="md-sub">1. Escolha a conta · 2. Arraste a foto da modelo do Pinterest · 3. Gerar capas</div></div>
    <div class="md-perfis">${ps.map(p => `<button class="${p.id === CP.perfil ? "on" : ""}" onclick="mdPerfil('${esc(p.id)}')">${esc(p.nome)}</button>`).join("")}</div>
    <div class="md-solta" id="mdSolta">
      ${foto ? `<img src="${esc(foto)}">` : `<div class="md-seta">⤓</div>`}
      <div>${CP.foto ? "<b>Foto nova</b> · ainda não gerou" : foto ? "Modelo atual · arraste outra foto pra trocar" : `Arraste aqui a foto da modelo de <b>${esc(nome)}</b>`}</div>
    </div>
    <button class="md-gerar" ${pode ? "" : "disabled"} onclick="mdGerar()">${st.rodando ? "Gerando…" : `Gerar capas de ${esc(nome)}`}</button>
    ${mdStatusHtml()}
    <div class="md-tit2">Capas de ${esc(nome)} <small>${L.capas.length}</small></div>
    ${L.capas.length ? `<div class="md-grade">${L.capas.map(r => `<div class="md-c ${(st.arquivos || []).some(a => r.endsWith(a)) ? "nova" : ""}" onclick="window.open('/media/${encodeURI(r)}')">
        <img loading="lazy" src="${thumb(r, 0, 220)}"><button class="md-x" title="Remover capa" onclick="event.stopPropagation();mdTirar('${esc(r)}')">✕</button></div>`).join("")}</div>`
      : `<div class="md-vazio">Nenhuma capa ainda.</div>`}`;
  const z = $("#mdSolta");
  z.addEventListener("dragover", e => { e.preventDefault(); z.classList.add("sobre"); });
  z.addEventListener("dragleave", () => z.classList.remove("sobre"));
  z.addEventListener("drop", mdCapasSoltar);
}
async function mdLista() {
  try { CP.lista = await api("/api/capas/modelo?perfil=" + encodeURIComponent(CP.perfil)); } catch { CP.lista = { ref: "", capas: [] }; }
}
async function mdCapasTick() {
  const antes = CP.st?.rodando;
  try { CP.st = await api("/api/capas/status"); } catch { CP.st = {}; }
  if (antes && !CP.st.rodando) (CP.st.feitas ? notificar : aviso)(CP.st.feitas ? `${CP.st.feitas} capas prontas` : "A geração parou sem capas", CP.st.feitas ? "ok" : "erro");
  await mdLista(); mdCapasRender();
  clearTimeout(CP.timer);
  if (CP.st.rodando && $("#modelos") && !$("#modelos").hidden) CP.timer = setTimeout(mdCapasTick, 2000);
}
async function mdPerfil(id) { CP.perfil = id; CP.foto = null; await mdLista(); mdCapasRender(); }
async function mdTirar(r) {
  if (await tentar(() => api("/api/capas/remover", { rel: r }), "Capa removida")) { await mdLista(); mdCapasRender(); }
}
async function mdCapasSoltar(ev) {
  ev.preventDefault(); $("#mdSolta")?.classList.remove("sobre");
  const dt = ev.dataTransfer;
  const arq = [...(dt.files || [])].find(f => f.type.startsWith("image/"));
  if (arq) {
    const b64 = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(arq); });
    CP.foto = { b64, ver: b64 };
  } else {
    const html = dt.getData("text/html") || "";
    let url = (html.match(/<img[^>]+src="([^"]+)"/i) || [])[1] || dt.getData("text/uri-list") || dt.getData("text/plain") || "";
    url = url.split("\n")[0].trim().replace(/&amp;/g, "&");
    if (!/^https?:/.test(url)) return aviso("Não deu pra pegar essa imagem. Arraste a foto em si.", "erro", 3500);
    url = url.replace(/\/(236x|474x|564x|736x)\//, "/originals/");  // Pinterest: pega a foto grande
    CP.foto = { url, ver: url };
  }
  mdCapasRender();
}
async function mdGerar() {
  const corpo = { perfil: CP.perfil };
  if (CP.foto?.b64) corpo.b64 = CP.foto.b64; else if (CP.foto?.url) corpo.url = CP.foto.url; else corpo.rel = CP.lista.ref;
  const nome = (S.estado?.perfis || []).find(p => p.id === CP.perfil)?.nome || "";
  if (await tentar(() => api("/api/capas/gerar", corpo), `Começou: capas de ${nome}`)) {
    CP.foto = null; CP.perfilGerando = CP.perfil; localStorage.capasPerfil = CP.perfil; mdCapasTick();
  }
}
async function mdParar() { if (await tentar(() => api("/api/capas/parar", {}), "Geração parada")) mdCapasTick(); }
async function mdLogin() { await tentar(() => api("/api/capas/login", {}), "Abrindo o Chrome das capas pra logar…"); }
function mdCapasLigar() { if (!CP.perfilGerando) CP.perfilGerando = localStorage.capasPerfil || ""; }

function mdW() { return $("#mdWeb webview"); }
function mdBuscar() {
  const q = $("#mdQ").value.trim(); if (!q || !mdW()) return;
  mdW().loadURL("https://br.pinterest.com/search/pins/?q=" + encodeURIComponent(q));
}
function mdNav(a) {
  const w = mdW(); if (!w) return;
  if (a === "voltar" && w.canGoBack()) w.goBack();
  if (a === "avancar" && w.canGoForward()) w.goForward();
  if (a === "recarregar") w.reload();
  if (a === "inicio") w.loadURL("https://br.pinterest.com/");
}

// ----- Bots (TikTok e Instagram): conta nova → aquecendo → pronta → postando -----
const BOTS = {
  tiktok: { api: "/api/tiktok", nome: "TikTok", rota: "tiktok" },
  insta: { api: "/api/insta", nome: "Instagram", rota: "insta" },
};
const BT = { aba: { tiktok: "aquecendo", insta: "aquecendo" }, timer: 0, d: {} };
const btFase = ct => ct.ativa === false ? (ct.fase === "nova" ? "nova" : "aquecida") : (ct.fase === "nova" && ct.ativa !== true ? "nova" : "aquecendo");
TELAS.tiktok = () => botTela("tiktok");
TELAS.insta = () => botTela("insta");
async function botTela(k) {
  const B = BOTS[k];
  let d; try { d = await api(B.api); } catch { return; }
  BT.d[k] = d;
  const c = d.config, e = d.estado, ag = e.agora, hoje = e.dia, ig = k === "insta";
  const uso = new Set([...(d.em_uso || c.contas.map(x => x.nome)), ...c.contas.filter(x => x.demo).map(x => x.nome)]), nDias = c.dias_aquecer || 5;
  const contas = c.contas.map((ct, i) => ({ ct, i, f: btFase(ct) }));
  const aq = contas.filter(x => x.f !== "aquecida"), pr = contas.filter(x => x.f === "aquecida");
  const posts = e.plano.filter(s => s.tipo === "post"), sess = e.plano.filter(s => s.tipo !== "post");
  const feitos = l => l.filter(s => s.status === "feito").length;
  const aba = BT.aba[k];
  const demo = new Set(c.contas.filter(x => x.demo).map(x => x.nome));
  const av = n => `<div class="it-av" style="--c:${itCor(n)}">${esc(n[0].toUpperCase())}</div>`;
  const bt = (t, on, cls = "fant", tit = "") => `<button class="btn ${cls} mini-btn" ${tit ? `title="${tit}"` : ""} onclick="${on}">${t}</button>`;
  const lixo = i => bt(ic("lixo"), `btTirar('${k}',${i})`, "fant", "Tirar da lista");
  const rodandoEsta = n => d.rodando && ag && ag.conta === n;

  const linhaAq = ({ ct, i, f }) => {
    const n = ct.nome, dias = ((e.total || {})[n]?.dias || []).length, prox = e.plano.find(s => s.conta === n && s.status === "esperando" && s.tipo !== "post");
    if (f === "nova") return `<div class="bt-l">${av(n)}<div class="ct2-vn"><b>@${esc(n)}${demo.has(n) ? ` <span class="etiq">exemplo</span>` : ""}</b><small>Nova</small></div>
      <button class="btn pri" onclick="btSet('${k}',${i},{ativa:true,fase:'aquecendo'})">🔥 Aquecer</button>${lixo(i)}</div>`;
    const pct = Math.min(100, Math.round(dias / nDias * 100));
    const jaHoje = (((e.total || {})[n]?.dias) || []).includes(hoje), pref = hoje.slice(8) + "/" + hoje.slice(5, 7);
    const falhas = (e.log || []).filter(l => l.startsWith(pref) && l.includes(` ${n}: parou`));
    const motivo = falhas.length ? falhas[falhas.length - 1].split("parou ·").pop().trim() : "";
    const stHoje = rodandoEsta(n) ? `<span class="etiq azul">${ic("play")}Aquecendo agora</span>` : jaHoje ? `<span class="etiq bom">${ic("ok")}Aqueceu hoje</span>`
      : falhas.length ? `<span class="etiq ruim" title="${esc(motivo)}">${ic("alerta")}Não aqueceu hoje</span>` : `<span class="etiq amar">${ic("relogio")}Ainda não hoje</span>`;
    return `<div class="bt-l">${av(n)}<div class="ct2-vn"><b>@${esc(n)}${demo.has(n) ? ` <span class="etiq">exemplo</span>` : ""}</b>
        <small>${rodandoEsta(n) ? `<span class="md-dot vai"></span> ${esc(ag.fase || "Rodando")}` : `${dias} de ${nDias} dias aquecidos${!jaHoje && motivo ? ` · ${esc(motivo)}` : prox && !jaHoje ? ` · próxima às ${prox.hora}` : ""}`}</small>
        <div class="bt-barra"><i style="width:${pct}%"></i></div></div>
      ${stHoje}
      ${bt(ic("play"), `btRodar('${k}','${esc(n)}')`, "fant", "Aquecer agora")}
      ${bt(ic("ok") + "Já está pronta", `btSet('${k}',${i},{ativa:false,fase:'aquecida'})`)}
      ${bt(ic("pause"), `btSet('${k}',${i},{ativa:false,fase:'nova'})`, "fant", "Pausar")}${lixo(i)}</div>`;
  };
  const linhaPr = ({ ct, i }) => {
    const n = ct.nome, fora = !uso.has(n);
    const meus = posts.filter(s => s.conta === n), postou = ((e.postou || {})[n] || {})[hoje] || 0;
    const ritmo = { "8": `${c.posts_8 || 8} por dia`, "1h": "1 por hora" }[ct.post];
    let meio, acao;
    if (!ig) { meio = "Pronta"; acao = `<button class="btn pri" onclick="ir('lote')">${ic("filme")}Preparar vídeos</button>`; }
    else if (fora) { meio = `Fora do limite de ${c.max_por_mae || 6} contas por mãe`; acao = ""; }
    else if (!ritmo) { meio = "Pronta pra postar"; acao = `<button class="btn pri" onclick="btPreparar(${i})">${ic("filme")}Preparar vídeos</button>`; }
    else { meio = `Postando ${ritmo} · hoje ${postou}${meus.length ? " de " + meus.length : ""} · ${(d.fila || {})[n] ?? 0} vídeos novos`;
      acao = `${(d.fila || {})[n] ? `<span class="etiq bom">Postando</span>` : `<button class="btn mini-btn" onclick="ir('lote')" title="Acabaram os vídeos novos"><span class="etiq ruim">Sem vídeos</span></button>`}${bt(ic("seta"), `btPostar('${esc(n)}')`, "fant", "Postar 1 agora")}${bt(ic("config"), `btPreparar(${i})`, "fant", "Mudar ritmo")}${bt(ic("pause"), `btSet('insta',${i},{post:''})`, "fant", "Parar de postar")}`; }
    return `<div class="bt-l ${fora ? "ig-off" : ""}">${av(n)}<div class="ct2-vn"><b>@${esc(n)}${demo.has(n) ? ` <span class="etiq">exemplo</span>` : ""}</b><small>${rodandoEsta(n) ? `<span class="md-dot vai"></span> ${esc(ag.fase || "")}` : meio}</small></div>
      ${acao}${bt(ic("refazer"), `btSet('${k}',${i},{ativa:true,fase:'aquecendo'})`, "fant", "Voltar a aquecer")}${lixo(i)}</div>`;
  };
  const grupos = (lista, fn, vazio) => {
    if (!lista.length) return `<div class="bt-vazio">${vazio}</div>`;
    const ms = ig ? [...new Set(lista.map(x => x.ct.mae || ""))] : [""];
    return ms.map(m => `<div class="card bt-g">${ig ? `<div class="bt-gt">${m ? "@" + esc(m) : "Sem conta-mãe"}<small>${lista.filter(x => (x.ct.mae || "") === m).length}</small>
        ${ig && aba === "aquecendo" && m ? (d.lote?.mae === m && d.lote.contas.length ? `<span class="etiq azul">Aquecendo ${d.lote.feitas + 1} de ${d.lote.contas.length}</span>`
          : bt(ic("play") + "Aquecer todas agora", `btAquecerMae('${esc(m)}')`)) : ""}</div>` : ""}
      ${lista.filter(x => !ig || (x.ct.mae || "") === m).map(fn).join("")}</div>`).join("");
  };
  const num = (t, v) => `<label>${t}<span>${v}</span></label>`;
  const inp = (key, v, min, max) => `<input type="number" min="${min}" max="${max}" value="${v}" onchange="btSalvar('${k}',{${key}:+this.value})">`;
  const par = (key, v, min, max) => `<input type="number" min="${min}" max="${max}" value="${v[0]}" onchange="btSalvar('${k}',{${key}:[+this.value,${v[1]}]})"> a <input type="number" min="${min}" max="${max}" value="${v[1]}" onchange="btSalvar('${k}',{${key}:[${v[0]},+this.value]})">`;
  const corSt = { esperando: "", rodando: "azul", feito: "bom", erro: "ruim" }, nomeSt = { esperando: "Esperando", rodando: "Rodando", feito: "Feito", erro: "Erro" };

  const corpo = {
    aquecendo: `<div class="bt-cab"><b>Contas aquecendo</b>${bt(ic("mais") + "Adicionar conta", `btNova('${k}')`, "pri")}</div>
      ${grupos(aq, linhaAq, "Nenhuma conta aquecendo. Clique em Adicionar conta.")}`,
    prontas: `<div class="bt-cab"><b>Contas prontas</b></div>${grupos(pr, linhaPr, "Nenhuma conta pronta ainda. Quando terminar de aquecer, ela aparece aqui.")}`,
    agenda: `<div class="ig-baixo" style="margin-top:0"><div class="card tt-box"><div class="ct2-vcab"><span>Hoje <small>${e.plano.length}</small></span>${bt("Sortear de novo", `btSalvar('${k}',{replanejar:true})`)}</div>
        ${e.plano.length ? `<div class="tt-plano">${e.plano.map(s => `<div class="tt-linha"><span class="tt-h">${esc(s.hora)}</span><span class="tt-c">@${esc(s.conta)}</span>
          <span class="tt-m">${s.tipo === "post" ? "Post" : "Aquecer " + s.min + " min"}</span><span class="etiq ${corSt[s.status] || ""}">${nomeSt[s.status] || esc(s.status)}</span></div>`).join("")}</div>`
        : `<div class="bt-vazio">Nada pra hoje.</div>`}</div>
      <div class="card tt-box"><div class="ct2-vcab"><span>Histórico</span></div><div class="tt-log">${e.log.slice().reverse().map(l => `<div>${esc(l)}</div>`).join("") || "Nada ainda."}</div></div></div>`,
    ajustes: `<div class="ig-baixo" style="margin-top:0"><div class="card tt-box"><div class="tt-aj">
        ${num("Dias pra ficar pronta", inp("dias_aquecer", nDias, 1, 30))}
        ${ig ? num("Contas por mãe", inp("max_por_mae", c.max_por_mae || 6, 1, 20)) + num("Posts no ritmo diário", inp("posts_8", c.posts_8 || 8, 1, 20)) : ""}
        ${num("Horário", `das <input type="number" min="0" max="23" value="${c.janela[0]}" onchange="btSalvar('${k}',{janela:[+this.value,${c.janela[1]}]})"> às <input type="number" min="1" max="24" value="${c.janela[1]}" onchange="btSalvar('${k}',{janela:[${c.janela[0]},+this.value]})">`)}
        ${num("Minutos aquecendo", `${inp("min_minutos", c.min_minutos, 2, 60)} a ${inp("max_minutos", c.max_minutos, 2, 90)}`)}
        ${num("Vezes por dia", par("sessoes_por_dia", c.sessoes_por_dia, 1, 4))}
        ${num("Curtidas", par("curtidas", c.curtidas, 0, 20))}
        ${num("Chance de comentar", `<input type="number" min="0" max="100" value="${Math.round(c.chance_comentar * 100)}" onchange="btSalvar('${k}',{chance_comentar:this.value/100})"> %`)}
      </div></div>
      <div class="card tt-box"><div class="ct2-vcab"><span>Comentários</span></div>
        <textarea class="tt-com" onchange="btSalvar('${k}',{comentarios:this.value.split('\\n').map(x=>x.trim()).filter(Boolean)})">${esc(c.comentarios.join("\n"))}</textarea></div></div>`,
  }[aba];

  const abas = [["aquecendo", "Aquecendo", aq.length], ["prontas", "Prontas", pr.length], ["agenda", "Hoje", e.plano.length - feitos(e.plano) || ""], ["ajustes", "Ajustes", ""]];
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Bot ${B.nome}</h1><p>Aquece as contas novas sozinho no celular: assiste, curte e segue com calma até a conta ficar pronta pra postar.</p></div>
    <div class="acoes"><label class="ig-chave"><label class="tt-sw"><input type="checkbox" ${c.ligado ? "checked" : ""} onchange="btSalvar('${k}',{ligado:this.checked${ig ? ",postar:true" : ""}})"><i></i></label><b>${c.ligado ? "Bot ligado" : "Bot desligado"}</b></label></div></div>
  <div class="it-kpis">
    <div class="it-kpi ${aq.filter(x => x.f !== "nova").every(x => (((e.total || {})[x.ct.nome]?.dias) || []).includes(hoje)) ? "bom" : "ruim"}"><div class="it-kpi-i">${ic("relogio")}</div><div><b>${aq.filter(x => x.f !== "nova" && (((e.total || {})[x.ct.nome]?.dias) || []).includes(hoje)).length}/${aq.filter(x => x.f !== "nova").length}</b><span>aqueceram hoje</span><small>${aq.length} em aquecimento</small></div></div>
    <div class="it-kpi bom"><div class="it-kpi-i">${ic("ok")}</div><div><b>${pr.length}</b><span>prontas</span></div></div>
    <div class="it-kpi roxo"><div class="it-kpi-i">${ic(ig ? "seta" : "play")}</div><div><b>${ig ? `${feitos(posts)}/${posts.length}` : `${feitos(sess)}/${sess.length}`}</b><span>${ig ? "posts hoje" : "sessões hoje"}</span></div></div>
    <div class="it-kpi ${d.rodando ? "amar" : ""}"><div class="it-kpi-i">${ic("celular")}</div><div><b>${d.rodando && ag ? "@" + esc(ag.conta) : c.ligado ? "Esperando" : "Desligado"}</b>
      <span>${d.rodando && ag ? esc(ag.fase || "") : c.ligado ? "próxima: " + (e.plano.find(s => s.status === "esperando")?.hora || "amanhã") : "ligue o bot"}</span></div>
      ${d.rodando ? `<button class="btn mini-btn" style="margin-left:auto" onclick="btParar('${k}')">${ic("x")}Parar</button>` : ""}</div>
  </div>
  <div class="bt-abas">${abas.map(([id, t, n]) => `<button class="${aba === id ? "on" : ""}" onclick="BT.aba.${k}='${id}';botTela('${k}')">${t}${n !== "" ? `<span>${n}</span>` : ""}</button>`).join("")}</div>
  ${corpo}`;
  clearTimeout(BT.timer);
  BT.timer = setTimeout(() => { if (S.rota === B.rota) botTela(k); }, d.rodando || d.lote?.contas.length ? 4000 : 20000);
}
async function btSalvar(k, x) { if (await tentar(() => api(BOTS[k].api + "/config", x), "Salvo")) botTela(k); }
async function btSet(k, i, campos) {
  const d = await api(BOTS[k].api); Object.assign(d.config.contas[i], campos);
  btSalvar(k, { contas: d.config.contas });
}
async function btNova(k) {
  const nome = (prompt("@ da conta:") || "").trim().replace(/^@/, ""); if (!nome) return;
  const d = await api(BOTS[k].api), nova = { nome, ativa: true, fase: "aquecendo", app: 1 };
  if (k === "insta") { const ms = [...new Set(d.config.contas.map(x => x.mae).filter(Boolean))];
    nova.mae = (prompt("@ da conta-mãe (de onde vêm os vídeos):", ms[0] || "") || "").trim().replace(/^@/, ""); }
  d.config.contas.push(nova); btSalvar(k, { contas: d.config.contas });
}
async function btTirar(k, i) {
  const d = await api(BOTS[k].api), ct = d.config.contas[i];
  if (!await dialogo({ titulo: `Tirar @${ct.nome}?`, texto: "Sai só da lista do bot. A conta continua existindo.", ok: "Tirar", perigo: true })) return;
  d.config.contas.splice(i, 1); btSalvar(k, { contas: d.config.contas });
}
async function btRodar(k, conta) { if (await tentar(() => api(BOTS[k].api + "/rodar", { conta }), `Aquecendo @${conta}`)) setTimeout(() => botTela(k), 1500); }
async function btPostar(conta) { if (await tentar(() => api("/api/insta/rodar", { conta, postar: true }), `Postando em @${conta}`)) setTimeout(() => botTela("insta"), 1500); }
async function btAquecerMae(mae) { if (await tentar(() => api("/api/insta/aquecer_mae", { mae }), `Aquecendo @${mae}`)) setTimeout(() => botTela("insta"), 1500); }
async function btParar(k) { if (await tentar(() => api(BOTS[k].api + "/parar", {}), "Parado")) botTela(k); }
function btPreparar(i) {
  const d = BT.d.insta, c = d.config, ct = c.contas[i], mae = ct.mae || ct.nome, n = (d.pasta || {})[mae] ?? (d.fila || {})[ct.nome] ?? 0;
  const op = (v, t, sub) => `<button class="bt-op ${ct.post === v ? "on" : ""}" onclick="fecharModal();btSet('insta',${i},{post:'${v}'});btSalvar('insta',{postar:true})"><b>${t}</b><small>${sub}</small></button>`;
  modal(`<div class="modal simples" style="width:min(460px,92vw)"><h3>Preparar vídeos · @${esc(ct.nome)}</h3>
    <div class="bt-pasta">${ic("pasta")}<div><b>${n} vídeos</b><small>de @${esc(mae)}</small></div>
      <button class="btn fant mini-btn" style="margin-left:auto" onclick="fecharModal();ir('lote')">${ic("mais")}Criar mais</button></div>
    ${n ? `<div class="bt-ops">${op("8", `${c.posts_8 || 8} por dia`, "espalhados no dia")}${op("1h", "1 por hora", "o dia todo")}</div>`
      : `<p class="bt-vazio">Sem vídeos ainda.</p><div class="faixa" style="justify-content:flex-end"><button class="btn pri" onclick="fecharModal();ir('lote')">${ic("mais")}Criar vídeos</button></div>`}
  </div>`);
}

const CT = { d: [], aberto: "", add: "", edit: "", email: "", mods: [], mod: "m1" };
const CT_ST = { nova: ["cinza", "Nova"], aquecendo: ["amar", "Aquecendo"], ativa: ["bom", "Postando"], pausada: ["cinza", "Pausada"], banida: ["ruim", "Bloqueada"] };
TELAS.contas = async (so) => {
  if (!so) { CT.d = await api("/api/contas"); CT.mods = await api("/api/modulos"); }
  const nMod = m => CT.d.filter(c => c.modulo === m).reduce((n, c) => n + 1 + (c.variacoes || []).length, 0);
  const cs = filtra(CT.d.filter(c => c.modulo === CT.mod), c => c.conta + (c.email || "") + (c.variacoes || []).map(v => v.conta + v.nome + v.email).join(" "));
  const totVar = CT.d.reduce((n, c) => n + (c.variacoes || []).length, 0);
  const totAg = CT.d.reduce((n, c) => n + c.agendados, 0);
  const foto = c => c.foto ? `<img class="ct2-foto" src="${media(c.foto)}" loading="lazy">` : `<div class="ct2-foto ct2-sem" style="--c:${itCor(c.conta)}">${esc(c.conta[0].toUpperCase())}</div>`;
  const stEtiq = st => { const [cl, t] = CT_ST[st] || CT_ST.nova; return `<span class="etiq ${cl}">${t}</span>`; };
  const formVar = (c, v, i) => `<div class="ct2-form">
      <input class="inp" id="cv-conta" placeholder="@ da conta" value="${esc(v?.conta || "")}">
      <input class="inp" id="cv-nome" placeholder="Nome no perfil (ex: Rafa Lima)" value="${esc(v?.nome || "")}">
      <input class="inp" id="cv-email" placeholder="E-mail (variação com ponto)" value="${esc(v?.email || "")}">
      <select class="inp" id="cv-status">${Object.entries(CT_ST).map(([k, [, t]]) => `<option value="${k}" ${(v?.status || "nova") === k ? "selected" : ""}>${t}</option>`).join("")}</select>
      <input class="inp ct2-obs" id="cv-obs" placeholder="Observação (opcional)" value="${esc(v?.obs || "")}">
      <button class="btn pri" onclick="ctSalvarVar(${js(c.perfil)},${i ?? -1})">${ic("check")}${v ? "Salvar" : "Adicionar"}</button>
      <button class="btn fant" onclick="CT.add='';CT.edit='';TELAS.contas(1)">Cancelar</button></div>`;
  const card = c => {
    const vs = c.variacoes || [], aberto = CT.aberto === c.perfil || vs.length <= 6;
    return `<div class="card ct2 ${c.ativo ? "on" : ""}">
    <div class="ct2-matriz">
      ${foto(c)}
      <div class="ct2-info">
        <div class="ct2-l1"><b>@${esc(c.conta)}</b>${c.ativo ? `<span class="etiq azul">Perfil em uso</span>` : ""}
          <small>${c.logado ? `<span class="ct-st ok"></span>Logada` : `<span class="ct-st"></span>Não logada`}${c.usado ? ` · aberta ${ha(c.usado).toLowerCase()}` : ""}</small></div>
        <div class="ct2-email">${CT.email === c.perfil
          ? `<input class="inp" id="ct-email" placeholder="gmail base (ex: fulana@gmail.com)" value="${esc(c.email || "")}" onkeydown="if(event.key==='Enter')ctSalvarEmail(${js(c.perfil)});if(event.key==='Escape'){CT.email='';TELAS.contas(1)}">
             <button class="btn pri mini-btn" onclick="ctSalvarEmail(${js(c.perfil)})">${ic("check")}</button>`
          : `${ic("conversa")}<span>${c.email ? esc(c.email) : "<i>sem e-mail</i>"}</span>${(() => { const n = CT.d.filter(x => x.email && x.email === c.email).length; return n > 1 ? `<small>· mesmo de ${n - 1} outro(s)</small>` : ""; })()}
             <button class="btn fant mini-btn" title="Editar e-mail" onclick="CT.email=${js(c.perfil)};TELAS.contas(1)">${ic("texto")}</button>`}</div>
        <div class="ct2-nums">
          <div><b>${c.videos}</b><small>Prontos</small></div><div><b>${c.agendados}</b><small>Agendados</small></div>
          <div><b>${c.postados}</b><small>Postados</small></div><div class="roxo"><b>${vs.length}</b><small>Variações</small></div>
          ${c.erros ? `<div class="erro"><b>${c.erros}</b><small>Com erro</small></div>` : ""}</div>
      </div>
      <div class="ct2-acoes">
        ${c.ativo ? "" : `<button class="btn pri" onclick="trocarPerfil(${js(c.perfil)})">${ic("check")}Usar este perfil</button>`}
        <div class="ct2-mini">
          <button class="btn fant mini-btn" title="Abrir no Chrome" onclick="abrirConta(${js(c.conta)},'perfil')" ${c.chrome ? "" : "disabled"}>${ic("tela")}</button>
          <button class="btn fant mini-btn" title="Interações: abre comentários e DMs desta conta" onclick="itLer(${js(c.conta)})">${ic("conversa")}</button>
          <button class="btn fant mini-btn" title="Business Suite" onclick="abrirConta(${js(c.conta)},'business')">${ic("calendario")}</button>
          <button class="btn fant mini-btn" title="Renomear" onclick="ctRenomear(${js(c.perfil)},${js(c.conta)})">${ic("texto")}</button>
          <select class="inp ct2-mod" title="Mover essa conta (e as variações dela) pra outro módulo" onchange="ctModulo(${js(c.perfil)},this.value)">${CT.mods.map(m => `<option value="${m.id}" ${m.id === c.modulo ? "selected" : ""}>${esc(m.nome)}</option>`).join("")}</select>
        </div>
      </div>
    </div>
    <div class="ct2-vars">
      <div class="ct2-vcab"><span>Variações <small>mesma modelo e mesmos vídeos, outro @, nome e foto</small></span>
        <button class="btn fant mini-btn" onclick="CT.add=${js(c.perfil)};CT.edit='';TELAS.contas(1)">${ic("mais")}Nova variação</button></div>
      ${CT.add === c.perfil ? formVar(c) : ""}
      ${vs.length ? `<div class="ct2-vlista">${(aberto ? vs : vs.slice(0, 6)).map((v, i) => CT.edit === c.perfil + ":" + i ? formVar(c, v, i) : `
        <div class="ct2-v"><div class="it-av" style="--c:${itCor(v.conta)}">${esc(v.conta[0].toUpperCase())}</div>
          <div class="ct2-vn"><b>@${esc(v.conta)}</b><small>${esc(v.nome || "sem nome")}${v.email ? ` · ${esc(v.email)}` : ""}${v.obs ? ` · ${esc(v.obs)}` : ""}</small></div>
          <span class="ct2-vlog" title="${v.logado ? "Chrome logado no Instagram: pronta pra agendar" : "Abra o Chrome e entre no Instagram dela"}">${v.logado ? `<span class="ct-st ok"></span>Logada${v.agendados ? ` · ${v.agendados} agend.` : ""}` : `<span class="ct-st"></span>Não logada`}</span>
          ${stEtiq(v.status)}
          <button class="btn fant mini-btn" title="Abrir o Instagram no Chrome dela" onclick="abrirConta(${js(v.conta)},'perfil')">${ic("tela")}</button>
          <button class="btn fant mini-btn" title="Interações: abre comentários e DMs dela" onclick="itLer(${js(v.conta)})">${ic("conversa")}</button>
          <button class="btn fant mini-btn" title="Abrir o Business Suite dela" onclick="abrirConta(${js(v.conta)},'business')">${ic("calendario")}</button>
          <button class="btn fant mini-btn" title="Editar" onclick="CT.edit=${js(c.perfil + ":" + i)};CT.add='';TELAS.contas(1)">${ic("texto")}</button>
          <button class="btn fant mini-btn" title="Tirar da lista" onclick="ctTirarVar(${js(c.perfil)},${i},${js(v.conta)})">${ic("lixo")}</button></div>`).join("")}</div>
        ${!aberto ? `<button class="btn fant ct2-mais" onclick="CT.aberto=${js(c.perfil)};TELAS.contas(1)">Ver todas (${vs.length})</button>` : ""}`
      : CT.add === c.perfil ? "" : `<div class="ct2-vazio">Nenhuma variação ainda.</div>`}
    </div></div>`;
  };
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Contas</h1><p>Cada perfil (modelo) e as variações dele. Abra o Chrome de cada conta por aqui.</p></div>
    <div class="acoes"><input class="inp" id="novoPerfil" placeholder="Nome do novo perfil" style="width:200px" onkeydown="if(event.key==='Enter')criarPerfil()"><button class="btn pri" onclick="criarPerfil()">${ic("mais")}Novo perfil</button></div></div>
  <div class="it-kpis">
    <div class="it-kpi azul"><div class="it-kpi-i">${ic("perfil")}</div><div><b>${CT.d.length}</b><span>perfis (modelos)</span></div></div>
    <div class="it-kpi roxo"><div class="it-kpi-i">${ic("camadas")}</div><div><b>${totVar}</b><span>variações</span></div></div>
    <div class="it-kpi bom"><div class="it-kpi-i">${ic("ok")}</div><div><b>${CT.d.length + totVar}</b><span>contas no total</span></div></div>
    <div class="it-kpi amar"><div class="it-kpi-i">${ic("calendario")}</div><div><b>${totAg}</b><span>reels agendados</span></div></div>
  </div>
  <div class="mod-barra">${CT.mods.map((m, i) => {
    const ps = CT.d.filter(c => c.modulo === m.id), ag = ps.reduce((n, c) => n + c.agendados, 0);
    return `<div class="mod ${m.id === CT.mod ? "on" : ""}" onclick="CT.mod='${m.id}';TELAS.contas(1)">
      <div class="mod-i">${ic("celular")}</div>
      <div class="mod-t"><small>Módulo ${i + 1}</small><b>${esc(m.nome)}</b><span>${nMod(m.id)} contas · ${ag} agendados</span></div>
      <button class="btn fant mini-btn" title="Renomear módulo" onclick="event.stopPropagation();ctModRenomear('${m.id}')">${ic("texto")}</button></div>`; }).join("")}</div>
  <div class="ct2-lista">${cs.map(card).join("") || `<div class="vazio">${ic("celular")}${S.q ? "Nenhuma conta com essa busca neste módulo." : "Nenhuma conta neste módulo ainda. Abra outro módulo e use o seletor “Módulo” no card da conta pra trazer ela pra cá."}</div>`}</div>`;
  if (CT.add || CT.edit) setTimeout(() => $("#cv-conta")?.focus(), 30);
  else if (CT.email) setTimeout(() => $("#ct-email")?.focus(), 30);
};
async function ctSalvarVar(id, i) {
  const v = k => $("#cv-" + k).value;
  const corpo = { id, acao: i >= 0 ? "edit" : "add", i, conta: v("conta"), nome: v("nome"), email: v("email"), status: v("status"), obs: v("obs") };
  if (await tentar(() => api("/api/perfis/variacao", corpo), i >= 0 ? "Variação salva." : "Variação adicionada.")) { CT.add = ""; CT.edit = ""; TELAS.contas(); }
}
async function ctModulo(id, modulo) {
  if (await tentar(() => api("/api/perfis/modulo", { id, modulo }), "Movida de módulo.")) TELAS.contas();
}
function ctModRenomear(id) {
  const m = CT.mods.find(x => x.id === id);
  modal(`<div class="modal simples" style="width:min(420px,92vw)"><h3>Nome do módulo</h3>
    <input class="inp" id="mod-nome" value="${esc(m.nome)}" onkeydown="if(event.key==='Enter')ctModSalvar('${id}')">
    <div class="faixa" style="justify-content:flex-end;margin-top:14px"><button class="btn fant" onclick="fecharModal()">Cancelar</button><button class="btn pri" onclick="ctModSalvar('${id}')">${ic("check")}Salvar</button></div></div>`);
  setTimeout(() => { const e = $("#mod-nome"); e?.focus(); e?.select(); }, 30);
}
async function ctModSalvar(id) {
  const nome = $("#mod-nome").value.trim(); if (!nome) return;
  if (await tentar(() => api("/api/modulos/renomear", { id, nome }), "Renomeado.")) { fecharModal(); TELAS.contas(); }
}
async function ctSalvarEmail(id) {
  if (await tentar(() => api("/api/perfis/email", { id, email: $("#ct-email").value }), "E-mail salvo.")) { CT.email = ""; TELAS.contas(); }
}
async function ctTirarVar(id, i, conta) {
  if (!await dialogo({ titulo: `Tirar @${conta} da lista?`, texto: "Só sai do app. A conta no Instagram continua igual.", ok: "Tirar", perigo: true })) return;
  if (await tentar(() => api("/api/perfis/variacao", { id, acao: "del", i }), "Tirada da lista.")) TELAS.contas();
}
async function ctRenomear(id, atual) {
  perfilEditando = id; abrirPerfis();
}
// ----- interações: comentários "teste" + mensagens da DM, todas as contas juntas (bot_dm/interacoes.json) -----
const IT = { d: null, aba: "mensagens", st: "", conta: "", perfil: "" };
const IT_CORES = ["#3b82f6", "#a855f7", "#ec4899", "#14b8a6", "#f59e0b", "#22c55e", "#ef4444", "#eab308"];
const itCor = c => IT_CORES[[...String(c)].reduce((a, ch) => a + ch.charCodeAt(0), 0) % IT_CORES.length];
const itAv = u => `<div class="it-av" style="--c:${itCor(u)}">${esc((u || "?")[0].toUpperCase())}</div>`;
const itData = t => t ? new Date(t * 1000).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";
const IT_CST = { respondido: ["bom", "ok", "DM enviada"], pendente: ["amar", "relogio", "Sem resposta"], falhou: ["ruim", "x", "DM falhou"] };
// botão "Rodar bot agora": manda DM em todas as contas, pausas curtas; timer = fim previsto
const BOT = { t: null };
const mmss = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
async function botRodar(conta) {
  const r = await api("/api/bot/rodar", conta ? { conta } : {});
  if (r?.erro) { aviso(r.erro, "erro", 3500); return false; }
  BOT.rodava = true; botTick(); return true;
}
async function botParar() {
  const r = await api("/api/bot/parar", {});
  if (r?.erro) { aviso(r.erro, "erro", 3500); return; }
  aviso("Leitura cancelada.", "ok", 2500);
  botTick();
}
// botão de conversa nos cards da aba Contas (mãe ou variação): só abre Interações nela; ler é no botão lá dentro
async function itLer(conta) {
  IT.conta = conta; IT.st = "";
  await ir("interacoes");
}
async function botTick() {
  clearTimeout(BOT.t);
  const b = await api("/api/bot"), el = $("#bot-timer"), bt = $("#bot-rodar"), bp = $("#bot-parar");
  if (!el) return;
  document.querySelectorAll(".it-ler").forEach(x => x.disabled = !!b.rodando);
  if (bp) bp.style.display = b.rodando ? "" : "none";
  if (b.rodando) {
    const falta = (b.fim_previsto || b.agora) - b.agora;
    el.style.display = ""; bt.disabled = true;
    el.innerHTML = `<i class="it-gira"></i>Lendo${b.conta ? " @" + esc(b.conta) : ""} · ${b.contas_feitas || 0}/${b.contas_total || "?"} conta(s) · falta ~${mmss(falta)}`;
    BOT.t = setTimeout(botTick, 1000);
  } else {
    bt.disabled = false;
    if (b.acabou && b.agora - b.acabou < 600) { el.style.display = ""; el.textContent = `Leitura terminou · ${new Date(b.acabou*1000).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}`; }
    else el.style.display = "none";
    if (BOT.rodava) TELAS.interacoes();
  }
  BOT.rodava = b.rodando;
}
TELAS.interacoes = async (so) => {
  if (!so) IT.d = await api("/api/interacoes");
  setTimeout(botTick, 0);
  const d = IT.d, TODAS = "__todas";
  if (!so || !CT.d?.length) CT.d = await api("/api/contas");
  const grupos = (CT.d || []).map(c => ({ mae: c.conta, vars: (c.variacoes || []).map(v => v.conta).filter(Boolean) }));
  const contas = grupos.flatMap(g => [g.mae, ...g.vars]);
  const fotoDe = Object.fromEntries((CT.d || []).filter(c => c.foto).map(c => [c.conta, c.foto]));
  (S.estado?.perfis || []).forEach(p => { if (!contas.includes(p.nome)) { contas.push(p.nome); grupos.push({ mae: p.nome, vars: [] }); } });
  [...d.comentarios, ...d.mensagens].forEach(x => { if (!contas.includes(x.conta)) { contas.push(x.conta); grupos.push({ mae: x.conta, vars: [] }); } });
  if (!IT.conta || (IT.conta !== TODAS && !contas.includes(IT.conta))) IT.conta = TODAS;
  if (!IT.aba || IT.aba === "comentarios" && IT.primeira === undefined) { IT.aba = "mensagens"; IT.primeira = 1; }
  const stC = c => c.status || "pendente";
  const stM = m => m.de_mim ? "respondido" : "aguardando";
  const daConta = l => IT.conta === TODAS ? l : l.filter(x => x.conta === IT.conta);
  const coms = daConta(d.comentarios), msgs = daConta(d.mensagens);
  const esperandoDe = c => d.mensagens.filter(m => m.conta === c && !m.de_mim).length;
  const comsDe = c => d.comentarios.filter(x => x.conta === c).length;
  const info = c => (d.contas || {})[c] || null;
  const totEsp = d.mensagens.filter(m => !m.de_mim).length, totNaoLida = d.mensagens.filter(m => m.nao_lida).length;
  const totCom = d.comentarios.length, totComPend = d.comentarios.filter(c => stC(c) === "pendente").length;
  const lidas = contas.filter(c => info(c)?.ok).length, comErro = contas.filter(c => info(c) && !info(c).ok);
  const nunca = contas.filter(c => !info(c));
  let lista = IT.aba === "comentarios"
    ? filtra(coms.filter(c => !IT.st || stC(c) === IT.st), c => c.usuario + c.texto + c.conta)
    : filtra(msgs.filter(m => !IT.st || stM(m) === IT.st), m => m.usuario + m.nome + m.ultima + m.conta);
  if (IT.aba === "mensagens") lista.sort((x, y) => (x.de_mim - y.de_mim) || ((y.quando || 0) - (x.quando || 0)));
  const tagConta = c => IT.conta === TODAS ? `<span class="it-tag" style="--c:${itCor(c)}">@${esc(c)}</span>` : "";
  const linhaC = c => {
    const [cls, ico, txt] = IT_CST[stC(c)] || ["", "info", stC(c)];
    const dm = c.dm ? (c.dm.de_mim ? `<span class="etiq cinza">DM: você falou por último</span>`
                                   : `<span class="etiq azul" title="${esc(c.dm.ultima)}">${ic("conversa")}Respondeu na DM</span>`) : "";
    return `<div class="it-item">${itAv(c.usuario)}
      <div class="it-corpo"><div class="it-topo"><a class="it-u" onclick="itPerfil(${js(c.usuario)})">@${esc(c.usuario)}</a><span class="it-em">comentou</span>${tagConta(c.conta)}<span class="it-hora">${itData(c.quando || c.visto_em)}</span></div>
        <div class="it-bolha">“${esc(c.texto)}”</div>${c.obs ? `<small class="it-obs">${esc(c.obs)}</small>` : ""}</div>
      <div class="it-lado">${dm}<span class="etiq ${cls}">${ic(ico)}${txt}</span>
        <div class="it-bts">${c.reel ? `<button class="btn fant mini-btn" title="Abrir o reel" onclick="itLink(${js(c.reel)})">${ic("filme")}</button>` : ""}
        <button class="btn fant mini-btn" title="Abrir a DM de @${esc(c.conta)}" onclick="abrirConta(${js(c.conta)},'dm')">${ic("conversa")}</button></div></div></div>`;
  };
  const linhaM = m => `<div class="it-item${m.nao_lida ? " it-nova" : ""}${m.de_mim ? " it-ok" : ""}">${itAv(m.usuario)}
      <div class="it-corpo"><div class="it-topo"><a class="it-u" onclick="itPerfil(${js(m.usuario)})">@${esc(m.usuario)}</a>${m.nome ? `<span class="it-em">${esc(m.nome)}</span>` : ""}${m.pasta === "pedido" ? `<span class="etiq cinza">Pedido</span>` : ""}${tagConta(m.conta)}<span class="it-hora">${itData(m.quando)}</span></div>
        <div class="it-bolha ${m.de_mim ? "eu" : ""}">${m.de_mim ? "<i>Você:</i> " : ""}${esc(m.ultima)}</div></div>
      <div class="it-lado">${m.nao_lida ? `<span class="etiq azul">Não lida</span>` : ""}
        <span class="etiq ${m.de_mim ? "bom" : "amar"}">${ic(m.de_mim ? "ok" : "relogio")}${m.de_mim ? "Respondida" : "Esperando você"}</span>
        <div class="it-bts"><button class="btn prim mini-btn" title="Abrir a DM de @${esc(m.conta)} no Chrome" onclick="abrirConta(${js(m.conta)},'dm')">${ic("conversa")}Responder</button></div></div></div>`;
  const nC = s => coms.filter(c => stC(c) === s).length, nM = s => msgs.filter(m => stM(m) === s).length;
  const filtrosSt = IT.aba === "comentarios"
    ? [["pendente", "Sem resposta", nC("pendente")], ["respondido", "DM enviada", nC("respondido")], ["falhou", "DM falhou", nC("falhou")]]
    : [["aguardando", "Esperando você", nM("aguardando")], ["respondido", "Respondidas", nM("respondido")]];
  const estConta = c => { const i = info(c); return !i ? ["cinza", "Ainda não lida"] : i.ok ? ["ok", `Lida ${ha(i.em).toLowerCase()}`] : ["erro", i.erro || "Erro"]; };
  const ultLida = Math.max(0, ...contas.map(c => info(c)?.em || 0));
  const proxima = (() => { const t = new Date(); t.setHours(12, 0, 0, 0); if (t <= new Date()) t.setDate(t.getDate() + 1); return t; })();
  const proxTxt = `${proxima.getDate() === new Date().getDate() ? "hoje" : "amanhã"} às 12:00`;
  const btConta = (c, rot, sub, esp, ncom, st, vari) => `<button class="it-cb ${IT.conta === c ? "on" : ""}${vari ? " it-var" : ""}" onclick="IT.conta=${js(c)};IT.st='';redesenhar()">
      ${c === TODAS ? `<div class="it-av it-av-todas">${ic("conversa")}</div>` : fotoDe[c] ? `<img class="it-av it-foto" src="${media(fotoDe[c])}" loading="lazy">` : itAv(c)}
      <span class="it-cbn"><b>${esc(rot)}</b><small>${st ? `<i class="it-dot ${st}"></i>` : ""}${esc(sub)}</small></span>
      <span class="it-cbx">${esp ? `<b class="novo" title="${esp} esperando você">${esp}</b>` : ""}${ncom ? `<em title="comentaram teste">${ncom}</em>` : ""}</span></button>`;
  const kpi = (n, t, sub, cor, ico) => `<div class="it-kpi ${cor}"><div class="it-kpi-i">${ic(ico)}</div><div><b>${n}</b><span>${t}</span>${sub ? `<small>${sub}</small>` : ""}</div></div>`;
  const nomeSel = IT.conta === TODAS ? "Todas as contas" : "@" + IT.conta;
  const errSel = IT.conta !== TODAS && info(IT.conta) && !info(IT.conta).ok ? info(IT.conta) : null;
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Interações</h1><p>Quem comentou “teste” e quem chamou na DM, de todas as contas e variações. Mostra só o que chegou nas 24h antes da última leitura.</p></div>
    <div class="acoes"><span id="bot-timer" class="etiq azul" style="display:none"></span><button class="btn" onclick="TELAS.interacoes()">${ic("refazer")}Atualizar tela</button><button class="btn pri" id="bot-rodar" onclick="botRodar()">${ic("conversa")}Ler todas agora</button><button class="btn" id="bot-parar" style="display:none" onclick="botParar()">${ic("x")}Cancelar</button></div></div>
  <div class="it-rotina">${ic("relogio")}<span><b>Leitura automática todo dia às 12:00</b><small>${ultLida ? `Última leitura ${itData(ultLida)}` : "Nenhuma leitura ainda"} · próxima ${proxTxt}</small></span></div>
  <div class="it-kpis">
    ${kpi(totEsp, "esperando você", totNaoLida ? `${totNaoLida} não lida(s)` : "na DM de todas as contas", totEsp ? "amar" : "bom", "relogio")}
    ${kpi(d.mensagens.length, "conversas na DM", `${d.mensagens.length - totEsp} já respondidas`, "azul", "conversa")}
    ${kpi(totCom, "comentaram “teste”", totComPend ? `${totComPend} sem DM` : "nas últimas 24h", "roxo", "texto")}
    ${kpi(`${lidas}/${contas.length}`, "contas lidas", comErro.length ? `${comErro.length} com problema` : nunca.length ? `${nunca.length} nunca lida(s)` : "todas ok", comErro.length ? "ruim" : "bom", comErro.length ? "info" : "ok")}
  </div>
  <div class="it-grade">
    <aside class="card it-lista-contas">
      ${btConta(TODAS, "Todas as contas", `${contas.length} contas`, totEsp, totCom, "")}
      <div class="it-sep"></div>
      ${grupos.map(g => [g.mae, ...g.vars].map((c, k) => { const [st, sub] = estConta(c); return btConta(c, "@" + c, sub, esperandoDe(c), comsDe(c), st, k > 0); }).join("")).join(`<div class="it-sep"></div>`)}
    </aside>
    <section>
      <div class="it-cab"><div><h2>${esc(nomeSel)}</h2>${IT.conta !== TODAS ? `<small>${(() => { const g = grupos.find(g => g.vars.includes(IT.conta)); return g ? `Variação de @${esc(g.mae)}` : "Conta principal"; })()} · ${esc(estConta(IT.conta)[1])}</small>` : `<small>${contas.length} contas · ${grupos.length} perfil(s)</small>`}</div>
        ${IT.conta !== TODAS ? `<div class="faixa"><button class="btn fant mini-btn" onclick="abrirConta(${js(IT.conta)},'dm')">${ic("tela")}Abrir DM no Chrome</button><button class="btn pri mini-btn it-ler" onclick="botRodar(${js(IT.conta)})">${ic("refazer")}Ler esta agora</button></div>` : ""}</div>
      ${errSel ? `<div class="it-aviso">${ic("info")}@${esc(IT.conta)}: ${esc(errSel.erro || "erro")}${errSel.erro === "deslogada" ? " · entre de novo nessa conta no Chrome dela" : ""}</div>` : ""}
      ${IT.conta === TODAS && comErro.length ? `<div class="it-aviso">${ic("info")}${comErro.map(c => `@${esc(c)}: ${esc(info(c).erro || "erro")}`).join(" · ")}</div>` : ""}
      <div class="it-abas">
        <button class="${IT.aba === "mensagens" ? "on" : ""}" onclick="IT.aba='mensagens';IT.st='';redesenhar()">${ic("conversa")}Mensagens<span class="n">${msgs.length}</span>${nM("aguardando") ? `<b class="novo">${nM("aguardando")}</b>` : ""}</button>
        <button class="${IT.aba === "comentarios" ? "on" : ""}" onclick="IT.aba='comentarios';IT.st='';redesenhar()">${ic("texto")}Comentaram “teste”<span class="n">${coms.length}</span></button>
        <div class="filtros it-filtros">${filtrosSt.map(([s, t, n]) => `<span class="chip ${IT.st === s ? "on" : ""}" onclick="IT.st=IT.st===${js(s)}?'':${js(s)};redesenhar()">${t}<span class="n">${n}</span></span>`).join("")}</div>
      </div>
      <div class="card it-itens">${lista.map(IT.aba === "comentarios" ? linhaC : linhaM).join("") ||
        `<div class="vazio">${ic(IT.aba === "comentarios" ? "texto" : "conversa")}${IT.aba === "comentarios" ? `Ninguém comentou “teste” ${IT.conta === TODAS ? "em nenhuma conta" : "em " + esc(nomeSel)} nas 24h antes da última leitura.` : `Nenhuma mensagem nova ${IT.conta === TODAS ? "em nenhuma conta" : "em " + esc(nomeSel)}${IT.st ? " com esse filtro" : " nas 24h antes da última leitura"}.`}</div>`}</div>
    </section>
  </div>`;
};
function itLink(u) { window.open(u, "_blank"); }
function itPerfil(u) { window.open("https://www.instagram.com/" + encodeURIComponent(u) + "/", "_blank"); }

async function abrirConta(conta, onde) {
  if (await tentar(() => api("/api/contas/abrir", { conta, onde }))) aviso(`Abrindo @${conta} no Chrome…`, "ok", 2500);
}

// ----- aprovar conversas novas (vídeos baixados em "Para aprovar") -----
const AP = { lista: [], saindo: new Set() };
TELAS.aprovar = async (so) => {
  if (!so) AP.lista = await api("/api/aprovar");
  const l = filtra(AP.lista, x => x.perfil + x.views + x.id);
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Aprovar conversas</h1><p>Conversas novas baixadas. Aprove as que vão virar vídeo.</p></div>
    ${AP.lista.length > 1 ? `<div class="faixa"><button class="btn fant" onclick="apDecidir(AP.lista.map(x=>x.arquivo),false)">${ic("x")}Rejeitar todos</button><button class="btn pri" onclick="apDecidir(AP.lista.map(x=>x.arquivo),true)">${ic("ok")}Aprovar todos (${AP.lista.length})</button></div>` : ""}</div>
  ${l.length ? `<div class="ap-grade">${l.map(x => `
    <div class="card ap-card ${AP.saindo.has(x.arquivo) ? "saindo" : ""}" data-arq="${esc(x.arquivo)}">
      <video muted src="${media(x.rel)}" preload="metadata" controls playsinline></video>
      <div class="ap-info">
        <div class="ap-linha"><span class="ap-views">${ic("olho")}${esc(x.views || "?")}</span><span class="ap-dur">${fmtDur(x.dur)}</span></div>
        <b title="${esc(x.arquivo)}">@${esc(x.perfil || "desconhecido")}</b>
        <small>${x.mb} MB · baixado ${ha(x.t).toLowerCase()}</small>
      </div>
      <div class="ap-botoes">
        <button class="btn ruim" onclick="apDecidir([${js(x.arquivo)}],false)">${ic("x")}Rejeitar</button>
        <button class="btn bom on" onclick="apDecidir([${js(x.arquivo)}],true)">${ic("ok")}Aprovar</button>
      </div>
    </div>`).join("")}</div>`
    : `<div class="vazio">${ic("ok")}${AP.lista.length ? "Nada com essa busca." : "Nenhuma conversa nova esperando aprovação. Quando o Claude baixar vídeos novos para a pasta “Para aprovar”, eles aparecem aqui."}</div>`}`;
};
function fmtDur(s) { s = Math.round(s || 0); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
async function apDecidir(nomes, sim) {
  if (!nomes.length) return;
  if (nomes.length > 1 && !(await dialogo({ titulo: sim ? `Aprovar ${nomes.length} conversas?` : `Rejeitar ${nomes.length} conversas?`,
    texto: sim ? "Todas entram nas Conversas e passam a ser usadas nos recortes." : "Todas vão para _arquivo/rejeitados (dá para recuperar de lá).", ok: sim ? "Aprovar todas" : "Rejeitar todas", perigo: !sim }))) return;
  document.querySelectorAll(".ap-card video").forEach(v => v.pause());
  nomes.forEach(n => { AP.saindo.add(n); const c = [...document.querySelectorAll(".ap-card")].find(e => e.dataset.arq === n); if (c) c.classList.add("saindo"); });
  const r = await tentar(() => api(sim ? "/api/aprovar" : "/api/rejeitar", { nomes }));
  nomes.forEach(n => AP.saindo.delete(n));
  if (r) {
    aviso(sim ? `${r.n} conversa(s) aprovada(s). Já estão em Conversas.` : `${r.n} conversa(s) rejeitada(s).`, "ok");
    if (sim) await carregar("conversas").catch(() => {});
    await atualizar();
  }
  if (S.rota === "aprovar") await TELAS.aprovar();
}

TELAS.conversas = async (so) => {
  if (!so) await carregar("conversas");
  const cs = filtra(S.conversas, c => c.chave + c.nota).filter(filtroConv);
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Conversas</h1><p>Os chats que viram vídeo. Só as ativas entram no Criar em lote e no agendamento.</p></div></div>
  ${kpis([["bom", "ok", S.conversas.filter(c => c.ativa).length, "ativas", "entram nos vídeos"], ["azul", "conversa", S.conversas.length, "no total"],
    ["amar", "olho", S.estado?.stats.aprovar || 0, "esperando aprovação", "", "ir('aprovar')"]])}
  ${S.estado?.stats.aprovar ? `<div class="faixa-trab" style="cursor:pointer" onclick="ir('aprovar')">${ic("ok")}<b>${S.estado.stats.aprovar} conversa(s) nova(s) esperando aprovação</b><span>Escolha quais entram nos recortes.</span><a>Ver agora</a></div>` : ""}
  <div class="filtros">${chipsConversa()}</div>
  <div class="grade">${cs.map(c => `
    <div class="item ${c.ativa ? "" : "apagado"}" data-video="${esc(c.rel)}" onclick="abrirConversa(${js(c.rel)})">
      <div class="tela"><img loading="lazy" src="${thumb(c.rel, 3, 320)}"></div>
      <div class="canto"><span class="etiq ${c.ativa ? "bom" : ""}">${c.ativa ? "Ativa" : "Desativada"}</span></div>
      <span class="dur">${durTxt(c.dur)}</span>
      <div class="rod"><b>${esc(c.chave)}</b><small>${esc(c.nota || c.pasta.replace(/^\d - /, ""))}</small></div></div>`).join("")}</div>`;
  ligarHover();
};
function abrirConversa(r) {
  const c = S.conversas.find(x => x.rel === r);
  modal(`<div class="modal"><video muted src="${media(r)}" controls autoplay></video><div class="info">
    <div class="faixa"><h2 style="flex:1">Conversa ${esc(c.chave)}</h2><button class="btn peq fant" onclick="fecharModal()">${ic("x")}</button></div>
    <div class="dica" style="margin:0">${esc(c.pasta)} · ${durTxt(c.dur)}</div>
    <label class="faixa" style="cursor:pointer"><input type="checkbox" ${c.ativa ? "checked" : ""} onchange="salvarConv(${js(r)},{ativa:this.checked})"> Ativa (boa para usar)</label>
    <label class="campo"><span>Nota</span><input class="inp" value="${esc(c.nota)}" placeholder="Ex.: tem foto, tema claro…" onchange="salvarConv(${js(r)},{nota:this.value})"></label>
    <div class="dica">${c.legendas} legenda(s) cadastrada(s) para ela.</div>
    <div class="dupla"><button class="btn" onclick="fecharModal();legSel=${js(c.chave)};ir('legendas')">${ic("texto")}Editar legendas</button>
    <button class="btn pri" onclick="fecharModal();addConversa(${js(r)});ir('criar')">${ic("mais")}Usar num vídeo</button></div>
    <button class="btn perigo" onclick="removerConv(${js(r)})">${ic("lixo")}Remover conversa</button>
  </div></div>`);
}
async function removerConv(r) {
  if (!await dialogo({ titulo: "Remover esta conversa?", texto: "Ela vai para _arquivo/conversas_removidas (dá para recuperar). Os vídeos já feitos com ela continuam.", ok: "Remover", perigo: true })) return;
  if (!await tentar(() => api("/api/conversas/remover", { rel: r }), "Conversa removida.")) return;
  fecharModal(); await carregar("conversas"); atualizar(); redesenhar();
}
async function salvarConv(r, d) {
  await tentar(() => api("/api/conversas/salvar", { rel: r, ...d }));
  Object.assign(S.conversas.find(x => x.rel === r), d); atualizar(); redesenhar();
}

// ----- capas -----
TELAS.capas = async (so) => {
  if (!so) await carregar("capas");
  const cs = filtra(S.capas, c => c.nome + c.arquivo);
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Capas</h1><p>Fotos de abertura dos vídeos de @${esc(contaAtual())}. Arraste fotos novas para cá.</p></div>
    <div class="acoes"><button class="btn ${CS.on ? "pri" : ""}" onclick="CS.on=!CS.on;CS.sel.clear();redesenhar()">${ic("check")}${CS.on ? "Sair da seleção" : "Selecionar"}</button></div></div>
  ${kpis([["azul", "imagem", S.capas.length, "capas", "nesta conta"], ["bom", "ok", S.capas.filter(c => c.ativa !== false).length, "ativas", "usadas nos vídeos"]])}
  ${CS.on ? `<div class="cs-barra"><b>${CS.sel.size} selecionada(s)</b>
    <button class="btn peq" onclick="csTodas()">Selecionar todas</button>
    <button class="btn peq" onclick="CS.sel.clear();redesenhar()">Limpar</button>
    <button class="btn peq perigo" ${CS.sel.size ? "" : "disabled"} onclick="csRemover()">${ic("lixo")}Remover ${CS.sel.size || ""}</button>
    <span class="cs-dica">Clique nas fotos pra marcar. Removidas vão para _arquivo/capas_removidas (dá pra recuperar).</span></div>` : ""}
  <div class="solta" id="solta" onclick="$('#arqCapa').click()">${ic("imagem")} Arraste fotos aqui ou clique para escolher (jpg, png, webp)
    <input type="file" id="arqCapa" accept="image/*" multiple hidden></div>
  <div style="height:16px"></div>
  <div class="grade">${cs.map(c => `
    <div class="item ${c.ativa ? "" : "apagado"} ${CS.on ? "cs-modo" : ""} ${CS.sel.has(c.rel) ? "cs-sel" : ""}" onclick="${CS.on ? `csMarcar(${js(c.rel)})` : `abrirCapa(${js(c.rel)})`}"><div class="tela"><img loading="lazy" src="${thumb(c.rel, 0, 320)}"></div>
      <div class="canto"><span class="etiq azul">${esc(c.pasta)}</span></div>
      ${CS.on ? `<div class="cs-box">${CS.sel.has(c.rel) ? "✓" : ""}</div>` : ""}
      <div class="rod"><b>${esc(c.nome)}</b><small>${esc(c.arquivo)}</small></div></div>`).join("")}</div>`;
  const z = $("#solta"), inp = $("#arqCapa");
  inp.onchange = () => enviarCapas(inp.files);
  z.ondragover = e => { e.preventDefault(); z.classList.add("on"); };
  z.ondragleave = () => z.classList.remove("on");
  z.ondrop = e => { e.preventDefault(); z.classList.remove("on"); enviarCapas(e.dataTransfer.files); };
};
// seleção de várias capas pra remover de uma vez
const CS = { on: false, sel: new Set() };
function csMarcar(r) { CS.sel.has(r) ? CS.sel.delete(r) : CS.sel.add(r); redesenhar(); }
function csTodas() { filtra(S.capas, c => c.nome + c.arquivo).forEach(c => CS.sel.add(c.rel)); redesenhar(); }
async function csRemover() {
  const n = CS.sel.size; if (!n) return;
  if (!await dialogo({ titulo: `Remover ${n} capa(s)?`, texto: "Elas vão para _arquivo/capas_removidas (dá para recuperar).", ok: `Remover ${n}`, perigo: true })) return;
  let ok = 0;
  for (const r of [...CS.sel]) { try { await api("/api/capas/remover", { rel: r }); ok++; CS.sel.delete(r); } catch {} }
  aviso(`${ok} capa(s) removida(s)`, "ok", 3000);
  await carregar("capas"); atualizar(); redesenhar();
}
async function enviarCapas(files) {
  for (const f of files) {
    const dados = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f); });
    await tentar(() => api("/api/capas/enviar", { nome: f.name, dados }), `Capa adicionada: ${f.name}`);
  }
  await carregar("capas"); atualizar(); redesenhar();
}
function abrirCapa(r) {
  const c = S.capas.find(x => x.rel === r);
  modal(`<div class="modal"><img src="${media(r)}" style="height:min(86vh,900px);aspect-ratio:9/16;object-fit:cover;display:block"><div class="info">
    <div class="faixa"><h2 style="flex:1">${esc(c.nome)}</h2><button class="btn peq fant" onclick="fecharModal()">${ic("x")}</button></div>
    <label class="campo"><span>Nome (também é o nome da pasta dos vídeos)</span><input class="inp" id="nomeCapa" value="${esc(c.nome)}"></label>
    <label class="faixa" style="cursor:pointer"><input type="checkbox" id="ativaCapa" ${c.ativa ? "checked" : ""}> Mostrar na hora de criar</label>
    <button class="btn pri" onclick="salvarCapa(${js(r)})">${ic("check")}Salvar</button>
    <button class="btn" onclick="fecharModal();C.capa=${js(r)};ir('criar')">${ic("mais")}Usar num vídeo</button>
    <button class="btn perigo" onclick="removerCapa(${js(r)})">${ic("lixo")}Remover capa</button>
  </div></div>`);
}
async function salvarCapa(r) {
  await tentar(() => api("/api/capas/salvar", { rel: r, nome: $("#nomeCapa").value.trim(), ativa: $("#ativaCapa").checked }), "Capa salva.");
  fecharModal(); await carregar("capas"); redesenhar();
}
async function removerCapa(r) {
  if (!await dialogo({ titulo: "Remover esta capa?", texto: "Ela vai para _arquivo/capas_removidas (dá para recuperar).", ok: "Remover", perigo: true })) return;
  if (!await tentar(() => api("/api/capas/remover", { rel: r }), "Capa removida.")) return;
  fecharModal(); await carregar("capas"); atualizar(); redesenhar();
}

// ----- músicas -----
let tocando = null;
TELAS.musicas = async (so) => {
  if (!so) await carregar("musicas");
  const ms = filtra(S.musicas, m => m.nome + m.estilo);
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Músicas</h1><p>Trilhas dos vídeos. Só as marcadas "No sorteio" são escolhidas na montagem.</p></div>
    <div class="acoes"><button class="btn" onclick="tentar(()=>api('/api/abrir',{rel:'Músicas'}))">${ic("abrir")}Abrir pasta</button></div></div>
  <div class="card" style="padding:14px 16px;margin-bottom:14px"><div class="faixa">
    <input class="inp" id="nomeMus" placeholder="Nome da música e artista, ex.: Pedro Sampaio Jetski" style="flex:1;min-width:260px">
    <select class="inp" id="estMus" style="width:140px"><option>funk</option><option>sertanejo</option><option>outro</option></select>
    <button class="btn pri" onclick="baixarMus()">${ic("baixar")}Baixar</button></div></div>
  ${(() => { const est = {}; S.musicas.forEach(m => est[m.estilo] = (est[m.estilo] || 0) + 1);
    return kpis([["azul", "musica", S.musicas.length, "músicas"], ["bom", "ok", S.musicas.filter(m => m.ativa).length, "no sorteio"],
      ["roxo", "camadas", est.funk || 0, "funk", `${est.sertanejo || 0} sertanejo · ${est.outro || 0} outro`]]); })()}
  <div class="card"><table><tr><th style="width:52px"></th><th>Música</th><th>Estilo</th><th>Duração</th><th>No sorteio</th><th></th></tr>
    ${ms.map(m => `<tr><td><button class="btn peq" onclick="tocar(this,${js(m.rel)})">${ic(tocando === m.rel ? "pause" : "play")}</button></td>
      <td><b>${esc(m.nome)}</b></td>
      <td><select class="inp" style="width:130px;height:32px" onchange="salvarMus(${js(m.rel)},{estilo:this.value})">${["funk", "sertanejo", "outro"].map(e => `<option ${m.estilo === e ? "selected" : ""}>${e}</option>`).join("")}</select></td>
      <td class="dica">${durTxt(m.dur)}</td>
      <td><input type="checkbox" ${m.ativa ? "checked" : ""} onchange="salvarMus(${js(m.rel)},{ativa:this.checked})"></td>
      <td style="text-align:right"><button class="btn peq perigo" onclick="removerMus(${js(m.rel)})">${ic("lixo")}</button></td></tr>`).join("")}
  </table></div><audio id="player"></audio>`;
};
function tocar(b, r) {
  const a = $("#player");
  if (tocando === r) { a.pause(); tocando = null; b.innerHTML = ic("play"); return; }
  document.querySelectorAll("td .btn.peq").forEach(x => { if (x.innerHTML.includes("M8 5v14")) x.innerHTML = ic("play"); });
  a.src = media(r); a.currentTime = 0; a.play(); tocando = r; b.innerHTML = ic("pause");
  a.onended = () => { tocando = null; b.innerHTML = ic("play"); };
}
async function baixarMus() {
  const nome = $("#nomeMus").value.trim();
  if (!nome) return aviso("Escreva o nome da música.", "erro");
  await tentar(() => api("/api/musicas/baixar", { nome, estilo: $("#estMus").value }), "Baixando… ela aparece aqui quando terminar.");
  $("#nomeMus").value = ""; atualizar();
}
async function salvarMus(r, d) { await tentar(() => api("/api/musicas/salvar", { rel: r, ...d })); Object.assign(S.musicas.find(m => m.rel === r), d); }
async function removerMus(r) {
  if (!await dialogo({ titulo: "Remover esta música?", texto: "Ela vai para _arquivo/musicas_removidas (dá para recuperar).", ok: "Remover", perigo: true })) return;
  if (!await tentar(() => api("/api/musicas/remover", { rel: r }), "Música removida.")) return;
  await carregar("musicas"); atualizar(); redesenhar();
}

// ----- legendas -----
let legSel = "_geral";
TELAS.legendas = async (so) => {
  if (!so) await carregar("legendas", "conversas", "capas");
  const convs = filtra(S.conversas, c => c.chave);
  const lista = S.legendas[legSel] || [];
  const capaPrev = S.capas.find(c => c.ativa)?.rel;
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Legendas</h1><p>Textos que aparecem na abertura de cada vídeo, por conversa.</p></div>
    <div class="acoes"><button class="btn pri" onclick="salvarLegs()">${ic("check")}Salvar</button></div></div>
  <div class="leg-grid">
    <div class="card leg-lista">
      <a class="${legSel === "_geral" ? "on" : ""}" onclick="legSel='_geral';redesenhar()"><span>${ic("texto")}</span><span>Gerais</span><small>${(S.legendas._geral || []).length}</small></a>
      ${convs.map(c => `<a class="${legSel === c.chave ? "on" : ""}" onclick="legSel=${js(c.chave)};redesenhar()"><img loading="lazy" src="${thumb(c.rel, 3, 80)}"><span>${esc(c.chave)}${c.ativa ? "" : ' <small>(desativada)</small>'}</span><small>${(S.legendas[c.chave] || []).length}</small></a>`).join("")}
    </div>
    <div class="card" style="padding:16px">
      <div class="faixa" style="margin-bottom:14px"><h3 style="margin:0;flex:1">${legSel === "_geral" ? "Legendas gerais" : "Conversa " + esc(legSel)}</h3>
        <button class="btn" onclick="(S.legendas[legSel]=S.legendas[legSel]||[]).push('');redesenhar()">${ic("mais")}Nova legenda</button></div>
      ${lista.map((l, i) => `<div class="leg-item"><textarea class="inp" oninput="S.legendas[legSel][${i}]=this.value.split('\\n').join('|');mudouLegs()">${esc(linhasLeg(l))}</textarea>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${capaPrev ? `<button class="btn peq" title="Ver na capa" onclick="verLeg(${i})">${ic("olho")}</button>` : ""}
          <button class="btn peq perigo" title="Apagar" onclick="S.legendas[legSel].splice(${i},1);mudouLegs();redesenhar()">${ic("lixo")}</button></div></div>`).join("") || `<div class="vazio">Nenhuma legenda aqui ainda.</div>`}
    </div>
  </div>`;
};
async function salvarLegs(silencioso) {
  clearTimeout(tLegs); legsSujas = false;
  await tentar(() => api("/api/legendas", S.legendas), silencioso ? "" : "Legendas salvas."); await carregar("conversas");
}
let tLegs, legsSujas = false;
function mudouLegs() { legsSujas = true; clearTimeout(tLegs); tLegs = setTimeout(() => salvarLegs(true), 1200); }
async function verLeg(i) {
  const capa = (S.capas.find(c => c.rel === C.capa) || S.capas.find(c => c.ativa)).rel;
  let blob; try { blob = await apiBlob("/api/previa", { capa, legenda: S.legendas[legSel][i] }); } catch (e) { return aviso(e.message, "erro"); }
  modal(`<div class="modal simples" style="width:auto;padding:12px"><img src="${URL.createObjectURL(blob)}" style="height:min(84vh,860px);border-radius:12px;display:block"></div>`);
}

// ----- organizador (todas as pastas) -----
let bibSel = 0, bibFiltro = "todos";
const MARCAS = [["fav", "estrela", "Favorito", "F"], ["usado", "check", "Usado", "U"], ["lixo", "x", "Lixo", "D"]];
TELAS.biblioteca = async (so) => {
  if (!so) await carregar("bib");
  const sec = S.bib[bibSel];
  const passa = x => bibFiltro === "todos" ? !x.lixo : bibFiltro === "sem" ? !x.fav && !x.usado && !x.lixo : x[bibFiltro];
  const itens = filtra(sec.itens, x => x.nome + x.nota).filter(passa);
  S.listaBib = itens;
  const n = f => sec.itens.filter(x => f === "todos" ? !x.lixo : f === "sem" ? !x.fav && !x.usado && !x.lixo : x[f]).length;
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Organizador</h1><p>Pastas de recortes e vídeos do projeto.</p></div>
    <div class="acoes"><button class="btn" onclick="tentar(()=>api('/api/abrir',{rel:${js(sec.pasta)}}))">${ic("abrir")}Abrir pasta</button></div></div>
  <div class="filtros">${S.bib.map((s, i) => `<span class="chip ${i === bibSel ? "on" : ""}" onclick="bibSel=${i};redesenhar()">${esc(s.titulo)}<span class="n">${s.itens.length}</span></span>`).join("")}</div>
  <div class="filtros">${[["todos", "Todos"], ["fav", "⭐ Favoritos"], ["usado", "✓ Usados"], ["lixo", "✗ Lixo"], ["sem", "Sem marca"]].map(([k, t]) => `<span class="chip ${bibFiltro === k ? "on" : ""}" onclick="bibFiltro='${k}';redesenhar()">${t}<span class="n">${n(k)}</span></span>`).join("")}</div>
  <div class="grade">${itens.map((x, i) => `<div class="item ${x.lixo ? "apagado" : ""}" data-video="${esc(x.rel)}" onclick="abrirBib(${i})"><div class="tela"><img loading="lazy" src="${thumb(x.rel, 1, 300)}"></div>
    <div class="canto">${x.fav ? '<span class="etiq sertanejo">⭐</span>' : ""}${x.usado ? '<span class="etiq bom">✓ usado</span>' : ""}${x.lixo ? '<span class="etiq ruim">✗ lixo</span>' : ""}</div>
    <div class="rod"><b>${esc(x.nome)}</b><small>${esc(x.nota || x.mb + " MB")}</small></div></div>`).join("") || `<div class="vazio">${ic("pasta")}Nada aqui com esse filtro.</div>`}</div>`;
  ligarHover();
};
let bibAberto = -1;
function abrirBib(i) {
  const x = S.listaBib[i]; bibAberto = i;
  modal(`<div class="modal"><video muted src="${media(x.rel)}" controls autoplay></video><div class="info">
    <div class="faixa"><h2 style="flex:1;word-break:break-all">${esc(x.nome)}</h2>
      ${i > 0 ? `<button class="btn peq fant" onclick="abrirBib(${i - 1})">${ic("esq")}</button>` : ""}
      ${i < S.listaBib.length - 1 ? `<button class="btn peq fant" onclick="abrirBib(${i + 1})">${ic("seta")}</button>` : ""}
      <button class="btn peq fant" onclick="fecharModal()">${ic("x")}</button></div>
    <div class="dica" style="margin:0">${esc(S.bib[bibSel].titulo)} · ${x.mb} MB · ${i + 1} de ${S.listaBib.length}</div>
    <div class="dupla" id="bibMarcas">${botoesMarca(x)}</div>
    <label class="campo"><span>Nota</span><input class="inp" value="${esc(x.nota)}" placeholder="Ex.: boa pra capa de cabelo" onchange="marcarBib(${i},{nota:this.value})"></label>
    ${x.link ? `<a class="btn" href="${esc(x.link)}" target="_blank">${ic("link")}Ver post original</a>` : ""}
    <button class="btn" onclick="tentar(()=>api('/api/abrir',{rel:${js(x.rel)}}))">${ic("abrir")}Mostrar na pasta</button>
    <div class="dica">Setas ← → passam de vídeo. F, U e D marcam.</div>
  </div></div>`);
}
const botoesMarca = x => MARCAS.map(([k, i, t, tecla]) => `<button class="btn ${k === "lixo" ? "ruim" : "bom"} ${x[k] ? "on" : ""}" onclick="marcarBib(bibAberto,{${k}:!S.listaBib[bibAberto].${k}})">${ic(i)}${t} <span class="dica" style="margin:0">${tecla}</span></button>`).join("");
async function marcarBib(i, d) {
  const x = S.listaBib[i];
  await tentar(() => api("/api/videos/marcar", { rel: x.rel, ...d }));
  Object.assign(x, d);
  const el = $("#bibMarcas"); if (el) el.innerHTML = botoesMarca(x);
}
document.addEventListener("keydown", e => {
  if (!$("#fundo").classList.contains("on") || bibAberto < 0 || S.rota !== "biblioteca" || e.target.tagName === "INPUT") return;
  const k = e.key.toLowerCase(), x = S.listaBib[bibAberto];
  if (k === "arrowright" && bibAberto < S.listaBib.length - 1) abrirBib(bibAberto + 1);
  if (k === "arrowleft" && bibAberto > 0) abrirBib(bibAberto - 1);
  const m = { f: "fav", u: "usado", d: "lixo" }[k];
  if (m) marcarBib(bibAberto, { [m]: !x[m] });
});

// ----- configurações -----
TELAS.config = async () => {
  const c = S.estado.config;
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>Configurações</h1><p>Ajustes da montagem e do post.</p></div></div>
  <div class="card" style="padding:18px;max-width:720px">
    <label class="campo"><span>Duração da intro: <b id="vDur">${c.dur}s</b></span><input type="range" min="1.5" max="5" step="0.5" value="${c.dur}" oninput="$('#vDur').textContent=this.value+'s'" onchange="cfg({dur:+this.value})"></label>
    <label class="campo"><span>Força do zoom in/out: <b id="vZoom">${Math.round(c.zoom * 1000) / 10}%</b></span><input type="range" min="0" max="0.1" step="0.005" value="${c.zoom}" oninput="$('#vZoom').textContent=Math.round(this.value*1000)/10+'%'" onchange="cfg({zoom:+this.value})"></label>
    <label class="campo"><span>Vídeos montados ao mesmo tempo</span><div class="seg">${[1, 2, 3, 4].map(n => `<button class="${c.paralelo === n ? "on" : ""}" onclick="cfg({paralelo:${n}}).then(()=>ir('config'))">${n}</button>`).join("")}</div>
      <div class="dica">Mais ao mesmo tempo é mais rápido, mas deixa o PC pesado.</div></label>
    <label class="campo"><span>Estilos padrão da música aleatória</span><div class="faixa">${["funk", "sertanejo", "outro"].map(e => `<span class="chip ${c.estilos.includes(e) ? "on" : ""}" onclick="cfgEstilo('${e}')">${e}</span>`).join("")}</div></label>
    <div class="faixa" style="margin-top:8px"><button class="btn" onclick="tentar(()=>api('/api/abrir',{}))">${ic("abrir")}Abrir pasta do projeto</button></div>
  </div>
  <div class="card" style="padding:18px;max-width:720px;margin-top:14px">
    <h3 style="margin:0 0 12px">Gancho final</h3>
    <label class="campo"><span>Texto que aparece no fim do vídeo (vazio = sem gancho)</span><input class="inp" value="${esc(c.fim)}" onchange="cfg({fim:this.value})"></label>
    <label class="campo"><span>Duração do gancho: <b id="vFim">${c.fim_dur}s</b></span><input type="range" min="0.5" max="3" step="0.1" value="${c.fim_dur}" oninput="$('#vFim').textContent=this.value+'s'" onchange="cfg({fim_dur:+this.value})"></label>
  </div>
  <div class="card" style="padding:18px;max-width:720px;margin-top:14px">
    <h3 style="margin:0 0 4px">Legenda do post</h3><div class="dica" style="margin:0 0 12px">Vai junto em todo vídeo na hora de postar. Use {gancho} para colocar a legenda da intro no texto.</div>
    <label class="campo"><span>Texto padrão</span><textarea class="inp" style="min-height:120px" onchange="cfg({post_texto:this.value})">${esc(c.post_texto)}</textarea></label>
    <label class="campo"><span>Hashtags</span><textarea class="inp" onchange="cfg({post_hashtags:this.value})">${esc(c.post_hashtags)}</textarea></label>
  </div>`;
};
async function cfg(d) { await tentar(() => api("/api/config", d)); await atualizar(); }
async function cfgEstilo(e) {  // liga/desliga um estilo padrão da música aleatória
  const atual = S.estado?.config?.estilos || [];
  await cfg({ estilos: atual.includes(e) ? atual.filter(x => x !== e) : [...atual, e] }); ir("config");
}

// ---------- perfis ----------
let perfilAntes = "", perfilVisto = "", perfilEditando = "";
function seletorPerfil() {
  const p = S.estado.perfil;
  const h = `<div class="perfil-av">${esc(p.nome.slice(0, 1).toUpperCase())}</div><div class="perfil-txt"><small>Perfil</small><b>${esc(p.nome)}</b></div>${ic("seta")}`;
  if (h !== perfilAntes) { $("#perfil").innerHTML = h; perfilAntes = h; }
  const trocou = perfilVisto && perfilVisto !== p.id;
  perfilVisto = p.id;
  if (trocou) trocouPerfil();
}
function abrirPerfis() {
  const ps = S.estado.perfis, at = S.estado.perfil.id;
  modal(`<div class="modal simples modal-perfis"><div class="mp-cab"><h3>Perfis</h3><button class="btn peq fant" onclick="fecharModal()">${ic("x")}</button></div>
    <p class="dica" style="margin:0 0 14px">Cada perfil tem as próprias capas/modelos e vídeos prontos. Conversas, músicas e legendas são de todos.</p>
    <div class="lista-perfis">${ps.map(p => perfilEditando === p.id ? `
      <div class="lp on">
        <div class="perfil-av">${esc(p.nome.slice(0, 1).toUpperCase())}</div>
        <input class="inp" id="nomePerfil" value="${esc(p.nome)}" onkeydown="if(event.key==='Enter')salvarNomePerfil(${js(p.id)});if(event.key==='Escape'){event.stopPropagation();perfilEditando='';abrirPerfis()}">
        <button class="btn peq pri" onclick="salvarNomePerfil(${js(p.id)})">${ic("check")}Salvar</button>
        <button class="btn peq fant" onclick="perfilEditando='';abrirPerfis()">Cancelar</button>
      </div>` : `
      <div class="lp ${p.id === at ? "on" : ""}">
        <div class="perfil-av">${esc(p.nome.slice(0, 1).toUpperCase())}</div>
        <div class="perfil-txt"><b>${esc(p.nome)}</b><small>${esc(p.prontos)}</small></div>
        <button class="btn peq" onclick="perfilEditando=${js(p.id)};abrirPerfis()">Renomear</button>
        ${p.id === at ? `<span class="etiq azul">Em uso</span>` : `<button class="btn peq pri" onclick="trocarPerfil(${js(p.id)})">Usar</button>`}
        ${p.id !== at && p.id !== "p1" ? `<button class="btn peq perigo" title="Tirar da lista" onclick="removerPerfil(${js(p.id)})">${ic("lixo")}</button>` : ""}
      </div>`).join("")}</div>
    <div class="faixa" style="margin-top:16px;flex-wrap:nowrap"><input class="inp" id="novoPerfil" placeholder="Nome do novo perfil" onkeydown="if(event.key==='Enter')criarPerfil()">
      <button class="btn pri" style="flex:none" onclick="criarPerfil()">${ic("mais")}Criar perfil</button></div></div>`);
  setTimeout(() => { const i = $(perfilEditando ? "#nomePerfil" : "#novoPerfil"); if (i) { i.focus(); if (perfilEditando) i.select(); } }, 50);
}
async function trocarPerfil(id) {
  if (!await tentar(() => api("/api/perfis/trocar", { id }))) return;
  fecharModal(); await atualizar(); if (S.rota === "contas") TELAS.contas();
}
async function criarPerfil() {
  const nome = $("#novoPerfil").value.trim();
  if (!nome) return aviso("Escreva o nome do perfil.", "erro");
  if (await tentar(() => api("/api/perfis/criar", { nome }), `Perfil criado: ${nome}`)) { fecharModal(); await atualizar(); if (S.rota === "contas") TELAS.contas(); }
}
async function salvarNomePerfil(id) {
  const nome = $("#nomePerfil").value.trim();
  if (!nome) return aviso("Escreva o nome do perfil.", "erro");
  if (!await tentar(() => api("/api/perfis/renomear", { id, nome }), "Nome do perfil salvo.")) return;
  perfilEditando = ""; await atualizar(); abrirPerfis();
}
async function removerPerfil(id) {
  const p = S.estado.perfis.find(x => x.id === id);
  const pasta = p.prontos.split("/").slice(0, -1).join("/") || p.prontos;
  if (!await dialogo({ titulo: `Tirar o perfil "${p.nome}" da lista?`, texto: `Nenhum arquivo é apagado: as fotos e vídeos continuam na pasta ${pasta}.`, ok: "Tirar da lista", perigo: true })) return;
  if (await tentar(() => api("/api/perfis/remover", { id }), "Perfil tirado da lista.")) { await atualizar(); abrirPerfis(); }
}
function trocouPerfil() {
  C.capa = null; L.capas.clear(); SEL.clear(); filtroP = ""; marcaP = "";
  aviso(`Perfil em uso: ${S.estado.perfil.nome}`, "ok");
  ir(S.rota);
}

// ---------- diálogo (no lugar de confirm/prompt, que não abrem em todas as janelas) ----------
let fimDialogo = null;
function dialogo({ titulo, texto = "", ok = "Confirmar", perigo = false }) {
  if (fimDialogo) fecharDialogo(false);
  $("#dialogo").innerHTML = `<div class="modal simples dlg"><h3>${esc(titulo)}</h3>${texto ? `<p>${esc(texto)}</p>` : ""}
    <div class="faixa" style="justify-content:flex-end"><button class="btn fant" onclick="fecharDialogo(false)">Cancelar</button>
    <button class="btn ${perigo ? "perigo-cheio" : "pri"}" id="dlgOk" onclick="fecharDialogo(true)">${esc(ok)}</button></div></div>`;
  $("#fundo2").classList.add("on");
  setTimeout(() => $("#dlgOk")?.focus(), 30);
  return new Promise(res => { fimDialogo = res; });
}
function fecharDialogo(v) {
  $("#fundo2").classList.remove("on"); $("#dialogo").innerHTML = "";
  const f = fimDialogo; fimDialogo = null; if (f) f(v);
}

// ---------- modal ----------
function modal(html) { $("#modal").innerHTML = html; $("#fundo").classList.add("on"); }
function fecharModal() { perfilEditando = ""; $("#fundo").classList.remove("on"); $("#modal").innerHTML = ""; if (S.rota === "biblioteca" && bibAberto >= 0) { bibAberto = -1; redesenhar(); } }

// espaco livre para o app: decide se o menu lateral fica so com icones
function ajustarEspaco() {
  const livre = window.innerWidth;
  document.body.classList.toggle("compacto", livre < 1150);
  document.body.classList.toggle("apertado", livre < 1300);
}
addEventListener("resize", ajustarEspaco);

// markdown do Claude: títulos, negrito, itálico, código, blocos de código, listas, links e tabelas simples
function mdInline(t) {
  return t.replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, "$1<i>$2</i>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
}
function mdSimples(t) {
  const blocos = esc(t || "").split(/```[^\n]*\n?/);
  let h = "";
  blocos.forEach((bl, i) => {
    if (i % 2) { h += `<pre><code>${bl.replace(/\n$/, "")}</code></pre>`; return; }
    let lista = "", tab = [];
    const fechaLista = () => { if (lista) { h += `</${lista}>`; lista = ""; } };
    const fechaTab = () => {
      if (!tab.length) return;
      const lin = tab.filter(l => !/^\|?\s*:?-{2,}/.test(l)).map(l => l.replace(/^\||\|$/g, "").split("|").map(c => mdInline(c.trim())));
      h += `<div class="tab-md"><table>${lin.map((c, j) => `<tr>${c.map(x => j ? `<td>${x}</td>` : `<th>${x}</th>`).join("")}</tr>`).join("")}</table></div>`;
      tab = [];
    };
    for (const l of bl.split("\n")) {
      if (/^\s*\|.*\|\s*$/.test(l)) { fechaLista(); tab.push(l.trim()); continue; }
      fechaTab();
      let m;
      if ((m = l.match(/^\s*[-*•] (.*)/))) { if (lista !== "ul") { fechaLista(); h += "<ul>"; lista = "ul"; } h += `<li>${mdInline(m[1])}</li>`; continue; }
      if ((m = l.match(/^\s*\d+[.)] (.*)/))) { if (lista !== "ol") { fechaLista(); h += "<ol>"; lista = "ol"; } h += `<li>${mdInline(m[1])}</li>`; continue; }
      fechaLista();
      if ((m = l.match(/^#{1,4} (.*)/))) { h += `<div class="tit-md">${mdInline(m[1])}</div>`; continue; }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) { h += "<hr>"; continue; }
      h += l.trim() ? `<p>${mdInline(l)}</p>` : "";
    }
    fechaLista(); fechaTab();
  });
  return h;
}
// ---------- celular (scrcpy) ----------
async function celularAbrir() {
  if (await tentar(() => api("/api/celular/abrir", {}))) aviso("Abrindo o celular numa janela", "ok");
}
// ---------- verificar tudo ----------
const VER_ST = { ok: ["bom", "ok", "OK"], aviso: ["amar", "alerta", "Atenção"], erro: ["ruim", "alerta", "Problema"] };
let verTimer = 0;
async function verificarTudo() {
  const btn = $("#verBtn"); btn.disabled = true;
  modal(`<div class="modal simples ver-modal"><div class="vazio"><span class="rc-gira"></span>Conferindo tudo…</div></div>`);
  let r; try { r = await api("/api/verificar", {}); } catch (e) { fecharModal(); btn.disabled = false; return aviso("Não consegui verificar: " + e.message, "erro", 5000); }
  btn.disabled = false;
  const todos = r.grupos.flatMap(g => g.itens), nE = todos.filter(i => i.nivel === "erro").length, nA = todos.filter(i => i.nivel === "aviso").length;
  const item = i => { const [cls, ico, txt] = VER_ST[i.nivel] || VER_ST.ok;
    return `<div class="ver-it ${i.nivel}"><div class="ver-l"><span class="etiq ${cls}">${ic(ico)}${txt}</span><b>${esc(i.titulo)}</b><small>${esc(i.detalhe || "")}</small></div>
      ${i.lista.length ? `<details ${i.nivel === "erro" ? "open" : ""}><summary>Ver ${i.lista.length + i.extra}</summary><ul>${i.lista.map(x => `<li>${esc(x)}</li>`).join("")}${i.extra ? `<li>… e mais ${i.extra}</li>` : ""}</ul></details>` : ""}</div>`; };
  modal(`<div class="modal simples ver-modal">
    <div class="ver-cab"><div><h2>Verificação geral</h2><small>${new Date(r.quando * 1000).toLocaleTimeString("pt-BR")} · ${todos.length} itens conferidos</small></div>
      <div class="faixa">${nE + nA ? `<button class="btn pri" onclick="verCorrigir()">${ic("check")}Mandar pro Claude arrumar</button>` : ""}<button class="btn" onclick="verificarTudo()">${ic("refazer")}Verificar de novo</button><button class="btn peq fant" onclick="fecharModal()">${ic("x")}</button></div></div>
    <div class="ver-res ${nE ? "erro" : nA ? "aviso" : "ok"}">${nE ? `${ic("alerta")}${nE} problema(s) e ${nA} aviso(s)` : nA ? `${ic("alerta")}${nA} aviso(s), nenhum problema grave` : `${ic("ok")}Tudo certo, nada com problema`}</div>
    ${r.grupos.map(g => `<div class="ver-g"><h3>${esc(g.titulo)}</h3>${g.itens.map(item).join("")}</div>`).join("")}</div>`);
}

// manda o relatório pro Claude (headless) e acompanha ao vivo
async function verCorrigir() {
  if (!await tentar(() => api("/api/verificar/corrigir", {}), "Relatório enviado pro Claude.")) return;
  verAcompanhar();
}
async function verAcompanhar() {
  clearTimeout(verTimer);
  let st; try { st = await api("/api/verificar/status"); } catch { verTimer = setTimeout(verAcompanhar, 3000); return; }
  const seg = st.inicio ? Math.round(Date.now() / 1000 - st.inicio) : 0, tempo = seg < 60 ? seg + " s" : Math.floor(seg / 60) + " min " + (seg % 60) + " s";
  modal(`<div class="modal simples ver-modal">
    <div class="ver-cab"><div><h2>${st.ocupado ? "Claude está arrumando…" : st.erro ? "O Claude não conseguiu" : "Claude terminou"}</h2><small>${st.ocupado ? tempo : "relatório em _sistema/estudio/relatorio_verificacao.md"}</small></div>
      <div class="faixa">${st.ocupado ? `<button class="btn" onclick="api('/api/verificar/parar',{});verAcompanhar()">Parar</button>` : `<button class="btn pri" onclick="verificarTudo()">${ic("refazer")}Verificar de novo</button>`}<button class="btn peq fant" onclick="clearTimeout(verTimer);fecharModal()">${ic("x")}</button></div></div>
    ${st.ocupado ? `<div class="ver-g"><h3>Agora</h3>${(st.passos || []).slice(-8).map(p => `<div class="ver-it"><small>${esc(typeof p === "string" ? p : JSON.stringify(p))}</small></div>`).join("") || `<div class="ver-it"><small>Começando…</small></div>`}</div>` : ""}
    ${!st.ocupado && st.resposta ? `<div class="ver-g"><h3>Resultado</h3><div class="ver-it"><div class="ver-resp">${mdSimples(st.resposta)}</div></div></div>` : ""}</div>`);
  if (st.ocupado) verTimer = setTimeout(verAcompanhar, 2000);
}

// ---------- ciclo ----------
let antes = "", versaoApp = "", refeitosAgora = 0;
let cicloRodando = false;
async function atualizar() {
  if (cicloRodando) return;
  cicloRodando = true;
  try { await atualizarCiclo(); } finally { cicloRodando = false; }
}
async function atualizarCiclo() {
  try {
    let pg;
    try { pg = await (await fetch("/api/ping")).json(); conexao(true); }
    catch { conexao(false); return; }
    // servidor ou interface atualizados: recarrega sozinho (espera se tiver janela aberta ou texto no chat)
    if (pg.versao && versaoApp && pg.versao !== versaoApp && !$("#fundo").classList.contains("on")) {
      return location.reload();
    }
    versaoApp = versaoApp || pg.versao;
    S.estado = await api("/api/estado");
  } catch { return; }
  if (S.rota === "agendados") { agMarcarVisto(); const ac = $("#autoCard"); if (ac && ac.innerHTML !== autoCard()) ac.innerHTML = autoCard(); }
  agAvisar(); autoAlerta();
  barraTopo(); menu(); seletorPerfil();
  const assin = S.estado.fila.map(t => t.id + t.status + t.progresso).join();
  const terminou = antes && S.estado.fila.some(t => t.status === "ok" && !antes.includes(t.id + "ok"));
  if (assin !== antes) {
    if (S.rota === "fila") TELAS.fila();
    const novos = antes ? S.estado.fila.filter(t => t.status === "ok" && t.refazer && !antes.includes(t.id + "ok")) : [];
    const aindaRefaz = S.estado.fila.some(t => t.refazer && ["fila", "rodando"].includes(t.status));
    if (novos.length) refeitosAgora += novos.length;
    if (refeitosAgora && !aindaRefaz) {
      notificar(`${refeitosAgora} vídeo(s) refeito(s). Estão marcados com "Refeito" nos Vídeos prontos.`, "ok");
      refeitosAgora = 0;
      if (S.rota === "prontos" && marcaP === "refazendo") marcaP = "refeito";
      if (S.rota === "separar") TELAS.separar();
    }
    if (S.rota === "prontos" && !terminou) TELAS.prontos(true);
    if (S.rota === "separar" && !terminou) TELAS.separar(true);
    if (terminou) {
      if (S.estado.fila.some(t => t.tipo === "musica" && t.status === "ok")) await carregar("musicas");
      if (S.rota === "prontos") TELAS.prontos();
      if (S.rota === "separar") TELAS.separar();
      if (S.rota === "musicas") TELAS.musicas(true);
    }
    antes = assin;
  }
  if (S.rota === "painel" && $("#ativ")) $("#ativ").innerHTML = atividadeHtml();
  autoRecarregar();
}

// ---------- atualizar a tela ----------
// Muda sozinho quando algo muda por fora (Claude, automações, outro perfil); o botão Atualizar e o F5 forçam.
const TELAS_AUTO = ["painel", "prontos", "separar", "postados", "agendados", "interacoes", "conversas", "capas", "musicas", "biblioteca"];
let dadosAntes = "";
function assinDados() {
  const e = S.estado, st = e.stats;
  return [e.perfil.id, st.videos, st.separados, st.postados, st.bons, st.ruins, st.capas, st.conversas, st.conversas_total, st.musicas,
    e.atividade[0]?.t || "", e.agendados.length, e.agendados.filter(a => a.status === "postado").length].join("|");
}
async function redesenharMantendo() {
  const t = $("#tela"), y = t.scrollTop;
  await TELAS[S.rota]();
  t.scrollTop = y;
}
async function autoRecarregar() {
  const a = assinDados();
  if (!dadosAntes) { dadosAntes = a; return; }
  if (a === dadosAntes) return;
  dadosAntes = a;
  const digitando = document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName) && document.activeElement.id !== "busca";
  if (!TELAS_AUTO.includes(S.rota) || $("#fundo").classList.contains("on") || digitando || tocando) return;
  if (S.rota === "prontos" || S.rota === "separar") { const q = S.q; await redesenharMantendo(); S.q = q; return; }
  await redesenharMantendo();
}
let atualizando = false;
async function atualizarTela() {
  if (atualizando) return;
  atualizando = true;
  const btn = $("#btnAtualizar"); btn.classList.add("girando"); btn.disabled = true;
  try {
    while (cicloRodando) await espera(100);
    await atualizar();
    if (!S.estado) throw new Error("Sem conexão com o estúdio. Ele está religando, tente de novo em alguns segundos.");
    await carregar("capas", "conversas", "musicas", "videos", "legendas");
    const q = S.q;
    if ($("#fundo").classList.contains("on")) { /* janela aberta: não mexe na tela de trás */ }
    else await redesenharMantendo();
    if (q) { S.q = q; $("#busca").value = q; redesenhar(); }
    dadosAntes = assinDados();
    btn.classList.add("feito"); setTimeout(() => btn.classList.remove("feito"), 1200);
  } catch (e) { aviso(e.message, "erro", 6000); }
  finally { atualizando = false; btn.classList.remove("girando"); btn.disabled = false; }
}

document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#busca").focus(); }
  if (e.key === "F5" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "r")) { e.preventDefault(); atualizarTela(); }
  if (e.key === "Escape") { if (fimDialogo) fecharDialogo(false); else fecharModal(); }
});
$("#busca").oninput = e => { S.q = e.target.value; if (!["painel", "fila", "config"].includes(S.rota)) redesenhar(); };

(async () => {
  $("#seta").innerHTML = ic("seta"); $("#lupa").innerHTML = ic("busca"); $("#maisTopo").innerHTML = ic("mais"); $("#atuIc").innerHTML = ic("refazer");
  if (window.janela) {
    document.body.classList.add("nativo");
    $("#ctl").innerHTML = `<button title="Minimizar" onclick="janela.min()"><svg viewBox="0 0 24 24" class="i"><path d="M5 12h14"/></svg></button>
      <button title="Maximizar" onclick="janela.max()"><svg viewBox="0 0 24 24" class="i"><rect x="5" y="5" width="14" height="14" rx="2"/></svg></button>
      <button class="fechar" title="Fechar" onclick="janela.fechar()">${ic("x")}</button>`;
  }
  $("#engrenagem").innerHTML = ic("config"); $("#apagarTela").innerHTML = ic("monitor"); $("#statusIc").innerHTML = ic("monitor");
  $("#verIc").innerHTML = ic("ok"); $("#sinoIc").innerHTML = ic("sino"); sinoDesenhar();

  // servidor ainda subindo: tenta de novo em vez de ficar com a tela em branco
  for (let n = 0; !S.estado; n++) {
    await atualizar();
    if (S.estado) break;
    if (n === 3) $("#bootMsg").textContent = "Esperando o servidor do estúdio responder…";
    await new Promise(r => setTimeout(r, 1500));
  }
  const r = location.hash.slice(1);
  await ir(TELAS[r] ? r : "painel");
  // primeira tela desenhada: tira a tela de carregamento
  $("#boot").classList.add("sai"); setTimeout(() => $("#boot").remove(), 400);
  window.janela?.pronto?.();
  setInterval(atualizar, 1500);
  ajustarEspaco();
})();


// ----- UGC: vídeos da "atendente" feita no Muse. Cada projeto tem chat próprio com o Claude -----
const U = { d: null, id: null, poll: null };
const UGC_ST = { roteiro: ["Roteiro", "cinza"], gerar: ["Gerar no Muse", "azul"], revisar: ["Revisar vídeo", "amarelo"], aprovado: ["Aprovado", "verde"], agendado: ["Agendado", "verde"] };
async function ugcCarregar() { U.d = await api("/api/ugc"); if (!U.id && U.d.projetos.length) U.id = U.d.projetos[0].id; }
TELAS.ugc = async () => { await ugcCarregar(); ugcDesenhar(); ugcVigia(); };
function ugcProj() { return (U.d?.projetos || []).find(x => x.id === U.id); }
function ugcDesenhar() {
  const d = U.d, pr = ugcProj();
  const contas = (S.estado?.perfis || []).map(x => x.nome);
  const roda = d.ocupado && pr && d.ocupado_id === pr.id;
  const ordem = ["roteiro", "gerar", "revisar", "aprovado"];
  const at = pr ? Math.max(0, ordem.indexOf(pr.status === "agendado" ? "aprovado" : pr.status)) : 0;
  const passo = (n, t, sub, corpo) => `<section class="ug-passo ${n - 1 < at ? "feito" : n - 1 === at ? "agora" : ""}">
      <header><span class="ug-n">${n - 1 < at ? ic("check") : n}</span><div><b>${t}</b><small>${sub}</small></div></header>
      <div class="ug-corpo">${corpo}</div></section>`;
  $("#tela").innerHTML = `
  <div class="tit"><div><h1>UGC · Atendente</h1></div>
    <div class="acoes"><button class="btn" onclick="ugcAtendente()">${ic("olho")}Atendente</button>
      <button class="btn pri" onclick="ugcNovo()">${ic("mais")}Novo vídeo</button></div></div>
  ${!pr ? `<div class="card ug-vazio">${ic("olho")}<b>Nenhum vídeo ainda</b><p>Clique em <b>Novo vídeo</b> e conte a ideia pro Claude.</p></div>` : `
  <div class="ug-topo">
    <select class="ug-sel" onchange="U.id=this.value;ugcDesenhar()">${d.projetos.map(x => `<option value="${esc(x.id)}" ${x.id === U.id ? "selected" : ""}>${esc(x.titulo)} · ${UGC_ST[x.status]?.[0] || x.status}</option>`).join("")}</select>
    <button class="btn fant peq" onclick="ugcRenomear()">Renomear</button>
    <button class="btn fant peq perigo" onclick="ugcApagar()">${ic("lixo")}Apagar</button>
  </div>
  <div class="ug-grade">
    <div class="card ug-chat">
      <div class="ug-chat-tit">${ic("conversa")}<b>Conversa com o Claude</b>${roda ? `<span class="ug-pensa">pensando…</span>` : ""}</div>
      <div class="ug-msgs" id="ugcMsgs">${pr.msgs.map(m => `<div class="ug-m ${m.quem}">${esc(m.texto).replace(/\n/g, "<br>")}</div>`).join("") || `<div class="ug-dica">Diga o que quer no vídeo, do seu jeito.<br><i>Ex.: "ela avisando que os testes voltaram e pra chamar no direct"</i></div>`}
        ${roda ? `<div class="ug-m claude escrevendo">${esc(d.texto || "…").replace(/\n/g, "<br>")}</div>` : ""}</div>
      <div class="ug-env"><textarea id="ugcTxt" rows="1" placeholder="Escreva aqui…" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();ugcEnviar()}"></textarea>
        ${roda ? `<button class="btn" onclick="api('/api/ugc/parar',{})">Parar</button>` : `<button class="btn pri" onclick="ugcEnviar()">Enviar</button>`}</div>
    </div>
    <div class="ug-passos">
      ${passo(1, "Roteiro", "O que ela fala", pr.roteiro ? `<p class="ug-fala">“${esc(pr.roteiro)}”</p>` : `<p class="ug-falta">O Claude preenche quando vocês fecharem a ideia.</p>`)}
      ${passo(2, "Gerar no Muse", "Copie o prompt e cole lá", pr.prompt_muse ? `<div class="ug-acoes">
          <button class="btn pri" onclick="ugcMuse()">${ic("tela")}Copiar e abrir Muse</button>
          <select id="ugcContaMuse" class="ug-mini" title="Abrir no Chrome de">${contas.map(c => `<option>${esc(c)}</option>`).join("")}</select></div>
          <details><summary>Ver prompt</summary><p class="ug-prompt">${esc(pr.prompt_muse)}</p></details>` : `<p class="ug-falta">Aparece aqui quando o roteiro estiver pronto.</p>`)}
      ${passo(3, "Vídeo", "Suba o vídeo que o Muse gerou", `${pr.video ? `<video muted src="${media(pr.video)}" controls playsinline class="ug-video"></video>` : ""}
          <label class="btn ${!pr.video && at === 1 ? "pri" : ""} ug-subir">${ic("mais")}${pr.video ? "Trocar vídeo" : "Subir vídeo"}<input type="file" accept="video/*" hidden onchange="ugcSubir(this.files[0])"></label>`)}
      ${passo(4, "Postar", pr.status === "aprovado" || pr.status === "agendado" ? "Aprovado" : "Onde e quando", `
          <div class="ug-chips">${contas.map(c => `<button class="ug-chip ${pr.contas?.includes(c) ? "on" : ""}" onclick="ugcConta(${js(c)},${!pr.contas?.includes(c)})">@${esc(c)}</button>`).join("")}</div>
          <div class="ug-quando"><input type="date" value="${esc(pr.data)}" onchange="ugcSalvar({data:this.value})"><input type="time" value="${esc(pr.hora)}" onchange="ugcSalvar({hora:this.value})"></div>
          ${pr.status === "aprovado" || pr.status === "agendado" ? `<div class="ug-ok">${ic("check")}Aprovado</div>` : `<button class="btn ${pr.video ? "pri" : ""} ug-largo" onclick="ugcAprovar()">${ic("check")}Aprovar</button>`}`)}
    </div>
  </div>`}`;
  const ms = $("#ugcMsgs"); if (ms) ms.scrollTop = ms.scrollHeight;
}
function ugcAtendente() {
  modal(`<div class="modal simples" style="width:560px"><div class="ug-acoes" style="justify-content:space-between"><h2 style="margin:0">A atendente</h2><button class="btn fant peq" onclick="fecharModal()">${ic("x")}</button></div>
    <p class="ug-falta">Descrição fixa dela. Vai junto em todo prompt pra ser sempre a mesma pessoa.</p>
    <textarea id="ugcModelo" class="ug-modelo" rows="9">${esc(U.d.modelo || "")}</textarea>
    <div class="ug-acoes" style="justify-content:flex-end"><button class="btn" onclick="fecharModal()">Cancelar</button>
      <button class="btn pri" onclick="ugcSalvar({modelo:$('#ugcModelo').value,id:''}).then(()=>{fecharModal();aviso('Atendente salva','ok',2000)})">Salvar</button></div></div>`);
}
async function ugcRenomear() {
  const t = prompt("Nome do vídeo", ugcProj()?.titulo || ""); if (!t) return;
  await ugcSalvar({ titulo: t }); ugcDesenhar();
}
function ugcVigia() {
  clearInterval(U.poll);
  U.poll = setInterval(async () => {
    if (S.rota !== "ugc") return clearInterval(U.poll);
    const foco = document.activeElement; if (foco && /TEXTAREA|INPUT|SELECT/.test(foco.tagName) && foco.id !== "ugcTxt") return;
    const antes = JSON.stringify(U.d); const txt = $("#ugcTxt")?.value || "";
    await ugcCarregar();
    if (JSON.stringify(U.d) !== antes) { ugcDesenhar(); if ($("#ugcTxt")) { $("#ugcTxt").value = txt; if (foco?.id === "ugcTxt") $("#ugcTxt").focus(); } }
  }, 2000);
}
async function ugcNovo() { const r = await tentar(() => api("/api/ugc/novo", {})); if (r) { U.id = r.id; await ugcCarregar(); ugcDesenhar(); } }
async function ugcSalvar(campos) { await tentar(() => api("/api/ugc/salvar", { id: U.id, ...campos })); await ugcCarregar(); }
async function ugcEnviar() {
  const t = $("#ugcTxt").value.trim(); if (!t) return;
  if (await tentar(() => api("/api/ugc/chat", { id: U.id, msg: t }))) { $("#ugcTxt").value = ""; await ugcCarregar(); ugcDesenhar(); }
}
async function ugcConta(c, on) {
  const pr = ugcProj(); const l = new Set(pr.contas || []); on ? l.add(c) : l.delete(c);
  await ugcSalvar({ contas: [...l] }); ugcDesenhar();
}
async function ugcCopiar() {
  const t = ugcProj()?.prompt_muse || ""; if (!t) return aviso("O prompt ainda está vazio", "alerta");
  const modelo = U.d.modelo ? `A atendente: ${U.d.modelo}\n\n` : "";
  await navigator.clipboard.writeText(modelo + t); aviso("Prompt copiado. Cole no Muse.", "ok", 2500);
}
async function ugcMuse() {
  await ugcCopiar().catch(() => {});
  const conta = $("#ugcContaMuse").value;
  const p = ugcProj()?.prompt_muse || "", texto = p ? (U.d.modelo ? `A atendente: ${U.d.modelo}

` : "") + p : "";
  if (await tentar(() => api("/api/contas/abrir", { conta, onde: "muse", texto }))) aviso(`Abrindo o Muse no Chrome de @${conta} com o prompt já escrito…`, "ok", 3000);
}
async function ugcSubir(f) {
  if (!f) return;
  if (f.size > 200 * 1024 * 1024) return aviso("Vídeo grande demais (máx. 200 MB)", "erro");
  aviso("Subindo o vídeo…", "", 2500);
  const b64 = await new Promise((ok, er) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = er; r.readAsDataURL(f); });
  if (await tentar(() => api("/api/ugc/video", { id: U.id, nome: f.name, b64 }), "Vídeo salvo")) { await ugcCarregar(); ugcDesenhar(); }
}
async function ugcAprovar() { if (await tentar(() => api("/api/ugc/aprovar", { id: U.id }), "Aprovado! Fica na fila para agendar.")) { await ugcCarregar(); ugcDesenhar(); menu(); } }
async function ugcApagar() {
  if (!confirm("Apagar este vídeo da atendente?")) return;
  if (await tentar(() => api("/api/ugc/apagar", { id: U.id }))) { U.id = null; await ugcCarregar(); ugcDesenhar(); }
}

let monitorVirtual = false;
async function alternarMonitores() {
  const r = await api(monitorVirtual ? "/api/monitor_virtual/desligar" : "/api/monitor_virtual/ligar", {});
  if (r && "ativo" in r) monitorVirtual = r.ativo;
  $("#apagarTela").style.color = monitorVirtual ? "var(--txt)" : "";
  $("#apagarTela").title = monitorVirtual ? "Monitor virtual LIGADO (clique p/ voltar os monitores)" : "Ligar monitor virtual (apaga os monitores reais)";
}
api("/api/monitor_virtual/estado", {}).then(r => { if (r) { monitorVirtual = !!r.ativo; $("#apagarTela").style.color = monitorVirtual ? "var(--txt)" : ""; } }).catch(() => {});
