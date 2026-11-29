/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Oficina Mecânica e Estética */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    chave: 'Chave & revisão 3D',
    engrenagem: 'Motor & câmbio 3D',
    carro: 'Veículo & diagnóstico 3D',
    roda: 'Rodas & alinhamento 3D',
    pistao: 'Performance & motor 3D',
    polimento: 'Polimento & vitrificação 3D',
    scanner: 'Scanner automotivo 3D',
    oleo: 'Troca de óleo 3D',
    bateria: 'Elétrica & bateria 3D',
    velocimetro: 'Revisão completa 3D'
  };

  const porcaMini = () => `<svg viewBox="0 0 50 50"><polygon points="25,5 43,15 43,35 25,45 7,35 7,15" fill="#94a3b8"/><circle cx="25" cy="25" r="8" fill="#151821"/></svg>`;
  const soltosOf = () => K.soltosPadrao(porcaMini(), K.raio('var(--d)'), K.estrela('#fff'), K.bolinha('var(--p)'));

  const defs = `
    <linearGradient id="of-ver" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fb923c"/><stop offset="45%" stop-color="#d94b2b"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>
    <linearGradient id="of-aco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="50%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient>
    <linearGradient id="of-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></linearGradient>
    <linearGradient id="of-pneu" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>`;

  window.CENAS = {
    chave() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<circle cx="234" cy="210" r="88" fill="none" stroke="url(#of-ver)" stroke-width="26" stroke-dasharray="28 18"/>
            <circle cx="234" cy="210" r="62" fill="#1e293b" stroke="url(#of-aco)" stroke-width="6"/>
            <circle cx="234" cy="210" r="24" fill="#0f172a"/>`) +
          C(14, .4, `<g transform="rotate(-40 184 196)">
            <rect x="64" y="176" width="212" height="36" rx="18" fill="url(#of-aco)" stroke="#64748b" stroke-width="2"/>
            <path d="M254 146c26-14 60 2 66 32l-30 8v16l30 8c-6 30-40 46-66 32z" fill="url(#of-aco)" stroke="#64748b" stroke-width="2"/>
            <circle cx="88" cy="194" r="14" fill="url(#of-ver)"/>
          </g>`), defs),
        soltos: soltosOf()
      };
    },
    engrenagem() {
      return {
        principal: S(SM(150, 15, 368) +
          C(7, 0, `<circle cx="176" cy="216" r="96" fill="none" stroke="url(#of-aco)" stroke-width="32" stroke-dasharray="32 18"/>
            <circle cx="176" cy="216" r="72" fill="#1e293b"/>
            <circle cx="176" cy="216" r="32" fill="url(#of-ver)"/>`) +
          C(14, .4, `<circle cx="282" cy="128" r="56" fill="none" stroke="url(#of-ouro)" stroke-width="22" stroke-dasharray="22 14"/>
            <circle cx="282" cy="128" r="38" fill="#0f172a"/>
            <circle cx="282" cy="128" r="16" fill="url(#of-aco)"/>`), defs),
        soltos: soltosOf()
      };
    },
    carro() {
      return {
        principal: S(SM(172, 16, 366) +
          C(6, 0, `<path d="M46 244l28-64c12-26 36-44 68-44h116c32 0 56 18 68 44l28 64v48H46z" fill="url(#of-ver)"/>
            <path d="M104 188l22-38h148l22 38z" fill="#0f172a"/>
            <path d="M118 182l16-26h66v26z" fill="#38bdf8" opacity=".45"/>`) +
          C(13, .35, `<rect x="40" y="246" width="320" height="44" rx="18" fill="#1e293b"/>
            <rect x="64" y="256" width="52" height="18" rx="9" fill="#fef08a"/>
            <rect x="284" y="256" width="52" height="18" rx="9" fill="#fef08a"/>
            <rect x="148" y="258" width="104" height="16" rx="8" fill="#0f172a"/>`) +
          C(18, .65, `<circle cx="116" cy="296" r="36" fill="url(#of-pneu)" stroke="#94a3b8" stroke-width="6"/>
            <circle cx="116" cy="296" r="16" fill="url(#of-aco)"/>
            <circle cx="284" cy="296" r="36" fill="url(#of-pneu)" stroke="#94a3b8" stroke-width="6"/>
            <circle cx="284" cy="296" r="16" fill="url(#of-aco)"/>`), defs),
        soltos: soltosOf()
      };
    },
    roda() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<circle cx="200" cy="198" r="134" fill="url(#of-pneu)" stroke="#475569" stroke-width="8"/>
            <circle cx="200" cy="198" r="96" fill="url(#of-aco)"/>
            <circle cx="200" cy="198" r="80" fill="#1e293b"/>`) +
          C(14, .4, `<path d="M200 118v160M120 198h160M144 142l112 112M256 142L144 254" stroke="url(#of-aco)" stroke-width="16" stroke-linecap="round"/>
            <circle cx="200" cy="198" r="28" fill="url(#of-ver)" stroke="#fff" stroke-width="4"/>`) +
          C(19, .7, `<path d="M266 150c14 14 22 32 22 48s-8 34-22 48" fill="none" stroke="#ef4444" stroke-width="18" stroke-linecap="round"/>`), defs),
        soltos: soltosOf()
      };
    },
    pistao() {
      return {
        principal: S(SM(132, 15, 368) +
          C(6, 0, `<rect x="180" y="182" width="40" height="148" rx="16" fill="url(#of-aco)"/>
            <circle cx="200" cy="316" r="34" fill="#1e293b" stroke="url(#of-ver)" stroke-width="10"/>`) +
          C(14, .4, `<rect x="114" y="82" width="172" height="122" rx="22" fill="url(#of-aco)" stroke="#64748b" stroke-width="4"/>
            <rect x="114" y="108" width="172" height="12" fill="url(#of-ver)"/>
            <rect x="114" y="132" width="172" height="12" fill="url(#of-ouro)"/>
            <circle cx="200" cy="176" r="18" fill="#1e293b"/>`), defs),
        soltos: soltosOf()
      };
    },
    polimento() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<circle cx="200" cy="216" r="112" fill="url(#of-ver)"/>
            <circle cx="200" cy="216" r="88" fill="url(#of-ouro)"/>
            <circle cx="200" cy="216" r="46" fill="#1e293b"/>`) +
          C(14, .4, `<path d="M274 86l10 26 26 10-26 10-10 26-10-26-26-10 26-10z" fill="#ffffff"/>
            <path d="M110 108l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#fef08a"/>`), defs),
        soltos: soltosOf()
      };
    },
    scanner() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<rect x="108" y="64" width="184" height="278" rx="30" fill="#1e293b" stroke="url(#of-ver)" stroke-width="6"/>
            <rect x="128" y="88" width="144" height="124" rx="14" fill="#0f172a"/>`) +
          C(14, .4, `<path d="M142 162h24l14-36 18 54 16-32 14 14h28" fill="none" stroke="#22c55e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="164" cy="264" r="18" fill="url(#of-ver)"/>
            <circle cx="236" cy="264" r="18" fill="url(#of-ouro)"/>`), defs),
        soltos: soltosOf()
      };
    },
    oleo() {
      return {
        principal: S(SM(138, 15, 368) +
          C(6, 0, `<path d="M112 132h136l40 40v168H112z" rx="22" fill="url(#of-ouro)" stroke="#92400e" stroke-width="4"/>
            <rect x="148" y="84" width="56" height="48" rx="10" fill="url(#of-ver)"/>`) +
          C(14, .4, `<path d="M200 184s-36 44-36 68a36 36 0 0 0 72 0c0-24-36-68-36-68z" fill="#1e293b"/>
            <path d="M186 254a14 14 0 0 0 12 14" stroke="#fef08a" stroke-width="5" stroke-linecap="round" fill="none"/>`), defs),
        soltos: soltosOf()
      };
    },
    bateria() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<rect x="74" y="132" width="252" height="196" rx="26" fill="#1e293b" stroke="#475569" stroke-width="5"/>
            <rect x="112" y="96" width="44" height="36" rx="8" fill="url(#of-ver)"/>
            <rect x="244" y="96" width="44" height="36" rx="8" fill="url(#of-aco)"/>`) +
          C(14, .4, `<path d="M214 166l-44 62h32l-12 58 48-66h-32z" fill="url(#of-ouro)"/>`), defs),
        soltos: soltosOf()
      };
    },
    velocimetro() {
      return {
        principal: S(SM(156, 15, 368) +
          C(6, 0, `<circle cx="200" cy="212" r="126" fill="#0f172a" stroke="url(#of-aco)" stroke-width="10"/>
            <path d="M108 262a106 106 0 1 1 184 0" fill="none" stroke="#334155" stroke-width="18" stroke-linecap="round"/>
            <path d="M108 262a106 106 0 0 1 136-146" fill="none" stroke="url(#of-ver)" stroke-width="18" stroke-linecap="round"/>`) +
          C(15, .45, `<path d="M200 212l62-56" stroke="url(#of-ouro)" stroke-width="12" stroke-linecap="round"/>
            <circle cx="200" cy="212" r="20" fill="url(#of-aco)"/>`), defs),
        soltos: soltosOf()
      };
    }
  };
})();
