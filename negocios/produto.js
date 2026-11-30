/*
  Páginas de produto pronto: Catálogo digital (negocios/catalogo/) e Site de serviços (negocios/servicos/).
  Feitas para receber quem vem de anúncio: exemplo para mexer, o que vem incluído, preço e pedido rápido.

  Cada página define window.SM_PRODUTO antes deste arquivo:
    { id: "catalogo", nome: "Catálogo digital", objetivos: ["Mostrar catálogo ou cardápio"] }

  Para onde vão os pedidos: coleção "propostas" do Firestore (mesmo painel de negocios/painel/),
  com criar = nome do produto e origem.pagina = id da página. As regras do Firestore conferem os campos
  (ficam fora deste repositório). Mudou um campo aqui? Mude lá também.

  CONFIGURAÇÃO (é só mexer aqui)
  - googleAds: a mesma conversão de /negocios ("Pedido de proposta").
  - metaPixel: o número do Pixel (conjunto de dados) do Meta, quando for criado. Vazio = nada é carregado.
*/
(function () {
  "use strict";

  const CONFIG = {
    email: "negocios@studiomagalhaes.com.br",
    whats: "5521998603673",
    firebase: window.SM_FIREBASE || {},
    googleAds: { id: "AW-18540873272", conversao: "AW-18540873272/w_nMCPPk7bwdELiM_YhF" },
    metaPixel: ""
  };
  const P = window.SM_PRODUTO || { id: "catalogo", nome: "Catálogo digital", objetivos: ["Mostrar catálogo ou cardápio"] };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Medição: Google Ads e Pixel do Meta (só se configurados) ----------
  function gtag() { (window.dataLayer = window.dataLayer || []).push(arguments); }
  if (CONFIG.googleAds.id) {
    window.gtag = gtag;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(CONFIG.googleAds.id);
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", CONFIG.googleAds.id);
  }
  if (CONFIG.metaPixel) {
    /* Código padrão do Pixel do Meta */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", CONFIG.metaPixel);
    window.fbq("track", "PageView");
  }
  const meta = (evento, dados) => { try { if (window.fbq) window.fbq("track", evento, Object.assign({ content_name: P.nome }, dados || {})); } catch (e) { /* medição nunca atrapalha */ } };

  // ---------- Origem da visita (anúncio, rodapé dos catálogos...) ----------
  const ORIGEM_CHAVES = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
  const origem = (function () {
    const p = new URLSearchParams(location.search);
    const daUrl = {};
    ORIGEM_CHAVES.forEach((k) => { if (p.get(k)) daUrl[k] = p.get(k).slice(0, 120); });
    try {
      if (Object.keys(daUrl).length) sessionStorage.setItem("sm-origem", JSON.stringify(daUrl));
      else return JSON.parse(sessionStorage.getItem("sm-origem") || "{}");
    } catch (e) { /* armazenamento bloqueado: segue só com a URL */ }
    return daUrl;
  })();

  const ano = $("#ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // ---------- Entrada suave dos blocos ----------
  if (!reduzir && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anima");
    const obs = new IntersectionObserver((itens) => itens.forEach((i) => { if (i.isIntersecting) { i.target.classList.add("visto"); obs.unobserve(i.target); } }), { threshold: 0.12 });
    $$(".sobe").forEach((el) => obs.observe(el));
  }

  // ---------- Exemplo para mexer (celular com o modelo dentro) ----------
  const frame = $("#ex-frame");
  const abrir = $("#ex-abrir");
  let exemploVisto = false;
  function carregar(botao) {
    if (!frame || !botao) return;
    $$("[data-ex]").forEach((b) => { const on = b === botao; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    frame.src = botao.dataset.ex;
    frame.title = "Exemplo: " + botao.textContent.trim();
    if (abrir) abrir.href = botao.dataset.ex;
  }
  $$("[data-ex]").forEach((b) => b.addEventListener("click", () => {
    carregar(b);
    if (!exemploVisto) { exemploVisto = true; meta("ViewContent"); }
  }));
  if (frame) {
    const primeiro = $("[data-ex].on") || $("[data-ex]");
    // Carrega o exemplo só quando o celular aparece (página abre mais rápido no 4G).
    if ("IntersectionObserver" in window) {
      const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { carregar(primeiro); o.disconnect(); } }, { rootMargin: "200px" });
      o.observe(frame);
    } else carregar(primeiro);
  }
  if (abrir) abrir.addEventListener("click", () => meta("ViewContent", { content_category: "tela cheia" }));
  window.addEventListener("message", (e) => {
    if (e.origin !== location.origin || !e.data || e.data.sm !== "pedido-exemplo") return;
    meta("ViewContent", { content_category: "pedido de exemplo" });
  });

  // ---------- WhatsApp do Studio ----------
  const msgWhats = "Olá! Vi o " + P.nome + " do Studio Magalhães e quero saber mais.";
  $$("[data-whats]").forEach((a) => {
    a.href = "https://wa.me/" + CONFIG.whats + "?text=" + encodeURIComponent(msgWhats);
    a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", () => {
      meta("Contact");
      if (window.gtag) gtag("event", "whatsapp", { pagina: P.id });
    });
  });

  // ---------- Barra fixa no celular ----------
  const barra = $("#barra-celular"), hero = $(".hero"), secPedido = $("#pedido");
  if (barra && hero && secPedido && "IntersectionObserver" in window) {
    let heroNaTela = true, pedidoNaTela = false;
    const atualizar = () => barra.classList.toggle("mostrar", !heroNaTela && !pedidoNaTela);
    new IntersectionObserver(([e]) => { heroNaTela = e.isIntersecting; atualizar(); }, { threshold: 0.05 }).observe(hero);
    new IntersectionObserver(([e]) => { pedidoNaTela = e.isIntersecting; atualizar(); }, { threshold: 0 }).observe(secPedido);
  }

  // ---------- Pedido rápido ----------
  const form = $("#form-pedido");
  if (!form) return;
  const ok = $("#pedido-ok"), falha = $("#falha"), btn = $(".btn-enviar", form);
  const valor = (n) => String((form.elements[n] && form.elements[n].value) || "").trim();
  const whatsCampo = form.elements.whatsapp;

  // Máscara simples do WhatsApp: (21) 99999-9999
  whatsCampo.addEventListener("input", () => {
    const d = whatsCampo.value.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
    let t = d;
    if (d.length > 2) t = "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length > 7) t = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4);
    whatsCampo.value = t;
  });

  function marcar(nome, msg) {
    const campo = form.elements[nome] && form.elements[nome].closest(".campo, .aceite");
    if (!campo) return;
    campo.classList.toggle("invalido", !!msg);
    const e = $(".erro", campo) || (campo.classList.contains("aceite") ? $(".erro-aceite", form) : null);
    if (e) e.textContent = msg || "";
  }
  function validar() {
    const erros = [];
    const reg = (n, msg) => { marcar(n, msg); if (msg) erros.push(n); };
    reg("nome", valor("nome").length >= 2 ? "" : "Conte como podemos te chamar.");
    const dig = valor("whatsapp").replace(/\D/g, "");
    reg("whatsapp", dig.length >= 10 && dig.length <= 11 ? "" : "Confira o número com DDD.");
    reg("empresa", valor("empresa").length >= 2 ? "" : "Qual é o nome do seu negócio?");
    reg("ramo", valor("ramo") ? "" : "Escolha o ramo.");
    const aceite = form.elements.aceite.checked;
    form.elements.aceite.closest(".aceite").classList.toggle("invalido", !aceite);
    $(".erro-aceite", form).textContent = aceite ? "" : "Marque para podermos responder.";
    if (!aceite) erros.push("aceite");
    if (erros.length) { const el = form.elements[erros[0]]; if (el && el.focus) el.focus(); }
    return !erros.length;
  }
  form.addEventListener("input", (e) => { if (e.target.name && e.target.closest(".invalido")) marcar(e.target.name, ""); });

  function documento() {
    const s = (v, max) => ({ stringValue: String(v || "").slice(0, max) });
    const cidade = valor("cidade"), msg = valor("mensagem");
    const sobre = "Quero o " + P.nome + " (valor promocional de lançamento: a partir de R$ 49,90/mês nos 12 primeiros meses). Ramo: " + valor("ramo") + "." +
      (cidade ? " Cidade: " + cidade + "." : "") + (msg ? " " + msg : "");
    const origemCampos = { pagina: s(P.id, 30) };
    Object.keys(origem).forEach((k) => { origemCampos[k] = s(origem[k], 120); });
    return {
      nome: s(valor("nome"), 80),
      whatsapp: s(valor("whatsapp"), 20),
      preferencia: s("WhatsApp", 20),
      empresa: s(valor("empresa"), 100),
      ramo: s(valor("ramo"), 80),
      cidade: s(cidade, 80),
      criar: s(P.nome, 30),
      objetivos: { arrayValue: { values: P.objetivos.map((v) => s(v, 60)) } },
      sobre: s(sobre, 1500),
      origem: { mapValue: { fields: origemCampos } },
      status: s("nova", 10),
      criadoEm: { timestampValue: new Date().toISOString() }
    };
  }
  function linkWhatsFalha() {
    const t = "Olá! Quero o " + P.nome + ".\nNome: " + valor("nome") + "\nNegócio: " + valor("empresa") + "\nRamo: " + valor("ramo") +
      (valor("cidade") ? "\nCidade: " + valor("cidade") : "");
    return "https://wa.me/" + CONFIG.whats + "?text=" + encodeURIComponent(t);
  }
  function sucesso() {
    form.hidden = true;
    $("#ok-nome").textContent = valor("nome").split(" ")[0] || "obrigado";
    ok.hidden = false;
    ok.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "center" });
    setTimeout(() => ok.focus({ preventScroll: true }), 400);
    if (window.gtag && CONFIG.googleAds.conversao) gtag("event", "conversion", { send_to: CONFIG.googleAds.conversao });
    meta("Lead");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validar()) return;
    falha.hidden = true;
    if (form.elements._honey.value) { sucesso(); return; } // robô: finge que deu certo
    btn.classList.add("enviando");
    btn.disabled = true;
    try {
      const fb = CONFIG.firebase;
      if (!fb.projectId || !fb.apiKey) throw new Error("Firebase não configurado");
      const url = "https://firestore.googleapis.com/v1/projects/" + encodeURIComponent(fb.projectId) +
        "/databases/(default)/documents/propostas?key=" + encodeURIComponent(fb.apiKey);
      const resp = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fields: documento() }) });
      if (!resp.ok) throw new Error("Firestore respondeu " + resp.status);
      // Avisa o Apps Script para mandar o aviso na hora (se falhar, ele acha o pedido sozinho em 5 minutos).
      try {
        const salvo = await resp.json();
        const id = String((salvo && salvo.name) || "").split("/").pop();
        if (fb.scriptUrl && id) fetch(fb.scriptUrl, { method: "POST", mode: "no-cors", keepalive: true, body: JSON.stringify({ acao: "novaProposta", id }) }).catch(() => {});
      } catch (er) { /* o aviso não atrapalha o envio */ }
      sucesso();
    } catch (err) {
      falha.innerHTML = "";
      falha.append("Não conseguimos enviar agora. ");
      const a = document.createElement("a");
      a.href = linkWhatsFalha(); a.target = "_blank"; a.rel = "noopener";
      a.textContent = "Mande pelo WhatsApp com um toque";
      falha.append(a, " ou tente de novo em instantes.");
      falha.hidden = false;
    } finally {
      btn.classList.remove("enviando");
      btn.disabled = false;
    }
  });
})();
