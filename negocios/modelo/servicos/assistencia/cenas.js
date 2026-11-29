/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Assistência Técnica e Manutenção */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    celular: 'Reparo de celular 3D',
    notebook: 'Manutenção notebook 3D',
    arcond: 'Ar-condicionado Split 3D',
    placa: 'Placa & eletrônica 3D',
    ferramentas: 'Bancada técnica 3D',
    floco: 'Climatização gelada 3D',
    raio: 'Diagnóstico rápido 3D',
    bateria: 'Troca de bateria 3D',
    tela: 'Troca de tela 3D',
    escudo: 'Garantia 90 dias 3D'
  };

  const soltosAst = () => K.soltosPadrao(K.raio('#38bdf8'), K.estrela('var(--d)'), K.bolinha('var(--p)'), K.estrela('#fff'));
  const defs = `
    <linearGradient id="as-az" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="50%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient>
    <linearGradient id="as-aco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient>
    <linearGradient id="as-ciano" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bae6fd"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>`;

  window.CENAS = {
    celular() {
      return {
        principal: S(SM(140, 15, 368) +
          C(6, 0, `<g transform="translate(106 38) rotate(-5 94 160)"><rect x="6" y="6" width="184" height="318" rx="34" fill="#1e293b" stroke="url(#as-az)" stroke-width="5"/><rect x="18" y="18" width="160" height="294" rx="26" fill="url(#as-az)"/><rect x="66" y="28" width="64" height="12" rx="6" fill="#0f172a"/></g>`) +
          C(15, .45, `<circle cx="204" cy="186" r="48" fill="#0f172a" stroke="#38bdf8" stroke-width="5"/>
            <path d="M182 186l15 15 30-32" fill="none" stroke="#22c55e" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosAst()
      };
    },
    notebook() {
      return {
        principal: S(SM(168, 16, 366) +
          C(6, 0, `<rect x="66" y="88" width="268" height="190" rx="18" fill="#0f172a" stroke="url(#as-az)" stroke-width="5"/><rect x="82" y="104" width="236" height="158" rx="10" fill="url(#as-az)"/>
            <path d="M36 278h328l-24 44q-6 12-22 12H82q-16 0-22-12z" fill="url(#as-aco)"/>`) +
          C(15, .45, `<rect x="116" y="138" width="168" height="24" rx="12" fill="#38bdf8"/><rect x="116" y="178" width="124" height="16" rx="8" fill="#fff" opacity=".6"/>`), defs),
        soltos: soltosAst()
      };
    },
    arcond() {
      return {
        principal: S(SM(168, 16, 366) +
          C(6, 0, `<rect x="48" y="96" width="304" height="124" rx="28" fill="url(#as-aco)" stroke="#94a3b8" stroke-width="4"/>
            <rect x="76" y="174" width="248" height="26" rx="10" fill="#1e293b"/>
            <circle cx="308" cy="134" r="10" fill="#22c55e"/>
            <rect x="242" y="124" width="46" height="20" rx="6" fill="#0f172a"/>`) +
          C(16, .5, `<g fill="none" stroke="url(#as-ciano)" stroke-width="11" stroke-linecap="round">
            <path d="M116 238q-14 28 10 56t-8 46M200 242q-14 28 10 56t-8 46M284 238q-14 28 10 56t-8 46"/>
          </g>`), defs),
        soltos: soltosAst()
      };
    },
    placa() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<rect x="108" y="108" width="184" height="184" rx="28" fill="#0f172a" stroke="url(#as-az)" stroke-width="8"/>
            <g stroke="url(#as-aco)" stroke-width="12" stroke-linecap="round"><path d="M148 64v38M200 64v38M252 64v38M148 298v38M200 298v38M252 298v38M64 148h38M64 200h38M64 252h38M298 148h38M298 200h38M298 252h38"/></g>`) +
          C(15, .45, `<rect x="148" y="148" width="104" height="104" rx="18" fill="url(#as-az)"/>
            <path d="M206 168l-24 30h16l-6 28 26-32h-16z" fill="#facc15"/>`), defs),
        soltos: soltosAst()
      };
    },
    ferramentas() {
      return {
        principal: S(SM(154, 15, 368) +
          C(7, 0, `<g transform="rotate(-40 200 198)"><rect x="78" y="182" width="244" height="32" rx="16" fill="url(#as-aco)"/><circle cx="96" cy="198" r="28" fill="url(#as-az)"/></g>`) +
          C(14, .4, `<g transform="rotate(40 200 198)"><rect x="78" y="184" width="136" height="28" rx="14" fill="url(#as-az)"/><rect x="206" y="190" width="116" height="16" rx="8" fill="url(#as-aco)"/></g>`), defs),
        soltos: soltosAst()
      };
    },
    floco() {
      return {
        principal: S(SM(140, 15, 368) +
          C(8, .2, `<g stroke="url(#as-ciano)" stroke-width="16" stroke-linecap="round"><path d="M200 58v284M76 128l248 144M324 128L76 272"/></g>`) +
          C(16, .55, `<circle cx="200" cy="200" r="34" fill="#ffffff" stroke="url(#as-az)" stroke-width="8"/>`), defs),
        soltos: soltosAst()
      };
    },
    raio() {
      return {
        principal: S(SM(122, 15, 368) +
          C(8, .2, `<path d="M236 46L98 220h84l-24 134 144-182h-84z" fill="url(#as-ciano)" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/>`), defs),
        soltos: soltosAst()
      };
    },
    bateria() {
      return {
        principal: S(SM(132, 15, 368) +
          C(6, 0, `<rect x="116" y="88" width="168" height="252" rx="30" fill="#0f172a" stroke="url(#as-aco)" stroke-width="8"/>
            <rect x="164" y="58" width="72" height="32" rx="10" fill="url(#as-aco)"/>`) +
          C(14, .4, `<rect x="138" y="120" width="124" height="58" rx="12" fill="#22c55e"/>
            <rect x="138" y="192" width="124" height="58" rx="12" fill="#22c55e"/>
            <rect x="138" y="264" width="124" height="54" rx="12" fill="#4ade80"/>`), defs),
        soltos: soltosAst()
      };
    },
    tela() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<rect x="92" y="64" width="216" height="274" rx="30" fill="#1e293b" stroke="url(#as-az)" stroke-width="6"/>
            <rect x="110" y="82" width="180" height="238" rx="20" fill="url(#as-ciano)"/>`) +
          C(15, .45, `<path d="M134 114l96 96M158 98l96 96" stroke="#ffffff" stroke-width="14" stroke-linecap="round" opacity=".55"/>`), defs),
        soltos: soltosAst()
      };
    },
    escudo() {
      return {
        principal: S(SM(140, 15, 368) +
          C(6, 0, `<path d="M200 48l122 44v106c0 82-52 136-122 162C130 334 78 280 78 198V92z" fill="url(#as-az)" stroke="#bae6fd" stroke-width="6"/>`) +
          C(15, .45, `<path d="M148 202l36 36 74-78" fill="none" stroke="#ffffff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosAst()
      };
    }
  };
})();
