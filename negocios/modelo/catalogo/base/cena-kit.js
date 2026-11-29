/* Auxiliares compartilhados para as cenas 3D em SVG de cada ramo.
   Mantém cada arquivo cenas.js leve, com gradientes 3D de estúdio, reflexos especulares e movimento 3D (camadas que seguem o mouse/dedo). */
window.CenaKit = (() => {
  'use strict';
  const DEFS_STUDIO = `
    <linearGradient id="ck-aco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient>
    <linearGradient id="ck-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="48%" stop-color="#eab308"/><stop offset="100%" stop-color="#854d0e"/></linearGradient>
    <linearGradient id="ck-esc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="55%" stop-color="#1e293b"/><stop offset="100%" stop-color="#090d16"/></linearGradient>
    <linearGradient id="ck-branco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="65%" stop-color="#f1f5f9"/><stop offset="100%" stop-color="#cbd5e1"/></linearGradient>
    <linearGradient id="ck-vidro" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ffffff" stop-opacity=".52"/><stop offset="38%" stop-color="#ffffff" stop-opacity=".08"/><stop offset="100%" stop-color="#000000" stop-opacity=".18"/></linearGradient>
    <linearGradient id="ck-mad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5d0a9"/><stop offset="50%" stop-color="#c27c3d"/><stop offset="100%" stop-color="#6b3a16"/></linearGradient>
    <linearGradient id="ck-ver" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fb7185"/><stop offset="50%" stop-color="#dc2626"/><stop offset="100%" stop-color="#7f1d1d"/></linearGradient>
    <linearGradient id="ck-vd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#86efac"/><stop offset="50%" stop-color="#22c55e"/><stop offset="100%" stop-color="#14532d"/></linearGradient>
    <linearGradient id="ck-az" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="50%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0c4a6e"/></linearGradient>
    <linearGradient id="ck-rosa" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f9a8d4"/><stop offset="50%" stop-color="#db2777"/><stop offset="100%" stop-color="#831843"/></linearGradient>
    <linearGradient id="ck-roxo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c084fc"/><stop offset="50%" stop-color="#7e22ce"/><stop offset="100%" stop-color="#3b0764"/></linearGradient>
    <linearGradient id="ck-choco" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9a5b32"/><stop offset="50%" stop-color="#5c2d14"/><stop offset="100%" stop-color="#291006"/></linearGradient>
    <linearGradient id="ck-pao" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde68a"/><stop offset="52%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/></linearGradient>
    <radialGradient id="ck-sombra-chao" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#000" stop-opacity=".42"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>`;

  const camada = (z, atraso, conteudo) => `<g class="camada" style="--z:${z}"><g class="respira" style="--atraso:${atraso}s">${conteudo}</g></g>`;
  const svg3d = (corpo, defs = '') => `<svg viewBox="0 0 400 400" class="cena-lanche" aria-hidden="true"><defs>${DEFS_STUDIO}${defs}</defs>${corpo}</svg>`;
  const sombra = (rx = 152, ry = 18, cy = 368) => `<ellipse cx="200" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#ck-sombra-chao)"/>`;
  const vapor = (xs = [156, 200, 244], y = 112) => `<path d="${xs.map((x, i) => `M${x} ${y + (i % 2 ? -10 : 0)}c-10-18 12-30 2-48`).join('')}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".4" fill="none"/>`;
  const brilho = (x, y, s = 1, cor = 'var(--d)') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-18l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" style="fill:${cor}"/>`;

  const estrela = (cor = 'var(--d)') => `<svg viewBox="0 0 40 40"><path d="M20 2l4.5 13.5L38 20l-13.5 4.5L20 38l-4.5-13.5L2 20l13.5-4.5z" style="fill:${cor}"/><circle cx="20" cy="20" r="3.5" fill="#fff" opacity=".75"/></svg>`;
  const coracao = (cor = 'var(--p)') => `<svg viewBox="0 0 50 50"><path d="M25 42S7 31 7 18a9.5 9.5 0 0 1 18-4 9.5 9.5 0 0 1 18 4c0 13-18 24-18 24z" style="fill:${cor}"/><ellipse cx="16" cy="18" rx="3.5" ry="5.5" transform="rotate(-24 16 18)" fill="#fff" opacity=".45"/></svg>`;
  const folha = (cor = '#4aa146') => `<svg viewBox="0 0 60 40"><path d="M2 20C14 2 40 0 58 14 46 34 20 38 2 20z" fill="${cor}"/><path d="M6 20q24-4 48-8" stroke="#1e4d1b" stroke-width="2.2" fill="none"/><path d="M16 14q16-4 30-2" stroke="#bbf7d0" stroke-width="2" fill="none" opacity=".55"/></svg>`;
  const gelo = () => `<svg viewBox="0 0 50 50"><rect x="6" y="6" width="38" height="38" rx="10" fill="#bae6fd" opacity=".9" stroke="#e0f2fe" stroke-width="2.5"/><path d="M14 14h14M14 21h8" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`;
  const morango = () => `<svg viewBox="0 0 50 56"><path d="M25 12c12 0 19 12 16 26S29 52 25 52 12 50 9 38s4-26 16-26z" fill="#e11d48"/><ellipse cx="17" cy="24" rx="4" ry="8" transform="rotate(14 17 24)" fill="#fda4af" opacity=".45"/><path d="M14 14l11-11 11 11-7 3-4-5-4 5z" fill="#22c55e"/><circle cx="20" cy="28" r="1.6" fill="#fef08a"/><circle cx="30" cy="32" r="1.6" fill="#fef08a"/><circle cx="24" cy="42" r="1.5" fill="#fef08a"/></svg>`;
  const tomate = () => `<svg viewBox="0 0 50 50"><circle cx="25" cy="26" r="19" fill="#dc2626"/><ellipse cx="18" cy="19" rx="5" ry="3.5" transform="rotate(-24 18 19)" fill="#fecaca" opacity=".75"/><path d="M20 9l5-5 5 5" stroke="#22c55e" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>`;
  const limao = () => `<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="#65a30d"/><circle cx="25" cy="25" r="15" fill="#ecfccb"/><path d="M25 10v30M10 25h30M14 14l22 22M36 14L14 36" stroke="#84cc16" stroke-width="2"/></svg>`;
  const grao = () => `<svg viewBox="0 0 40 50"><ellipse cx="20" cy="25" rx="14" ry="20" transform="rotate(-18 20 25)" fill="#5b2e14"/><ellipse cx="14" cy="19" rx="3.5" ry="7" transform="rotate(-18 14 19)" fill="#a16207" opacity=".45"/><path d="M16 9c4 12 4 20 8 32" stroke="#260f04" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
  const patinha = (cor = 'var(--d)') => `<svg viewBox="0 0 50 50"><g style="fill:${cor}"><circle cx="16" cy="16" r="5"/><circle cx="34" cy="16" r="5"/><circle cx="10" cy="26" r="4.5"/><circle cx="40" cy="26" r="4.5"/><path d="M25 23c-8 0-13 6-13 12 0 5 4 7 7 7 3 0 4-1 6-1s3 1 6 1c3 0 7-2 7-7 0-6-5-12-13-12z"/></g></svg>`;
  const raio = (cor = 'var(--d)') => `<svg viewBox="0 0 50 50"><path d="M28 6L12 28h12l-4 16 18-22H26z" style="fill:${cor}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  const etiqueta = (cor = 'var(--d)') => `<svg viewBox="0 0 50 50"><path d="M8 22L24 6h18v18L26 40z" style="fill:${cor}"/><circle cx="34" cy="14" r="3.5" fill="#fff"/></svg>`;
  const bolinha = (cor = 'var(--p)') => `<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="18" style="fill:${cor}"/><ellipse cx="19" cy="18" rx="5" ry="3.5" transform="rotate(-24 19 18)" fill="#fff" opacity=".48"/></svg>`;
  const soltosPadrao = (a, b, c, d) => [
    { x: 6, y: 18, t: 46, p: 1.5, s: a },
    { x: 86, y: 12, t: 46, p: -1.3, s: b },
    { x: 88, y: 74, t: 44, p: 1.6, s: c },
    { x: 4, y: 76, t: 42, p: -1.4, s: d || estrela() }
  ];
  return { camada, svg3d, sombra, vapor, brilho, estrela, coracao, folha, gelo, morango, tomate, limao, grao, patinha, raio, etiqueta, bolinha, soltosPadrao };
})();
