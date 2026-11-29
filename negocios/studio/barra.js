/*
  Barra da Área do Studio: a mesma faixa no topo de todas as telas de controle
  (Início, Propostas, Modelos, Clientes, Contratos, Lojas). Só links: quem protege cada tela
  é o login Google dela e as regras do Firestore.
  Uso: <script src="/negocios/studio/barra.js" defer></script>
*/
(function () {
  "use strict";
  if (document.getElementById("sm-barra-studio")) return;
  const RAIZ = "/negocios/";
  const itens = [
    ["inicio", "Início", RAIZ + "studio/"],
    ["propostas", "Propostas", RAIZ + "painel/"],
    ["modelos", "Modelos", RAIZ + "modelo/catalogo/"],
    ["clientes", "Clientes", RAIZ + "clientes/"],
    ["contratos", "Contratos", RAIZ + "clientes/#contratos"],
    ["lojas", "Lojas no ar", RAIZ + "studio/#lojas"]
  ];
  const p = location.pathname, h = location.hash;
  const atual = /\/studio\/?/.test(p) ? (h === "#lojas" ? "lojas" : "inicio")
    : /\/painel\//.test(p) ? "propostas"
    : /\/modelo\//.test(p) ? "modelos"
    : /\/clientes\//.test(p) ? (h === "#contratos" ? "contratos" : "clientes") : "";

  const css = document.createElement("style");
  css.textContent = `
    #sm-barra-studio{position:relative;z-index:50;background:#060f22;color:#cfd9ea;font:500 13px/1 'Inter',system-ui,sans-serif;border-bottom:1px solid rgba(255,255,255,.08)}
    #sm-barra-studio .sbs-in{display:flex;align-items:center;gap:4px;max-width:1200px;margin:0 auto;padding:0 12px;height:40px;overflow-x:auto;scrollbar-width:none}
    #sm-barra-studio .sbs-in::-webkit-scrollbar{display:none}
    #sm-barra-studio .sbs-marca{display:flex;align-items:center;gap:7px;margin-right:8px;color:#fff;font:800 12px/1 'Montserrat',system-ui,sans-serif;letter-spacing:.02em;white-space:nowrap;text-decoration:none}
    #sm-barra-studio .sbs-marca i{width:20px;height:20px;border-radius:6px;background:linear-gradient(145deg,#4fc3c8,#3d7cc0);display:grid;place-items:center;color:#060f22;font:800 9px/1 'Montserrat',sans-serif;font-style:normal}
    #sm-barra-studio a.sbs-item{color:#9fb0cc;text-decoration:none;padding:7px 11px;border-radius:8px;white-space:nowrap}
    #sm-barra-studio a.sbs-item:hover{color:#fff;background:rgba(255,255,255,.06)}
    #sm-barra-studio a.sbs-item[aria-current="page"]{color:#060f22;background:#4fc3c8;font-weight:700}
    #sm-barra-studio .sbs-site{margin-left:auto;color:#7f8ca6;text-decoration:none;white-space:nowrap;padding:7px 4px}
    #sm-barra-studio .sbs-site:hover{color:#fff}
    @media print{#sm-barra-studio{display:none}}
    body.com-editor #sm-barra-studio, html.sm-trancado #sm-barra-studio{display:none}`;
  const nav = document.createElement("nav");
  nav.id = "sm-barra-studio";
  nav.setAttribute("aria-label", "Área do Studio");
  nav.innerHTML = `<div class="sbs-in"><a class="sbs-marca" href="${RAIZ}studio/"><i>SM</i>Área do Studio</a>` +
    itens.map(([id, nome, url]) => `<a class="sbs-item" href="${url}"${id === atual ? ' aria-current="page"' : ""}>${nome}</a>`).join("") +
    `<a class="sbs-site" href="${RAIZ}" target="_blank" rel="noopener">Ver o site ›</a></div>`;
  const pôr = () => { document.head.appendChild(css); document.body.prepend(nav); };
  if (document.body) pôr(); else document.addEventListener("DOMContentLoaded", pôr);
  // Clientes e Contratos ficam na mesma página: a troca de aba muda o hash.
  window.addEventListener("hashchange", () => {
    if (!/\/clientes\//.test(location.pathname) && !/\/studio\//.test(location.pathname)) return;
    const alvo = /\/studio\//.test(location.pathname) ? (location.hash === "#lojas" ? "lojas" : "inicio") : (location.hash === "#contratos" ? "contratos" : "clientes");
    nav.querySelectorAll("a.sbs-item").forEach((a, i) => { if (itens[i][0] === alvo) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  });
})();
