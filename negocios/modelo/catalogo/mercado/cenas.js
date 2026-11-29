/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Mercado e hortifrúti */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;
  const soltosMerc = () => K.soltosPadrao(K.folha('#22c55e'), K.tomate(), K.limao(), K.estrela());

  window.CENAS = {
    carrinho() {
      return {
        principal: S(SM(166, 16, 366) +
          C(6, 0, `<circle cx="154" cy="148" r="38" fill="url(#ck-ver)"/><circle cx="218" cy="140" r="40" fill="url(#ck-vd)"/>
            <rect x="242" y="106" width="52" height="72" rx="12" fill="url(#ck-ouro)"/><ellipse cx="186" cy="124" rx="28" ry="18" fill="url(#ck-pao)"/>`) +
          C(12, .35, `<path d="M56 108h44l32 154h176l28-112H112" fill="none" stroke="url(#ck-aco)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M120 158h204l-24 96H136z" fill="url(#ck-vd)" opacity=".85" stroke="url(#ck-aco)" stroke-width="6"/>
            <path d="M172 158v96M224 158v96M274 158v96" stroke="#fff" stroke-width="5" opacity=".5"/>`) +
          C(17, .65, `<circle cx="156" cy="306" r="28" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="6"/>
            <circle cx="288" cy="306" r="28" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="6"/>`), ''),
        soltos: soltosMerc()
      };
    },
    hortifruti() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<path d="M64 212h272l-28 122q-6 20-26 20H118q-20 0-26-20z" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>`) +
          C(14, .4, `<circle cx="136" cy="186" r="46" fill="url(#ck-ver)"/><circle cx="264" cy="186" r="46" fill="url(#ck-ouro)"/>
            <circle cx="200" cy="164" r="52" fill="url(#ck-vd)"/>
            <ellipse cx="182" cy="144" rx="16" ry="9" transform="rotate(-24 182 144)" fill="#fff" opacity=".45"/>`), ''),
        soltos: soltosMerc()
      };
    },
    sacola() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<circle cx="154" cy="136" r="36" fill="url(#ck-vd)"/><circle cx="244" cy="138" r="34" fill="url(#ck-ver)"/>
            <rect x="184" y="88" width="44" height="72" rx="12" fill="url(#ck-pao)"/>`) +
          C(13, .4, `<path d="M148 158v-28c0-26 104-26 104 0v28" fill="none" stroke="url(#ck-mad)" stroke-width="14" stroke-linecap="round"/>
            <path d="M92 152h216l-18 184q-4 18-24 18H134q-20 0-24-18z" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>
            <circle cx="200" cy="252" r="42" fill="url(#ck-vd)"/><path d="M182 252l14 14 26-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`), ''),
        soltos: soltosMerc()
      };
    },
    feira() {
      return {
        principal: S(SM(166, 15, 366) +
          C(6, 0, `<rect x="64" y="206" width="272" height="136" rx="18" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>
            <path d="M64 252h272M64 298h272" stroke="#78350f" stroke-width="6" opacity=".45"/>`) +
          C(14, .4, `<circle cx="128" cy="182" r="42" fill="url(#ck-ver)"/><circle cx="200" cy="168" r="48" fill="url(#ck-ouro)"/>
            <circle cx="274" cy="184" r="42" fill="url(#ck-vd)"/>`), ''),
        soltos: soltosMerc()
      };
    },
    frutas() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<circle cx="144" cy="252" r="72" fill="url(#ck-ver)"/>
            <circle cx="256" cy="252" r="72" fill="url(#ck-ouro)"/>`) +
          C(14, .4, `<circle cx="200" cy="162" r="74" fill="url(#ck-vd)"/>
            <ellipse cx="176" cy="136" rx="22" ry="12" transform="rotate(-24 176 136)" fill="#fff" opacity=".48"/>`), ''),
        soltos: soltosMerc()
      };
    },
    balanca() {
      return {
        principal: S(SM(156, 15, 368) +
          C(6, 0, `<rect x="96" y="176" width="208" height="162" rx="28" fill="url(#ck-vd)" stroke="#bbf7d0" stroke-width="4"/>
            <circle cx="200" cy="256" r="56" fill="url(#ck-branco)"/>
            <path d="M200 256l26-26" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>`) +
          C(14, .4, `<rect x="74" y="138" width="252" height="24" rx="12" fill="url(#ck-aco)"/>
            <circle cx="164" cy="112" r="32" fill="url(#ck-ver)"/><circle cx="232" cy="112" r="32" fill="url(#ck-ouro)"/>`), ''),
        soltos: soltosMerc()
      };
    },
    acougue() {
      return {
        principal: S(SM(166, 15, 366) +
          C(6, 0, `<rect x="54" y="156" width="292" height="168" rx="34" fill="url(#ck-mad)" stroke="#78350f" stroke-width="5"/>`) +
          C(14, .4, `<path d="M104 242c0-48 56-72 118-62 46 8 78 36 74 72-4 38-54 58-114 54-48-4-78-28-78-64z" fill="url(#ck-ver)" stroke="#fecaca" stroke-width="6"/>
            <circle cx="236" cy="242" r="20" fill="#fff"/>`), ''),
        soltos: soltosMerc()
      };
    },
    cesta() {
      return {
        principal: S(SM(166, 15, 366) +
          C(6, 0, `<rect x="64" y="176" width="272" height="166" rx="22" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>`) +
          C(14, .4, `<rect x="92" y="106" width="66" height="92" rx="14" fill="url(#ck-branco)"/>
            <rect x="168" y="92" width="66" height="106" rx="14" fill="url(#ck-ouro)"/>
            <rect x="244" y="116" width="64" height="82" rx="14" fill="url(#ck-ver)"/>`), ''),
        soltos: soltosMerc()
      };
    },
    laticinios() {
      return {
        principal: S(SM(160, 15, 366) +
          C(6, 0, `<path d="M96 126l38-46h46l38 46v206H96z" fill="url(#ck-branco)" stroke="url(#ck-az)" stroke-width="5"/>
            <rect x="96" y="186" width="122" height="68" fill="url(#ck-az)"/>`) +
          C(14, .4, `<polygon points="186,326 326,216 326,326" fill="url(#ck-ouro)" stroke="#ca8a04" stroke-width="4"/>
            <circle cx="268" cy="292" r="14" fill="#b45309" opacity=".5"/><circle cx="298" cy="264" r="10" fill="#b45309" opacity=".5"/>`), ''),
        soltos: soltosMerc()
      };
    },
    entrega() {
      return {
        principal: S(SM(166, 15, 366) +
          C(6, 0, `<rect x="64" y="138" width="186" height="148" rx="24" fill="url(#ck-vd)" stroke="#bbf7d0" stroke-width="4"/>
            <path d="M250 182h56l32 48v56h-88z" fill="url(#ck-ouro)"/>
            <rect x="266" y="196" width="44" height="32" rx="8" fill="url(#ck-az)"/>`) +
          C(15, .45, `<circle cx="128" cy="296" r="34" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="6"/>
            <circle cx="294" cy="296" r="34" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="6"/>`), ''),
        soltos: soltosMerc()
      };
    }
  };

  window.CENAS_NOMES = {
    carrinho: 'Carrinho de compras cheio',
    hortifruti: 'Cesta de hortifrúti fresca',
    sacola: 'Sacola ecológica de mercado',
    feira: 'Caixa de feira com legumes',
    frutas: 'Frutas frescas em camadas',
    balanca: 'Balança de hortifrúti',
    acougue: 'Tábua de açougue e cortes',
    cesta: 'Cesta básica completa',
    laticinios: 'Leite, queijo e ovos',
    entrega: 'Entrega expressa de mercado'
  };
})();
