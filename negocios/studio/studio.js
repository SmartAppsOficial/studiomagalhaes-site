// Área do Studio · início (studiomagalhaes.com.br/negocios/studio/)
// Junta num lugar só: propostas, clientes fechados, contratos, lojas no ar e atalhos.
// Só a conta Google do Paulo lê os dados (quem garante são as regras do Firestore, fora deste repositório).
// As lojas no ar vêm do servidor das lojas (api.sitesm.com.br/studio/asaas/info), com o mesmo login.
const FIREBASE_VERSAO = "10.12.2";
const API_LOJAS = window.SM_API_LOJAS || "https://api.sitesm.com.br";
const cfg = window.SM_FIREBASE;
const app = document.getElementById("app");
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ICONES = {
  google: '<g fill="currentColor" stroke="none"><path d="M21.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.3a4.6 4.6 0 0 1-2 3v2.5h3.3c1.9-1.8 2.9-4.4 2.9-7.3z"/><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.3-2.5c-.9.6-2 1-3.3 1-2.6 0-4.7-1.7-5.5-4H3.1v2.6A10 10 0 0 0 12 22z"/><path d="M6.5 14.1a6 6 0 0 1 0-3.9V7.6H3.1a10 10 0 0 0 0 9z"/><path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.6l3.4 2.6C7.3 7.7 9.4 6 12 6z"/></g>',
  sair: '<path d="M15 4.5h3.5v15H15M10 8l-4 4 4 4M6 12h10"/>',
  atualizar: '<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4"/>',
  propostas: '<path d="M4 5.5h16v11H9l-5 4z"/>',
  modelos: '<rect x="3.5" y="4" width="17" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  clientes: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  contrato: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 15.5h5"/>',
  loja: '<path d="M4 9.5l1.5-5h13L20 9.5M4 9.5v10h16v-10M4 9.5h16M9.5 19.5v-5h5v5"/>',
  os: '<path d="M14 3H6.5A1.5 1.5 0 005 4.5v15A1.5 1.5 0 006.5 21h11a1.5 1.5 0 001.5-1.5V8z"/><path d="M14 3v5h5M8.8 14.2l2.3 2.3 4.2-4.6"/>',
  dinheiro: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  site: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>'
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONES[n] || ""}</svg>`;
const ST_PROPOSTA = { nova: "Nova", conversa: "Em conversa", enviada: "Proposta enviada", fechada: "Fechada", perdida: "Não seguiu" };
const ST_CLIENTE = { fechado: "Fechado", producao: "Em produção", "no-ar": "No ar", cancelado: "Cancelado" };
const ST_CONTRATO = { rascunho: "Rascunho", enviado: "Enviado", assinado: "Assinado" };
const SITUACAO = { em_dia: "Em dia", carencia: "Em atraso (carência)", suspensa: "Suspensa", cancelada: "Cancelada" };
const quando = (t) => {
  const d = t && t.toDate ? t.toDate() : t ? new Date(t) : null;
  if (!d) return "";
  const min = Math.round((Date.now() - d) / 60000);
  if (min < 60) return min <= 1 ? "agora" : "há " + min + " min";
  if (min < 1440) return "há " + Math.round(min / 60) + " h";
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
};
const veioDeAnuncio = (o) => !!(o && (o.gclid || o.fbclid || /ads|meta|instagram|facebook|google/i.test(o.utm_source || "")));

async function carregarFirebase() {
  const base = "https://www.gstatic.com/firebasejs/" + FIREBASE_VERSAO + "/";
  const [fa, au, fs] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js")]);
  const ap = fa.initializeApp(cfg);
  const a = au.getAuth(ap); a.languageCode = "pt-BR";
  return { au, fs, a, db: fs.getFirestore(ap) };
}
let fb, usuario = null;

function telaEntrar(erro = "") {
  app.innerHTML = `<div class="entrar"><div class="entrar-cartao"><span class="marca">SM</span><h1>Área do Studio</h1>
    <p>Propostas, modelos, clientes, contratos e lojas no ar, num lugar só.</p>
    ${erro ? `<p class="erro">${esc(erro)}</p>` : ""}
    <button type="button" class="btn btn-p btn-cheio" data-entrar>${ic("google")}Entrar com Google</button></div></div>`;
  $("[data-entrar]").addEventListener("click", async () => {
    try { const p = new fb.au.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); await fb.au.signInWithPopup(fb.a, p); }
    catch (e) { if (!/popup-closed|cancelled/.test(e.code || "")) telaEntrar("Não deu para entrar. Tente de novo."); }
  });
}

function telaInicio() {
  app.innerHTML = `<header class="topo"><div class="topo-in"><span class="marca">SM</span><div><b>Área do Studio</b><small>${esc(usuario.email)}</small></div>
      <div class="acoes"><button type="button" class="btn btn-ic" data-atualizar title="Atualizar" aria-label="Atualizar">${ic("atualizar")}</button>
      <button type="button" class="btn btn-ic" data-sair title="Sair" aria-label="Sair">${ic("sair")}</button></div></div></header>
    <main class="caixa studio">
      <section><h2 class="st-titulo">Hoje</h2><div class="numeros" data-numeros><p class="resumo">Carregando…</p></div></section>
      <section><h2 class="st-titulo">Atalhos</h2><div class="atalhos">
        ${atalho("../painel/", "propostas", "Propostas", "Pedidos que chegam pelo site, com o Gemini e o e-mail")}
        ${atalho("../modelo/catalogo/", "modelos", "Modelos do Catálogo digital", "Para reunião: monte a loja com o cliente e envie a prévia")}
        ${atalho("../modelo/servicos/", "modelos", "Modelos do Site de serviços", "Salão, clínica, oficina e outros ramos")}
        ${atalho("../clientes/", "clientes", "Clientes fechados", "Quem fechou: modelo, plano e observações")}
        ${atalho("../clientes/#contratos", "contrato", "Contratos", "Gerar, imprimir e ligar a cobrança no Asaas")}
        ${atalho("#lojas", "loja", "Lojas no ar", "Catálogos no sitesm.com.br e a situação da mensalidade")}
        ${atalho("https://os.sitesm.com.br/studio/", "os", "SM OSDigital", "Painel do Studio das empresas do app de OS", true)}
        ${atalho("https://www.asaas.com/", "dinheiro", "Asaas", "Cobranças, assinaturas e notas", true)}
        ${atalho("../", "site", "Site de negócios", "Como o cliente vê: produtos, preços e exemplos", true)}
      </div></section>
      <div class="duas">
        <section><h2 class="st-titulo">Últimas propostas</h2><div class="lista-st" data-propostas><p class="resumo">Carregando…</p></div></section>
        <section><h2 class="st-titulo">O que aconteceu</h2><div class="lista-st" data-atividade><p class="resumo">Carregando…</p></div></section>
      </div>
      <section id="lojas"><h2 class="st-titulo">Lojas no ar</h2><div data-lojas><p class="resumo">Carregando…</p></div></section>
    </main>`;
  $("[data-sair]").addEventListener("click", () => fb.au.signOut(fb.a));
  $("[data-atualizar]").addEventListener("click", carregarTudo);
  if (location.hash === "#lojas") setTimeout(() => $("#lojas").scrollIntoView(), 50);
  carregarTudo();
}
function atalho(url, icone, nome, desc, fora = false) {
  return `<a class="atalho" href="${url}"${fora ? ' target="_blank" rel="noopener"' : ""}>${ic(icone)}<span><b>${nome}</b><small>${desc}</small></span></a>`;
}
const numero = (url, valor, nome, destaque) => `<a class="numero${destaque ? " destaque" : ""}" href="${url}"><b>${valor}</b><span>${nome}</span></a>`;

async function ler(colecao, ...extras) {
  const { fs, db } = fb;
  const s = await fs.getDocs(extras.length ? fs.query(fs.collection(db, colecao), ...extras) : fs.collection(db, colecao));
  return s.docs.map((d) => ({ id: d.id, ...d.data() }));
}
async function carregarTudo() {
  const { fs } = fb;
  const [prop, fech, contr, ativ] = await Promise.allSettled([
    ler("propostas", fs.orderBy("criadoEm", "desc"), fs.limit(300)),
    ler("fechamentos"),
    ler("contratos"),
    ler("atividade", fs.orderBy("criadoEm", "desc"), fs.limit(10))
  ]);
  if (prop.status === "rejected" && /permission/i.test(String(prop.reason && prop.reason.code))) {
    app.innerHTML = `<div class="entrar"><div class="entrar-cartao"><span class="marca">SM</span><h1>Sem acesso</h1><p>Esta conta Google não tem acesso à Área do Studio.</p><button type="button" class="btn btn-p btn-cheio" data-sair>Entrar com outra conta</button></div></div>`;
    $("[data-sair]").addEventListener("click", () => fb.au.signOut(fb.a));
    return;
  }
  const P = prop.value || [], F = fech.value || [], C = contr.value || [];
  const conta = (lista, campo, valores, padrao) => lista.filter((x) => valores.includes(x[campo] || padrao)).length;
  $("[data-numeros]").innerHTML =
    numero("../painel/", conta(P, "status", ["nova"], "nova"), "Propostas novas", conta(P, "status", ["nova"], "nova") > 0) +
    numero("../painel/", conta(P, "status", ["conversa", "enviada"], "nova"), "Em conversa ou com proposta") +
    numero("../clientes/", conta(F, "status", ["fechado", "producao"], "fechado"), "Clientes para entregar") +
    numero("../clientes/", conta(F, "status", ["no-ar"], "fechado"), "Clientes no ar") +
    numero("../clientes/#contratos", conta(C, "status", ["rascunho", "enviado"], "rascunho"), "Contratos para assinar");

  const lp = $("[data-propostas]");
  lp.innerHTML = prop.status === "rejected" ? `<p class="resumo">Não deu para ler as propostas.</p>`
    : P.length ? P.slice(0, 6).map((p) => `<a class="linha-st" href="../painel/#${esc(p.id)}"><span><b>${esc(p.empresa || p.nome)}</b><small>${esc(p.criar || "")}${p.ramo ? " · " + esc(p.ramo) : ""}</small></span>
        <span class="fim">${veioDeAnuncio(p.origem) ? '<span class="selo" data-s="producao">Anúncio</span>' : ""}<span class="selo">${esc(ST_PROPOSTA[p.status || "nova"] || p.status)}</span><small>${quando(p.criadoEm)}</small></span></a>`).join("")
    : `<p class="resumo">Nenhuma proposta ainda.</p>`;

  const la = $("[data-atividade]"), A = ativ.value || [];
  la.innerHTML = A.length ? A.map((a) => `<div class="linha-st"><span><b>${esc(a.texto)}</b></span><span class="fim"><small>${quando(a.criadoEm)}</small></span></div>`).join("")
    : `<p class="resumo">Nada registrado ainda.</p>`;

  carregarLojas();
}
async function carregarLojas() {
  const el = $("[data-lojas]");
  try {
    const token = await fb.a.currentUser.getIdToken();
    const r = await fetch(API_LOJAS + "/studio/asaas/info", { headers: { Authorization: "Bearer " + token } });
    if (!r.ok) throw new Error("servidor " + r.status);
    const info = await r.json();
    const lojas = info.lojas || [];
    el.innerHTML = (lojas.length ? `<div class="lista-st">${lojas.map((l) => `<a class="linha-st" href="https://${esc(l.id)}.sitesm.com.br/" target="_blank" rel="noopener">
        <span><b>${esc(l.nome || l.id)}</b><small>${esc(l.id)}.sitesm.com.br · ${esc(l.status || "")}</small></span>
        <span class="fim">${l.valor ? `<small>R$ ${Number(l.valor).toFixed(2).replace(".", ",")}/mês</small>` : ""}<span class="selo" data-s="${l.situacao === "em_dia" ? "no-ar" : l.situacao ? "cancelado" : "fechado"}">${esc(SITUACAO[l.situacao] || "Sem cobrança")}</span></span></a>`).join("")}</div>`
      : `<p class="resumo">Nenhuma loja no servidor ainda.</p>`) +
      `<p class="resumo" style="margin-top:10px">Cobrança no Asaas: ambiente <b>${info.ambiente === "producao" ? "real" : "de teste (sandbox)"}</b>${info.chave ? "" : " · chave do Asaas ainda não configurada"}.</p>`;
  } catch (e) {
    console.error(e);
    el.innerHTML = `<p class="resumo">Não deu para falar com o servidor das lojas agora.</p>`;
  }
}

(async () => {
  try { fb = await carregarFirebase(); }
  catch { app.innerHTML = `<div class="entrar"><div class="entrar-cartao"><span class="marca">SM</span><h1>Sem conexão</h1><p>Abra com internet para entrar.</p></div></div>`; return; }
  fb.au.onAuthStateChanged(fb.a, (u) => {
    usuario = u;
    if (!u) { telaEntrar(); return; }
    telaInicio();
  });
})();
