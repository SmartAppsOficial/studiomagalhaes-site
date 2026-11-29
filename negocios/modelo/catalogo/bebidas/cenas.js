/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Bebidas, adega e conveniência */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, BR = K.brilho;
  const soltosBeb = () => K.soltosPadrao(K.gelo(), K.limao(), K.gelo(), K.estrela());
  const defs = `
    <linearGradient id="bb-ambar" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#eab308"/><stop offset="100%" stop-color="#a16207"/></linearGradient>
    <linearGradient id="bb-vinho" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9f1239"/><stop offset="50%" stop-color="#4c0519"/><stop offset="100%" stop-color="#1f020a"/></linearGradient>
    <linearGradient id="bb-verde" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#22c55e"/><stop offset="55%" stop-color="#14532d"/><stop offset="100%" stop-color="#052e16"/></linearGradient>
    <linearGradient id="bb-gelo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="55%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>`;

  window.CENAS = {
    adega() {
      return {
        principal: S(SM(156, 16, 368) +
          C(5, 0, `<g transform="translate(132 42) rotate(-12 40 120)">
            <path d="M28 0h24v64l22 34v132H6V98l22-34z" fill="url(#bb-verde)" stroke="#4ade80" stroke-width="2"/>
            <rect x="28" y="0" width="24" height="22" fill="url(#ck-ouro)"/>
            <rect x="12" y="114" width="56" height="58" rx="8" fill="url(#ck-branco)"/>
            <rect x="18" y="130" width="44" height="12" rx="6" style="fill:var(--p)"/>
            <rect x="14" y="96" width="10" height="118" rx="5" fill="#fff" opacity=".28"/></g>
            <g transform="translate(206 54) rotate(11 40 120)">
            <path d="M28 0h24v64l22 34v132H6V98l22-34z" fill="url(#bb-vinho)" stroke="#fb7185" stroke-width="2"/>
            <rect x="28" y="0" width="24" height="22" fill="url(#ck-ouro)"/>
            <rect x="12" y="114" width="56" height="58" rx="8" fill="url(#ck-ouro)"/>
            <rect x="14" y="96" width="10" height="118" rx="5" fill="#fff" opacity=".25"/></g>`) +
          C(11, .35, `<g fill="url(#bb-gelo)" stroke="#e0f2fe" stroke-width="2"><rect x="108" y="168" width="48" height="44" rx="12" transform="rotate(-14 132 190)"/><rect x="166" y="160" width="52" height="46" rx="12" transform="rotate(8 192 183)"/><rect x="226" y="168" width="48" height="44" rx="12" transform="rotate(18 250 190)"/></g>`) +
          C(16, .65, `<path d="M76 202h248l-32 142q-6 18-24 18H132q-18 0-24-18z" fill="url(#ck-aco)" stroke="#64748b" stroke-width="3"/>
            <rect x="64" y="190" width="272" height="26" rx="13" fill="url(#ck-branco)"/>
            <rect x="148" y="246" width="104" height="44" rx="12" style="fill:var(--p)"/>
            <rect x="166" y="262" width="68" height="12" rx="6" style="fill:var(--d)"/>${BR(96, 128, .85)}`), defs),
        soltos: soltosBeb()
      };
    },
    cerveja() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<path d="M276 154h38c26 0 42 18 42 46v42c0 28-16 46-42 46h-38" fill="none" stroke="url(#ck-aco)" stroke-width="24" stroke-linecap="round"/>
            <rect x="106" y="124" width="174" height="226" rx="28" fill="url(#bb-ambar)" stroke="#fef08a" stroke-width="4"/>
            <rect x="128" y="156" width="18" height="164" rx="9" fill="#ffffff" opacity=".42"/>
            <rect x="106" y="124" width="174" height="226" rx="28" fill="url(#ck-vidro)"/>`) +
          C(14, .45, `<g fill="url(#ck-branco)"><circle cx="132" cy="118" r="38"/><circle cx="182" cy="96" r="46"/><circle cx="238" cy="108" r="42"/><circle cx="272" cy="134" r="28"/></g>
            <path d="M126 138v44c0 16 24 16 24 0v-32" fill="#ffffff"/>${BR(292, 86, .8)}`), defs),
        soltos: soltosBeb()
      };
    },
    vinho() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<path d="M128 56h36v74l30 42v174H98V172l30-42z" fill="url(#bb-vinho)" stroke="#fb7185" stroke-width="2"/>
            <rect x="128" y="56" width="36" height="28" fill="url(#ck-ouro)"/>
            <rect x="108" y="196" width="76" height="84" rx="10" fill="url(#ck-branco)"/>
            <rect x="122" y="220" width="48" height="12" rx="6" fill="#9f1239"/>
            <rect x="114" y="172" width="12" height="152" rx="6" fill="#fff" opacity=".24"/>`) +
          C(14, .45, `<path d="M226 164h94v34c0 38-22 64-47 64s-47-26-47-64z" fill="url(#ck-vidro)" stroke="#e2e8f0" stroke-width="4"/>
            <path d="M232 204h82c-2 32-18 52-41 52s-39-20-41-52z" fill="url(#bb-vinho)"/>
            <rect x="266" y="262" width="14" height="72" fill="url(#ck-aco)"/><ellipse cx="273" cy="340" rx="38" ry="12" fill="url(#ck-aco)"/>`), defs),
        soltos: soltosBeb()
      };
    },
    gin() {
      return {
        principal: S(SM(122, 15, 368) +
          C(6, 0, `<path d="M108 118h184c0 92-40 144-92 144s-92-52-92-144z" fill="url(#bb-gelo)" stroke="#e0f2fe" stroke-width="5"/>
            <rect x="192" y="262" width="16" height="72" fill="url(#ck-aco)"/><ellipse cx="200" cy="340" rx="54" ry="14" fill="url(#ck-aco)"/>`) +
          C(14, .45, `<circle cx="242" cy="144" r="36" fill="#65a30d"/><circle cx="242" cy="144" r="28" fill="#ecfccb"/>
            <g fill="#ffffff" opacity=".75"><rect x="148" y="146" width="38" height="36" rx="10" transform="rotate(-12 167 164)"/><rect x="194" y="168" width="38" height="36" rx="10" transform="rotate(14 213 186)"/></g>
            <rect x="150" y="54" width="14" height="122" rx="7" transform="rotate(-18 157 115)" style="fill:var(--p)"/>`), defs),
        soltos: soltosBeb()
      };
    },
    pack() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<g><rect x="64" y="138" width="94" height="196" rx="22" fill="url(#ck-ver)"/><rect x="64" y="138" width="94" height="196" rx="22" fill="url(#ck-vidro)"/>
            <rect x="154" y="114" width="94" height="220" rx="22" fill="url(#bb-ambar)"/><rect x="154" y="114" width="94" height="220" rx="22" fill="url(#ck-vidro)"/>
            <rect x="244" y="138" width="94" height="196" rx="22" fill="url(#ck-az)"/><rect x="244" y="138" width="94" height="196" rx="22" fill="url(#ck-vidro)"/></g>`) +
          C(15, .45, `<rect x="74" y="128" width="74" height="16" rx="8" fill="url(#ck-aco)"/><rect x="164" y="104" width="74" height="16" rx="8" fill="url(#ck-aco)"/><rect x="254" y="128" width="74" height="16" rx="8" fill="url(#ck-aco)"/>
            <rect x="52" y="218" width="296" height="58" rx="16" fill="url(#ck-esc)" stroke="url(#ck-ouro)" stroke-width="4"/>
            <text x="200" y="255" text-anchor="middle" fill="#fef08a" font-family="system-ui,sans-serif" font-weight="900" font-size="26">PACK GELADO</text>`), defs),
        soltos: soltosBeb()
      };
    },
    whisky() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<path d="M104 148h192l-22 184q-4 18-24 18H150q-20 0-24-18z" fill="url(#ck-vidro)" stroke="#e2e8f0" stroke-width="5"/>
            <path d="M116 218h168l-16 116q-4 12-18 12H150q-14 0-18-12z" fill="url(#bb-ambar)"/>`) +
          C(14, .45, `<rect x="148" y="206" width="54" height="54" rx="12" transform="rotate(-14 175 233)" fill="url(#bb-gelo)" opacity=".88" stroke="#fff" stroke-width="3"/>
            <rect x="204" y="220" width="50" height="50" rx="12" transform="rotate(18 229 245)" fill="url(#bb-gelo)" opacity=".82" stroke="#fff" stroke-width="3"/>`), defs),
        soltos: soltosBeb()
      };
    },
    espumante() {
      return {
        principal: S(SM(150, 15, 368) +
          C(6, 0, `<g transform="translate(104 72) rotate(-14 48 140)"><path d="M32 0h32v70l30 48v160H2V118l30-48z" fill="url(#bb-verde)" stroke="#4ade80" stroke-width="2"/><rect x="32" y="0" width="32" height="44" fill="url(#ck-ouro)"/><rect x="14" y="136" width="68" height="62" rx="10" fill="url(#ck-ouro)"/></g>`) +
          C(14, .45, `<g transform="translate(226 116) rotate(12 36 110)"><path d="M8 22h56l-8 118q-2 20-20 20t-20-20z" fill="url(#ck-vidro)" stroke="#fef08a" stroke-width="4"/><path d="M12 64h48l-6 74q-2 14-16 14t-16-14z" fill="url(#bb-ambar)"/><rect x="30" y="160" width="12" height="66" fill="url(#ck-aco)"/><ellipse cx="36" cy="230" rx="30" ry="10" fill="url(#ck-aco)"/></g>${BR(212, 74, .95)}`), defs),
        soltos: soltosBeb()
      };
    },
    cooler() {
      return {
        principal: S(SM(166, 15, 368) +
          C(6, 0, `<path d="M124 134v-28c0-18 16-28 34-28h84c18 0 34 10 34 28v28" fill="none" stroke="url(#ck-aco)" stroke-width="18" stroke-linecap="round"/>
            <rect x="64" y="148" width="272" height="196" rx="28" fill="url(#ck-az)" stroke="#7dd3fc" stroke-width="4"/>
            <rect x="54" y="128" width="292" height="44" rx="18" fill="url(#ck-branco)"/>`) +
          C(14, .45, `<rect x="166" y="164" width="68" height="24" rx="10" fill="url(#ck-esc)"/>
            <rect x="116" y="220" width="168" height="72" rx="18" fill="#082f49" opacity=".55"/>
            <text x="200" y="266" text-anchor="middle" fill="#fef08a" font-family="system-ui,sans-serif" font-weight="900" font-size="32">-2°C</text>`), defs),
        soltos: soltosBeb()
      };
    },
    caipirinha() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<path d="M108 142h184l-24 192q-4 18-24 18h-88q-20 0-24-18z" fill="url(#ck-vidro)" stroke="#e2e8f0" stroke-width="5"/>
            <path d="M120 198h160l-18 134q-4 14-18 14h-88q-14 0-18-14z" fill="#ecfccb" opacity=".88"/>`) +
          C(14, .45, `<circle cx="164" cy="264" r="32" fill="#65a30d"/><circle cx="236" cy="274" r="30" fill="#84cc16"/>
            <rect x="156" y="204" width="44" height="40" rx="10" fill="url(#bb-gelo)" opacity=".85"/><rect x="210" y="212" width="42" height="38" rx="10" fill="url(#bb-gelo)" opacity=".8"/>
            <circle cx="274" cy="144" r="36" fill="#65a30d"/><circle cx="274" cy="144" r="28" fill="#ecfccb"/>`), defs),
        soltos: soltosBeb()
      };
    },
    energetico() {
      return {
        principal: S(SM(116, 15, 368) +
          C(6, 0, `<rect x="134" y="68" width="132" height="278" rx="28" fill="url(#ck-esc)" stroke="#38bdf8" stroke-width="5"/>
            <rect x="148" y="56" width="104" height="18" rx="9" fill="url(#ck-aco)"/>
            <rect x="134" y="68" width="132" height="278" rx="28" fill="url(#ck-vidro)"/>`) +
          C(15, .45, `<path d="M214 130l-46 76h34l-14 68 50-82h-34z" fill="url(#ck-ouro)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`), defs),
        soltos: soltosBeb()
      };
    }
  };

  window.CENAS_NOMES = {
    adega: 'Balde de gelo com bebidas',
    cerveja: 'Chopp trincando com espuma',
    vinho: 'Garrafa de vinho e taça',
    gin: 'Gin tônica com limão',
    pack: 'Pack de latas geladas',
    whisky: 'Whisky on the rocks',
    espumante: 'Espumante e brinde',
    cooler: 'Cooler de churrasco',
    caipirinha: 'Caipirinha e limão',
    energetico: 'Energético gelado'
  };
})();
