/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Encanador e Hidráulica 24h */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    chavegrifo: 'Chave grifo 3D',
    gota: 'Gota cristalina 3D',
    torneira: 'Torneira cromada 3D',
    cano: 'Tubulação & registro 3D',
    relogio24: 'Plantão 24 horas 3D',
    chuveiro: 'Ducha & água quente 3D',
    caixadagua: 'Caixa d\'água limpa 3D',
    manometro: 'Caça-vazamentos 3D',
    desentupidor: 'Desentupimento 3D',
    selo: 'Selo 20 anos 3D'
  };

  const gotaMini = (cor = '#38bdf8') => `<svg viewBox="0 0 50 50"><path d="M25 6S10 22 10 32a15 15 0 0 0 30 0C40 22 25 6 25 6z" fill="${cor}"/><path d="M18 33a7 7 0 0 0 6 7" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".85"/></svg>`;
  const bolhaMini = () => `<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="18" fill="#bae6fd" opacity=".45" stroke="#fff" stroke-width="3"/><circle cx="19" cy="18" r="4.5" fill="#fff" opacity=".85"/></svg>`;
  const porcaMini = (cor = 'var(--d)') => `<svg viewBox="0 0 50 50"><polygon points="25,5 43,15 43,35 25,45 7,35 7,15" style="fill:${cor}"/><circle cx="25" cy="25" r="8" fill="#0c2640"/></svg>`;
  const soltosHidro = () => K.soltosPadrao(gotaMini('#38bdf8'), bolhaMini(), porcaMini('var(--d)'), gotaMini('var(--p)'));

  const defsBase = `
    <linearGradient id="hd-aco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="48%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
    <linearGradient id="hd-cromo" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="35%" stop-color="#e2e8f0"/><stop offset="70%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#475569"/></linearGradient>
    <linearGradient id="hd-cobre" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fdba74"/><stop offset="45%" stop-color="#ea580c"/><stop offset="100%" stop-color="#7c2d12"/></linearGradient>
    <linearGradient id="hd-latao" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#eab308"/><stop offset="100%" stop-color="#854d0e"/></linearGradient>
    <linearGradient id="hd-vermelho" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f87171"/><stop offset="50%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>
    <radialGradient id="hd-agua" cx="35%" cy="28%" r="70%"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="40%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></radialGradient>
    <linearGradient id="hd-azul" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></linearGradient>`;

  window.CENAS = {
    chavegrifo() {
      return {
        principal: S(SM(152, 16, 368) +
          C(5, 0, `<g transform="translate(0 6)">
            <path d="M84 268h118a28 28 0 0 0 28-28v-42" fill="none" stroke="url(#hd-cobre)" stroke-width="34" stroke-linecap="round"/>
            <path d="M84 260h114" stroke="#fed7aa" stroke-width="6" stroke-linecap="round" opacity=".55"/>
            <rect x="64" y="242" width="24" height="52" rx="7" fill="url(#hd-latao)"/>
            <rect x="204" y="180" width="52" height="24" rx="7" fill="url(#hd-latao)"/>
          </g>`) +
          C(12, .35, `<g transform="rotate(-38 206 186)">
            <rect x="62" y="168" width="176" height="40" rx="20" fill="url(#hd-vermelho)"/>
            <rect x="74" y="176" width="144" height="10" rx="5" fill="#fca5a5" opacity=".45"/>
            <circle cx="88" cy="188" r="8" fill="#0f172a" opacity=".55"/>
            <rect x="220" y="156" width="52" height="64" rx="12" fill="url(#hd-aco)"/>
            <rect x="234" y="136" width="26" height="32" rx="5" fill="url(#hd-latao)"/>
            <path d="M238 144h18M238 152h18M238 160h18" stroke="#713f12" stroke-width="2.5"/>
            <path d="M262 142h52c14 0 22 10 22 24v12h-44v-12h-30z" fill="url(#hd-aco)" stroke="#64748b" stroke-width="2"/>
            <path d="M262 198h68v16c0 12-10 20-24 20h-44z" fill="url(#hd-aco)" stroke="#64748b" stroke-width="2"/>
            <path d="M286 178v20M298 178v20M310 178v20" stroke="#475569" stroke-width="3"/>
          </g>`) +
          C(18, .65, `<path d="M120 82s-26 32-26 50a26 26 0 0 0 52 0c0-18-26-50-26-50z" fill="url(#hd-agua)"/>
            <path d="M107 132a12 12 0 0 0 10 12" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".9"/>
            <circle cx="316" cy="252" r="22" style="fill:var(--d)"/>
            <path d="M306 252l7 7 14-15" stroke="#081b2d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`), defsBase),
        soltos: soltosHidro()
      };
    },

    gota() {
      return {
        principal: S(SM(132, 15, 368) +
          C(6, 0, `<ellipse cx="200" cy="316" rx="116" ry="28" fill="none" stroke="#38bdf8" stroke-width="6" opacity=".55"/>
            <ellipse cx="200" cy="316" rx="82" ry="18" fill="none" stroke="#7dd3fc" stroke-width="4" opacity=".75"/>`) +
          C(12, .3, `<path d="M200 44C200 44 96 164 96 232a104 104 0 0 0 208 0C304 164 200 44 200 44z" fill="url(#hd-agua)"/>
            <path d="M200 44C200 44 96 164 96 232a104 104 0 0 0 208 0C304 164 200 44 200 44z" fill="none" stroke="#e0f2fe" stroke-width="4" opacity=".65"/>
            <ellipse cx="162" cy="196" rx="20" ry="44" transform="rotate(18 162 196)" fill="#ffffff" opacity=".48"/>
            <path d="M144 256a56 56 0 0 0 52 46" stroke="#e0f2fe" stroke-width="10" stroke-linecap="round" fill="none" opacity=".72"/>`) +
          C(18, .65, `<circle cx="156" cy="148" r="10" fill="#ffffff" opacity=".88"/>
            <path d="M276 92l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" style="fill:var(--d)"/>
            <path d="M108 118l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#fff"/>`), defsBase),
        soltos: soltosHidro()
      };
    },

    torneira() {
      return {
        principal: S(SM(156, 16, 368) +
          C(5, 0, `<rect x="52" y="294" width="296" height="44" rx="18" fill="#1e293b"/>
            <rect x="64" y="302" width="272" height="14" rx="7" fill="#334155"/>
            <ellipse cx="268" cy="306" rx="50" ry="13" fill="#38bdf8" opacity=".48"/>`) +
          C(11, .3, `<rect x="92" y="206" width="54" height="94" rx="14" fill="url(#hd-cromo)"/>
            <rect x="78" y="276" width="82" height="24" rx="10" fill="url(#hd-aco)"/>
            <path d="M119 212V136c0-48 34-76 75-76s74 28 74 76v38" fill="none" stroke="url(#hd-cromo)" stroke-width="30" stroke-linecap="round"/>
            <path d="M119 144c0-38 28-64 75-64" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".72"/>
            <rect x="251" y="168" width="34" height="18" rx="6" fill="url(#hd-aco)"/>
            <rect x="54" y="218" width="58" height="20" rx="10" style="fill:var(--p)"/>
            <circle cx="119" cy="228" r="18" fill="url(#hd-cromo)" stroke="#94a3b8" stroke-width="2"/>`) +
          C(16, .55, `<rect x="257" y="186" width="22" height="116" rx="11" fill="url(#hd-agua)" opacity=".94"/>
            <path d="M263 196v96" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".78"/>`) +
          C(20, .8, `<circle cx="238" cy="284" r="9" fill="#7dd3fc"/>
            <circle cx="298" cy="278" r="11" fill="#38bdf8"/>
            <circle cx="290" cy="248" r="6" fill="#e0f2fe"/>`), defsBase),
        soltos: soltosHidro()
      };
    },

    cano() {
      return {
        principal: S(SM(160, 16, 368) +
          C(6, 0, `<path d="M62 254h98a26 26 0 0 0 26-26v-64a26 26 0 0 1 26-26h126" fill="none" stroke="url(#hd-cobre)" stroke-width="42" stroke-linecap="round"/>
            <path d="M68 242h88M218 126h114" stroke="#fed7aa" stroke-width="7" stroke-linecap="round" opacity=".5"/>
            <rect x="50" y="224" width="26" height="60" rx="8" fill="url(#hd-aco)"/>
            <rect x="324" y="108" width="26" height="60" rx="8" fill="url(#hd-aco)"/>`) +
          C(13, .35, `<rect x="154" y="150" width="64" height="84" rx="12" fill="url(#hd-latao)" stroke="#854d0e" stroke-width="3"/>
            <rect x="166" y="160" width="40" height="16" rx="5" fill="#fef9c3" opacity=".55"/>
            <rect x="176" y="108" width="20" height="44" rx="6" fill="url(#hd-aco)"/>`) +
          C(18, .65, `<ellipse cx="186" cy="96" rx="58" ry="20" fill="url(#hd-vermelho)" stroke="#fecaca" stroke-width="3"/>
            <ellipse cx="186" cy="96" rx="34" ry="10" fill="#7f1d1d" opacity=".45"/>
            <circle cx="186" cy="96" r="12" fill="url(#hd-aco)"/>
            <path d="M294 218s-20 24-20 38a20 20 0 0 0 40 0c0-14-20-38-20-38z" fill="url(#hd-agua)"/>`), defsBase),
        soltos: soltosHidro()
      };
    },

    relogio24() {
      return {
        principal: S(SM(146, 15, 368) +
          C(5, 0, `<circle cx="200" cy="202" r="136" fill="url(#hd-azul)"/>
            <circle cx="200" cy="202" r="124" fill="#082038" stroke="#7dd3fc" stroke-width="5"/>`) +
          C(12, .35, `<circle cx="200" cy="202" r="98" fill="none" style="stroke:var(--d)" stroke-width="14" stroke-dasharray="460 160" stroke-linecap="round"/>
            <path d="M200 84v16M200 304v16M82 202h16M302 202h16" stroke="#bae6fd" stroke-width="7" stroke-linecap="round"/>
            <text x="200" y="220" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-weight="900" font-size="80" letter-spacing="-2">24h</text>`) +
          C(19, .65, `<rect x="128" y="42" width="144" height="38" rx="19" fill="url(#hd-vermelho)"/>
            <text x="200" y="67" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-weight="800" font-size="18">PLANTÃO</text>
            <path d="M312 104l-18 28h14l-6 22 22-30h-14z" fill="#facc15"/>`), defsBase),
        soltos: soltosHidro()
      };
    },

    chuveiro() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<path d="M84 114h82c26 0 44 18 44 44v18" fill="none" stroke="url(#hd-cromo)" stroke-width="26" stroke-linecap="round"/>
            <rect x="64" y="88" width="28" height="52" rx="10" fill="url(#hd-aco)"/>`) +
          C(12, .35, `<path d="M126 168h168l-16 42H142z" fill="url(#hd-cromo)" stroke="#94a3b8" stroke-width="3"/>
            <ellipse cx="210" cy="168" rx="84" ry="16" fill="#f8fafc"/>
            <ellipse cx="210" cy="210" rx="68" ry="12" fill="#334155"/>
            <rect x="170" y="176" width="80" height="10" rx="5" style="fill:var(--p)"/>`) +
          C(18, .65, `<g stroke="url(#hd-agua)" stroke-width="9" stroke-linecap="round">
            <path d="M158 232l-14 48M184 236l-8 56M210 238v60M236 236l8 56M262 232l14 48"/>
            <path d="M138 302l-6 20M172 310l-4 22M210 314v24M248 310l4 22M282 302l6 20"/>
          </g>`), defsBase),
        soltos: soltosHidro()
      };
    },

    caixadagua() {
      return {
        principal: S(SM(162, 16, 368) +
          C(6, 0, `<path d="M90 124h220l-24 206H114z" fill="url(#hd-azul)"/>
            <path d="M104 140h192l-20 176H124z" fill="#0369a1" opacity=".45"/>
            <path d="M96 196h208M104 260h192" stroke="#7dd3fc" stroke-width="6" opacity=".4"/>`) +
          C(12, .35, `<rect x="74" y="100" width="252" height="34" rx="17" fill="#38bdf8" stroke="#e0f2fe" stroke-width="3"/>
            <rect x="148" y="76" width="104" height="28" rx="12" fill="url(#hd-azul)"/>
            <rect x="116" y="168" width="168" height="118" rx="22" fill="#082f49" stroke="#bae6fd" stroke-width="4"/>
            <path d="M122 224q28-18 56 0t56 0t44 0v56H122z" fill="url(#hd-agua)"/>
            <path d="M128 224q26-14 52 0t52 0t40 0" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>`) +
          C(18, .65, `<circle cx="294" cy="140" r="30" fill="#22c55e" stroke="#ffffff" stroke-width="4"/>
            <path d="M280 140l9 9 19-20" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`), defsBase),
        soltos: soltosHidro()
      };
    },

    manometro() {
      return {
        principal: S(SM(138, 15, 368) +
          C(5, 0, `<rect x="176" y="280" width="48" height="62" rx="10" fill="url(#hd-latao)"/>
            <rect x="164" y="306" width="72" height="22" rx="6" fill="url(#hd-latao)" stroke="#854d0e" stroke-width="2"/>
            <circle cx="200" cy="182" r="118" fill="url(#hd-cromo)" stroke="#64748b" stroke-width="4"/>`) +
          C(12, .35, `<circle cx="200" cy="182" r="98" fill="#f8fafc"/>
            <path d="M126 218a82 82 0 1 1 148 0" fill="none" stroke="#e2e8f0" stroke-width="16" stroke-linecap="round"/>
            <path d="M126 218a82 82 0 0 1 102-112" fill="none" stroke="#0284c7" stroke-width="16" stroke-linecap="round"/>
            <path d="M244 114a82 82 0 0 1 30 104" fill="none" stroke="#ef4444" stroke-width="16" stroke-linecap="round"/>`) +
          C(18, .65, `<path d="M200 182l54-46" stroke="#dc2626" stroke-width="10" stroke-linecap="round"/>
            <circle cx="200" cy="182" r="16" fill="#0f172a"/>
            <circle cx="200" cy="182" r="6" fill="#f8fafc"/>
            <ellipse cx="168" cy="134" rx="44" ry="20" transform="rotate(-24 168 134)" fill="#ffffff" opacity=".42"/>`), defsBase),
        soltos: soltosHidro()
      };
    },

    desentupidor() {
      return {
        principal: S(SM(152, 16, 368) +
          C(6, 0, `<rect x="184" y="48" width="32" height="196" rx="16" fill="url(#hd-cobre)"/>
            <rect x="192" y="60" width="8" height="164" rx="4" fill="#fed7aa" opacity=".55"/>`) +
          C(12, .35, `<path d="M102 326c0-74 42-112 98-112s98 38 98 112z" fill="url(#hd-vermelho)"/>
            <path d="M132 288c10-34 32-52 54-56" fill="none" stroke="#fca5a5" stroke-width="9" stroke-linecap="round" opacity=".6"/>
            <rect x="86" y="314" width="228" height="30" rx="15" fill="#991b1b"/>
            <rect x="102" y="320" width="196" height="8" rx="4" fill="#f87171" opacity=".4"/>`) +
          C(18, .65, `<path d="M72 232q22-24 44 0M284 232q22-24 44 0" fill="none" stroke="#38bdf8" stroke-width="10" stroke-linecap="round"/>
            <path d="M96 190s-16 20-16 32a16 16 0 0 0 32 0c0-12-16-32-16-32z" fill="url(#hd-agua)"/>
            <path d="M306 184s-14 18-14 28a14 14 0 0 0 28 0c0-10-14-28-14-28z" fill="url(#hd-agua)"/>`), defsBase),
        soltos: soltosHidro()
      };
    },

    selo() {
      return {
        principal: S(SM(140, 15, 368) +
          C(6, 0, `<path d="M200 44l122 44v108c0 82-52 138-122 164C130 334 78 278 78 196V88z" fill="url(#hd-azul)" stroke="#bae6fd" stroke-width="6"/>
            <path d="M200 66l100 36v92c0 68-42 114-100 136-58-22-100-68-100-136v-92z" fill="#082f49" opacity=".48"/>`) +
          C(13, .35, `<text x="200" y="190" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-weight="900" font-size="88">20</text>
            <text x="200" y="232" text-anchor="middle" fill="#7dd3fc" font-family="system-ui,sans-serif" font-weight="800" font-size="28" letter-spacing="3">ANOS</text>`) +
          C(19, .65, `<path d="M148 272l26 26 78-78" fill="none" style="stroke:var(--d)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M294 84l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#facc15"/>`), defsBase),
        soltos: soltosHidro()
      };
    }
  };
})();
