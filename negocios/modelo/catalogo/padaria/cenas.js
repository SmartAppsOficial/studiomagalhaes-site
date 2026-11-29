/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Padaria */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, VP = K.vapor, BR = K.brilho;
  const trigoSolto = `<svg viewBox="0 0 50 50"><path d="M10 42L40 10" stroke="#eab308" stroke-width="4" stroke-linecap="round"/><ellipse cx="24" cy="20" rx="6" ry="3.5" transform="rotate(-40 24 20)" fill="#fde68a"/><ellipse cx="30" cy="28" rx="6" ry="3.5" transform="rotate(-40 30 28)" fill="#fde68a"/></svg>`;
  const soltosPad = () => K.soltosPadrao(trigoSolto, K.grao(), K.estrela(), trigoSolto);

  window.CENAS = {
    pao() {
      return {
        principal: S(SM(164, 16, 366) +
          C(6, 0, `<ellipse cx="192" cy="242" rx="134" ry="86" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>
            <path d="M114 214q34-26 68 0M166 196q36-26 72 0M218 214q34-26 64 0" fill="none" stroke="#fef3c7" stroke-width="11" stroke-linecap="round"/>`) +
          C(14, .4, `<g transform="translate(232 222)"><rect x="0" y="24" width="96" height="96" rx="24" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="3"/><path d="M96 46h18c14 0 22 10 22 24s-8 24-22 24H96" fill="none" stroke="url(#ck-branco)" stroke-width="14"/><ellipse cx="48" cy="24" rx="48" ry="14" fill="url(#ck-choco)"/></g>`) +
          C(18, .7, VP([152, 200, 276], 132)), ''),
        soltos: soltosPad()
      };
    },
    frances() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<path d="M62 224h276l-28 112q-6 20-26 20H116q-20 0-26-20z" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>
            <path d="M88 264h224M98 302h204" stroke="#78350f" stroke-width="6" opacity=".45"/>`) +
          C(14, .4, `<ellipse cx="136" cy="196" rx="56" ry="38" transform="rotate(-18 136 196)" fill="url(#ck-pao)" stroke="#92400e" stroke-width="3"/>
            <ellipse cx="264" cy="196" rx="56" ry="38" transform="rotate(18 264 196)" fill="url(#ck-pao)" stroke="#92400e" stroke-width="3"/>
            <ellipse cx="200" cy="176" rx="64" ry="42" fill="url(#ck-pao)" stroke="#fef3c7" stroke-width="3"/>
            <path d="M168 176q32-22 64 0" fill="none" stroke="#fef3c7" stroke-width="8" stroke-linecap="round"/>`), ''),
        soltos: soltosPad()
      };
    },
    cesta() {
      return {
        principal: S(SM(164, 15, 366) +
          C(6, 0, `<path d="M114 218c0-96 172-96 172 0" fill="none" stroke="url(#ck-mad)" stroke-width="20" stroke-linecap="round"/>
            <path d="M64 218h272l-26 116q-6 20-26 20H116q-20 0-26-20z" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>`) +
          C(14, .45, `<ellipse cx="144" cy="198" rx="48" ry="32" fill="url(#ck-pao)"/><circle cx="212" cy="186" r="34" fill="url(#ck-ver)"/>
            <rect x="234" y="154" width="54" height="68" rx="14" fill="url(#ck-ouro)"/>${BR(286, 126, .8)}`), ''),
        soltos: soltosPad()
      };
    },
    paoqueijo() {
      return {
        principal: S(SM(154, 15, 366) +
          C(6, 0, `<path d="M74 236h252l-28 102q-6 18-24 18H126q-18 0-24-18z" fill="url(#ck-mad)"/>`) +
          C(14, .4, `<circle cx="144" cy="212" r="46" fill="url(#ck-pao)"/><circle cx="256" cy="212" r="46" fill="url(#ck-pao)"/>
            <circle cx="200" cy="176" r="52" fill="url(#ck-ouro)" stroke="#fef3c7" stroke-width="3"/>
            <ellipse cx="184" cy="158" rx="16" ry="9" transform="rotate(-20 184 158)" fill="#fff" opacity=".55"/>`) +
          C(18, .7, VP([166, 200, 234], 108)), ''),
        soltos: soltosPad()
      };
    },
    croissant() {
      return {
        principal: S(SM(164, 15, 366) +
          C(9, .2, `<path d="M58 272c28-96 86-146 142-146s114 50 142 146c-34 32-78 20-100-8-28 24-84 24-112 0-22 28-66 40-72 8z" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>
            <path d="M138 148c-16 40-16 86 0 116M262 148c16 40 16 86 0 116M186 130c-4 46-4 94 0 132M214 130c4 46 4 94 0 132" fill="none" stroke="#92400e" stroke-width="6" opacity=".48"/>
            <path d="M156 164q44-24 88 0" fill="none" stroke="#fef3c7" stroke-width="8" stroke-linecap="round" opacity=".65"/>`), ''),
        soltos: soltosPad()
      };
    },
    bolocaseiro() {
      return {
        principal: S(SM(160, 15, 366) +
          C(6, 0, `<ellipse cx="200" cy="326" rx="152" ry="26" fill="url(#ck-branco)"/>
            <path d="M84 236c0-54 52-92 116-92s116 38 116 92v78H84z" fill="url(#ck-pao)" stroke="#92400e" stroke-width="3"/>
            <ellipse cx="200" cy="186" rx="34" ry="16" fill="#78350f"/>`) +
          C(14, .45, `<path d="M98 198c24-36 70-54 102-54s78 18 102 54c-18 22-34 26-48 8s-26-10-38 20-26 24-40 4-26-12-40 18-24 18-38-50z" fill="url(#ck-choco)"/>`), ''),
        soltos: soltosPad()
      };
    },
    frios() {
      return {
        principal: S(SM(166, 15, 366) +
          C(6, 0, `<ellipse cx="200" cy="248" rx="154" ry="96" fill="url(#ck-mad)" stroke="#78350f" stroke-width="5"/>`) +
          C(14, .45, `<polygon points="104,256 196,174 218,266" fill="url(#ck-ouro)" stroke="#ca8a04" stroke-width="3"/>
            <circle cx="256" cy="222" r="36" fill="url(#ck-ver)"/><circle cx="278" cy="254" r="34" fill="url(#ck-rosa)"/>
            <circle cx="156" cy="276" r="16" fill="#22c55e"/><circle cx="182" cy="286" r="16" fill="#16a34a"/>`), ''),
        soltos: soltosPad()
      };
    },
    salgados() {
      return {
        principal: S(SM(154, 15, 366) +
          C(6, 0, `<path d="M148 112c38 0 74 96 74 166a74 62 0 0 1-148 0c0-70 36-166 74-166z" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>`) +
          C(14, .45, `<path d="M256 146c32 0 64 80 64 138a64 52 0 0 1-128 0c0-58 32-138 64-138z" fill="url(#ck-ouro)" stroke="#92400e" stroke-width="4"/>
            <ellipse cx="136" cy="246" rx="14" ry="26" transform="rotate(-14 136 246)" fill="#fef3c7" opacity=".45"/>`), ''),
        soltos: soltosPad()
      };
    },
    baguete() {
      return {
        principal: S(SM(166, 15, 366) +
          C(9, .2, `<g transform="rotate(-28 200 202)"><rect x="42" y="156" width="316" height="92" rx="46" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>
            <path d="M104 168l26 68M168 168l26 68M232 168l26 68M286 168l22 56" stroke="#fef3c7" stroke-width="10" stroke-linecap="round"/></g>`), ''),
        soltos: soltosPad()
      };
    },
    chapa() {
      return {
        principal: S(SM(160, 15, 366) +
          C(6, 0, `<rect x="74" y="186" width="252" height="126" rx="46" fill="url(#ck-pao)" stroke="#92400e" stroke-width="4"/>
            <rect x="92" y="204" width="216" height="90" rx="34" fill="#fef3c7"/>
            <path d="M114 230h172M114 264h172" stroke="#b45309" stroke-width="10" stroke-linecap="round" opacity=".55"/>`) +
          C(15, .45, `<ellipse cx="200" cy="248" rx="44" ry="22" fill="url(#ck-ouro)"/>`) +
          C(19, .7, VP([152, 200, 248], 136)), ''),
        soltos: soltosPad()
      };
    }
  };

  window.CENAS_NOMES = {
    pao: 'Pão artesanal e café',
    frances: 'Cesta de pães franceses',
    cesta: 'Cesta de café da manhã',
    paoqueijo: 'Cestinha de pão de queijo',
    croissant: 'Croissant folhado dourado',
    bolocaseiro: 'Bolo caseiro de furo',
    frios: 'Tábua de frios e queijos',
    salgados: 'Salgados quentinhos',
    baguete: 'Baguete rústica e trigo',
    chapa: 'Pão na chapa com café'
  };
})();
