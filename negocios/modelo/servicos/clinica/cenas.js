/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Clínica e Saúde */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    esteto: 'Estetoscópio 3D',
    cruz: 'Saúde integrada 3D',
    dente: 'Odontologia 3D',
    coracao: 'Cardio & bem-estar 3D',
    tele: 'Teleconsulta online 3D',
    agenda: 'Agendamento clínico 3D',
    folha: 'Nutrição & equilíbrio 3D',
    escudo: 'Prevenção & cuidado 3D',
    prontuario: 'Prontuário digital 3D',
    capsula: 'Tratamento & exames 3D'
  };

  const cruzMini = () => `<svg viewBox="0 0 50 50"><rect x="19" y="8" width="12" height="34" rx="4" style="fill:var(--p)"/><rect x="8" y="19" width="34" height="12" rx="4" style="fill:var(--p)"/></svg>`;
  const soltosCli = () => K.soltosPadrao(cruzMini(), K.coracao('#38bdf8'), K.estrela('var(--d)'), K.bolinha('var(--p)'));

  const defs = `
    <linearGradient id="cl-teal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5eead4"/><stop offset="50%" stop-color="#14b8a6"/><stop offset="100%" stop-color="#0f766e"/></linearGradient>
    <linearGradient id="cl-aco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
    <linearGradient id="cl-azul" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></linearGradient>
    <linearGradient id="cl-coral" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fda4af"/><stop offset="55%" stop-color="#f43f5e"/><stop offset="100%" stop-color="#9f1239"/></linearGradient>`;

  window.CENAS = {
    esteto() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<path d="M116 74v76c0 54 38 92 84 92s84-38 84-92V74" fill="none" stroke="url(#cl-aco)" stroke-width="22" stroke-linecap="round"/>
            <path d="M200 242v26c0 40 30 62 66 62s62-26 62-64v-30" fill="none" stroke="url(#cl-teal)" stroke-width="20" stroke-linecap="round"/>`) +
          C(13, .35, `<circle cx="116" cy="70" r="18" fill="#0f172a"/><circle cx="284" cy="70" r="18" fill="#0f172a"/>
            <circle cx="328" cy="212" r="44" fill="url(#cl-aco)" stroke="#64748b" stroke-width="4"/>
            <circle cx="328" cy="212" r="28" fill="url(#cl-teal)"/>
            <circle cx="328" cy="212" r="12" fill="#ffffff" opacity=".85"/>`) +
          C(19, .65, `<path d="M96 294h34l14-28 18 48 16-34 12 14h32" fill="none" style="stroke:var(--d)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosCli()
      };
    },
    cruz() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<rect x="74" y="74" width="252" height="252" rx="64" fill="url(#cl-teal)"/>
            <rect x="92" y="92" width="216" height="216" rx="50" fill="#042f2e" opacity=".28"/>`) +
          C(14, .4, `<rect x="166" y="114" width="68" height="172" rx="20" fill="#ffffff"/>
            <rect x="114" y="166" width="172" height="68" rx="20" fill="#ffffff"/>`) +
          C(19, .7, `<circle cx="294" cy="108" r="28" fill="url(#cl-azul)" stroke="#fff" stroke-width="5"/>
            <path d="M282 108l8 8 16-16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosCli()
      };
    },
    dente() {
      return {
        principal: S(SM(132, 15, 368) +
          C(7, 0, `<path d="M118 88c34-20 64 0 82 16 18-16 48-36 82-16 44 26 42 86 18 144-16 42-22 98-46 98-20 0-28-56-54-56s-34 56-54 56c-24 0-30-56-46-98-24-58-26-118 18-144z" fill="url(#cl-aco)" stroke="#e2e8f0" stroke-width="4"/>`) +
          C(14, .4, `<path d="M126 122c18-18 42-14 56 2" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" opacity=".9"/>
            <ellipse cx="144" cy="176" rx="18" ry="38" fill="#ffffff" opacity=".5"/>`) +
          C(19, .7, `<path d="M288 86l7 18 18 7-18 7-7 18-7-18-18-7 18-7z" style="fill:var(--d)"/>
            <path d="M98 106l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#fff"/>`), defs),
        soltos: soltosCli()
      };
    },
    coracao() {
      return {
        principal: S(SM(146, 15, 368) +
          C(7, 0, `<path d="M200 332S72 254 72 158c0-48 38-84 84-84 28 0 44 16 44 16s16-16 44-16c46 0 84 36 84 84 0 96-128 174-128 174z" fill="url(#cl-coral)"/>
            <ellipse cx="144" cy="138" rx="22" ry="36" transform="rotate(-26 144 138)" fill="#ffffff" opacity=".32"/>`) +
          C(15, .45, `<path d="M88 202h56l20-48 28 84 26-60 18 24h76" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosCli()
      };
    },
    tele() {
      return {
        principal: S(SM(164, 15, 368) +
          C(6, 0, `<rect x="64" y="84" width="272" height="194" rx="24" fill="#0f172a" stroke="url(#cl-teal)" stroke-width="5"/>
            <rect x="80" y="100" width="240" height="162" rx="14" fill="url(#cl-azul)"/>
            <path d="M36 278h328l-22 44q-6 12-22 12H80q-16 0-22-12z" fill="url(#cl-aco)"/>`) +
          C(14, .4, `<circle cx="200" cy="160" r="30" fill="#ffffff"/>
            <path d="M148 242c6-34 26-48 52-48s46 14 52 48z" fill="#ffffff"/>
            <circle cx="282" cy="126" r="14" fill="#22c55e" stroke="#fff" stroke-width="4"/>`), defs),
        soltos: soltosCli()
      };
    },
    agenda() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<rect x="78" y="88" width="244" height="248" rx="34" fill="#ffffff" stroke="url(#cl-teal)" stroke-width="6"/>
            <path d="M78 122a34 34 0 0 1 34-34h176a34 34 0 0 1 34 34v38H78z" fill="url(#cl-teal)"/>
            <rect x="132" y="56" width="24" height="58" rx="12" fill="#0f172a"/>
            <rect x="244" y="56" width="24" height="58" rx="12" fill="#0f172a"/>`) +
          C(14, .4, `<g fill="#cbd5e1"><rect x="112" y="186" width="44" height="36" rx="10"/><rect x="178" y="186" width="44" height="36" rx="10"/><rect x="244" y="186" width="44" height="36" rx="10"/><rect x="112" y="242" width="44" height="36" rx="10"/></g>
            <rect x="178" y="242" width="110" height="36" rx="12" fill="url(#cl-teal)"/>
            <path d="M218 260l9 9 18-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`), defs),
        soltos: soltosCli()
      };
    },
    folha() {
      return {
        principal: S(SM(146, 15, 368) +
          C(7, 0, `<path d="M90 302C88 158 176 74 316 74c-8 144-90 228-226 228z" fill="url(#cl-teal)"/>
            <path d="M84 312c58-68 134-136 210-204" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity=".85"/>`) +
          C(15, .45, `<path d="M168 232l44-44M212 188l38-10M168 232l-10-40" fill="none" stroke="#ccfbf1" stroke-width="8" stroke-linecap="round"/>`), defs),
        soltos: soltosCli()
      };
    },
    escudo() {
      return {
        principal: S(SM(140, 15, 368) +
          C(7, 0, `<path d="M200 48l120 44v106c0 82-50 136-120 162C130 334 80 280 80 198V92z" fill="url(#cl-teal)" stroke="#ccfbf1" stroke-width="6"/>`) +
          C(15, .45, `<path d="M148 202l36 36 74-78" fill="none" stroke="#ffffff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosCli()
      };
    },
    prontuario() {
      return {
        principal: S(SM(138, 15, 368) +
          C(6, 0, `<rect x="94" y="74" width="212" height="270" rx="28" fill="#ffffff" stroke="url(#cl-teal)" stroke-width="6"/>
            <rect x="144" y="52" width="112" height="44" rx="16" fill="url(#cl-teal)"/>`) +
          C(14, .4, `<rect x="130" y="138" width="140" height="16" rx="8" fill="#0f766e"/>
            <rect x="130" y="176" width="116" height="14" rx="7" fill="#94a3b8"/>
            <rect x="130" y="210" width="132" height="14" rx="7" fill="#94a3b8"/>
            <rect x="130" y="244" width="90" height="14" rx="7" fill="#cbd5e1"/>
            <circle cx="256" cy="278" r="24" fill="url(#cl-coral)"/><path d="M244 278h24M256 266v24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`), defs),
        soltos: soltosCli()
      };
    },
    capsula() {
      return {
        principal: S(SM(146, 15, 368) +
          C(8, .2, `<g transform="rotate(-38 200 196)">
            <rect x="86" y="142" width="228" height="108" rx="54" fill="#ffffff"/>
            <path d="M200 142h60a54 54 0 0 1 0 108h-60z" fill="url(#cl-teal)"/>
            <rect x="114" y="160" width="166" height="18" rx="9" fill="#ffffff" opacity=".45"/>
          </g>`) +
          C(18, .6, `<path d="M286 92l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" style="fill:var(--d)"/>`), defs),
        soltos: soltosCli()
      };
    }
  };
})();
