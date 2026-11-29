/* Porta de entrada do app de modelos (versão publicada em studiomagalhaes.com.br)
   + Proteção das prévias de teste enviadas a clientes (?amostra=v2-...):
     - Faixa destacada amarelo-âmbar no topo ("PRÉVIA DE TESTE · Studio Magalhães", impossível confundir com o site oficial)
     - Validade automática de 5 dias (expiraEm no link)
     - Limite de 10 acessos (contagem global via Firestore REST + reserva local no aparelho; na mesma visita não queima acesso extra)
     - Botão direto para o WhatsApp do Studio Magalhães com mensagem pronta. */
(() => {
  'use strict';
  const rawAmostra = new URLSearchParams(location.search).get('amostra')
    || (location.hash.startsWith('#amostra=') ? location.hash.slice(9) : '');
  const ehRotaModelo = /\/(catalogo|servicos)\/[^/]+\/(index\.html|admin\.html)?$/i.test(location.pathname);
  const temAmostra = !!(rawAmostra || location.hash.startsWith('#amostra') || /[?&]amostra\b/.test(location.search));

  /* ---------- Proteção da prévia de teste (?amostra=...) ---------- */
  if (temAmostra && ehRotaModelo) {
    const decodificar = t => {
      try {
        const limpo = String(t || '').trim().split(/[\s&#]/)[0];
        let s = limpo.startsWith('v2-')
          ? limpo.slice(3).replace(/-1/g, '+').replace(/-2/g, '/')
          : limpo.replace(/-/g, '+').replace(/[_.]/g, '/');
        while (s.length % 4) s += '=';
        return JSON.parse(decodeURIComponent(escape(atob(s))));
      } catch { return null; }
    };
    const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    const am = decodificar(rawAmostra) || {};
    const idAmostra = /^[a-z0-9]{6,20}$/i.test(String(am.id || ''))
      ? String(am.id).toLowerCase()
      : ('am' + Math.abs(String(rawAmostra || 'demo').split('').reduce((h, c) => ((h << 5) - h + c.charCodeAt(0)) | 0, 0)).toString(36)).slice(0, 12);
    const limAcessos = Math.max(1, Math.min(50, +(am.lim || 10)));
    const expMs = am.exp ? (+am.exp * 60000) : 0;
    const nomeNeg = am.n || 'meu site';
    const swRaw = String(am.sw || window.SM_STUDIO_WHATS || '').replace(/\D/g, '');
    const swNum = swRaw ? (swRaw.length <= 11 ? '55' + swRaw : swRaw) : '';
    const linkWhatsStudio = (motivo) => {
      const msg = motivo === 'expirado'
        ? `Olá! A prévia de teste do site *${nomeNeg}* (Studio Magalhães) expirou. Gostaria de ver de novo ou saber como ativar meu site oficial!`
        : motivo === 'limite'
          ? `Olá! A prévia de teste do site *${nomeNeg}* atingiu o limite de ${limAcessos} acessos. Quero saber como ativar meu site oficial!`
          : `Olá! Estou vendo a prévia de teste do site *${nomeNeg}* do Studio Magalhães e quero saber como ativar meu site oficial!`;
      return swNum
        ? `https://wa.me/${swNum}?text=${encodeURIComponent(msg)}`
        : 'https://studiomagalhaes.com.br/negocios/#proposta';
    };

    const tempoRestanteTxt = (agora) => {
      if (!expMs) return 'Prévia temporária';
      const diff = Math.max(0, expMs - agora);
      const mins = Math.floor(diff / 60000);
      const dias = Math.floor(mins / 1440);
      const horas = Math.floor((mins % 1440) / 60);
      const m = mins % 60;
      if (dias >= 1) return `Expira em ${dias}d ${horas}h`;
      if (horas >= 1) return `Expira em ${horas}h ${m}min`;
      return `Expira em ${Math.max(1, m)} min`;
    };

    const st = document.createElement('style');
    st.id = 'sm-previa-css';
    st.textContent = `
      .demo, .faixa-demo { display: none !important; }
      #sm-previa-faixa { position: sticky; top: 0; z-index: 9998; background: linear-gradient(90deg, #f59e0b, #fbbf24); color: #1c1203;
        border-bottom: 2px solid #b45309; box-shadow: 0 6px 20px -8px rgba(120,53,15,.45);
        font: 500 13.5px/1.38 system-ui, -apple-system, 'Segoe UI', sans-serif; }
      #sm-previa-faixa .in { max-width: 1160px; margin: 0 auto; padding: 9px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
      #sm-previa-faixa .esq { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; min-width: 0; flex: 1; }
      #sm-previa-faixa .tag { display: inline-flex; align-items: center; gap: 5px; background: #1c1203; color: #fde68a; font-weight: 800; font-size: 11px;
        letter-spacing: .05em; text-transform: uppercase; padding: 4px 9px; border-radius: 99px; white-space: nowrap; }
      #sm-previa-faixa .txt { font-weight: 600; color: #1c1203; }
      #sm-previa-faixa .meta { font-weight: 700; color: #78350f; white-space: nowrap; }
      #sm-previa-faixa .dir { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
      #sm-previa-faixa a.btn-wa { display: inline-flex; align-items: center; gap: 6px; background: #15803d; color: #ffffff !important; text-decoration: none;
        font-weight: 800; font-size: 12.5px; padding: 7px 13px; border-radius: 99px; box-shadow: 0 3px 10px rgba(21,128,61,.3); white-space: nowrap; }
      #sm-previa-faixa a.btn-wa:hover { background: #166534; }
      #sm-previa-faixa a.btn-sec { display: inline-flex; align-items: center; gap: 5px; background: rgba(28,18,3,.12); color: #1c1203 !important; text-decoration: none;
        font-weight: 700; font-size: 12px; padding: 6px 11px; border-radius: 99px; border: 1px solid rgba(28,18,3,.22); white-space: nowrap; }
      html.sm-previa-bloq body > *:not(#sm-previa-bloq) { display: none !important; }
      html.sm-previa-bloq, html.sm-previa-bloq body { background: #0c1a36 !important; min-height: 100dvh !important; overflow: auto !important; }
      #sm-previa-bloq { position: fixed; inset: 0; z-index: 99999; display: grid; place-items: center; padding: 20px; overflow: auto;
        font: 400 15.5px/1.55 system-ui, -apple-system, 'Segoe UI', sans-serif; color: #e7edf7;
        background: radial-gradient(900px 500px at 15% -10%, rgba(79,195,200,.2), transparent), #0c1a36; }
      #sm-previa-bloq .card { width: min(440px, 100%); background: #132548; border: 1px solid rgba(255,255,255,.12); border-radius: 24px; padding: 30px 24px; text-align: center;
        box-shadow: 0 24px 60px rgba(0,0,0,.45); }
      #sm-previa-bloq .badge { display: inline-block; background: #fbbf24; color: #1c1203; font-weight: 800; font-size: 11.5px; letter-spacing: .06em; text-transform: uppercase;
        padding: 5px 12px; border-radius: 99px; margin-bottom: 14px; }
      #sm-previa-bloq h1 { margin: 0 0 10px; font: 800 1.4rem/1.25 system-ui, sans-serif; color: #fff; }
      #sm-previa-bloq p { margin: 0 0 18px; color: #b5c3da; font-size: .96rem; }
      #sm-previa-bloq .aviso-box { background: rgba(251,191,36,.12); border: 1px solid rgba(251,191,36,.35); border-radius: 14px; padding: 12px 14px;
        color: #fde68a; font-size: .88rem; margin-bottom: 20px; text-align: left; }
      #sm-previa-bloq a.cta { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 52px; padding: 12px 18px;
        border-radius: 14px; background: #16a34a; color: #fff !important; text-decoration: none; font-weight: 800; font-size: 1rem;
        box-shadow: 0 10px 24px -6px rgba(22,163,74,.55); }
      #sm-previa-bloq a.cta:hover { background: #15803d; }
      #sm-previa-bloq .rod { margin: 16px 0 0; font-size: .8rem; color: #7e94b8; }
      @media (max-width: 640px) {
        #sm-previa-faixa .in { padding: 8px 10px; gap: 7px; }
        #sm-previa-faixa .txt { font-size: 12.5px; }
      }`;
    document.head.appendChild(st);

    let bloqueado = false;
    function bloquearPrevia(motivo) {
      if (bloqueado) return;
      bloqueado = true;
      document.documentElement.classList.add('sm-previa-bloq');
      const montarBloq = () => {
        if (document.getElementById('sm-previa-bloq')) return;
        const f = document.getElementById('sm-previa-faixa'); if (f) f.remove();
        const tit = motivo === 'limite'
          ? `Limite de ${limAcessos} acessos atingido`
          : 'Esta prévia de teste expirou';
        const sub = motivo === 'limite'
          ? `Este link de demonstração de ${esc(nomeNeg)} já atingiu o limite de ${limAcessos} visualizações.`
          : `Este link de demonstração de ${esc(nomeNeg)} ficou disponível por 5 dias e já encerrou o prazo de teste.`;
        const box = document.createElement('div');
        box.id = 'sm-previa-bloq';
        box.innerHTML = `<div class="card">
          <span class="badge">⚠ Prévia encerrada · Studio Magalhães</span>
          <h1>${tit}</h1>
          <p>${sub}</p>
          <div class="aviso-box"><b>Por que isso acontece?</b><br>Os links de prévia servem apenas para você conhecer e testar o modelo antes de contratar. O site oficial fica no ar 24 horas por dia, sem aviso de teste e sem limite de acessos!</div>
          <a class="cta" href="${esc(linkWhatsStudio(motivo))}" target="_blank" rel="noopener">💬 Falar no WhatsApp e ativar meu site</a>
          <p class="rod">Studio Magalhães · Sites e catálogos profissionais</p>
        </div>`;
        document.body.appendChild(box);
      };
      if (document.body) montarBloq(); else document.addEventListener('DOMContentLoaded', montarBloq);
    }

    const chLocal = 'sm-am-vis:' + idAmostra;
    const chSessao = 'sm-am-ses:' + idAmostra;
    let visLocal = 0;
    try { visLocal = +(localStorage.getItem(chLocal) || 0); } catch {}
    let jaContouSessao = false;
    try { jaContouSessao = sessionStorage.getItem(chSessao) === '1'; } catch {}

    // 1) Checagem imediata de validade (5 dias) e limite local (10 acessos)
    if (expMs && Date.now() > expMs) { bloquearPrevia('expirado'); return; }
    if (!jaContouSessao && visLocal >= limAcessos) { bloquearPrevia('limite'); return; }
    if (jaContouSessao && visLocal > limAcessos) { bloquearPrevia('limite'); return; }

    if (!jaContouSessao) {
      visLocal += 1;
      try { localStorage.setItem(chLocal, String(visLocal)); sessionStorage.setItem(chSessao, '1'); } catch {}
    }

    let acessosAtuais = Math.min(limAcessos, Math.max(1, visLocal));
    const ehAdmin = /\/admin\.html$/i.test(location.pathname);
    const ehServ = /\/servicos\//i.test(location.pathname);
    const paramLink = rawAmostra ? `?amostra=${rawAmostra}` : '?amostra=1';

    function atualizarTextoFaixa(agora) {
      const m = document.getElementById('sm-previa-meta');
      if (m) m.textContent = `${tempoRestanteTxt(agora || Date.now())} · Acesso ${acessosAtuais} de ${limAcessos}`;
    }

    function montarFaixa() {
      if (bloqueado || document.getElementById('sm-previa-faixa')) return;
      const faixa = document.createElement('div');
      faixa.id = 'sm-previa-faixa';
      faixa.setAttribute('role', 'region');
      faixa.setAttribute('aria-label', 'Aviso de prévia de teste');
      const linkTroca = ehAdmin
        ? `<a class="btn-sec" href="index.html${esc(paramLink)}">← Voltar para a prévia</a>`
        : `<a class="btn-sec" href="admin.html${esc(paramLink)}">Testar ${ehServ ? 'Área do negócio' : 'Área da loja'}</a>`;
      faixa.innerHTML = `<div class="in">
        <div class="esq">
          <span class="tag">⚠ Prévia de teste</span>
          <span class="txt">Demonstração do <b>Studio Magalhães</b> — não é o seu site oficial ainda.</span>
          <span class="meta" id="sm-previa-meta">${esc(tempoRestanteTxt(Date.now()))} · Acesso ${acessosAtuais} de ${limAcessos}</span>
        </div>
        <div class="dir">
          ${linkTroca}
          <a class="btn-wa" href="${esc(linkWhatsStudio('ativo'))}" target="_blank" rel="noopener">💬 Quero ativar meu site</a>
        </div>
      </div>`;
      document.body.prepend(faixa);
    }
    if (document.body) montarFaixa(); else document.addEventListener('DOMContentLoaded', montarFaixa);

    // 2) Sincronização global de acessos entre celulares diferentes via Firestore REST API (sem SDK pesado)
    const fb = window.SM_FIREBASE;
    if (fb && fb.projectId && fb.apiKey && /^https?:/i.test(location.protocol) && !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname)) {
      const docUrl = `https://firestore.googleapis.com/v1/projects/${fb.projectId}/databases/(default)/documents/amostras/${encodeURIComponent(idAmostra)}?key=${encodeURIComponent(fb.apiKey)}`;
      (async () => {
        try {
          const r = await fetch(docUrl, { cache: 'no-store' });
          const srvDate = r.headers.get('date');
          const agoraSrv = srvDate ? Date.parse(srvDate) : Date.now();
          if (expMs && agoraSrv > expMs) { bloquearPrevia('expirado'); return; }
          if (r.status === 404) {
            if (!jaContouSessao) {
              await fetch(docUrl + '&currentDocument.exists=false', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fields: { acessos: { integerValue: '1' }, expiraEm: { integerValue: String(expMs || (Date.now() + 5 * 86400000)) } } })
              }).catch(() => {});
            }
            atualizarTextoFaixa(agoraSrv);
            return;
          }
          if (!r.ok) return; // Regras ainda não publicadas ou rede indisponível -> segue com trava local
          const doc = await r.json();
          const srvAcessos = +(doc.fields?.acessos?.integerValue || 0);
          if (!jaContouSessao) {
            if (srvAcessos >= limAcessos) {
              try { localStorage.setItem(chLocal, String(limAcessos)); } catch {}
              bloquearPrevia('limite');
              return;
            }
            const novo = srvAcessos + 1;
            acessosAtuais = novo;
            try { localStorage.setItem(chLocal, String(novo)); } catch {}
            atualizarTextoFaixa(agoraSrv);
            await fetch(docUrl + '&updateMask.fieldPaths=acessos', {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ fields: { acessos: { integerValue: String(novo) } } })
            }).catch(() => {});
          } else {
            if (srvAcessos > limAcessos) { bloquearPrevia('limite'); return; }
            acessosAtuais = Math.max(acessosAtuais, srvAcessos);
            atualizarTextoFaixa(agoraSrv);
          }
        } catch { /* offline: mantém contagem local + validade de 5 dias */ }
      })();
    }
    return;
  }

  /* ---------- Exemplo público (?exemplo), usado na página de anúncio /negocios/catalogo/ ----------
     Só os ramos da lista abrem sem login. Nada é enviado: o pedido mostra uma prévia da mensagem
     (vitrine.js) e o pincel do Studio nunca aparece (estudio.js). */
  const EXEMPLOS_PUBLICOS = ['catalogo/lanchonete', 'catalogo/roupas', 'servicos/salao', 'servicos/oficina'];
  const mExemplo = /\/(catalogo|servicos)\/([a-z]+)\/(index\.html|admin\.html)?$/i.exec(location.pathname);
  if (/[?&]exemplo\b/.test(location.search) && mExemplo && EXEMPLOS_PUBLICOS.includes((mExemplo[1] + '/' + mExemplo[2]).toLowerCase())) {
    window.SM_EXEMPLO = true;
    return;
  }

  /* ---------- Porta de entrada do Studio (apenas no site publicado, fora de amostra) ---------- */
  if (!/(^|\.)studiomagalhaes\.com\.br$/.test(location.hostname) && !/[?&]porta\b/.test(location.search)) return;
  const CH = 'sm-acesso', VALIDADE = 60 * 24 * 60 * 60 * 1000, VERSAO = '10.12.2';
  try { const a = JSON.parse(localStorage.getItem(CH) || 'null'); if (a && a.email && Date.now() - a.quando < VALIDADE) return; } catch { /* sem armazenamento: pede login */ }

  const html = document.documentElement;
  html.classList.add('sm-trancado');
  const estilo = document.createElement('style');
  estilo.textContent = `html.sm-trancado body > *:not(.sm-porta) { display: none !important; }
    html.sm-trancado, html.sm-trancado body { background: #0c1a36 !important; overflow: hidden !important; }
    .sm-porta { position: fixed; inset: 0; z-index: 99999; display: grid; place-items: center; padding: 20px; font: 400 15px/1.5 system-ui, -apple-system, 'Segoe UI', sans-serif; color: #e7edf7;
      background: radial-gradient(900px 500px at 10% -10%, rgba(79,195,200,.18), transparent), #0c1a36; }
    .sm-porta .c { width: min(360px, 100%); background: #132548; border: 1px solid rgba(255,255,255,.09); border-radius: 22px; padding: 30px 24px; text-align: center; }
    .sm-porta .m { width: 54px; height: 54px; margin: 0 auto 14px; border-radius: 16px; display: grid; place-items: center; background: linear-gradient(145deg, #4fc3c8, #3d7cc0); color: #0c1a36; font: 800 1.1rem/1 system-ui, sans-serif; }
    .sm-porta h1 { margin: 0; font: 800 1.35rem/1.25 system-ui, sans-serif; }
    .sm-porta p { color: #8ea2c4; margin: 6px 0 18px; }
    .sm-porta button { width: 100%; min-height: 48px; border: 0; border-radius: 12px; background: #4fc3c8; color: #0c1a36; font: 700 1rem/1 system-ui, sans-serif; cursor: pointer; }
    .sm-porta button[disabled] { opacity: .6; cursor: wait; }
    .sm-porta .e { color: #f5a596; font-size: .9rem; margin: 12px 0 0; min-height: 1.2em; }`;
  document.head.appendChild(estilo);

  function montar() {
    const p = document.createElement('div'); p.className = 'sm-porta';
    p.innerHTML = `<div class="c"><div class="m">SM</div><h1>Área do Studio</h1><p>Modelos de site do Studio Magalhães. Entre com a conta do Studio para abrir.</p>
      <button type="button">Entrar com Google</button><p class="e" role="status"></p></div>`;
    document.body.appendChild(p);
    const b = p.querySelector('button'), e = p.querySelector('.e');
    b.addEventListener('click', async () => {
      if (!navigator.onLine) { e.textContent = 'Sem internet. Para liberar este aparelho na primeira vez, é preciso estar conectado.'; return; }
      b.disabled = true; e.textContent = '';
      try {
        const base = `https://www.gstatic.com/firebasejs/${VERSAO}/`;
        const [fa, au, fs] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]);
        const ap = fa.getApps().length ? fa.getApp() : fa.initializeApp(window.SM_FIREBASE);
        const a = au.getAuth(ap); a.languageCode = 'pt-BR';
        const prov = new au.GoogleAuthProvider(); prov.setCustomParameters({ prompt: 'select_account' });
        const r = await au.signInWithPopup(a, prov);
        try {
          await fs.getDoc(fs.doc(fs.getFirestore(ap), 'config', 'assistente'));
        } catch (err) {
          await au.signOut(a);
          e.textContent = 'Esta conta não tem acesso. Entre com a conta do Studio.'; b.disabled = false; return;
        }
        localStorage.setItem(CH, JSON.stringify({ email: r.user.email, quando: Date.now() }));
        html.classList.remove('sm-trancado'); p.remove(); estilo.remove();
        location.reload();
      } catch (err) {
        b.disabled = false;
        if (!/popup-closed|cancelled-popup/.test(err && err.code || '')) e.textContent = 'Não deu para entrar. Tente de novo.';
      }
    });
  }
  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
})();
