/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Barbearia */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    barberpole: 'Poste barbearia 3D',
    tesoura: 'Tesoura precisão 3D',
    navalha: 'Navalha clássica 3D',
    maquina: 'Máquina de corte 3D',
    barba: 'Barba & bigode 3D',
    pente: 'Pente & escova 3D',
    oleo: 'Óleo de barba 3D',
    cadeira: 'Cadeira retrô 3D',
    toalha: 'Toalha quente 3D',
    selo: 'Brasão barbearia 3D'
  };

  const laminaMini = () => `<svg viewBox="0 0 50 50"><rect x="6" y="14" width="38" height="22" rx="4" fill="#cbd5e1"/><rect x="16" y="21" width="18" height="8" rx="3" fill="#18120e"/></svg>`;
  const soltosBarb = () => K.soltosPadrao(K.estrela('var(--d)'), laminaMini(), K.estrela('#fff'), K.bolinha('var(--p)'));

  const defs = `
    <linearGradient id="bb-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="48%" stop-color="#d4a353"/><stop offset="100%" stop-color="#784f18"/></linearGradient>
    <linearGradient id="bb-aco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="50%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient>
    <linearGradient id="bb-couro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b87a3b"/><stop offset="55%" stop-color="#6b3d17"/><stop offset="100%" stop-color="#2e1708"/></linearGradient>
    <linearGradient id="bb-vidro" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ffffff" stop-opacity=".55"/><stop offset="40%" stop-color="#ffffff" stop-opacity=".08"/><stop offset="100%" stop-color="#000000" stop-opacity=".22"/></linearGradient>
    <clipPath id="bb-clip-pole"><rect x="148" y="92" width="104" height="216" rx="14"/></clipPath>`;

  window.CENAS = {
    barberpole() {
      return {
        principal: S(SM(122, 15, 368) +
          C(6, 0, `<rect x="148" y="92" width="104" height="216" rx="14" fill="#f8f5ef"/>
            <g clip-path="url(#bb-clip-pole)">
              <path d="M126 128l152-52M126 184l152-52M126 240l152-52M126 296l152-52M126 352l152-52" stroke="#c8321e" stroke-width="24"/>
              <path d="M126 156l152-52M126 212l152-52M126 268l152-52M126 324l152-52" stroke="#1d4ed8" stroke-width="18"/>
            </g>
            <rect x="148" y="92" width="104" height="216" rx="14" fill="url(#bb-vidro)" stroke="url(#bb-ouro)" stroke-width="6"/>`) +
          C(13, .35, `<rect x="132" y="76" width="136" height="22" rx="11" fill="url(#bb-ouro)"/>
            <path d="M148 76c0-26 22-42 52-42s52 16 52 42z" fill="url(#bb-ouro)"/>
            <circle cx="200" cy="30" r="14" fill="url(#bb-ouro)"/>
            <rect x="132" y="302" width="136" height="22" rx="11" fill="url(#bb-ouro)"/>
            <path d="M150 324c0 22 22 34 50 34s50-12 50-34z" fill="url(#bb-ouro)"/>`) +
          C(19, .65, `<rect x="164" y="106" width="16" height="186" rx="8" fill="#ffffff" opacity=".46"/>
            <path d="M292 106l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" style="fill:var(--d)"/>`), defs),
        soltos: soltosBarb()
      };
    },
    tesoura() {
      return {
        principal: S(SM(146, 15, 368) +
          C(7, 0, `<path d="M150 248L276 62c10 10 10 26 2 40L178 262z" fill="url(#bb-aco)" stroke="#64748b" stroke-width="2"/>
            <circle cx="130" cy="288" r="42" fill="none" stroke="url(#bb-ouro)" stroke-width="18"/>`) +
          C(13, .35, `<path d="M250 248L124 62c-10 10-10 26-2 40l100 160z" fill="url(#bb-aco)" stroke="#64748b" stroke-width="2"/>
            <circle cx="270" cy="288" r="42" fill="none" stroke="url(#bb-ouro)" stroke-width="18"/>`) +
          C(19, .65, `<circle cx="200" cy="194" r="16" fill="url(#bb-ouro)" stroke="#fff" stroke-width="3"/>
            <path d="M142 96l34 56" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".75"/>
            <path d="M274 72l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" style="fill:var(--d)"/>`), defs),
        soltos: soltosBarb()
      };
    },
    navalha() {
      return {
        principal: S(SM(164, 15, 368) +
          C(7, 0, `<g transform="rotate(24 196 244)"><rect x="74" y="218" width="236" height="44" rx="22" fill="url(#bb-couro)" stroke="#d4a353" stroke-width="3"/><rect x="92" y="228" width="180" height="10" rx="5" fill="#f2c46d" opacity=".32"/></g>`) +
          C(14, .35, `<g transform="rotate(-22 200 156)"><path d="M88 124h198c14 0 22 10 22 24v28H116c-18 0-30-10-34-26z" fill="url(#bb-aco)" stroke="#94a3b8" stroke-width="2"/><path d="M98 134h184" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".8"/><rect x="278" y="130" width="44" height="18" rx="9" fill="url(#bb-ouro)"/></g>`) +
          C(19, .65, `<circle cx="288" cy="222" r="14" fill="url(#bb-ouro)" stroke="#fff" stroke-width="3"/>
            <path d="M114 96l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#fff"/>`), defs),
        soltos: soltosBarb()
      };
    },
    maquina() {
      return {
        principal: S(SM(126, 15, 368) +
          C(6, 0, `<rect x="136" y="106" width="128" height="236" rx="40" fill="#1c1917" stroke="url(#bb-ouro)" stroke-width="5"/>
            <rect x="150" y="122" width="100" height="204" rx="30" fill="url(#bb-couro)"/>`) +
          C(13, .35, `<rect x="132" y="64" width="136" height="54" rx="12" fill="url(#bb-aco)"/>
            <path d="M148 52v22M164 52v22M180 52v22M196 52v22M212 52v22M228 52v22M244 52v22" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>
            <rect x="262" y="140" width="22" height="58" rx="11" fill="url(#bb-ouro)"/>`) +
          C(19, .65, `<rect x="176" y="190" width="48" height="86" rx="24" fill="#18120e" stroke="url(#bb-ouro)" stroke-width="4"/>
            <circle cx="200" cy="216" r="13" style="fill:var(--d)"/>`), defs),
        soltos: soltosBarb()
      };
    },
    barba() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<path d="M96 156c0 92 42 184 104 184s104-92 104-184c0-22-14-34-34-34-16 0-34 28-70 28s-54-28-70-28c-20 0-34 12-34 34z" fill="url(#bb-couro)"/>
            <path d="M126 196c8 62 32 108 74 116" fill="none" stroke="#d4a353" stroke-width="5" stroke-linecap="round" opacity=".4"/>`) +
          C(13, .35, `<path d="M108 188c16-34 56-42 92-12 36-30 76-22 92 12-24 22-62 24-92 0-30 24-68 22-92 0z" fill="#1c140e" stroke="url(#bb-ouro)" stroke-width="4"/>`) +
          C(19, .65, `<path d="M174 226c16 10 36 10 52 0" fill="none" stroke="url(#bb-ouro)" stroke-width="8" stroke-linecap="round"/>
            <path d="M150 96l26-26 24 26 24-26 26 26-10 30H160z" fill="url(#bb-ouro)"/>`), defs),
        soltos: soltosBarb()
      };
    },
    pente() {
      return {
        principal: S(SM(164, 15, 368) +
          C(7, 0, `<g transform="rotate(-24 200 194)">
            <rect x="64" y="132" width="272" height="44" rx="16" fill="url(#bb-ouro)"/>
            <rect x="80" y="142" width="240" height="10" rx="5" fill="#fef9c3" opacity=".55"/>
            <path d="M84 176v64M104 176v64M124 176v64M144 176v64M164 176v64M184 176v64M204 176v64M224 176v64M244 176v64M264 176v64M284 176v64M304 176v64" stroke="url(#bb-ouro)" stroke-width="10" stroke-linecap="round"/>
          </g>`) +
          C(15, .45, `<g transform="translate(226 226) rotate(18)">
            <ellipse cx="64" cy="48" rx="64" ry="42" fill="url(#bb-couro)" stroke="url(#bb-ouro)" stroke-width="4"/>
            <ellipse cx="64" cy="48" rx="46" ry="26" fill="#18120e"/>
          </g>`), defs),
        soltos: soltosBarb()
      };
    },
    oleo() {
      return {
        principal: S(SM(122, 15, 368) +
          C(6, 0, `<rect x="128" y="156" width="144" height="184" rx="30" fill="url(#bb-couro)" stroke="url(#bb-ouro)" stroke-width="4"/>
            <rect x="148" y="198" width="104" height="102" rx="14" fill="#f8f5ef"/>
            <path d="M168 232h64M168 256h48" stroke="#6b3d17" stroke-width="8" stroke-linecap="round"/>`) +
          C(13, .35, `<rect x="164" y="114" width="72" height="44" rx="10" fill="#1c1917"/>
            <rect x="174" y="84" width="52" height="36" rx="12" fill="url(#bb-ouro)"/>
            <path d="M184 84c0-24 32-24 32 0z" fill="#1c1917"/>`) +
          C(19, .65, `<path d="M294 128s-24 28-24 44a24 24 0 0 0 48 0c0-16-24-44-24-44z" fill="url(#bb-ouro)"/>
            <rect x="142" y="170" width="14" height="154" rx="7" fill="#ffffff" opacity=".28"/>`), defs),
        soltos: soltosBarb()
      };
    },
    cadeira() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<rect x="116" y="316" width="168" height="22" rx="11" fill="url(#bb-aco)"/>
            <rect x="184" y="256" width="32" height="66" rx="8" fill="url(#bb-aco)"/>
            <rect x="148" y="294" width="104" height="16" rx="8" fill="url(#bb-ouro)"/>`) +
          C(12, .35, `<rect x="118" y="106" width="164" height="134" rx="34" fill="url(#bb-couro)" stroke="url(#bb-ouro)" stroke-width="5"/>
            <rect x="154" y="56" width="92" height="46" rx="20" fill="url(#bb-couro)" stroke="url(#bb-ouro)" stroke-width="4"/>
            <rect x="102" y="216" width="196" height="54" rx="22" fill="#451a03" stroke="url(#bb-ouro)" stroke-width="4"/>`) +
          C(18, .65, `<rect x="78" y="178" width="32" height="82" rx="16" fill="url(#bb-aco)"/>
            <rect x="290" y="178" width="32" height="82" rx="16" fill="url(#bb-aco)"/>`), defs),
        soltos: soltosBarb()
      };
    },
    toalha() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, K.vapor([150, 200, 250], 130)) +
          C(12, .35, `<rect x="86" y="196" width="228" height="122" rx="44" fill="#f8f5ef" stroke="#e2e8f0" stroke-width="4"/>
            <ellipse cx="288" cy="257" rx="36" ry="56" fill="#e7e0d4" stroke="#cbd5e1" stroke-width="4"/>
            <path d="M288 220a24 36 0 1 0 0 74a16 24 0 1 0 0-48" fill="none" stroke="#b87a3b" stroke-width="6" stroke-linecap="round"/>`) +
          C(18, .65, `<rect x="122" y="196" width="44" height="122" fill="url(#bb-ouro)" opacity=".88"/>
            <circle cx="144" cy="257" r="14" fill="#18120e"/>`), defs),
        soltos: soltosBarb()
      };
    },
    selo() {
      return {
        principal: S(SM(140, 15, 368) +
          C(6, 0, `<path d="M200 46l124 44v108c0 82-52 136-124 162C128 334 76 280 76 198V90z" fill="url(#bb-couro)" stroke="url(#bb-ouro)" stroke-width="10"/>`) +
          C(13, .35, `<path d="M200 72l98 34v90c0 66-42 110-98 132-56-22-98-66-98-132v-90z" fill="#18120e" opacity=".75"/>
            <path d="M144 176c16-28 46-32 56-10 10-22 40-18 56 10-18 18-42 18-56 0-14 18-38 18-56 0z" fill="url(#bb-ouro)"/>`) +
          C(19, .65, `<path d="M200 222l12 24 26 4-19 18 5 26-24-13-24 13 5-26-19-18 26-4z" style="fill:var(--d)"/>`), defs),
        soltos: soltosBarb()
      };
    }
  };
})();
