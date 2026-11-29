/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Celulares e eletrônicos */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, BR = K.brilho;
  const wifiSolto = `<svg viewBox="0 0 50 50"><path d="M10 30a18 18 0 0 1 30 0M16 36a10 10 0 0 1 18 0" stroke="var(--p)" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="25" cy="40" r="3.5" style="fill:var(--d)"/></svg>`;
  const soltosTech = () => K.soltosPadrao(K.raio(), wifiSolto, K.estrela(), K.bolinha('var(--p)'));
  const defs = `
    <linearGradient id="el-tela" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient>`;

  window.CENAS = {
    tech() {
      return {
        principal: S(SM(146, 15, 370) +
          C(6, 0, `<g transform="translate(106 36) rotate(-5 94 160)">
            <rect x="6" y="6" width="184" height="318" rx="34" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="4"/>
            <rect x="16" y="16" width="164" height="298" rx="26" fill="url(#el-tela)"/>
            <rect x="16" y="16" width="164" height="298" rx="26" fill="url(#ck-vidro)"/>
            <rect x="66" y="24" width="64" height="14" rx="7" fill="#090d16"/>
            <circle cx="98" cy="144" r="46" fill="#0f172a" opacity=".55" stroke="#7dd3fc" stroke-width="3"/>
            <path d="M104 118l-24 30h18l-6 26 26-32H98z" style="fill:var(--d)"/></g>`) +
          C(13, .4, `<g transform="translate(262 198) rotate(12)">
            <rect x="4" y="4" width="84" height="96" rx="26" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="3"/>
            <path d="M4 42h84" stroke="#94a3b8" stroke-width="3"/>
            <circle cx="46" cy="56" r="6" fill="#22c55e"/></g>`) +
          C(17, .65, `<g transform="translate(46 218) rotate(-14)">
            <rect x="8" y="8" width="66" height="66" rx="18" fill="url(#ck-ouro)" stroke="#fef9c3" stroke-width="3"/>
            <path d="M45 20L27 44h14l-4 20 18-24H41z" fill="#0f172a"/></g>${BR(306, 94, .85)}`), defs),
        soltos: soltosTech()
      };
    },
    audio() {
      return {
        principal: S(SM(140, 14, 364) +
          C(7, 0, `<path d="M84 224v-28a116 116 0 0 1 232 0v28" fill="none" stroke="url(#ck-esc)" stroke-width="26" stroke-linecap="round"/>
            <path d="M114 114a96 96 0 0 1 172 0" fill="none" stroke="url(#el-tela)" stroke-width="12" stroke-linecap="round"/>`) +
          C(12, .35, `<rect x="54" y="196" width="54" height="114" rx="26" fill="url(#el-tela)" stroke="url(#ck-aco)" stroke-width="3"/>
            <rect x="88" y="206" width="24" height="94" rx="12" fill="url(#ck-esc)"/>
            <rect x="292" y="196" width="54" height="114" rx="26" fill="url(#el-tela)" stroke="url(#ck-aco)" stroke-width="3"/>
            <rect x="288" y="206" width="24" height="94" rx="12" fill="url(#ck-esc)"/>`) +
          C(16, .65, `<g fill="none" style="stroke:var(--d)" stroke-width="9" stroke-linecap="round"><path d="M164 252v-36M188 266v-64M212 258v-48M236 244v-20"/></g>`), defs),
        soltos: soltosTech()
      };
    },
    watch() {
      return {
        principal: S(SM(118, 14, 368) +
          C(6, 0, `<rect x="148" y="34" width="104" height="332" rx="28" fill="url(#el-tela)"/>`) +
          C(12, .35, `<rect x="108" y="106" width="184" height="188" rx="44" fill="url(#ck-aco)" stroke="#64748b" stroke-width="4"/>
            <rect x="122" y="120" width="156" height="160" rx="34" fill="url(#ck-esc)"/>
            <circle cx="200" cy="200" r="54" fill="none" style="stroke:var(--d)" stroke-width="14" stroke-dasharray="240 120" stroke-linecap="round"/>
            <path d="M200 172v30l24 14" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`), defs),
        soltos: soltosTech()
      };
    },
    caixa() {
      return {
        principal: S(SM(156, 16, 368) +
          C(6, 0, `<rect x="52" y="144" width="296" height="156" rx="78" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="4"/>
            <rect x="74" y="158" width="252" height="128" rx="64" fill="url(#el-tela)"/>`) +
          C(13, .4, `<circle cx="136" cy="222" r="44" fill="url(#ck-esc)" stroke="#38bdf8" stroke-width="4"/><circle cx="136" cy="222" r="22" style="fill:var(--d)"/>
            <circle cx="264" cy="222" r="44" fill="url(#ck-esc)" stroke="#38bdf8" stroke-width="4"/><circle cx="264" cy="222" r="22" style="fill:var(--d)"/>`) +
          C(17, .65, `<path d="M126 112c38-26 110-26 148 0M152 90c26-18 70-18 96 0" fill="none" style="stroke:var(--d)" stroke-width="8" stroke-linecap="round"/>`), defs),
        soltos: soltosTech()
      };
    },
    turbo() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<path d="M200 264c0 62 96 62 96-14V112" fill="none" stroke="url(#ck-branco)" stroke-width="16" stroke-linecap="round"/>
            <rect x="280" y="72" width="32" height="46" rx="8" fill="url(#ck-ouro)"/>`) +
          C(12, .35, `<rect x="112" y="136" width="156" height="148" rx="28" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>
            <rect x="134" y="96" width="24" height="46" rx="6" fill="url(#ck-aco)"/><rect x="222" y="96" width="24" height="46" rx="6" fill="url(#ck-aco)"/>
            <circle cx="190" cy="210" r="38" fill="url(#el-tela)"/><path d="M196 188l-22 26h16l-6 22 24-28h-16z" fill="#facc15"/>`), defs),
        soltos: soltosTech()
      };
    },
    notebook() {
      return {
        principal: S(SM(168, 16, 366) +
          C(6, 0, `<rect x="66" y="88" width="268" height="190" rx="18" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="4"/>
            <rect x="80" y="102" width="240" height="162" rx="10" fill="url(#el-tela)"/>
            <rect x="80" y="102" width="240" height="162" rx="10" fill="url(#ck-vidro)"/>
            <rect x="106" y="130" width="108" height="18" rx="9" fill="#fef08a"/><rect x="106" y="162" width="180" height="14" rx="7" fill="#fff" opacity=".4"/>`) +
          C(13, .4, `<path d="M36 278h328l-24 44q-6 12-22 12H82q-16 0-22-12z" fill="url(#ck-aco)"/><rect x="164" y="294" width="72" height="16" rx="8" fill="#64748b"/>`), defs),
        soltos: soltosTech()
      };
    },
    gamer() {
      return {
        principal: S(SM(160, 16, 366) +
          C(8, .2, `<path d="M104 144h192c34 0 58 28 62 72l8 68c4 32-24 54-52 38l-46-32H132l-46 32c-28 16-56-6-52-38l8-68c4-44 28-72 62-72z" fill="url(#ck-esc)" stroke="#38bdf8" stroke-width="4"/>`) +
          C(14, .5, `<path d="M114 196v48M90 220h48" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
            <circle cx="272" cy="200" r="13" fill="#38bdf8"/><circle cx="298" cy="220" r="13" fill="#facc15"/><circle cx="272" cy="240" r="13" fill="#22c55e"/><circle cx="246" cy="220" r="13" fill="#f43f5e"/>`), defs),
        soltos: soltosTech()
      };
    },
    powerbank() {
      return {
        principal: S(SM(132, 15, 368) +
          C(7, 0, `<rect x="114" y="64" width="172" height="284" rx="30" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="4"/>
            <rect x="128" y="78" width="144" height="256" rx="22" fill="url(#el-tela)"/>`) +
          C(14, .45, `<circle cx="200" cy="184" r="46" fill="#0f172a"/><path d="M206 156l-26 32h18l-8 28 28-34h-18z" fill="#facc15"/>
            <g fill="#4ade80"><circle cx="164" cy="288" r="7"/><circle cx="188" cy="288" r="7"/><circle cx="212" cy="288" r="7"/><circle cx="236" cy="288" r="7" opacity=".35"/></g>`), defs),
        soltos: soltosTech()
      };
    },
    capinha() {
      return {
        principal: S(SM(134, 15, 368) +
          C(7, 0, `<rect x="112" y="54" width="176" height="294" rx="38" fill="url(#el-tela)" stroke="url(#ck-aco)" stroke-width="5"/>
            <rect x="132" y="74" width="66" height="66" rx="18" fill="url(#ck-esc)"/>
            <circle cx="152" cy="96" r="12" fill="#38bdf8"/><circle cx="178" cy="118" r="12" fill="#38bdf8"/>`) +
          C(15, .45, `<circle cx="200" cy="220" r="46" fill="none" stroke="#ffffff" stroke-width="14" opacity=".9"/>
            <rect x="193" y="278" width="14" height="36" rx="7" fill="#ffffff" opacity=".9"/>`), defs),
        soltos: soltosTech()
      };
    },
    assistencia() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<rect x="108" y="58" width="184" height="286" rx="34" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="4"/>
            <rect x="124" y="76" width="152" height="250" rx="24" fill="url(#el-tela)"/>`) +
          C(15, .45, `<circle cx="200" cy="200" r="56" fill="#0f172a" stroke="#38bdf8" stroke-width="5"/>
            <path d="M174 200l18 18 36-38" fill="none" stroke="#22c55e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosTech()
      };
    }
  };

  window.CENAS_NOMES = {
    tech: 'Smartphone e fone TWS',
    audio: 'Headphone e ondas sonoras',
    watch: 'Smartwatch moderno',
    caixa: 'Caixa de som Bluetooth',
    turbo: 'Carregador turbo + cabo',
    notebook: 'Notebook e setup tech',
    gamer: 'Controle gamer neon',
    powerbank: 'Power bank portátil',
    capinha: 'Capinha MagSafe',
    assistencia: 'Assistência técnica 3D'
  };
})();
