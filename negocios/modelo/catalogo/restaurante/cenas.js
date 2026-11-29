/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Restaurante e marmitaria */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, VP = K.vapor;
  const soltosRest = () => K.soltosPadrao(K.tomate(), K.folha('#22c55e'), K.limao(), K.estrela());
  const defs = `
    <linearGradient id="rs-carne" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c2410c"/><stop offset="50%" stop-color="#7c2d12"/><stop offset="100%" stop-color="#431407"/></linearGradient>
    <linearGradient id="rs-molho" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f87171"/><stop offset="50%" stop-color="#dc2626"/><stop offset="100%" stop-color="#991b1b"/></linearGradient>`;

  window.CENAS = {
    marmita() {
      return {
        principal: S(SM(164, 16, 366) +
          C(6, 0, `<rect x="56" y="136" width="288" height="202" rx="44" fill="url(#ck-aco)" stroke="#64748b" stroke-width="5"/>
            <rect x="74" y="154" width="252" height="166" rx="34" fill="url(#ck-branco)"/>`) +
          C(12, .35, `<ellipse cx="144" cy="212" rx="54" ry="42" fill="#ffffff" stroke="#e2e8f0" stroke-width="3"/>
            <ellipse cx="144" cy="276" rx="54" ry="34" fill="url(#ck-choco)"/>
            <ellipse cx="252" cy="218" rx="58" ry="44" fill="url(#rs-carne)"/>
            <path d="M218 206l56 26M232 194l52 24" stroke="#291006" stroke-width="6" stroke-linecap="round"/>
            <circle cx="234" cy="282" r="24" fill="url(#ck-vd)"/><circle cx="272" cy="282" r="22" fill="url(#ck-ver)"/>`) +
          C(18, .65, VP([148, 200, 252], 108)), defs),
        soltos: soltosRest()
      };
    },
    prato() {
      return {
        principal: S(SM(164, 16, 366) +
          C(6, 0, `<circle cx="200" cy="216" r="142" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="5"/>
            <circle cx="200" cy="216" r="112" fill="#f8fafc" stroke="#e2e8f0" stroke-width="3"/>`) +
          C(13, .4, `<ellipse cx="206" cy="204" rx="84" ry="52" transform="rotate(-14 206 204)" fill="url(#rs-carne)"/>
            <path d="M156 196l74 36M178 176l74 36" stroke="#291006" stroke-width="7" stroke-linecap="round"/>
            <circle cx="136" cy="254" r="30" fill="url(#ck-vd)"/><circle cx="268" cy="264" r="26" fill="url(#ck-ouro)"/>`) +
          C(18, .7, VP([166, 200, 234], 112)), defs),
        soltos: soltosRest()
      };
    },
    feijoada() {
      return {
        principal: S(SM(156, 15, 366) +
          C(6, 0, `<rect x="52" y="196" width="296" height="32" rx="16" fill="url(#ck-esc)"/>
            <path d="M84 196h232v76c0 54-48 82-116 82s-116-28-116-82z" fill="url(#ck-esc)" stroke="#475569" stroke-width="4"/>
            <ellipse cx="200" cy="196" rx="116" ry="30" fill="url(#ck-choco)"/>`) +
          C(14, .4, `<circle cx="156" cy="196" r="22" fill="url(#rs-carne)"/><circle cx="234" cy="192" r="24" fill="url(#ck-ouro)"/>
            <circle cx="200" cy="206" r="18" fill="url(#ck-vd)"/>`) +
          C(19, .7, VP([152, 200, 248], 124)), defs),
        soltos: soltosRest()
      };
    },
    parmegiana() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<ellipse cx="200" cy="226" rx="146" ry="104" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>
            <ellipse cx="200" cy="226" rx="112" ry="74" fill="url(#rs-molho)"/>`) +
          C(14, .4, `<ellipse cx="200" cy="220" rx="88" ry="52" fill="url(#ck-ouro)"/>
            <circle cx="176" cy="212" r="14" fill="#22c55e"/><circle cx="228" cy="226" r="12" fill="#22c55e"/>`) +
          C(18, .7, VP([160, 200, 240], 116)), defs),
        soltos: soltosRest()
      };
    },
    fitness() {
      return {
        principal: S(SM(160, 15, 366) +
          C(6, 0, `<circle cx="200" cy="218" r="136" fill="url(#ck-vd)" stroke="#bbf7d0" stroke-width="5"/>
            <circle cx="200" cy="218" r="114" fill="#f0fdf4"/>`) +
          C(14, .4, `<ellipse cx="152" cy="192" rx="46" ry="32" fill="url(#ck-pao)"/>
            <circle cx="244" cy="186" r="34" fill="url(#ck-vd)"/><circle cx="244" cy="252" r="32" fill="url(#ck-ouro)"/>
            <circle cx="156" cy="258" r="28" fill="url(#ck-ver)"/>`), defs),
        soltos: soltosRest()
      };
    },
    massa() {
      return {
        principal: S(SM(160, 15, 366) +
          C(6, 0, `<path d="M58 216h284c-12 88-64 130-142 130S70 304 58 216z" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>`) +
          C(13, .4, `<ellipse cx="200" cy="212" rx="124" ry="44" fill="url(#ck-ouro)"/>
            <ellipse cx="200" cy="202" rx="78" ry="30" fill="url(#rs-molho)"/>
            <circle cx="172" cy="196" r="16" fill="url(#rs-carne)"/><circle cx="226" cy="196" r="16" fill="url(#rs-carne)"/>
            <circle cx="200" cy="186" r="14" fill="#22c55e"/>`) +
          C(18, .7, VP([160, 200, 240], 118)), defs),
        soltos: soltosRest()
      };
    },
    strogonoff() {
      return {
        principal: S(SM(160, 15, 366) +
          C(6, 0, `<circle cx="200" cy="218" r="138" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>`) +
          C(14, .4, `<path d="M96 218a104 104 0 0 1 104-104v208A104 104 0 0 1 96 218z" fill="#ffffff"/>
            <path d="M200 114a104 104 0 0 1 104 104 104 104 0 0 1-104 104z" fill="url(#ck-pao)"/>
            <ellipse cx="200" cy="272" rx="64" ry="26" fill="url(#ck-ouro)"/>`), defs),
        soltos: soltosRest()
      };
    },
    peixe() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<ellipse cx="200" cy="226" rx="148" ry="96" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>`) +
          C(14, .4, `<path d="M92 226c48-56 144-56 196 0-52 56-148 56-196 0z" fill="url(#ck-pao)"/>
            <polygon points="282,226 322,192 322,260" fill="url(#ck-pao)"/>
            <circle cx="146" cy="264" r="24" fill="#84cc16"/><circle cx="146" cy="264" r="18" fill="#ecfccb"/>`), defs),
        soltos: soltosRest()
      };
    },
    salada() {
      return {
        principal: S(SM(156, 15, 366) +
          C(6, 0, `<path d="M62 212h276c-14 92-64 134-138 134S76 304 62 212z" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>`) +
          C(14, .4, `<circle cx="142" cy="196" r="46" fill="url(#ck-vd)"/><circle cx="258" cy="196" r="46" fill="url(#ck-vd)"/>
            <circle cx="200" cy="176" r="52" fill="#4ade80"/>
            <circle cx="164" cy="192" r="18" fill="url(#ck-ver)"/><circle cx="236" cy="194" r="18" fill="url(#ck-ver)"/><circle cx="200" cy="166" r="16" fill="url(#ck-ouro)"/>`), defs),
        soltos: soltosRest()
      };
    },
    pf() {
      return {
        principal: S(SM(160, 15, 366) +
          C(6, 0, `<circle cx="200" cy="218" r="138" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>`) +
          C(14, .4, `<ellipse cx="152" cy="186" rx="46" ry="34" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
            <ellipse cx="152" cy="258" rx="46" ry="32" fill="url(#ck-choco)"/>
            <ellipse cx="246" cy="202" rx="48" ry="34" fill="url(#rs-carne)"/>
            <circle cx="244" cy="268" r="30" fill="#ffffff"/><circle cx="244" cy="268" r="14" fill="url(#ck-ouro)"/>`), defs),
        soltos: soltosRest()
      };
    }
  };

  window.CENAS_NOMES = {
    marmita: 'Marmita montada 3D',
    prato: 'Prato executivo de picanha',
    feijoada: 'Panela de feijoada',
    parmegiana: 'Filé à parmegiana',
    fitness: 'Marmita fitness saudável',
    massa: 'Macarronada ao molho',
    strogonoff: 'Strogonoff com batata palha',
    peixe: 'Peixe grelhado com limão',
    salada: 'Salada gourmet no bowl',
    pf: 'Prato feito clássico'
  };
})();
