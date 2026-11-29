/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Autoescola e Cursos */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    volante: 'Volante direção 3D',
    carro: 'Categoria B carro 3D',
    moto: 'Categoria A moto 3D',
    semaforo: 'Legislação trânsito 3D',
    placa: 'Sinalização viária 3D',
    cnh: 'Primeira CNH 3D',
    cone: 'Baliza & prova prática 3D',
    capacete: 'Piloto seguro 3D',
    estrada: 'Direção defensiva 3D',
    trofeu: 'Aprovação Detran 3D'
  };

  const soltosAuto = () => K.soltosPadrao(K.estrela('var(--d)'), K.bolinha('var(--p)'), K.estrela('#fff'), K.bolinha('#22c55e'));
  const defs = `
    <linearGradient id="au-am" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
    <linearGradient id="au-az" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="50%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
    <linearGradient id="au-aco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#64748b"/></linearGradient>`;

  window.CENAS = {
    volante() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<circle cx="200" cy="198" r="126" fill="none" stroke="#1e293b" stroke-width="32"/>
            <circle cx="200" cy="198" r="126" fill="none" stroke="url(#au-am)" stroke-width="10" stroke-dasharray="120 680" stroke-linecap="round"/>`) +
          C(13, .35, `<path d="M88 188h224M200 202v108" stroke="url(#au-aco)" stroke-width="24" stroke-linecap="round"/>
            <circle cx="200" cy="198" r="42" fill="#0f172a" stroke="url(#au-am)" stroke-width="8"/>
            <circle cx="200" cy="198" r="14" fill="url(#au-am)"/>`), defs),
        soltos: soltosAuto()
      };
    },
    carro() {
      return {
        principal: S(SM(170, 16, 366) +
          C(6, 0, `<path d="M48 242l28-64c12-26 36-44 68-44h112c32 0 56 18 68 44l28 64v48H48z" fill="url(#au-am)"/>
            <rect x="148" y="96" width="104" height="36" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
            <text x="200" y="121" text-anchor="middle" fill="#0f172a" font-family="system-ui,sans-serif" font-weight="900" font-size="18">AUTOESCOLA</text>
            <path d="M104 188l22-38h148l22 38z" fill="#0f172a"/>`) +
          C(14, .4, `<rect x="40" y="246" width="320" height="44" rx="18" fill="#1e293b"/>
            <circle cx="116" cy="296" r="36" fill="#0f172a" stroke="url(#au-aco)" stroke-width="8"/>
            <circle cx="284" cy="296" r="36" fill="#0f172a" stroke="url(#au-aco)" stroke-width="8"/>`), defs),
        soltos: soltosAuto()
      };
    },
    moto() {
      return {
        principal: S(SM(164, 15, 368) +
          C(6, 0, `<circle cx="106" cy="264" r="54" fill="none" stroke="#1e293b" stroke-width="24"/><circle cx="106" cy="264" r="24" fill="url(#au-aco)"/>
            <circle cx="294" cy="264" r="54" fill="none" stroke="#1e293b" stroke-width="24"/><circle cx="294" cy="264" r="24" fill="url(#au-aco)"/>`) +
          C(14, .4, `<path d="M106 264l58-82h78l52 82M224 128l34 54M202 128h46" fill="none" stroke="url(#au-am)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="146" y="168" width="84" height="28" rx="14" fill="#0f172a"/>`), defs),
        soltos: soltosAuto()
      };
    },
    semaforo() {
      return {
        principal: S(SM(124, 15, 368) +
          C(6, 0, `<rect x="132" y="48" width="136" height="304" rx="34" fill="#1e293b" stroke="url(#au-aco)" stroke-width="6"/>`) +
          C(15, .45, `<circle cx="200" cy="116" r="32" fill="#ef4444"/>
            <circle cx="200" cy="200" r="32" fill="#facc15"/>
            <circle cx="200" cy="284" r="32" fill="#22c55e"/>`), defs),
        soltos: soltosAuto()
      };
    },
    placa() {
      return {
        principal: S(SM(146, 15, 368) +
          C(7, 0, `<rect x="96" y="96" width="208" height="208" rx="28" transform="rotate(45 200 200)" fill="url(#au-am)" stroke="#1e293b" stroke-width="10"/>`) +
          C(15, .45, `<path d="M200 132v136M162 172l38-42 38 42" fill="none" stroke="#0f172a" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`), defs),
        soltos: soltosAuto()
      };
    },
    cnh() {
      return {
        principal: S(SM(164, 15, 368) +
          C(6, 0, `<rect x="52" y="106" width="296" height="196" rx="26" fill="#ecfdf5" stroke="#16a34a" stroke-width="8"/>
            <rect x="52" y="106" width="296" height="48" rx="20" fill="#16a34a"/>
            <text x="200" y="138" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-weight="900" font-size="22">CNH DIGITAL</text>`) +
          C(14, .4, `<rect x="82" y="178" width="76" height="92" rx="14" fill="url(#au-az)"/>
            <circle cx="120" cy="212" r="18" fill="#fff"/><path d="M94 260c4-18 14-24 26-24s22 6 26 24z" fill="#fff"/>
            <rect x="180" y="186" width="136" height="16" rx="8" fill="#0f172a"/>
            <rect x="180" y="218" width="106" height="14" rx="7" fill="#64748b"/>
            <rect x="180" y="246" width="74" height="24" rx="8" fill="url(#au-am)"/>`), defs),
        soltos: soltosAuto()
      };
    },
    cone() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<rect x="76" y="302" width="248" height="36" rx="14" fill="#ea580c"/>
            <path d="M174 68h52l68 238H106z" fill="#f97316"/>`) +
          C(14, .4, `<path d="M150 154h100l12 38H138zM130 226h140l12 38H118z" fill="#ffffff"/>`), defs),
        soltos: soltosAuto()
      };
    },
    capacete() {
      return {
        principal: S(SM(150, 15, 368) +
          C(6, 0, `<path d="M78 236c0-82 54-142 126-142s124 58 124 134v36c0 24-20 42-44 42H122c-26 0-44-22-44-70z" fill="url(#au-am)"/>`) +
          C(15, .45, `<path d="M196 154h118c10 0 18 10 18 24v46c0 14-10 24-24 24H196c-22 0-38-18-38-46s16-48 38-48z" fill="#0f172a" stroke="url(#au-aco)" stroke-width="5"/>`), defs),
        soltos: soltosAuto()
      };
    },
    estrada() {
      return {
        principal: S(SM(164, 15, 368) +
          C(6, 0, `<path d="M148 74h104l92 264H56z" fill="#1e293b"/>`) +
          C(14, .4, `<path d="M200 94v36M200 162v44M200 242v58" stroke="url(#au-am)" stroke-width="16" stroke-linecap="round"/>`), defs),
        soltos: soltosAuto()
      };
    },
    trofeu() {
      return {
        principal: S(SM(134, 15, 368) +
          C(6, 0, `<path d="M116 102h-36c0 54 22 86 58 92M284 102h36c0 54-22 86-58 92" fill="none" stroke="url(#au-am)" stroke-width="18" stroke-linecap="round"/>
            <rect x="176" y="232" width="48" height="62" fill="url(#au-am)"/>
            <rect x="128" y="290" width="144" height="36" rx="14" fill="#1e293b"/>`) +
          C(14, .4, `<path d="M112 74h176v72c0 56-38 96-88 96s-88-40-88-96z" fill="url(#au-am)"/>
            <path d="M200 112l12 24 26 4-19 18 5 26-24-13-24 13 5-26-19-18 26-4z" fill="#fff"/>`), defs),
        soltos: soltosAuto()
      };
    }
  };
})();
