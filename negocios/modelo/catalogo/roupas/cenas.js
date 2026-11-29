/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Moda, roupas e acessórios */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, BR = K.brilho;
  const soltosModa = () => K.soltosPadrao(K.etiqueta(), K.estrela('var(--d)'), K.coracao('var(--p)'), K.bolinha('var(--d)'));

  window.CENAS = {
    moda() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<path d="M200 56c16 0 24 10 24 22s-10 18-24 26v14" fill="none" stroke="url(#ck-ouro)" stroke-width="10" stroke-linecap="round"/>
            <path d="M104 162l96-46 96 46" fill="none" stroke="url(#ck-ouro)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`) +
          C(13, .35, `<path d="M150 158h100l-14 74 54 114H110l54-114z" fill="url(#ck-rosa)" stroke="#fbcfe8" stroke-width="4"/>
            <rect x="150" y="222" width="100" height="16" rx="8" fill="url(#ck-ouro)"/>
            <path d="M168 176l-30 154M232 176l30 154" stroke="#ffffff" stroke-width="5" opacity=".25"/>${BR(296, 108, .85)}`), ''),
        soltos: soltosModa()
      };
    },
    street() {
      return {
        principal: S(SM(160, 15, 368) +
          C(7, 0, `<path d="M134 94l66 28 66-28 74 44-34 62-36-18v156H130V182l-36 18-34-62z" fill="url(#ck-esc)" stroke="url(#ck-ouro)" stroke-width="5"/>`) +
          C(15, .45, `<rect x="156" y="168" width="88" height="72" rx="16" fill="url(#ck-ouro)"/>
            <path d="M174 204h52" stroke="#0f172a" stroke-width="10" stroke-linecap="round"/>`), ''),
        soltos: soltosModa()
      };
    },
    jaqueta() {
      return {
        principal: S(SM(162, 15, 368) +
          C(7, 0, `<path d="M126 94l74 34 74-34 66 56-34 64-32-18v144H126V196l-32 18-34-64z" fill="url(#ck-az)" stroke="#93c5fd" stroke-width="4"/>
            <path d="M200 128v212" stroke="#0c4a6e" stroke-width="8"/>`) +
          C(15, .45, `<rect x="142" y="176" width="42" height="44" rx="8" fill="#0c4a6e" opacity=".45"/>
            <rect x="216" y="176" width="42" height="44" rx="8" fill="#0c4a6e" opacity=".45"/>
            <circle cx="200" cy="176" r="7" fill="url(#ck-ouro)"/><circle cx="200" cy="222" r="7" fill="url(#ck-ouro)"/>`), ''),
        soltos: soltosModa()
      };
    },
    alfaiataria() {
      return {
        principal: S(SM(156, 15, 368) +
          C(7, 0, `<path d="M126 88l74 48 74-48 56 44-24 206H94L70 132z" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="4"/>`) +
          C(14, .4, `<polygon points="154,96 200,214 246,96" fill="url(#ck-branco)"/>
            <polygon points="190,126 210,126 204,206 196,206" fill="url(#ck-ouro)"/>`), ''),
        soltos: soltosModa()
      };
    },
    sacolas() {
      return {
        principal: S(SM(164, 15, 368) +
          C(6, 0, `<path d="M116 146v-26c0-22 68-22 68 0v26" fill="none" stroke="url(#ck-ouro)" stroke-width="12" stroke-linecap="round"/>
            <rect x="74" y="146" width="152" height="196" rx="22" fill="url(#ck-esc)" stroke="url(#ck-ouro)" stroke-width="4"/>`) +
          C(14, .45, `<path d="M214 176v-26c0-22 68-22 68 0v26" fill="none" stroke="url(#ck-esc)" stroke-width="12" stroke-linecap="round"/>
            <rect x="172" y="176" width="152" height="172" rx="22" fill="url(#ck-rosa)" stroke="#fbcfe8" stroke-width="4"/>
            <circle cx="248" cy="262" r="24" fill="url(#ck-ouro)"/>`), ''),
        soltos: soltosModa()
      };
    },
    tenis() {
      return {
        principal: S(SM(170, 15, 366) +
          C(7, 0, `<path d="M64 266c0-66 44-118 96-118 28 0 46 38 88 52 54 18 96 24 96 66v24H64z" fill="url(#ck-ver)" stroke="#fecaca" stroke-width="4"/>
            <rect x="56" y="282" width="296" height="44" rx="22" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>`) +
          C(15, .45, `<path d="M168 176l34-12M186 202l34-12M206 226l34-12" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>`), ''),
        soltos: soltosModa()
      };
    },
    bolsa() {
      return {
        principal: S(SM(156, 15, 368) +
          C(6, 0, `<path d="M142 152v-36c0-36 116-36 116 0v36" fill="none" stroke="url(#ck-ouro)" stroke-width="18" stroke-linecap="round"/>
            <path d="M74 152h252l-18 174q-4 22-26 22H118q-22 0-26-22z" fill="url(#ck-mad)" stroke="url(#ck-ouro)" stroke-width="5"/>`) +
          C(15, .45, `<path d="M78 214h244" stroke="url(#ck-ouro)" stroke-width="6"/>
            <rect x="176" y="194" width="48" height="44" rx="12" fill="url(#ck-ouro)"/>`), ''),
        soltos: soltosModa()
      };
    },
    vitrine() {
      return {
        principal: S(SM(132, 15, 368) +
          C(6, 0, `<rect x="192" y="266" width="16" height="74" fill="url(#ck-ouro)"/>
            <ellipse cx="200" cy="344" rx="64" ry="16" fill="url(#ck-ouro)"/>
            <path d="M144 96h112l-24 92 34 86H134l34-86z" fill="url(#ck-branco)" stroke="url(#ck-ouro)" stroke-width="5"/>`) +
          C(15, .45, `<rect x="164" y="182" width="72" height="16" rx="8" fill="url(#ck-rosa)"/>`), ''),
        soltos: soltosModa()
      };
    },
    praia() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<ellipse cx="200" cy="242" rx="154" ry="52" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>
            <path d="M116 232c0-74 36-114 84-114s84 40 84 114z" fill="url(#ck-ouro)"/>`) +
          C(15, .45, `<rect x="114" y="206" width="172" height="24" rx="12" fill="url(#ck-az)"/>`), ''),
        soltos: soltosModa()
      };
    },
    fitness() {
      return {
        principal: S(SM(154, 15, 368) +
          C(7, 0, `<path d="M128 84h46l26 36 26-36h46l18 104-16 144H126L110 188z" fill="url(#ck-roxo)" stroke="#e9d5ff" stroke-width="4"/>`) +
          C(15, .45, `<path d="M126 236h148" stroke="url(#ck-ouro)" stroke-width="14"/>
            <path d="M206 146l-24 30h16l-6 26 26-32h-16z" fill="#fef08a"/>`), ''),
        soltos: soltosModa()
      };
    }
  };

  window.CENAS_NOMES = {
    moda: 'Boutique e vestido no cabide',
    street: 'Moda casual e streetwear',
    jaqueta: 'Jaqueta jeans e óculos',
    alfaiataria: 'Blazer e alfaiataria',
    sacolas: 'Sacolas de compras boutique',
    tenis: 'Tênis estiloso e caixa',
    bolsa: 'Bolsa de couro premium',
    vitrine: 'Manequim de vitrine',
    praia: 'Moda praia e verão',
    fitness: 'Moda fitness e esportiva'
  };
})();
