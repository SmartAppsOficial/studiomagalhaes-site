/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Salão de Beleza e Estética */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    secador: 'Secador profissional 3D',
    tesoura: 'Tesoura & cacho 3D',
    esmalte: 'Esmalte & manicure 3D',
    pincel: 'Maquiagem & pincel 3D',
    serum: 'Sérum skincare 3D',
    espelho: 'Espelho camarim 3D',
    flor: 'Lótus spa 3D',
    escova: 'Escova modeladora 3D',
    diamante: 'Brilho & beleza 3D',
    coroa: 'Coroa beleza 3D'
  };

  const soltosSalao = () => K.soltosPadrao(K.estrela('var(--d)'), K.coracao('var(--p)'), K.estrela('#fff'), K.bolinha('var(--d)'));

  const defs = `
    <linearGradient id="sl-rosa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f9a8d4"/><stop offset="50%" stop-color="#db2777"/><stop offset="100%" stop-color="#831843"/></linearGradient>
    <linearGradient id="sl-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></linearGradient>
    <linearGradient id="sl-perola" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#fce7f3"/><stop offset="100%" stop-color="#f9a8d4"/></linearGradient>`;

  window.CENAS = {
    secador() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<path d="M164 218l-22 104c-4 18 10 32 28 32h18c14 0 24-10 26-24l14-106z" fill="#26151d"/>
            <rect x="176" y="246" width="24" height="54" rx="12" fill="url(#sl-ouro)"/>`) +
          C(13, .35, `<path d="M98 112h152c36 0 64 28 64 62s-28 62-64 62H98c-18 0-32-16-32-36v-52c0-20 14-36 32-36z" fill="url(#sl-rosa)"/>
            <ellipse cx="94" cy="174" rx="22" ry="52" fill="#500724"/>
            <path d="M126 130h116" stroke="#fbcfe8" stroke-width="10" stroke-linecap="round" opacity=".65"/>
            <rect x="296" y="138" width="28" height="72" rx="10" fill="url(#sl-ouro)"/>`) +
          C(19, .65, `<path d="M334 150q20-12 38 0M338 176q20-12 38 0M334 202q20-12 38 0" fill="none" style="stroke:var(--d)" stroke-width="8" stroke-linecap="round"/>`), defs),
        soltos: soltosSalao()
      };
    },
    tesoura() {
      return {
        principal: S(SM(146, 15, 368) +
          C(7, 0, `<path d="M150 248L276 62c10 10 10 26 2 40L178 262z" fill="#f8fafc"/><circle cx="130" cy="288" r="42" fill="none" stroke="url(#sl-rosa)" stroke-width="18"/>`) +
          C(13, .35, `<path d="M250 248L124 62c-10 10-10 26-2 40l100 160z" fill="#e2e8f0"/><circle cx="270" cy="288" r="42" fill="none" stroke="url(#sl-rosa)" stroke-width="18"/>`) +
          C(19, .65, `<circle cx="200" cy="194" r="16" fill="url(#sl-ouro)" stroke="#fff" stroke-width="3"/>
            <path d="M286 84l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" style="fill:var(--d)"/>`), defs),
        soltos: soltosSalao()
      };
    },
    esmalte() {
      return {
        principal: S(SM(126, 15, 368) +
          C(6, 0, `<rect x="114" y="168" width="172" height="172" rx="34" fill="url(#sl-rosa)" stroke="#fbcfe8" stroke-width="4"/>
            <rect x="134" y="188" width="24" height="126" rx="12" fill="#ffffff" opacity=".36"/>`) +
          C(13, .35, `<rect x="160" y="54" width="80" height="120" rx="18" fill="#1f1218" stroke="url(#sl-ouro)" stroke-width="4"/>
            <rect x="176" y="72" width="14" height="82" rx="7" fill="#ffffff" opacity=".25"/>`) +
          C(19, .65, `<rect x="148" y="226" width="104" height="58" rx="14" fill="url(#sl-perola)"/>
            <path d="M174 255h52" stroke="#9d174d" stroke-width="8" stroke-linecap="round"/>`), defs),
        soltos: soltosSalao()
      };
    },
    pincel() {
      return {
        principal: S(SM(146, 15, 368) +
          C(7, 0, `<g transform="rotate(28 200 206)">
            <rect x="182" y="196" width="36" height="156" rx="18" fill="#1f1218"/>
            <rect x="174" y="150" width="52" height="54" rx="10" fill="url(#sl-ouro)"/>
            <path d="M168 156c-18-56 10-108 32-108s50 52 32 108z" fill="url(#sl-rosa)"/>
            <path d="M180 128c-2-36 10-64 20-68" fill="none" stroke="#fbcfe8" stroke-width="6" stroke-linecap="round" opacity=".7"/>
          </g>`) +
          C(18, .55, `<circle cx="116" cy="274" r="36" fill="url(#sl-perola)" stroke="url(#sl-ouro)" stroke-width="5"/>
            <circle cx="116" cy="274" r="22" fill="url(#sl-rosa)"/>`), defs),
        soltos: soltosSalao()
      };
    },
    serum() {
      return {
        principal: S(SM(124, 15, 368) +
          C(6, 0, `<rect x="122" y="158" width="156" height="184" rx="38" fill="url(#sl-perola)" stroke="url(#sl-ouro)" stroke-width="5"/>
            <rect x="138" y="216" width="124" height="106" rx="24" fill="url(#sl-ouro)" opacity=".85"/>`) +
          C(13, .35, `<rect x="166" y="116" width="68" height="44" rx="12" fill="url(#sl-ouro)"/>
            <path d="M178 116V84c0-26 44-26 44 0v32z" fill="#1f1218"/>`) +
          C(19, .65, `<path d="M294 114s-24 28-24 44a24 24 0 0 0 48 0c0-16-24-44-24-44z" fill="url(#sl-ouro)"/>
            <path d="M110 116l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" style="fill:var(--d)"/>`), defs),
        soltos: soltosSalao()
      };
    },
    espelho() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<rect x="182" y="256" width="36" height="92" rx="18" fill="url(#sl-ouro)"/>
            <circle cx="200" cy="168" r="112" fill="url(#sl-ouro)"/>`) +
          C(13, .35, `<circle cx="200" cy="168" r="92" fill="url(#sl-perola)"/>
            <path d="M148 122l92 92M166 104l92 92" stroke="#ffffff" stroke-width="14" stroke-linecap="round" opacity=".68"/>`) +
          C(19, .65, `<circle cx="200" cy="64" r="9" fill="#fff"/><circle cx="294" cy="126" r="9" fill="#fff"/><circle cx="294" cy="212" r="9" fill="#fff"/><circle cx="106" cy="126" r="9" fill="#fff"/><circle cx="106" cy="212" r="9" fill="#fff"/>`), defs),
        soltos: soltosSalao()
      };
    },
    flor() {
      return {
        principal: S(SM(152, 15, 368) +
          C(6, 0, `<ellipse cx="122" cy="242" rx="72" ry="38" transform="rotate(-24 122 242)" fill="url(#sl-rosa)"/>
            <ellipse cx="278" cy="242" rx="72" ry="38" transform="rotate(24 278 242)" fill="url(#sl-rosa)"/>`) +
          C(12, .35, `<ellipse cx="152" cy="196" rx="58" ry="86" transform="rotate(-28 152 196)" fill="#f472b6"/>
            <ellipse cx="248" cy="196" rx="58" ry="86" transform="rotate(28 248 196)" fill="#f472b6"/>`) +
          C(18, .65, `<ellipse cx="200" cy="184" rx="54" ry="102" fill="url(#sl-perola)" stroke="#f9a8d4" stroke-width="4"/>
            <circle cx="200" cy="244" r="24" fill="url(#sl-ouro)"/>`), defs),
        soltos: soltosSalao()
      };
    },
    escova() {
      return {
        principal: S(SM(152, 15, 368) +
          C(7, 0, `<g transform="rotate(32 200 198)">
            <rect x="180" y="218" width="40" height="132" rx="20" fill="#1f1218"/>
            <rect x="186" y="236" width="28" height="22" rx="8" fill="url(#sl-ouro)"/>
            <ellipse cx="200" cy="140" rx="68" ry="86" fill="url(#sl-rosa)" stroke="url(#sl-ouro)" stroke-width="5"/>
            <ellipse cx="200" cy="140" rx="50" ry="66" fill="#26151d"/>
            <g fill="#f9a8d4"><circle cx="176" cy="112" r="6"/><circle cx="200" cy="102" r="6"/><circle cx="224" cy="112" r="6"/><circle cx="176" cy="140" r="6"/><circle cx="200" cy="140" r="6"/><circle cx="224" cy="140" r="6"/><circle cx="176" cy="168" r="6"/><circle cx="200" cy="176" r="6"/><circle cx="224" cy="168" r="6"/></g>
          </g>`), defs),
        soltos: soltosSalao()
      };
    },
    diamante() {
      return {
        principal: S(SM(134, 15, 368) +
          C(7, 0, `<polygon points="112,102 288,102 346,172 200,336 54,172" fill="#fbcfe8"/><polygon points="200,102 288,102 346,172 244,172" fill="#fdf2f8"/><polygon points="156,172 244,172 200,102" fill="#ffffff"/>`) +
          C(14, .4, `<polygon points="54,172 156,172 200,336" fill="url(#sl-rosa)"/><polygon points="156,172 244,172 200,336" fill="#f472b6"/><polygon points="244,172 346,172 200,336" fill="#db2777"/><path d="M54 172h292M112 102l44 70 44 164M288 102l-44 70-44 164" stroke="#fff" stroke-width="3" opacity=".8" fill="none"/>`), defs),
        soltos: soltosSalao()
      };
    },
    coroa() {
      return {
        principal: S(SM(156, 15, 368) +
          C(7, 0, `<path d="M74 282L54 128l86 64 60-108 60 108 86-64-20 154z" fill="url(#sl-ouro)" stroke="#fef9c3" stroke-width="4"/>`) +
          C(14, .4, `<rect x="74" y="272" width="252" height="36" rx="14" fill="#92400e"/>
            <circle cx="54" cy="120" r="14" fill="url(#sl-rosa)"/>
            <circle cx="200" cy="76" r="18" fill="url(#sl-rosa)"/>
            <circle cx="346" cy="120" r="14" fill="url(#sl-rosa)"/>
            <circle cx="200" cy="232" r="20" fill="url(#sl-rosa)" stroke="#fff" stroke-width="4"/>`), defs),
        soltos: soltosSalao()
      };
    }
  };
})();
