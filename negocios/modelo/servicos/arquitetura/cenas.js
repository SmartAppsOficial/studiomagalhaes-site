/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Arquitetura, Engenharia e Reformas */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    casa: 'Casa moderna 3D',
    planta: 'Planta baixa 3D',
    esquadro: 'Esquadro & régua 3D',
    predio: 'Edifício contemporâneo 3D',
    cubo: 'Maquete 3D',
    paleta: 'Paleta de materiais 3D',
    capacete: 'Gestão de obra 3D',
    luminaria: 'Luminotécnico 3D',
    sofa: 'Design de interiores 3D',
    chave: 'Entrega de chaves 3D'
  };

  const soltosArq = () => K.soltosPadrao(K.estrela('var(--d)'), K.bolinha('var(--p)'), K.estrela('#fff'), K.bolinha('var(--d)'));
  const defs = `
    <linearGradient id="ar-mad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e5c19a"/><stop offset="50%" stop-color="#a87c52"/><stop offset="100%" stop-color="#5c3d22"/></linearGradient>
    <linearGradient id="ar-con" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="60%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient>
    <linearGradient id="ar-vid" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
    <linearGradient id="ar-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#eab308"/><stop offset="100%" stop-color="#92400e"/></linearGradient>`;

  window.CENAS = {
    casa() {
      return {
        principal: S(SM(168, 16, 366) +
          C(6, 0, `<rect x="64" y="168" width="272" height="162" rx="18" fill="url(#ar-con)"/>
            <rect x="48" y="138" width="304" height="36" rx="12" fill="#1e293b"/>
            <rect x="174" y="88" width="154" height="58" rx="10" fill="url(#ar-mad)"/>`) +
          C(13, .35, `<rect x="92" y="198" width="118" height="106" rx="12" fill="url(#ar-vid)" stroke="#1e293b" stroke-width="5"/>
            <path d="M112 214l56 56M142 214l46 46" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity=".55"/>
            <rect x="234" y="210" width="76" height="120" rx="10" fill="url(#ar-mad)"/>
            <circle cx="294" cy="272" r="7" fill="url(#ar-ouro)"/>`) +
          C(19, .65, `<circle cx="72" cy="306" r="28" fill="#22c55e"/><circle cx="92" cy="290" r="22" fill="#4ade80"/>`), defs),
        soltos: soltosArq()
      };
    },
    planta() {
      return {
        principal: S(SM(162, 16, 366) +
          C(6, 0, `<rect x="66" y="86" width="268" height="228" rx="22" fill="#1e3a8a" stroke="#93c5fd" stroke-width="6"/>
            <path d="M94 114h212v172H94zM194 114v172M94 202h100M234 202h72" fill="none" stroke="#dbeafe" stroke-width="6"/>
            <path d="M194 170a32 32 0 0 1 32 32" fill="none" stroke="#facc15" stroke-width="5"/>`) +
          C(16, .45, `<rect x="282" y="76" width="44" height="248" rx="22" fill="url(#ar-mad)" stroke="#fef3c7" stroke-width="4"/>`), defs),
        soltos: soltosArq()
      };
    },
    esquadro() {
      return {
        principal: S(SM(154, 15, 368) +
          C(7, 0, `<path d="M84 316V74l242 242z" fill="url(#ar-mad)" stroke="#fef3c7" stroke-width="5"/>
            <path d="M132 268v-96l96 96z" fill="#1e1b18"/>`) +
          C(15, .45, `<g transform="rotate(-40 248 164)"><rect x="228" y="66" width="36" height="196" rx="12" fill="url(#ar-ouro)"/><path d="M228 262l18 42 18-42z" fill="#1e293b"/></g>`), defs),
        soltos: soltosArq()
      };
    },
    predio() {
      return {
        principal: S(SM(156, 15, 368) +
          C(6, 0, `<rect x="92" y="62" width="136" height="278" rx="18" fill="url(#ar-con)"/>
            <rect x="206" y="132" width="112" height="208" rx="16" fill="url(#ar-mad)"/>`) +
          C(14, .4, `<g fill="url(#ar-vid)"><rect x="114" y="92" width="38" height="32" rx="6"/><rect x="166" y="92" width="38" height="32" rx="6"/><rect x="114" y="142" width="38" height="32" rx="6"/><rect x="166" y="142" width="38" height="32" rx="6"/><rect x="114" y="192" width="38" height="32" rx="6"/><rect x="166" y="192" width="38" height="32" rx="6"/></g>
            <g fill="#fef3c7"><rect x="232" y="162" width="60" height="24" rx="6"/><rect x="232" y="204" width="60" height="24" rx="6"/><rect x="232" y="246" width="60" height="24" rx="6"/></g>`), defs),
        soltos: soltosArq()
      };
    },
    cubo() {
      return {
        principal: S(SM(146, 15, 368) +
          C(7, 0, `<polygon points="200,56 328,128 200,200 72,128" fill="url(#ar-con)"/>`) +
          C(13, .35, `<polygon points="72,128 200,200 200,342 72,270" fill="url(#ar-mad)"/>
            <polygon points="328,128 200,200 200,342 328,270" fill="#1e293b"/>`), defs),
        soltos: soltosArq()
      };
    },
    paleta() {
      return {
        principal: S(SM(156, 15, 368) +
          C(6, 0, `<rect x="86" y="114" width="76" height="204" rx="18" transform="rotate(-24 124 216)" fill="url(#ar-con)"/>
            <rect x="162" y="92" width="76" height="218" rx="18" fill="url(#ar-mad)"/>
            <rect x="238" y="114" width="76" height="204" rx="18" transform="rotate(24 276 216)" fill="#1e293b"/>`) +
          C(16, .45, `<circle cx="200" cy="276" r="18" fill="url(#ar-ouro)" stroke="#fff" stroke-width="4"/>`), defs),
        soltos: soltosArq()
      };
    },
    capacete() {
      return {
        principal: S(SM(164, 15, 368) +
          C(6, 0, `<path d="M74 244c0-78 54-136 126-136s126 58 126 136z" fill="url(#ar-ouro)"/>
            <rect x="180" y="92" width="40" height="148" rx="18" fill="#fef08a" opacity=".7"/>`) +
          C(14, .4, `<rect x="52" y="236" width="296" height="36" rx="18" fill="#ca8a04"/>`), defs),
        soltos: soltosArq()
      };
    },
    luminaria() {
      return {
        principal: S(SM(138, 15, 368) +
          C(6, 0, `<rect x="192" y="42" width="16" height="84" fill="url(#ar-ouro)"/>
            <path d="M98 214c0-58 46-102 102-102s102 44 102 102z" fill="#1e293b" stroke="url(#ar-ouro)" stroke-width="6"/>`) +
          C(15, .45, `<path d="M114 214h172l36 112H78z" fill="#fef08a" opacity=".28"/>
            <circle cx="200" cy="222" r="28" fill="#fef08a"/>`), defs),
        soltos: soltosArq()
      };
    },
    sofa() {
      return {
        principal: S(SM(172, 15, 368) +
          C(6, 0, `<rect x="74" y="132" width="252" height="122" rx="34" fill="url(#ar-mad)"/>`) +
          C(13, .35, `<rect x="50" y="188" width="52" height="114" rx="22" fill="#5c3d22"/>
            <rect x="298" y="188" width="52" height="114" rx="22" fill="#5c3d22"/>
            <rect x="94" y="216" width="212" height="82" rx="24" fill="url(#ar-con)"/>`) +
          C(18, .65, `<rect x="114" y="168" width="66" height="58" rx="18" fill="url(#ar-ouro)"/>
            <rect x="220" y="168" width="66" height="58" rx="18" fill="#1e293b"/>`), defs),
        soltos: soltosArq()
      };
    },
    chave() {
      return {
        principal: S(SM(154, 15, 368) +
          C(8, .2, `<g transform="rotate(-32 200 198)">
            <circle cx="122" cy="198" r="58" fill="none" stroke="url(#ar-ouro)" stroke-width="26"/>
            <rect x="174" y="182" width="166" height="32" rx="16" fill="url(#ar-ouro)"/>
            <rect x="266" y="212" width="24" height="36" rx="8" fill="url(#ar-ouro)"/>
            <rect x="304" y="212" width="24" height="48" rx="8" fill="url(#ar-ouro)"/>
          </g>`), defs),
        soltos: soltosArq()
      };
    }
  };
})();
