/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Pet shop */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;
  const soltosPet = () => K.soltosPadrao(K.patinha(), K.coracao('var(--p)'), K.estrela(), K.patinha('var(--p)'));

  window.CENAS = {
    pet() {
      const racao = [[142, 294], [164, 290], [186, 294], [208, 290], [226, 296], [176, 282], [202, 280]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="url(#ck-choco)"/>`).join('');
      return {
        principal: S(SM(160, 16, 368) +
          C(5, 0, `<g transform="translate(152 56)">
            <path d="M16 24h164l-14 252q-2 16-18 16H48q-16 0-18-16z" fill="url(#ck-az)" stroke="#7dd3fc" stroke-width="3"/>
            <path d="M10 10h176l-8 24H18z" fill="url(#ck-ouro)"/>
            <rect x="34" y="88" width="128" height="106" rx="22" fill="url(#ck-branco)"/>
            <g style="fill:var(--p)" transform="translate(98 142)"><circle cx="-18" cy="-16" r="8"/><circle cx="18" cy="-16" r="8"/><circle cx="-28" cy="2" r="7"/><circle cx="28" cy="2" r="7"/><path d="M0-2c-14 0-22 10-22 20 0 8 6 12 12 12 5 0 7-2 10-2s5 2 10 2c6 0 12-4 12-12 0-10-8-20-22-20z"/></g></g>`) +
          C(11, .35, `${racao}<path d="M84 294h184l16 58q4 14-12 14H80q-16 0-12-14z" fill="url(#ck-ouro)" stroke="#fef08a" stroke-width="3"/>
            <circle cx="176" cy="330" r="14" fill="#fff" opacity=".88"/>`) +
          C(16, .6, `<g transform="translate(46 154) rotate(-22)"><rect x="20" y="18" width="66" height="22" rx="11" fill="url(#ck-branco)"/><circle cx="20" cy="18" r="13" fill="url(#ck-branco)"/><circle cx="20" cy="38" r="13" fill="url(#ck-branco)"/><circle cx="86" cy="18" r="13" fill="url(#ck-branco)"/><circle cx="86" cy="38" r="13" fill="url(#ck-branco)"/></g>`), ''),
        soltos: soltosPet()
      };
    },
    banho() {
      return {
        principal: S(SM(154, 15, 364) +
          C(6, 0, `<path d="M62 216h276l-24 106q-8 26-34 26H120q-26 0-34-26z" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>
            <rect x="48" y="198" width="304" height="28" rx="14" fill="url(#ck-az)"/>`) +
          C(11, .35, `<g fill="#e0f2fe" stroke="#bae6fd" stroke-width="3"><circle cx="112" cy="186" r="38"/><circle cx="164" cy="166" r="46"/><circle cx="228" cy="162" r="48"/><circle cx="282" cy="184" r="36"/></g>
            <g style="fill:var(--d)" transform="translate(200 170)"><circle cx="-18" cy="-16" r="8"/><circle cx="18" cy="-16" r="8"/><circle cx="-28" cy="2" r="7"/><circle cx="28" cy="2" r="7"/><path d="M0-2c-14 0-22 10-22 20 0 8 6 12 12 12 5 0 7-2 10-2s5 2 10 2c6 0 12-4 12-12 0-10-8-20-22-20z"/></g>`) +
          C(16, .65, `<g fill="#bae6fd" fill-opacity=".35" stroke="#e0f2fe" stroke-width="4"><circle cx="124" cy="96" r="22"/><circle cx="268" cy="84" r="28"/><circle cx="206" cy="64" r="16"/></g>`), ''),
        soltos: soltosPet()
      };
    },
    coleira() {
      return {
        principal: S(SM(154, 15, 366) +
          C(7, 0, `<ellipse cx="200" cy="196" rx="136" ry="72" fill="none" stroke="url(#ck-ver)" stroke-width="34"/>
            <rect x="178" y="110" width="44" height="32" rx="8" fill="url(#ck-ouro)"/>`) +
          C(15, .5, `<circle cx="200" cy="300" r="46" fill="url(#ck-ouro)" stroke="#fef9c3" stroke-width="4"/>
            <circle cx="200" cy="300" r="34" fill="url(#ck-branco)"/>
            <g style="fill:var(--p)" transform="translate(200 302) scale(.65)"><circle cx="-18" cy="-16" r="8"/><circle cx="18" cy="-16" r="8"/><circle cx="-28" cy="2" r="7"/><circle cx="28" cy="2" r="7"/><path d="M0-2c-14 0-22 10-22 20 0 8 6 12 12 12 5 0 7-2 10-2s5 2 10 2c6 0 12-4 12-12 0-10-8-20-22-20z"/></g>`), ''),
        soltos: soltosPet()
      };
    },
    casinha() {
      return {
        principal: S(SM(164, 16, 368) +
          C(6, 0, `<rect x="86" y="176" width="228" height="176" rx="16" fill="url(#ck-mad)" stroke="#78350f" stroke-width="4"/>
            <path d="M44 192L200 66l156 126" fill="none" stroke="url(#ck-ver)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>`) +
          C(12, .35, `<path d="M144 352V244a56 56 0 0 1 112 0v108z" fill="url(#ck-choco)"/>`) +
          C(16, .65, `<rect x="150" y="128" width="100" height="34" rx="17" fill="url(#ck-ouro)"/><circle cx="200" cy="145" r="8" fill="#fff"/>`), ''),
        soltos: soltosPet()
      };
    },
    gato() {
      return {
        principal: S(SM(154, 16, 368) +
          C(5, 0, `<rect x="64" y="314" width="272" height="36" rx="18" fill="url(#ck-mad)"/><rect x="176" y="136" width="48" height="184" rx="12" fill="url(#ck-pao)"/>`) +
          C(11, .35, `<rect x="84" y="114" width="232" height="34" rx="17" fill="url(#ck-az)"/>
            <g transform="translate(200 100)"><circle r="38" fill="url(#ck-ouro)"/><polygon points="-34,-18 -26,-56 -4,-28" fill="url(#ck-ouro)"/><polygon points="34,-18 26,-56 4,-28" fill="url(#ck-ouro)"/><circle cx="-12" cy="-4" r="5" fill="#1e130e"/><circle cx="12" cy="-4" r="5" fill="#1e130e"/></g>`) +
          C(16, .65, `<path d="M276 148v64" stroke="#fff" stroke-width="4"/><circle cx="276" cy="224" r="18" fill="url(#ck-rosa)"/>`), ''),
        soltos: soltosPet()
      };
    },
    cama() {
      return {
        principal: S(SM(164, 16, 366) +
          C(7, 0, `<ellipse cx="200" cy="264" rx="154" ry="86" fill="url(#ck-az)" stroke="#7dd3fc" stroke-width="4"/><ellipse cx="200" cy="248" rx="124" ry="62" fill="url(#ck-branco)"/>`) +
          C(14, .45, `<ellipse cx="200" cy="252" rx="94" ry="44" fill="url(#ck-ouro)" opacity=".88"/>
            <g transform="translate(152 152) rotate(-14)"><rect x="16" y="16" width="64" height="20" rx="10" fill="url(#ck-branco)"/><circle cx="16" cy="16" r="12" fill="url(#ck-branco)"/><circle cx="16" cy="36" r="12" fill="url(#ck-branco)"/><circle cx="80" cy="16" r="12" fill="url(#ck-branco)"/><circle cx="80" cy="36" r="12" fill="url(#ck-branco)"/></g>`), ''),
        soltos: soltosPet()
      };
    },
    brinquedo() {
      return {
        principal: S(SM(154, 16, 368) +
          C(6, 0, `<path d="M62 274c54-46 116 32 178-16s72 20 98-10" fill="none" stroke="url(#ck-ouro)" stroke-width="24" stroke-linecap="round"/>`) +
          C(12, .4, `<circle cx="200" cy="174" r="88" fill="url(#ck-ver)" stroke="#fecaca" stroke-width="4"/><path d="M126 132c46 28 102 28 148 0M126 216c46-28 102-28 148 0" fill="none" stroke="#fff" stroke-width="10" opacity=".88"/>`), ''),
        soltos: soltosPet()
      };
    },
    higiene() {
      return {
        principal: S(SM(150, 15, 368) +
          C(6, 0, `<rect x="104" y="128" width="128" height="212" rx="34" fill="url(#ck-az)" stroke="#bae6fd" stroke-width="4"/>
            <rect x="138" y="82" width="60" height="48" rx="12" fill="url(#ck-branco)"/>`) +
          C(14, .45, `<ellipse cx="268" cy="222" rx="46" ry="66" fill="url(#ck-ouro)" stroke="#fef9c3" stroke-width="4"/>
            <rect x="254" y="280" width="28" height="68" rx="14" fill="url(#ck-esc)"/>`), ''),
        soltos: soltosPet()
      };
    },
    petisco() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<rect x="114" y="138" width="172" height="202" rx="36" fill="url(#ck-vidro)" stroke="url(#ck-aco)" stroke-width="6"/>
            <rect x="102" y="106" width="196" height="42" rx="18" fill="url(#ck-ouro)"/>`) +
          C(14, .45, `<g fill="url(#ck-mad)"><circle cx="164" cy="272" r="24"/><circle cx="236" cy="276" r="24"/><circle cx="200" cy="236" r="26"/><circle cx="176" cy="196" r="22"/><circle cx="232" cy="198" r="22"/></g>`), ''),
        soltos: soltosPet()
      };
    },
    transporte() {
      return {
        principal: S(SM(168, 15, 366) +
          C(6, 0, `<path d="M150 128v-24c0-16 14-24 30-24h40c16 0 30 8 30 24v24" fill="none" stroke="url(#ck-esc)" stroke-width="18" stroke-linecap="round"/>
            <rect x="58" y="124" width="284" height="212" rx="36" fill="url(#ck-az)" stroke="#7dd3fc" stroke-width="4"/>`) +
          C(14, .45, `<rect x="98" y="162" width="136" height="136" rx="22" fill="url(#ck-esc)" stroke="url(#ck-aco)" stroke-width="6"/>
            <path d="M142 162v136M190 162v136M98 206h136M98 252h136" stroke="url(#ck-aco)" stroke-width="6"/>`), ''),
        soltos: soltosPet()
      };
    }
  };

  window.CENAS_NOMES = {
    pet: 'Saco de ração e tigela',
    banho: 'Banho e tosa com bolhas',
    coleira: 'Coleira e plaquinha',
    casinha: 'Casinha de cachorro',
    gato: 'Arranhador e gatinho',
    cama: 'Cama nuvem macia',
    brinquedo: 'Bola e corda pet',
    higiene: 'Kit shampoo e escova',
    petisco: 'Pote de petiscos naturais',
    transporte: 'Caixa de transporte / Táxi Dog'
  };
})();
