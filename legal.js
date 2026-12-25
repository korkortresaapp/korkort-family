// Körkort Family – privacy, terms and the right to erasure (Dec 14).
// 1. "Before you start": shown once per phone (and again when TERMS_V goes up). The person confirms
//    they are 13 or older, or that a parent/guardian is helping (Swedish rule: under 13 a parent decides).
// 2. Profile and settings › "Your data": links to privacy/terms and credits, "Delete my profile completely" (progress,
//    name, mailbox, friends, private messages and own group-chat messages, also in the cloud) and
//    "Delete everything on this phone".
// Texts of the policy live in privacy.html; licences of photos, signs and fonts in credits.html.
(() => {
  const { $, esc, T, tr, t, P, S, V } = KF;
  const TERMS_V = 1, TKEY = 'korkortFamily.terms';
  const accepted = () => { try { return +(localStorage.getItem(TKEY) || 0) >= TERMS_V; } catch (e) { return true; } };
  const priv = (h = '') => `privacy.html#${KF.L()}${h}`;

  const G = {
    h: T('Innan du börjar', 'Antes de empezar', 'Before you start'),
    a: T('Körkort Family är en fristående övningsapp, inte officiellt material från Trafikverket.', 'Körkort Family es una app de práctica independiente, no es material oficial de Trafikverket.', 'Körkort Family is an independent practice app, not official Trafikverket material.'),
    b: T('Vi sparar så lite som möjligt: smeknamn och framsteg. Kopplar ni ihop familjen sparas en kopia i Firebase inom EU.', 'Guardamos lo mínimo: apodos y progreso. Si conectáis la familia, se guarda una copia en Firebase, dentro de la UE.', 'We keep as little as possible: nicknames and progress. If you link the family, a copy is stored in Firebase, inside the EU.'),
    c: T('Använd ett smeknamn, inte ditt fullständiga namn.', 'Usa un apodo, no tu nombre completo.', 'Use a nickname, not your full name.'),
    d: T('Är du under 13 år? Be en förälder eller vårdnadshavare att ställa in appen tillsammans med dig.', '¿Tienes menos de 13 años? Pide a tu madre, padre o tutor que configure la app contigo.', 'Under 13? Ask a parent or guardian to set up the app with you.'),
    chk: T('Jag är 13 år eller äldre, eller så hjälper en vuxen mig.', 'Tengo 13 años o más, o me está ayudando un adulto.', 'I am 13 or older, or an adult is helping me.'),
    read: T('Läs integritet och villkor', 'Leer privacidad y condiciones', 'Read privacy and terms'),
    go: T('Jag godkänner, starta', 'Acepto, empezar', 'I agree, start'),
  };
  function gate() {
    if (accepted() || document.getElementById('kf-gate')) return;
    const m = document.createElement('div'); m.className = 'modal'; m.id = 'kf-gate';
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="kg-h">
      <h2 id="kg-h">🔒 ${esc(tr(G.h))}</h2>
      <ul style="padding-left:1.2em;margin:8px 0">${[G.a, G.b, G.c, G.d].map(x => `<li style="margin:6px 0">${esc(tr(x))}</li>`).join('')}</ul>
      <label class="row" style="font-weight:800;align-items:flex-start;gap:10px"><input type="checkbox" id="kg-ok" style="width:auto;margin-top:4px"> <span>${esc(tr(G.chk))}</span></label>
      <button class="pri" id="kg-go" style="width:100%;margin-top:12px" disabled>${esc(tr(G.go))}</button>
      <p class="center" style="margin:10px 0 0"><a href="${priv()}">${esc(tr(G.read))}</a></p></div>`;
    document.body.appendChild(m);
    const ok = m.querySelector('#kg-ok'), go = m.querySelector('#kg-go');
    ok.onchange = () => { go.disabled = !ok.checked; };
    go.onclick = () => { try { localStorage.setItem(TKEY, String(TERMS_V)); localStorage.setItem(TKEY + '.t', String(Date.now())); } catch (e) { } m.remove(); };
  }

  const D = {
    h: T('Dina uppgifter', 'Tus datos', 'Your data'),
    p: T('Du bestämmer över dina uppgifter. Här kan du läsa vad som sparas och radera det.', 'Tú decides sobre tus datos. Aquí puedes leer qué se guarda y borrarlo.', 'You decide about your data. Here you can read what is stored and delete it.'),
    priv: T('Integritet och villkor', 'Privacidad y condiciones', 'Privacy and terms'),
    cred: T('Bilder och licenser', 'Fotos y licencias', 'Photos and licences'),
    me: T('Radera min profil helt', 'Borrar mi perfil por completo', 'Delete my profile completely'),
    meQ: T('Raderas: framsteg, namn, priser, brevlåda, vänner, privata meddelanden och dina meddelanden i familjechatten – i den här telefonen och i molnet. Andra telefoner i familjen får ändringen när de synkar. Det går inte att ångra.',
      'Se borran: progreso, nombre, premios, buzón, amigos, mensajes privados y tus mensajes en el chat familiar, en este teléfono y en la nube. Los demás teléfonos de la familia reciben el cambio al sincronizar. No se puede deshacer.',
      'Deleted: progress, name, prizes, mailbox, friends, private messages and your messages in the family chat, on this phone and in the cloud. Other family phones get the change when they sync. This cannot be undone.'),
    sure: T('Jag förstår att det inte går att ångra.', 'Entiendo que no se puede deshacer.', 'I understand this cannot be undone.'),
    meOk: T('Profilen är raderad.', 'Perfil borrado.', 'Profile deleted.'),
    ph: T('Radera allt i den här telefonen', 'Borrar todo en este teléfono', 'Delete everything on this phone'),
    phQ: T('Alla profiler, framsteg och inställningar raderas från den här telefonen, och telefonens anonyma id i Firebase tas bort. Om familjen är ihopkopplad finns kopian kvar i molnet (radera den under Familjens telefoner). Det går inte att ångra.',
      'Se borran de este teléfono todos los perfiles, el progreso y los ajustes, y también el identificador anónimo del teléfono en Firebase. Si la familia está conectada, la copia en la nube se queda (bórrala en Teléfonos de la familia). No se puede deshacer.',
      'All profiles, progress and settings are deleted from this phone, and the phone\'s anonymous id in Firebase is removed. If the family is linked, the cloud copy stays (delete it under Family phones). This cannot be undone.'),
    fam: T('Familjens data i molnet raderas under Familjens telefoner (förälder).', 'Los datos de la familia en la nube se borran en Teléfonos de la familia (madre o padre).', 'The family data in the cloud is deleted under Family phones (parent).'),
    mail: T('Frågor eller begäran om radering av åsikter du skickat:', 'Preguntas o pedir que borremos opiniones que enviaste:', 'Questions, or ask us to delete feedback you sent:'),
  };
  const card = () => `<div class="card" id="kf-data" style="margin-top:14px"><h3>🔒 ${esc(tr(D.h))}</h3><p class="small">${esc(tr(D.p))}</p><p class="small"><b>${esc(tr(KF.unoffText ? KF.unoffText() : D.p))}</b></p>
    <div class="row" style="flex-wrap:wrap"><a class="btn ghost" href="${priv()}">${esc(tr(D.priv))}</a><a class="btn ghost" href="credits.html#${KF.L()}">📷 ${esc(tr(D.cred))}</a></div>
    <div class="row" style="flex-wrap:wrap;margin-top:8px"><button class="ghost" id="kd-me" style="color:var(--bad)">${esc(tr(D.me))}</button><button class="ghost" id="kd-ph" style="color:var(--bad)">${esc(tr(D.ph))}</button></div>
    <p class="small">${esc(tr(D.fam))} ${esc(tr(D.mail))} <a href="mailto:korkortresa.app@gmail.com">korkortresa.app@gmail.com</a></p></div>`;

  const confirmSheet = (title, text, run) => KF.modal(`<h2>${esc(tr(title))}</h2><p>${esc(tr(text))}</p>
    <label class="row" style="font-weight:700;gap:8px"><input type="checkbox" id="kd-sure" style="width:auto"> ${esc(tr(D.sure))}</label>
    <div class="row"><button class="pri grow" id="kd-y" style="background:var(--bad)" disabled>OK</button><button class="ghost" id="kd-n">${esc(t('cancel'))}</button></div>`, (m, close) => {
    const s = m.querySelector('#kd-sure'), y = m.querySelector('#kd-y'); s.onchange = () => { y.disabled = !s.checked; };
    m.querySelector('#kd-n').onclick = close;
    y.onclick = async () => { y.disabled = true; try { await run(); close(); } catch (e) { y.disabled = false; KF.toast(String(e && e.message || e)); } };
  });

  async function eraseMe() {
    const i = S.cur; if (i == null) return; const p = S.profiles[i];
    if (KF.Sync.configured() && (p.addr || KF.Sync.linked)) {
      if (!navigator.onLine) throw new Error(tr(T('Anslut till internet först.', 'Conéctate a internet primero.', 'Connect to the internet first.')));
      if (KF.eraseBox) await KF.eraseBox(p);
      if (KF.eraseGroupMsgs) await KF.eraseGroupMsgs(i).catch(() => { });
    }
    KF.resetProfile(i, false);
    try { localStorage.removeItem('korkortFamily.beforeReset.' + i); } catch (e) { }
    S.cur = null; KF.saveLocal(); KF.toast(tr(D.meOk)); KF.go('profiles');
  }
  async function erasePhone() {
    if (KF.Sync.configured()) {
      try {
        const fb = await KF.Sync.lib(), u = fb.auth.currentUser;
        if (u) {
          // Remove this phone's registrations in the mailboxes, then the anonymous user itself.
          for (const p of S.profiles) if (p.addr) { try { await fb.F.deleteDoc(fb.F.doc(fb.db, 'box', p.addr, 'dev', u.uid)); } catch (e) { } }
          if (u.isAnonymous) { try { await u.delete(); } catch (e) { } } else { try { await fb.auth.signOut(); } catch (e) { } }
        }
      } catch (e) { }
    }
    try { Object.keys(localStorage).filter(k => k.startsWith('korkortFamily')).forEach(k => localStorage.removeItem(k)); } catch (e) { }
    try { sessionStorage.clear(); } catch (e) { }
    try { if (window.caches) for (const k of await caches.keys()) await caches.delete(k); } catch (e) { }
    try { if (navigator.serviceWorker) for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); } catch (e) { }
    location.replace('./');
  }

  const meView = V.settings;
  V.settings = () => {
    meView();
    const w = document.querySelector('#main .wrap'); if (!w || document.getElementById('kf-data')) return;
    w.insertAdjacentHTML('beforeend', card());
    $('#kd-me').onclick = () => confirmSheet(D.me, D.meQ, eraseMe);
    $('#kd-ph').onclick = () => confirmSheet(D.ph, D.phQ, erasePhone);
  };
  KF.legalGate = gate;
  setTimeout(gate, 300);
})();
