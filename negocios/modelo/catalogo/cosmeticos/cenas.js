/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Cosméticos, beleza e perfumaria */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, BR = K.brilho;
  const soltosCosm = () => K.soltosPadrao(K.estrela('var(--d)'), K.coracao('var(--p)'), K.estrela('#fff'), K.bolinha('var(--d)'));
  const defs = `
    <linearGradient id="cs-perf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fdf2f8"/><stop offset="50%" stop-color="#f9a8d4"/><stop offset="100%" stop-color="#be185d"/></linearGradient>
    <linearGradient id="cs-batom" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fb7185"/><stop offset="55%" stop-color="#be123c"/><stop offset="100%" stop-color="#4c0519"/></linearGradient>`;

  window.CENAS = {
    beleza() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<rect x="86" y="138" width="166" height="206" rx="34" fill="url(#cs-perf)" stroke="url(#ck-ouro)" stroke-width="5"/>
            <rect x="104" y="158" width="130" height="164" rx="22" fill="url(#ck-vidro)"/>
            <rect x="116" y="198" width="106" height="74" rx="14" fill="url(#ck-branco)"/>
            <rect x="136" y="226" width="66" height="12" rx="6" fill="url(#ck-ouro)"/>
            <rect x="142" y="96" width="54" height="44" rx="10" fill="url(#ck-ouro)"/>
            <rect x="128" y="54" width="82" height="46" rx="14" fill="url(#ck-esc)" stroke="url(#ck-ouro)" stroke-width="4"/>`) +
          C(14, .4, `<g transform="translate(242 152) rotate(12)">
            <rect x="12" y="96" width="54" height="96" rx="12" fill="url(#ck-esc)" stroke="url(#ck-ouro)" stroke-width="3"/>
            <rect x="18" y="64" width="42" height="40" rx="6" fill="url(#ck-ouro)"/>
            <path d="M22 64V18c0-10 34-24 34 0v46z" fill="url(#cs-batom)"/>
          </g>${BR(104, 88, .85)}${BR(306, 128, .8)}`), defs),
        soltos: soltosCosm()
      };
    },
    perfume() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<rect x="74" y="152" width="252" height="186" rx="24" fill="url(#cs-perf)" stroke="url(#ck-ouro)" stroke-width="5"/>
            <rect x="64" y="128" width="272" height="42" rx="14" fill="url(#ck-rosa)"/>`) +
          C(15, .45, `<rect x="182" y="128" width="36" height="210" fill="url(#ck-ouro)"/>
            <ellipse cx="164" cy="106" rx="40" ry="22" transform="rotate(-20 164 106)" fill="url(#ck-ouro)"/>
            <ellipse cx="236" cy="106" rx="40" ry="22" transform="rotate(20 236 106)" fill="url(#ck-ouro)"/>${BR(294, 96, .8)}`), defs),
        soltos: soltosCosm()
      };
    },
    paleta() {
      return {
        principal: S(SM(166, 15, 366) +
          C(6, 0, `<rect x="52" y="126" width="296" height="196" rx="28" fill="url(#ck-esc)" stroke="url(#ck-ouro)" stroke-width="5"/>`) +
          C(14, .4, `<circle cx="114" cy="186" r="30" fill="url(#ck-rosa)"/><circle cx="200" cy="186" r="30" fill="url(#ck-ouro)"/><circle cx="286" cy="186" r="30" fill="url(#ck-roxo)"/>
            <circle cx="114" cy="264" r="30" fill="url(#ck-mad)"/><circle cx="200" cy="264" r="30" fill="url(#cs-batom)"/><circle cx="286" cy="264" r="30" fill="url(#cs-perf)"/>`), defs),
        soltos: soltosCosm()
      };
    },
    serum() {
      return {
        principal: S(SM(124, 15, 368) +
          C(6, 0, `<rect x="122" y="158" width="156" height="184" rx="38" fill="url(#ck-branco)" stroke="url(#ck-ouro)" stroke-width="5"/>
            <rect x="138" y="216" width="124" height="106" rx="24" fill="url(#ck-ouro)"/>
            <rect x="122" y="158" width="156" height="184" rx="38" fill="url(#ck-vidro)"/>`) +
          C(14, .4, `<rect x="166" y="116" width="68" height="44" rx="12" fill="url(#ck-ouro)"/>
            <path d="M178 116V84c0-26 44-26 44 0v32z" fill="url(#ck-esc)"/>
            <path d="M294 114s-24 28-24 44a24 24 0 0 0 48 0c0-16-24-44-24-44z" fill="url(#ck-ouro)"/>`), defs),
        soltos: soltosCosm()
      };
    },
    base() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<rect x="108" y="114" width="126" height="226" rx="28" fill="url(#ck-mad)" stroke="url(#ck-ouro)" stroke-width="4"/>
            <rect x="108" y="114" width="126" height="226" rx="28" fill="url(#ck-vidro)"/>
            <rect x="142" y="72" width="58" height="44" rx="10" fill="url(#ck-esc)"/>`) +
          C(15, .45, `<path d="M276 196c26 0 46 46 46 84a46 42 0 0 1-92 0c0-38 20-84 46-84z" fill="url(#ck-rosa)" stroke="#fbcfe8" stroke-width="3"/>`), defs),
        soltos: soltosCosm()
      };
    },
    esmaltes() {
      return {
        principal: S(SM(160, 15, 368) +
          C(6, 0, `<rect x="78" y="182" width="112" height="154" rx="26" fill="url(#ck-rosa)" stroke="#fbcfe8" stroke-width="3"/>
            <rect x="112" y="88" width="44" height="96" rx="12" fill="url(#ck-esc)"/>`) +
          C(14, .4, `<rect x="206" y="168" width="118" height="168" rx="28" fill="url(#ck-roxo)" stroke="#e9d5ff" stroke-width="3"/>
            <rect x="242" y="70" width="46" height="100" rx="12" fill="url(#ck-esc)"/>
            <rect x="224" y="190" width="16" height="118" rx="8" fill="#fff" opacity=".32"/>`), defs),
        soltos: soltosCosm()
      };
    },
    creme() {
      return {
        principal: S(SM(156, 15, 366) +
          C(6, 0, `<rect x="86" y="196" width="228" height="142" rx="34" fill="url(#ck-branco)" stroke="url(#ck-ouro)" stroke-width="5"/>
            <rect x="76" y="162" width="248" height="44" rx="18" fill="url(#ck-ouro)"/>`) +
          C(15, .45, `<ellipse cx="200" cy="268" rx="74" ry="30" fill="url(#cs-perf)"/>
            <circle cx="294" cy="134" r="32" fill="url(#ck-rosa)"/><circle cx="294" cy="134" r="14" fill="url(#ck-ouro)"/>`), defs),
        soltos: soltosCosm()
      };
    },
    cabelo() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<rect x="92" y="114" width="108" height="226" rx="28" fill="url(#ck-ouro)" stroke="#fef9c3" stroke-width="4"/>
            <rect x="122" y="72" width="48" height="44" rx="10" fill="url(#ck-esc)"/>`) +
          C(14, .4, `<rect x="206" y="156" width="104" height="184" rx="26" fill="url(#ck-rosa)" stroke="#fbcfe8" stroke-width="4"/>
            <rect x="236" y="114" width="44" height="44" rx="10" fill="url(#ck-esc)"/>`), defs),
        soltos: soltosCosm()
      };
    },
    espelho() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<rect x="182" y="256" width="36" height="92" rx="18" fill="url(#ck-ouro)"/>
            <circle cx="200" cy="168" r="112" fill="url(#ck-ouro)"/>`) +
          C(14, .4, `<circle cx="200" cy="168" r="92" fill="url(#cs-perf)"/>
            <path d="M148 122l92 92M166 104l92 92" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".68"/>`), defs),
        soltos: soltosCosm()
      };
    },
    necessaire() {
      return {
        principal: S(SM(166, 15, 366) +
          C(6, 0, `<rect x="58" y="142" width="284" height="188" rx="48" fill="url(#ck-rosa)" stroke="url(#ck-ouro)" stroke-width="5"/>`) +
          C(14, .4, `<path d="M84 186h232" stroke="url(#ck-ouro)" stroke-width="10" stroke-linecap="round"/>
            <circle cx="298" cy="186" r="16" fill="url(#ck-ouro)"/>
            <rect x="150" y="226" width="100" height="44" rx="14" fill="url(#ck-ouro)"/>`), defs),
        soltos: soltosCosm()
      };
    }
  };

  window.CENAS_NOMES = {
    beleza: 'Perfume lapidado e batom',
    perfume: 'Kit presente com laço',
    paleta: 'Paleta de sombras e pincel',
    serum: 'Sérum skincare conta-gotas',
    base: 'Base e esponja de maquiagem',
    esmaltes: 'Esmaltes coloridos',
    creme: 'Creme hidratante e flor',
    cabelo: 'Linha de tratamento capilar',
    espelho: 'Espelho de camarim',
    necessaire: 'Nécessaire de beleza'
  };
})();
