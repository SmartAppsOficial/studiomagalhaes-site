/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Cafeteria e brunch */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, VP = K.vapor, BR = K.brilho;
  const soltosCafe = () => K.soltosPadrao(K.grao(), K.coracao('#f5d0a9'), K.grao(), K.estrela());
  const defs = `
    <linearGradient id="cf-latte" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde68a"/><stop offset="50%" stop-color="#b45309"/><stop offset="100%" stop-color="#451a03"/></linearGradient>
    <linearGradient id="cf-creme" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#e5c19a"/></linearGradient>
    <linearGradient id="cf-matcha" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#bef264"/><stop offset="55%" stop-color="#65a30d"/><stop offset="100%" stop-color="#365314"/></linearGradient>`;

  window.CENAS = {
    cafe() {
      return {
        principal: S(SM(156, 16, 366) +
          C(5, 0, `<ellipse cx="196" cy="316" rx="146" ry="30" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="3"/>
            <ellipse cx="196" cy="312" rx="92" ry="18" fill="#cbd5e1" opacity=".5"/>`) +
          C(10, .3, `<path d="M286 196h34c26 0 42 18 42 42s-16 44-42 44h-40" fill="none" stroke="url(#ck-branco)" stroke-width="24" stroke-linecap="round"/>
            <path d="M90 166h212c-8 108-46 150-106 150S98 274 90 166z" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="3"/>
            <ellipse cx="196" cy="166" rx="106" ry="26" fill="url(#cf-latte)" stroke="#fde68a" stroke-width="3"/>
            <path d="M196 178s-26-14-26-26a12 12 0 0 1 26-4 12 12 0 0 1 26 4c0 12-26 26-26 26z" fill="#fffbeb"/>`) +
          C(16, .65, VP([152, 196, 240], 116) + BR(308, 124, .8)), defs),
        soltos: soltosCafe()
      };
    },
    iced() {
      return {
        principal: S(SM(122, 15, 368) +
          C(5, 0, `<rect x="234" y="34" width="16" height="134" rx="8" transform="rotate(14 242 98)" style="fill:var(--d)"/>
            <path d="M116 146h168l-24 200q-4 16-20 16h-80q-16 0-20-16z" fill="url(#cf-latte)" stroke="#fde68a" stroke-width="3"/>
            <path d="M124 226q76 26 152 0l-12 114q-4 12-18 12h-92q-14 0-18-12z" fill="url(#cf-creme)" opacity=".88"/>
            <path d="M116 146h168l-24 200q-4 16-20 16h-80q-16 0-20-16z" fill="url(#ck-vidro)"/>`) +
          C(14, .45, `<path d="M112 146c22-46 60-64 88-64s66 18 88 64z" fill="url(#ck-vidro)" stroke="#e2e8f0" stroke-width="4"/>
            <rect x="148" y="168" width="42" height="38" rx="10" fill="#e0f2fe" opacity=".78"/><rect x="204" y="178" width="40" height="36" rx="10" fill="#e0f2fe" opacity=".72"/>`), defs),
        soltos: soltosCafe()
      };
    },
    prensa() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<path d="M272 152h36c22 0 36 16 36 42v62c0 24-14 40-36 40h-36" fill="none" stroke="url(#ck-esc)" stroke-width="20" stroke-linecap="round"/>
            <rect x="114" y="122" width="164" height="224" rx="22" fill="url(#ck-vidro)" stroke="url(#ck-aco)" stroke-width="6"/>
            <rect x="122" y="204" width="148" height="134" rx="16" fill="url(#ck-choco)"/>`) +
          C(14, .45, `<rect x="192" y="64" width="14" height="162" fill="url(#ck-aco)"/>
            <circle cx="199" cy="62" r="18" fill="url(#ck-ouro)"/>
            <rect x="104" y="112" width="184" height="24" rx="12" fill="url(#ck-aco)"/>
            <rect x="122" y="218" width="148" height="14" rx="7" fill="url(#ck-aco)"/>`), defs),
        soltos: soltosCafe()
      };
    },
    v60() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<path d="M114 218h172l26 112q6 22-18 22H106q-24 0-18-22z" fill="url(#ck-vidro)" stroke="#cbd5e1" stroke-width="4"/>
            <path d="M104 282h192l12 48q4 14-14 14H106q-18 0-14-14z" fill="url(#ck-choco)"/>`) +
          C(14, .45, `<path d="M112 96h176l-58 122h-60z" fill="url(#ck-branco)" stroke="var(--p)" stroke-width="5"/>
            <path d="M126 116h148" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>`) +
          C(19, .7, VP([168, 200, 232], 82)), defs),
        soltos: soltosCafe()
      };
    },
    espresso() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<ellipse cx="200" cy="316" rx="126" ry="26" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="3"/>
            <path d="M268 206h28c22 0 34 16 34 36s-12 36-34 36h-32" fill="none" stroke="url(#ck-branco)" stroke-width="20" stroke-linecap="round"/>
            <path d="M124 184h152l-16 114q-4 18-22 18h-76q-18 0-22-18z" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="3"/>
            <ellipse cx="200" cy="184" rx="76" ry="20" fill="url(#cf-latte)"/>`) +
          C(16, .6, VP([170, 200, 230], 132)), defs),
        soltos: soltosCafe()
      };
    },
    brunch() {
      return {
        principal: S(SM(164, 15, 364) +
          C(6, 0, `<ellipse cx="200" cy="314" rx="154" ry="30" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="3"/>
            <ellipse cx="200" cy="282" rx="122" ry="32" fill="url(#ck-pao)"/>
            <ellipse cx="200" cy="246" rx="116" ry="30" fill="url(#ck-pao)"/>
            <ellipse cx="200" cy="212" rx="110" ry="28" fill="url(#ck-pao)"/>`) +
          C(14, .45, `<path d="M128 206c38-18 106-18 144 0-12 24-20 48-34 48s-18-24-38-24-22 30-38 30-16-28-34-54z" fill="url(#ck-ouro)"/>
            <rect x="176" y="176" width="48" height="30" rx="8" fill="#fef08a" stroke="#eab308" stroke-width="2"/>`), defs),
        soltos: soltosCafe()
      };
    },
    croissantcafe() {
      return {
        principal: S(SM(166, 15, 366) +
          C(6, 0, `<path d="M126 154h136l-18 164q-4 18-22 18h-56q-18 0-22-18z" fill="url(#ck-branco)" stroke="var(--p)" stroke-width="4"/>
            <rect x="116" y="138" width="156" height="22" rx="11" fill="url(#ck-esc)"/>`) +
          C(14, .45, `<g transform="translate(86 220)"><path d="M24 88c22-56 76-82 126-82s104 26 126 82c-28 22-62 12-78-6-22 18-74 18-96 0-16 18-50 28-78 6z" fill="url(#ck-pao)" stroke="#92400e" stroke-width="3"/>
            <path d="M104 16c-12 24-12 52 0 72M196 16c12 24 12 52 0 72" fill="none" stroke="#92400e" stroke-width="5" opacity=".5"/></g>`), defs),
        soltos: soltosCafe()
      };
    },
    matcha() {
      return {
        principal: S(SM(122, 15, 368) +
          C(6, 0, `<rect x="234" y="34" width="16" height="134" rx="8" transform="rotate(14 242 98)" fill="#65a30d"/>
            <path d="M116 146h168l-24 200q-4 16-20 16h-80q-16 0-20-16z" fill="url(#cf-matcha)"/>
            <path d="M124 236q76 22 152 0l-12 104q-4 12-18 12h-92q-14 0-18-12z" fill="url(#ck-branco)" opacity=".88"/>
            <path d="M116 146h168l-24 200q-4 16-20 16h-80q-16 0-20-16z" fill="url(#ck-vidro)"/>`) +
          C(14, .45, `<ellipse cx="200" cy="146" rx="84" ry="22" fill="#d9f99d"/>`), defs),
        soltos: soltosCafe()
      };
    },
    cha() {
      return {
        principal: S(SM(154, 15, 366) +
          C(6, 0, `<path d="M276 196h34c22 0 38 16 38 40s-16 40-38 40h-34" fill="none" stroke="url(#ck-ouro)" stroke-width="18" stroke-linecap="round"/>
            <path d="M114 244l-56-36" stroke="url(#ck-ouro)" stroke-width="24" stroke-linecap="round"/>
            <circle cx="196" cy="244" r="96" fill="url(#cf-latte)" stroke="url(#ck-ouro)" stroke-width="5"/>
            <ellipse cx="196" cy="154" rx="54" ry="18" fill="url(#ck-ouro)"/>
            <circle cx="196" cy="134" r="14" fill="url(#ck-ouro)"/>`) +
          C(16, .6, VP([166, 196, 226], 98)), defs),
        soltos: soltosCafe()
      };
    },
    cookie() {
      return {
        principal: S(SM(156, 15, 366) +
          C(6, 0, `<circle cx="174" cy="222" r="108" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>
            <g fill="url(#ck-choco)"><circle cx="136" cy="186" r="16"/><circle cx="206" cy="174" r="14"/><circle cx="164" cy="246" r="18"/><circle cx="222" cy="236" r="15"/><circle cx="122" cy="248" r="12"/></g>`) +
          C(15, .45, `<circle cx="246" cy="166" r="78" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>
            <g fill="url(#ck-choco)"><circle cx="222" cy="144" r="12"/><circle cx="268" cy="142" r="11"/><circle cx="246" cy="188" r="13"/><circle cx="282" cy="180" r="10"/></g>`), defs),
        soltos: soltosCafe()
      };
    }
  };

  window.CENAS_NOMES = {
    cafe: 'Cappuccino com latte art',
    iced: 'Iced Coffee gelado',
    prensa: 'Prensa francesa artesanal',
    v60: 'Café coado V60',
    espresso: 'Espresso duplo e grãos',
    brunch: 'Brunch de panquecas',
    croissantcafe: 'Croissant + latte',
    matcha: 'Matcha latte gelado',
    cha: 'Bule de chá artesanal',
    cookie: 'Cookies quentinhos'
  };
})();
