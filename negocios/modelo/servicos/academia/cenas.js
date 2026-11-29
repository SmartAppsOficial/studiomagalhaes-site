/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Academia, Estúdio e Personal */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    haltere: 'Haltere 3D',
    kettlebell: 'Kettlebell funcional 3D',
    anilha: 'Anilha musculação 3D',
    cronometro: 'Treino HIIT 3D',
    raio: 'Energia & foco 3D',
    coracao: 'Cardio & saúde 3D',
    trofeu: 'Resultado & meta 3D',
    corda: 'Funcional & salto 3D',
    garrafa: 'Hidratação treino 3D',
    medalha: 'Evolução & treino 3D'
  };

  const soltosAcad = () => K.soltosPadrao(K.raio('#4ade80'), K.estrela('var(--d)'), K.coracao('#22c55e'), K.bolinha('var(--p)'));
  const defs = `
    <linearGradient id="ac-vd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#86efac"/><stop offset="50%" stop-color="#22c55e"/><stop offset="100%" stop-color="#14532d"/></linearGradient>
    <linearGradient id="ac-aco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="55%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient>
    <linearGradient id="ac-esc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
    <linearGradient id="ac-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></linearGradient>`;

  window.CENAS = {
    haltere() {
      return {
        principal: S(SM(164, 16, 366) +
          C(7, 0, `<g transform="rotate(-22 200 202)">
            <rect x="64" y="182" width="272" height="36" rx="18" fill="url(#ac-aco)"/>
            <rect x="52" y="138" width="32" height="124" rx="14" fill="url(#ac-esc)"/>
            <rect x="316" y="138" width="32" height="124" rx="14" fill="url(#ac-esc)"/>
            <rect x="86" y="114" width="44" height="172" rx="18" fill="url(#ac-vd)" stroke="#bbf7d0" stroke-width="3"/>
            <rect x="270" y="114" width="44" height="172" rx="18" fill="url(#ac-vd)" stroke="#bbf7d0" stroke-width="3"/>
          </g>`) +
          C(16, .5, `<path d="M294 94l-20 30h15l-6 24 24-32h-15z" fill="#facc15"/>`), defs),
        soltos: soltosAcad()
      };
    },
    kettlebell() {
      return {
        principal: S(SM(138, 15, 368) +
          C(6, 0, `<path d="M138 148v-28c0-38 28-64 62-64s62 26 62 64v28" fill="none" stroke="url(#ac-aco)" stroke-width="28" stroke-linecap="round"/>`) +
          C(13, .35, `<circle cx="200" cy="236" r="102" fill="url(#ac-esc)" stroke="url(#ac-vd)" stroke-width="8"/>
            <circle cx="200" cy="236" r="62" fill="url(#ac-vd)"/>
            <text x="200" y="254" text-anchor="middle" fill="#052e16" font-family="system-ui,sans-serif" font-weight="900" font-size="48">16</text>`), defs),
        soltos: soltosAcad()
      };
    },
    anilha() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<circle cx="200" cy="198" r="134" fill="url(#ac-esc)" stroke="url(#ac-vd)" stroke-width="10"/>
            <circle cx="200" cy="198" r="96" fill="none" stroke="#475569" stroke-width="6"/>
            <circle cx="200" cy="198" r="40" fill="url(#ac-aco)"/>
            <circle cx="200" cy="198" r="20" fill="#0f172a"/>`) +
          C(15, .45, `<text x="200" y="138" text-anchor="middle" fill="#86efac" font-family="system-ui,sans-serif" font-weight="900" font-size="34">20 KG</text>`), defs),
        soltos: soltosAcad()
      };
    },
    cronometro() {
      return {
        principal: S(SM(140, 15, 368) +
          C(6, 0, `<rect x="174" y="54" width="52" height="28" rx="10" fill="url(#ac-aco)"/>
            <circle cx="200" cy="212" r="122" fill="url(#ac-esc)" stroke="url(#ac-vd)" stroke-width="10"/>`) +
          C(14, .4, `<circle cx="200" cy="212" r="94" fill="none" stroke="#334155" stroke-width="12"/>
            <path d="M200 118a94 94 0 0 1 82 48" fill="none" stroke="url(#ac-vd)" stroke-width="14" stroke-linecap="round"/>
            <path d="M200 212l48-44" stroke="#facc15" stroke-width="10" stroke-linecap="round"/>
            <circle cx="200" cy="212" r="14" fill="#fff"/>`), defs),
        soltos: soltosAcad()
      };
    },
    raio() {
      return {
        principal: S(SM(122, 15, 368) +
          C(8, .2, `<path d="M236 46L98 220h84l-24 134 144-182h-84z" fill="url(#ac-vd)" stroke="#dcfce7" stroke-width="6" stroke-linejoin="round"/>`) +
          C(17, .6, `<path d="M222 86l-86 112h62" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`), defs),
        soltos: soltosAcad()
      };
    },
    coracao() {
      return {
        principal: S(SM(146, 15, 368) +
          C(7, 0, `<path d="M200 332S72 254 72 158c0-48 38-84 84-84 28 0 44 16 44 16s16-16 44-16c46 0 84 36 84 84 0 96-128 174-128 174z" fill="url(#ac-vd)"/>`) +
          C(15, .45, `<path d="M88 202h56l20-48 28 84 26-60 18 24h76" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosAcad()
      };
    },
    trofeu() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<path d="M116 102h-36c0 54 22 86 58 92M284 102h36c0 54-22 86-58 92" fill="none" stroke="url(#ac-ouro)" stroke-width="18" stroke-linecap="round"/>
            <rect x="176" y="232" width="48" height="62" fill="url(#ac-ouro)"/>
            <rect x="128" y="290" width="144" height="36" rx="14" fill="url(#ac-esc)" stroke="url(#ac-ouro)" stroke-width="4"/>`) +
          C(14, .4, `<path d="M112 74h176v72c0 56-38 96-88 96s-88-40-88-96z" fill="url(#ac-ouro)" stroke="#fef9c3" stroke-width="4"/>
            <path d="M200 112l12 24 26 4-19 18 5 26-24-13-24 13 5-26-19-18 26-4z" fill="#ffffff"/>`), defs),
        soltos: soltosAcad()
      };
    },
    corda() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<path d="M110 210c0 120 180 120 180 0c0-108-180-108-180 0" fill="none" stroke="url(#ac-vd)" stroke-width="16" stroke-linecap="round"/>`) +
          C(14, .4, `<rect x="82" y="138" width="38" height="114" rx="19" fill="url(#ac-esc)" stroke="url(#ac-vd)" stroke-width="5"/>
            <rect x="280" y="138" width="38" height="114" rx="19" fill="url(#ac-esc)" stroke="url(#ac-vd)" stroke-width="5"/>`), defs),
        soltos: soltosAcad()
      };
    },
    garrafa() {
      return {
        principal: S(SM(122, 15, 368) +
          C(6, 0, `<rect x="130" y="128" width="140" height="214" rx="34" fill="url(#ac-vd)" stroke="#bbf7d0" stroke-width="4"/>
            <rect x="148" y="86" width="104" height="46" rx="14" fill="url(#ac-esc)"/>
            <rect x="172" y="54" width="56" height="36" rx="12" fill="url(#ac-aco)"/>`) +
          C(14, .4, `<rect x="150" y="182" width="100" height="92" rx="18" fill="#052e16" opacity=".45"/>
            <path d="M206 196l-24 30h16l-6 26 26-32h-16z" fill="#facc15"/>`), defs),
        soltos: soltosAcad()
      };
    },
    medalha() {
      return {
        principal: S(SM(132, 15, 368) +
          C(6, 0, `<path d="M132 52l48 118h40l48-118h-44l-24 66-24-66z" fill="url(#ac-vd)"/>`) +
          C(14, .4, `<circle cx="200" cy="232" r="96" fill="url(#ac-ouro)" stroke="#fef9c3" stroke-width="6"/>
            <path d="M200 176l16 34 38 6-27 26 6 38-33-18-33 18 6-38-27-26 38-6z" fill="#ffffff"/>`), defs),
        soltos: soltosAcad()
      };
    }
  };
})();
