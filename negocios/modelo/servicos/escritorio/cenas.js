/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Escritório (Advocacia e Contabilidade) */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    balanca: 'Balança da justiça 3D',
    martelo: 'Martelo jurídico 3D',
    documento: 'Contrato & parecer 3D',
    grafico: 'Gestão contábil 3D',
    maleta: 'Pasta executiva 3D',
    escudo: 'Proteção jurídica 3D',
    caneta: 'Assinatura & tinteiro 3D',
    coluna: 'Tradição & direito 3D',
    relogio: 'Prazo & pontualidade 3D',
    selo: 'Selo de confiança 3D'
  };

  const soltosEsc = () => K.soltosPadrao(K.estrela('var(--d)'), K.estrela('#fff'), K.bolinha('var(--p)'), K.estrela('var(--d)'));
  const defs = `
    <linearGradient id="es-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#c9a255"/><stop offset="100%" stop-color="#78561b"/></linearGradient>
    <linearGradient id="es-mar" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="55%" stop-color="#1e293b"/><stop offset="100%" stop-color="#0b1220"/></linearGradient>
    <linearGradient id="es-couro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#92400e"/><stop offset="100%" stop-color="#451a03"/></linearGradient>`;

  window.CENAS = {
    balanca() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<rect x="188" y="84" width="24" height="226" rx="12" fill="url(#es-ouro)"/>
            <rect x="116" y="302" width="168" height="30" rx="14" fill="url(#es-ouro)"/>
            <rect x="84" y="108" width="232" height="18" rx="9" fill="url(#es-ouro)"/>
            <circle cx="200" cy="84" r="20" fill="url(#es-ouro)"/>`) +
          C(14, .4, `<path d="M108 124l-32 82h64zM292 124l-32 82h64z" fill="none" stroke="#fef08a" stroke-width="5"/>
            <path d="M64 206h88a44 34 0 0 1-88 0zM248 206h88a44 34 0 0 1-88 0z" fill="url(#es-ouro)"/>`), defs),
        soltos: soltosEsc()
      };
    },
    martelo() {
      return {
        principal: S(SM(156, 15, 368) +
          C(6, 0, `<rect x="92" y="296" width="216" height="36" rx="16" fill="url(#es-mar)" stroke="url(#es-ouro)" stroke-width="5"/>`) +
          C(14, .4, `<g transform="rotate(-32 200 184)">
            <rect x="184" y="176" width="32" height="156" rx="16" fill="url(#es-couro)"/>
            <rect x="108" y="106" width="184" height="82" rx="22" fill="url(#es-couro)" stroke="url(#es-ouro)" stroke-width="5"/>
            <rect x="122" y="106" width="20" height="82" fill="url(#es-ouro)"/>
            <rect x="258" y="106" width="20" height="82" fill="url(#es-ouro)"/>
          </g>`), defs),
        soltos: soltosEsc()
      };
    },
    documento() {
      return {
        principal: S(SM(140, 15, 368) +
          C(6, 0, `<rect x="92" y="62" width="216" height="278" rx="24" fill="#f8fafc" stroke="url(#es-ouro)" stroke-width="6"/>
            <rect x="126" y="108" width="148" height="18" rx="9" fill="#1e293b"/>
            <rect x="126" y="146" width="128" height="12" rx="6" fill="#94a3b8"/>
            <rect x="126" y="174" width="142" height="12" rx="6" fill="#94a3b8"/>
            <rect x="126" y="202" width="104" height="12" rx="6" fill="#cbd5e1"/>`) +
          C(15, .45, `<circle cx="252" cy="276" r="42" fill="url(#es-ouro)" stroke="#fff" stroke-width="5"/>
            <path d="M234 276l12 12 24-26" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>`), defs),
        soltos: soltosEsc()
      };
    },
    grafico() {
      return {
        principal: S(SM(160, 15, 368) +
          C(6, 0, `<rect x="64" y="76" width="272" height="248" rx="28" fill="url(#es-mar)" stroke="url(#es-ouro)" stroke-width="5"/>`) +
          C(13, .35, `<rect x="104" y="218" width="38" height="72" rx="10" fill="#64748b"/>
            <rect x="162" y="178" width="38" height="112" rx="10" fill="#38bdf8"/>
            <rect x="220" y="138" width="38" height="152" rx="10" fill="url(#es-ouro)"/>
            <rect x="276" y="106" width="38" height="184" rx="10" fill="#22c55e"/>`) +
          C(19, .65, `<path d="M98 186l66-46 58 14 78-68" fill="none" stroke="#fef08a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosEsc()
      };
    },
    maleta() {
      return {
        principal: S(SM(164, 15, 368) +
          C(6, 0, `<path d="M150 124v-28c0-16 14-26 30-26h40c16 0 30 10 30 26v28" fill="none" stroke="url(#es-ouro)" stroke-width="18" stroke-linecap="round"/>
            <rect x="64" y="118" width="272" height="206" rx="30" fill="url(#es-couro)" stroke="url(#es-ouro)" stroke-width="5"/>`) +
          C(14, .4, `<path d="M64 196h272" stroke="url(#es-ouro)" stroke-width="8"/>
            <rect x="172" y="176" width="56" height="44" rx="12" fill="url(#es-ouro)"/>`), defs),
        soltos: soltosEsc()
      };
    },
    escudo() {
      return {
        principal: S(SM(140, 15, 368) +
          C(6, 0, `<path d="M200 48l122 44v106c0 82-52 136-122 162C130 334 78 280 78 198V92z" fill="url(#es-mar)" stroke="url(#es-ouro)" stroke-width="10"/>`) +
          C(15, .45, `<path d="M148 202l36 36 74-78" fill="none" stroke="url(#es-ouro)" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosEsc()
      };
    },
    caneta() {
      return {
        principal: S(SM(154, 15, 368) +
          C(8, .2, `<g transform="rotate(36 200 198)">
            <rect x="176" y="54" width="48" height="196" rx="22" fill="url(#es-mar)" stroke="url(#es-ouro)" stroke-width="4"/>
            <rect x="176" y="198" width="48" height="22" fill="url(#es-ouro)"/>
            <path d="M178 250l22 86 22-86z" fill="url(#es-ouro)"/>
            <circle cx="200" cy="296" r="6" fill="#0f172a"/>
          </g>`), defs),
        soltos: soltosEsc()
      };
    },
    coluna() {
      return {
        principal: S(SM(150, 15, 368) +
          C(6, 0, `<rect x="86" y="76" width="228" height="36" rx="12" fill="url(#es-ouro)"/>
            <rect x="116" y="112" width="168" height="184" fill="#e2e8f0"/>
            <path d="M148 124v160M182 124v160M218 124v160M252 124v160" stroke="#94a3b8" stroke-width="12" stroke-linecap="round"/>
            <rect x="86" y="294" width="228" height="36" rx="12" fill="url(#es-ouro)"/>`), defs),
        soltos: soltosEsc()
      };
    },
    relogio() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<circle cx="200" cy="198" r="126" fill="url(#es-mar)" stroke="url(#es-ouro)" stroke-width="12"/>`) +
          C(15, .45, `<path d="M200 124v78l52 32" fill="none" stroke="url(#es-ouro)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="200" cy="198" r="16" fill="#fff"/>`), defs),
        soltos: soltosEsc()
      };
    },
    selo() {
      return {
        principal: S(SM(140, 15, 368) +
          C(6, 0, `<circle cx="200" cy="198" r="118" fill="url(#es-ouro)" stroke="#fef9c3" stroke-width="6"/>
            <circle cx="200" cy="198" r="92" fill="url(#es-mar)"/>`) +
          C(15, .45, `<path d="M200 132l18 36 40 6-29 28 7 40-36-19-36 19 7-40-29-28 40-6z" fill="url(#es-ouro)"/>`), defs),
        soltos: soltosEsc()
      };
    }
  };
})();
