/* 10 animações 3D exclusivas (multicamada com paralaxe real) · Fotografia e Eventos */
(() => {
  'use strict';
  const K = window.CenaKit;
  const C = K.camada, S = K.svg3d, SM = K.sombra;

  window.CENAS_NOMES = {
    camera: 'Câmera profissional 3D',
    lente: 'Lente cristalina 3D',
    flash: 'Iluminação de estúdio 3D',
    polaroid: 'Álbum & ensaios 3D',
    claquete: 'Vídeo & filmagem 3D',
    aliancas: 'Casamentos 3D',
    tripe: 'Estúdio completo 3D',
    drone: 'Filmagem aérea 3D',
    quadro: 'Galeria & retratos 3D',
    estrela: 'Edição & cor 3D'
  };

  const soltosFoto = () => K.soltosPadrao(K.estrela('var(--d)'), K.estrela('#fff'), K.coracao('var(--p)'), K.bolinha('var(--d)'));
  const defs = `
    <linearGradient id="ft-corp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="50%" stop-color="#1e1b26"/><stop offset="100%" stop-color="#09070d"/></linearGradient>
    <radialGradient id="ft-vidro" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#f5d0fe"/><stop offset="40%" stop-color="#9333ea"/><stop offset="100%" stop-color="#1e1b4b"/></radialGradient>
    <linearGradient id="ft-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#eab308"/><stop offset="100%" stop-color="#92400e"/></linearGradient>
    <linearGradient id="ft-rosa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0abfc"/><stop offset="50%" stop-color="#a65c87"/><stop offset="100%" stop-color="#581c87"/></linearGradient>`;

  window.CENAS = {
    camera() {
      return {
        principal: S(SM(166, 16, 366) +
          C(6, 0, `<path d="M138 118l24-38h76l24 38z" fill="url(#ft-corp)"/>
            <rect x="52" y="114" width="296" height="204" rx="34" fill="url(#ft-corp)" stroke="#64748b" stroke-width="5"/>
            <rect x="86" y="92" width="44" height="24" rx="8" fill="url(#ft-rosa)"/>`) +
          C(14, .4, `<circle cx="200" cy="218" r="82" fill="#0f172a" stroke="url(#ft-ouro)" stroke-width="10"/>
            <circle cx="200" cy="218" r="58" fill="url(#ft-vidro)"/>
            <circle cx="182" cy="198" r="16" fill="#ffffff" opacity=".68"/>
            <circle cx="298" cy="154" r="14" fill="#ef4444"/>`) +
          C(19, .7, `<path d="M312 72l7 18 18 7-18 7-7 18-7-18-18-7 18-7z" fill="#fef08a"/>`), defs),
        soltos: soltosFoto()
      };
    },
    lente() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<circle cx="200" cy="198" r="134" fill="url(#ft-corp)" stroke="#64748b" stroke-width="8"/>
            <circle cx="200" cy="198" r="108" fill="none" stroke="url(#ft-ouro)" stroke-width="6"/>
            <circle cx="200" cy="198" r="92" fill="url(#ft-vidro)"/>`) +
          C(15, .45, `<circle cx="200" cy="198" r="46" fill="#09070d" opacity=".65"/>
            <ellipse cx="164" cy="156" rx="28" ry="16" transform="rotate(-32 164 156)" fill="#ffffff" opacity=".62"/>
            <circle cx="232" cy="232" r="12" fill="#f0abfc" opacity=".7"/>`), defs),
        soltos: soltosFoto()
      };
    },
    flash() {
      return {
        principal: S(SM(132, 15, 368) +
          C(6, 0, `<rect x="184" y="218" width="32" height="122" rx="14" fill="url(#ft-corp)"/>
            <rect x="108" y="84" width="184" height="142" rx="26" fill="url(#ft-corp)" stroke="url(#ft-ouro)" stroke-width="6"/>`) +
          C(15, .45, `<rect x="132" y="108" width="136" height="94" rx="16" fill="#fef9c3"/>
            <path d="M210 120l-28 38h20l-8 34 30-40h-20z" fill="#eab308"/>`), defs),
        soltos: soltosFoto()
      };
    },
    polaroid() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<g transform="rotate(-12 184 202)"><rect x="86" y="74" width="212" height="252" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="4"/><rect x="106" y="94" width="172" height="168" rx="10" fill="url(#ft-rosa)"/></g>`) +
          C(15, .45, `<g transform="rotate(8 214 206)"><rect x="106" y="86" width="212" height="252" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="4"/><rect x="126" y="106" width="172" height="168" rx="10" fill="url(#ft-vidro)"/><circle cx="256" cy="148" r="20" fill="#fef08a"/><path d="M126 244l56-58 46 42 30-28 40 44v30H126z" fill="#1e1b4b" opacity=".55"/></g>`), defs),
        soltos: soltosFoto()
      };
    },
    claquete() {
      return {
        principal: S(SM(160, 15, 368) +
          C(6, 0, `<rect x="64" y="156" width="272" height="174" rx="22" fill="url(#ft-corp)" stroke="#64748b" stroke-width="4"/>
            <rect x="96" y="206" width="208" height="14" rx="7" fill="#64748b"/>
            <rect x="96" y="246" width="144" height="14" rx="7" fill="#64748b"/>`) +
          C(15, .45, `<g transform="rotate(-14 70 150)"><rect x="64" y="106" width="272" height="48" rx="12" fill="#ffffff"/>
            <path d="M98 106l28 48M166 106l28 48M234 106l28 48M302 106l28 48" stroke="#0f172a" stroke-width="24"/></g>`), defs),
        soltos: soltosFoto()
      };
    },
    aliancas() {
      return {
        principal: S(SM(156, 15, 368) +
          C(7, 0, `<circle cx="152" cy="212" r="88" fill="none" stroke="url(#ft-ouro)" stroke-width="26"/>`) +
          C(15, .45, `<circle cx="248" cy="212" r="88" fill="none" stroke="url(#ft-ouro)" stroke-width="26"/>
            <polygon points="248,96 276,124 248,154 220,124" fill="#e0f2fe" stroke="#fff" stroke-width="3"/>`), defs),
        soltos: soltosFoto()
      };
    },
    tripe() {
      return {
        principal: S(SM(146, 15, 368) +
          C(6, 0, `<path d="M200 176l-86 164M200 176v164M200 176l86 164" stroke="#94a3b8" stroke-width="16" stroke-linecap="round"/>`) +
          C(15, .45, `<rect x="116" y="76" width="168" height="114" rx="26" fill="url(#ft-corp)" stroke="url(#ft-rosa)" stroke-width="6"/>
            <circle cx="200" cy="133" r="38" fill="url(#ft-vidro)" stroke="url(#ft-ouro)" stroke-width="6"/>`), defs),
        soltos: soltosFoto()
      };
    },
    drone() {
      return {
        principal: S(SM(164, 15, 368) +
          C(6, 0, `<path d="M96 146l208 112M304 146L96 258" stroke="#cbd5e1" stroke-width="16" stroke-linecap="round"/>
            <ellipse cx="96" cy="146" rx="48" ry="14" fill="url(#ft-rosa)"/>
            <ellipse cx="304" cy="146" rx="48" ry="14" fill="url(#ft-rosa)"/>
            <ellipse cx="96" cy="258" rx="48" ry="14" fill="url(#ft-rosa)"/>
            <ellipse cx="304" cy="258" rx="48" ry="14" fill="url(#ft-rosa)"/>`) +
          C(15, .45, `<rect x="148" y="164" width="104" height="76" rx="28" fill="url(#ft-corp)" stroke="url(#ft-ouro)" stroke-width="5"/>
            <circle cx="200" cy="202" r="22" fill="url(#ft-vidro)"/>`), defs),
        soltos: soltosFoto()
      };
    },
    quadro() {
      return {
        principal: S(SM(154, 15, 368) +
          C(6, 0, `<rect x="74" y="74" width="252" height="252" rx="22" fill="url(#ft-ouro)"/>
            <rect x="98" y="98" width="204" height="204" rx="12" fill="url(#ft-vidro)"/>`) +
          C(15, .45, `<circle cx="244" cy="148" r="24" fill="#fef08a"/>
            <path d="M98 264l68-72 52 46 34-34 50 60v38H98z" fill="#1e1b4b" opacity=".68"/>`), defs),
        soltos: soltosFoto()
      };
    },
    estrela() {
      return {
        principal: S(SM(140, 15, 368) +
          C(8, .2, `<path d="M200 46l42 98 106 10-80 70 24 104-92-54-92 54 24-104-80-70 106-10z" fill="url(#ft-ouro)" stroke="#fef9c3" stroke-width="5"/>`) +
          C(16, .55, `<circle cx="200" cy="198" r="34" fill="url(#ft-rosa)"/>`), defs),
        soltos: soltosFoto()
      };
    }
  };
})();
