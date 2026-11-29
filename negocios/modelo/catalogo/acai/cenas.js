/* 10 animações 3D exclusivas (com gradientes 3D e reflexos) · Açaí e sorvetes */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra, BR = K.brilho;
  const bananaSolta = `<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="19" fill="#fde68a" stroke="#eab308" stroke-width="2"/><circle cx="25" cy="25" r="13" fill="#fef3c7"/><circle cx="21" cy="21" r="2" fill="#a16207"/><circle cx="29" cy="23" r="2" fill="#a16207"/><circle cx="25" cy="29" r="2" fill="#a16207"/></svg>`;
  const soltosAcai = () => K.soltosPadrao(K.morango(), bananaSolta, K.folha('#22c55e'), K.estrela());
  const defs = `
    <linearGradient id="ac-roxo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9333ea"/><stop offset="48%" stop-color="#581c87"/><stop offset="100%" stop-color="#2e1065"/></linearGradient>
    <linearGradient id="ac-rosa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fbcfe8"/><stop offset="50%" stop-color="#f472b6"/><stop offset="100%" stop-color="#be185d"/></linearGradient>
    <linearGradient id="ac-creme" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#fde68a"/></linearGradient>
    <linearGradient id="ac-cone" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde68a"/><stop offset="50%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/></linearGradient>`;

  window.CENAS = {
    acai() {
      return {
        principal: S(SM(132, 16, 368) +
          C(5, 0, `<path d="M114 146h172l-26 198q-4 18-24 18h-72q-20 0-24-18z" fill="url(#ac-roxo)" stroke="#a855f7" stroke-width="3"/>
            <path d="M126 196q74 22 148 0l-6 46q-68 18-136 0z" fill="url(#ac-creme)"/>
            <path d="M134 268q66 18 132 0l-5 36q-62 16-122 0z" fill="url(#ac-rosa)"/>
            <path d="M114 146h172l-26 198q-4 18-24 18h-72q-20 0-24-18z" fill="url(#ck-vidro)"/>
            <rect x="134" y="164" width="14" height="162" rx="7" fill="#fff" opacity=".32"/>`) +
          C(11, .35, `<ellipse cx="200" cy="144" rx="94" ry="26" fill="url(#ac-roxo)" stroke="#c084fc" stroke-width="3"/>
            <path d="M122 142c16-48 56-68 78-68s62 20 78 68z" fill="url(#ac-roxo)"/>
            <path d="M150 112c22-24 60-24 88 0" fill="none" stroke="#c084fc" stroke-width="8" stroke-linecap="round" opacity=".55"/>`) +
          C(17, .65, `<circle cx="154" cy="126" r="22" fill="url(#ac-creme)" stroke="#eab308" stroke-width="2"/><circle cx="246" cy="126" r="22" fill="url(#ac-creme)" stroke="#eab308" stroke-width="2"/>
            <path d="M200 72c18 0 28 18 22 38s-16 22-22 22-16-2-22-22 4-38 22-38z" fill="url(#ck-ver)"/>
            <path d="M188 76l12-14 12 14-8 4-4-6-4 6z" fill="#22c55e"/>
            <rect x="242" y="40" width="18" height="114" rx="9" transform="rotate(14 250 96)" style="fill:var(--d)" stroke="#fff" stroke-width="2"/>${BR(112, 86, .8)}`), defs),
        soltos: soltosAcai()
      };
    },
    sorvete() {
      return {
        principal: S(SM(104, 15, 368) +
          C(6, 0, `<path d="M138 194h124l-56 158q-6 14-12 0z" fill="url(#ac-cone)" stroke="#92400e" stroke-width="3"/>
            <path d="M156 218l56 56M172 268l40 40M244 218l-56 56" stroke="#78350f" stroke-width="4" opacity=".4"/>`) +
          C(12, .35, `<circle cx="164" cy="166" r="54" fill="url(#ac-rosa)"/><ellipse cx="148" cy="148" rx="14" ry="8" transform="rotate(-24 148 148)" fill="#fff" opacity=".45"/>
            <circle cx="236" cy="166" r="54" fill="url(#ac-creme)"/><ellipse cx="222" cy="148" rx="14" ry="8" transform="rotate(-24 222 148)" fill="#fff" opacity=".65"/>`) +
          C(17, .65, `<circle cx="200" cy="116" r="54" fill="url(#ac-roxo)"/><ellipse cx="182" cy="96" rx="16" ry="9" transform="rotate(-24 182 96)" fill="#e9d5ff" opacity=".45"/>
            <circle cx="200" cy="64" r="18" fill="url(#ck-ver)"/><circle cx="195" cy="59" r="5" fill="#fff" opacity=".65"/>`), defs),
        soltos: soltosAcai()
      };
    },
    tigela() {
      return {
        principal: S(SM(164, 16, 364) +
          C(6, 0, `<path d="M54 202h292c-12 96-66 142-146 142S66 298 54 202z" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>
            <path d="M78 242h244" stroke="var(--p)" stroke-width="10" opacity=".25"/>
            <ellipse cx="200" cy="202" rx="146" ry="38" fill="url(#ac-roxo)" stroke="#c084fc" stroke-width="4"/>`) +
          C(13, .4, `<g fill="url(#ac-creme)"><circle cx="132" cy="196" r="24"/><circle cx="166" cy="186" r="24"/><circle cx="200" cy="182" r="24"/></g>
            <g fill="url(#ck-ver)"><circle cx="242" cy="188" r="20"/><circle cx="272" cy="198" r="18"/></g>
            <circle cx="204" cy="212" r="14" fill="#22c55e"/><circle cx="164" cy="214" r="12" fill="url(#ck-choco)"/>`), defs),
        soltos: soltosAcai()
      };
    },
    barca() {
      return {
        principal: S(SM(176, 15, 360) +
          C(6, 0, `<path d="M26 226c52-30 296-30 348 0l-42 84c-48 26-216 26-264 0z" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>
            <ellipse cx="200" cy="228" rx="154" ry="34" fill="url(#ac-roxo)"/>`) +
          C(13, .4, `<circle cx="114" cy="222" r="24" fill="url(#ac-creme)"/><circle cx="158" cy="214" r="24" fill="url(#ac-rosa)"/>
            <circle cx="204" cy="212" r="24" fill="url(#ck-ver)"/><circle cx="248" cy="216" r="24" fill="#22c55e"/>
            <circle cx="290" cy="224" r="22" fill="url(#ck-ouro)"/>`), defs),
        soltos: soltosAcai()
      };
    },
    sundae() {
      return {
        principal: S(SM(122, 15, 368) +
          C(6, 0, `<path d="M128 164h144l-28 122h-88z" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>
            <path d="M128 164h144l-28 122h-88z" fill="url(#ck-vidro)"/>
            <rect x="184" y="284" width="32" height="46" rx="10" fill="url(#ck-aco)"/><ellipse cx="200" cy="336" rx="68" ry="18" fill="url(#ck-aco)"/>`) +
          C(13, .4, `<path d="M122 170c16-54 54-78 78-78s62 24 78 78z" fill="url(#ac-creme)"/>
            <path d="M138 148c16 14 26 28 36 28s14-18 26-18 16 24 28 24 18-16 32-24c-12-34-36-54-60-54s-48 16-62 44z" fill="url(#ck-choco)"/>
            <circle cx="200" cy="76" r="20" fill="url(#ck-ver)"/><circle cx="194" cy="70" r="6" fill="#fff" opacity=".65"/>`), defs),
        soltos: soltosAcai()
      };
    },
    picole() {
      return {
        principal: S(SM(104, 15, 368) +
          C(5, 0, `<rect x="182" y="246" width="36" height="106" rx="18" fill="url(#ck-mad)"/>`) +
          C(12, .35, `<rect x="122" y="64" width="156" height="206" rx="78" fill="url(#ac-roxo)" stroke="#c084fc" stroke-width="3"/>
            <path d="M122 142c36-20 120-20 156 0v32c-36-18-120-18-156 0z" fill="url(#ac-creme)"/>
            <rect x="148" y="96" width="18" height="132" rx="9" fill="#fff" opacity=".32"/>`) +
          C(17, .65, `<path d="M234 94c14-14 34-12 42 4l-26 30z" fill="url(#ck-choco)"/>${BR(112, 92, .8)}`), defs),
        soltos: soltosAcai()
      };
    },
    shake() {
      return {
        principal: S(SM(122, 15, 368) +
          C(5, 0, `<rect x="234" y="34" width="18" height="134" rx="9" transform="rotate(14 242 98)" style="fill:var(--d)"/>
            <path d="M118 152h164l-24 196q-4 14-18 14h-80q-14 0-18-14z" fill="url(#ac-rosa)" stroke="#fbcfe8" stroke-width="3"/>
            <path d="M126 218q74 22 148 0l-6 46q-68 18-136 0z" fill="url(#ac-creme)" opacity=".8"/>
            <path d="M118 152h164l-24 196q-4 14-18 14h-80q-14 0-18-14z" fill="url(#ck-vidro)"/>`) +
          C(14, .45, `<path d="M114 156c18-56 54-78 86-78s68 22 86 78z" fill="url(#ck-branco)"/>
            <circle cx="200" cy="70" r="18" fill="url(#ck-ver)"/><circle cx="195" cy="65" r="5" fill="#fff" opacity=".7"/>`), defs),
        soltos: soltosAcai()
      };
    },
    casadinho() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<path d="M116 146h84v216h-60q-18 0-20-16z" fill="url(#ac-roxo)"/>
            <path d="M200 146h84l-4 200q-2 16-20 16h-60z" fill="url(#ac-creme)"/>
            <path d="M116 146h168l-24 200q-2 16-20 16h-80q-18 0-20-16z" fill="url(#ck-vidro)" stroke="#e9d5ff" stroke-width="3"/>`) +
          C(14, .45, `<ellipse cx="164" cy="144" rx="54" ry="30" fill="url(#ac-roxo)"/><ellipse cx="236" cy="144" rx="54" ry="30" fill="url(#ac-creme)"/>
            <circle cx="200" cy="124" r="20" fill="url(#ck-ver)"/>`), defs),
        soltos: soltosAcai()
      };
    },
    gelato() {
      return {
        principal: S(SM(154, 15, 366) +
          C(6, 0, `<path d="M78 188h244l-24 144q-6 22-28 22H130q-22 0-28-22z" fill="url(#ck-branco)" stroke="var(--p)" stroke-width="5"/>
            <rect x="64" y="168" width="272" height="32" rx="16" style="fill:var(--p)"/>
            <rect x="128" y="246" width="144" height="58" rx="16" fill="url(#ac-roxo)"/>`) +
          C(14, .45, `<circle cx="144" cy="152" r="46" fill="url(#ac-rosa)"/><circle cx="256" cy="152" r="46" fill="url(#ck-vd)"/>
            <circle cx="200" cy="128" r="50" fill="url(#ac-creme)"/><ellipse cx="186" cy="108" rx="14" ry="8" fill="#fff" opacity=".7"/>`), defs),
        soltos: soltosAcai()
      };
    },
    split() {
      return {
        principal: S(SM(172, 15, 360) +
          C(6, 0, `<path d="M36 248c64-24 264-24 328 0l-28 66c-52 24-220 24-272 0z" fill="url(#ck-branco)" stroke="#cbd5e1" stroke-width="4"/>
            <path d="M56 228c64-56 224-56 288 0" fill="none" stroke="url(#ck-ouro)" stroke-width="34" stroke-linecap="round"/>`) +
          C(14, .45, `<circle cx="132" cy="186" r="44" fill="url(#ac-creme)"/><circle cx="200" cy="176" r="46" fill="url(#ac-rosa)"/>
            <circle cx="268" cy="186" r="44" fill="url(#ck-choco)"/>
            <circle cx="200" cy="128" r="16" fill="url(#ck-ver)"/>`), defs),
        soltos: soltosAcai()
      };
    }
  };

  window.CENAS_NOMES = {
    acai: 'Copo de açaí montado',
    sorvete: 'Casquinha de sorvete',
    tigela: 'Tigela de açaí com frutas',
    barca: 'Barca de açaí completa',
    sundae: 'Taça sundae com calda',
    picole: 'Picolé artesanal recheado',
    shake: 'Milkshake com chantilly',
    casadinho: 'Açaí + cupuaçu casadinho',
    gelato: 'Pote de gelato artesanal',
    split: 'Banana split clássica'
  };
})();
