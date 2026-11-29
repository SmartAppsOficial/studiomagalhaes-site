/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Confeitaria, doces e bolos */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, BR = K.brilho;
  const soltosConf = () => K.soltosPadrao(K.morango(), K.coracao('var(--p)'), K.estrela(), K.bolinha('var(--d)'));
  const defs = `
    <linearGradient id="cf-glace" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#fce7f3"/><stop offset="100%" stop-color="#f9a8d4"/></linearGradient>
    <linearGradient id="cf-massa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef3c7"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient>`;

  window.CENAS = {
    bolo() {
      return {
        principal: S(SM(164, 16, 366) +
          C(5, 0, `<ellipse cx="200" cy="336" rx="154" ry="26" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="3"/>
            <rect x="86" y="176" width="228" height="154" rx="26" fill="url(#cf-glace)" stroke="#f9a8d4" stroke-width="3"/>
            <rect x="86" y="236" width="228" height="24" fill="url(#ck-rosa)" opacity=".45"/>`) +
          C(12, .35, `<path d="M84 190c0-20 18-32 40-32h152c22 0 40 12 40 32v20c-18 16-30 22-42 6s-26-10-36 16-26 24-38 4-26-14-36 16-24 22-38 4-24-12-42 8z" fill="url(#ck-choco)"/>
            <ellipse cx="200" cy="166" rx="116" ry="24" fill="url(#ck-choco)"/>`) +
          C(18, .65, `<g fill="url(#ck-ver)"><circle cx="144" cy="144" r="24"/><circle cx="200" cy="134" r="26"/><circle cx="256" cy="144" r="24"/></g>
            <g fill="#22c55e"><path d="M134 122l10-12 10 12z"/><path d="M190 110l10-12 10 12z"/><path d="M246 122l10-12 10 12z"/></g>${BR(296, 108, .85)}`), defs),
        soltos: soltosConf()
      };
    },
    doces() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<path d="M126 218h148l-22 118q-4 16-20 16h-64q-16 0-20-16z" fill="url(#ck-rosa)" stroke="#fbcfe8" stroke-width="3"/>
            <path d="M156 226l8 118M200 226v118M244 226l-8 118" stroke="#9d174d" stroke-width="5" opacity=".4"/>`) +
          C(13, .4, `<path d="M108 220c0-42 42-68 92-68s92 26 92 68z" fill="url(#cf-glace)"/>
            <path d="M134 168c16-42 44-62 66-62s50 20 66 62z" fill="url(#ck-rosa)"/>
            <circle cx="200" cy="96" r="20" fill="url(#ck-ver)"/>`) +
          C(18, .7, `<circle cx="96" cy="316" r="32" fill="url(#ck-choco)"/><circle cx="304" cy="316" r="32" fill="url(#ck-choco)"/>`), defs),
        soltos: soltosConf()
      };
    },
    andares() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<ellipse cx="200" cy="340" rx="154" ry="24" fill="url(#ck-branco)"/>
            <rect x="78" y="216" width="244" height="118" rx="22" fill="url(#cf-glace)" stroke="#f9a8d4" stroke-width="3"/>
            <rect x="122" y="114" width="156" height="106" rx="20" fill="url(#ck-rosa)" stroke="#fbcfe8" stroke-width="3"/>`) +
          C(15, .45, `<rect x="78" y="294" width="244" height="20" fill="url(#ck-ouro)"/>
            <rect x="122" y="186" width="156" height="18" fill="url(#ck-ouro)"/>
            <circle cx="200" cy="94" r="24" fill="url(#ck-ver)"/>${BR(112, 92, .85)}${BR(292, 96, .8)}`), defs),
        soltos: soltosConf()
      };
    },
    macarons() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<rect x="104" y="264" width="192" height="58" rx="29" fill="url(#ck-rosa)"/><rect x="114" y="286" width="172" height="16" rx="8" fill="#fff"/>`) +
          C(12, .35, `<rect x="112" y="192" width="176" height="58" rx="29" fill="url(#ck-ouro)"/><rect x="122" y="214" width="156" height="16" rx="8" fill="#fff"/>`) +
          C(18, .65, `<rect x="120" y="120" width="160" height="58" rx="29" fill="url(#ck-vd)"/><rect x="130" y="142" width="140" height="16" rx="8" fill="#fff"/>`), defs),
        soltos: soltosConf()
      };
    },
    fatia() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<polygon points="74,218 326,162 326,316 74,316" fill="url(#cf-massa)" stroke="#b45309" stroke-width="3"/>
            <polygon points="74,218 326,162 246,112 74,218" fill="url(#ck-choco)"/>`) +
          C(14, .45, `<path d="M74 252l252-24v20L74 272z" fill="url(#cf-glace)"/>
            <path d="M74 282l252-18v18L74 300z" fill="url(#ck-rosa)"/>
            <circle cx="236" cy="128" r="24" fill="url(#ck-ver)"/>`), defs),
        soltos: soltosConf()
      };
    },
    torta() {
      return {
        principal: S(SM(160, 15, 366) +
          C(6, 0, `<path d="M68 232h264l-26 94q-6 18-26 18H120q-20 0-26-18z" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>
            <ellipse cx="200" cy="232" rx="132" ry="30" fill="#84cc16"/>`) +
          C(14, .45, `<g fill="url(#ck-branco)"><circle cx="132" cy="204" r="36"/><circle cx="200" cy="184" r="44"/><circle cx="268" cy="204" r="36"/></g>
            <path d="M188 142l12-22 12 22z" fill="#d97706" opacity=".65"/>`), defs),
        soltos: soltosConf()
      };
    },
    brownie() {
      return {
        principal: S(SM(156, 15, 366) +
          C(6, 0, `<rect x="86" y="206" width="228" height="124" rx="22" fill="url(#ck-choco)" stroke="#291006" stroke-width="4"/>`) +
          C(14, .45, `<circle cx="200" cy="166" r="64" fill="url(#ck-branco)"/>
            <path d="M148 146c26 24 44 40 52 40s26-16 52-40c-14-30-34-46-52-46s-38 16-52 46z" fill="url(#ck-choco)"/>
            <circle cx="200" cy="96" r="18" fill="url(#ck-ver)"/>`), defs),
        soltos: soltosConf()
      };
    },
    kit() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<rect x="74" y="154" width="252" height="186" rx="24" fill="url(#cf-glace)" stroke="#f472b6" stroke-width="4"/>
            <rect x="64" y="128" width="272" height="44" rx="14" fill="url(#ck-rosa)"/>`) +
          C(15, .45, `<rect x="182" y="128" width="36" height="212" fill="url(#ck-ouro)"/>
            <ellipse cx="164" cy="108" rx="40" ry="22" transform="rotate(-20 164 108)" fill="url(#ck-ouro)"/>
            <ellipse cx="236" cy="108" rx="40" ry="22" transform="rotate(20 236 108)" fill="url(#ck-ouro)"/>`), defs),
        soltos: soltosConf()
      };
    },
    naked() {
      return {
        principal: S(SM(154, 15, 366) +
          C(6, 0, `<rect x="96" y="268" width="208" height="58" rx="16" fill="url(#cf-massa)"/>
            <rect x="96" y="198" width="208" height="58" rx="16" fill="url(#cf-massa)"/>
            <rect x="96" y="128" width="208" height="58" rx="16" fill="url(#cf-massa)"/>`) +
          C(14, .45, `<rect x="104" y="252" width="192" height="22" rx="11" fill="url(#ck-branco)"/>
            <rect x="104" y="182" width="192" height="22" rx="11" fill="url(#ck-branco)"/>
            <g fill="url(#ck-ver)"><circle cx="152" cy="116" r="22"/><circle cx="200" cy="108" r="24"/><circle cx="248" cy="116" r="22"/></g>`), defs),
        soltos: soltosConf()
      };
    },
    donuts() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<circle cx="200" cy="202" r="126" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>
            <path d="M90 184c14-64 62-104 110-104s96 40 110 104c-16 24-36 8-54 24s-36-10-56 10-38-22-56-6-38 14-54-28z" fill="url(#ck-rosa)"/>
            <circle cx="200" cy="202" r="44" fill="#1e130e"/>`) +
          C(16, .5, `<g stroke-width="10" stroke-linecap="round"><path d="M138 134l16-8" stroke="#fef08a"/><path d="M236 126l14 10" stroke="#38bdf8"/><path d="M268 176l-10 14" stroke="#86efac"/><path d="M126 184l14 10" stroke="#fff"/></g>`), defs),
        soltos: soltosConf()
      };
    }
  };

  window.CENAS_NOMES = {
    bolo: 'Bolo confeitado com morangos',
    doces: 'Cupcake e brigadeiros',
    andares: 'Bolo de 2 andares festa',
    macarons: 'Torre de macarons',
    fatia: 'Fatia suprema de bolo',
    torta: 'Torta de limão com merengue',
    brownie: 'Brownie com sorvete e calda',
    kit: 'Kit festa na caixa com laço',
    naked: 'Naked cake com frutas',
    donuts: 'Donuts gourmet coloridos'
  };
})();
