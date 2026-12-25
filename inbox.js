// Körkort Family – challenge inbox (Dec 14). Challenges and results between family members and
// connected friends, inside the app. No free-text chat and no search: people connect only with a
// personal link/code that both sides accept, and messages are fixed kinds (challenge, result, emoji).
//
// Firestore (free plan), see firestore.rules:
//   box/{addr}            { ok: [addr…], t }   who may send challenges to this player (family + friends)
//   box/{addr}/sec/{sk}   {}                   created once with the box: proves who owns it
//   box/{addr}/dev/{uid}  { sk }               a phone (anonymous user) that may read this box
//   box/{addr}/in/{id}    { k, fa, n, e, ids, s, r, x, re, t }   incoming items
// Each profile gets addr (public, 16 chars) and sk (secret, 20 chars). They travel inside the profile,
// so the family's phones can open the same box. Items older than 30 days are deleted.
(() => {
  const { $, esc, T, tr, t, P, S, V } = KF;
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rnd = (n) => { const b = new Uint8Array(n); crypto.getRandomValues(b); return [...b].map(x => ABC[x % 32]).join(''); };
  const RX = ['👏', '🔥', '😂', '💪', '🏆', '😮'];
  const KINDS = ['req', 'acc', 'duel', 'q', 'res', 'rx', 'qm', 'dm', 'dmo'];
  const CHAL = (x) => x.k !== 'dm' && x.k !== 'dmo'; // the Challenges list shows everything except private family messages
  // Quick messages between friends (Valeria, Dec 14): only these fixed texts, no free text outside the family.
  const QM = [T('Pluggar vi i dag?', '¿Estudiamos hoy?', 'Shall we study today?'), T('Lycka till på provet!', '¡Ánimo con el examen!', 'Good luck with the test!'), T('Din tur 🔥', 'Te toca 🔥', 'Your turn 🔥'),
    T('Bra jobbat!', '¡Bien hecho!', 'Well done!'), T('Jag utmanar dig i morgon', 'Te reto mañana', "I'll challenge you tomorrow"), T('Tack!', '¡Gracias!', 'Thanks!')];
  const MAXAGE = 30 * 864e5;
  const on = () => KF.Sync && KF.Sync.configured();
  let fb = null, items = [], unsub = null, curAddr = '', ready = false, broken = false;
  // Until the new firestore.rules are published (or without internet) the challenge parts stay hidden.
  KF.inboxOk = () => on() && !broken;
  const me = (p = P()) => ({ n: KF.safeName(KF.pname(S.profiles.indexOf(p)) || '?').slice(0, 16), e: (p.emo || '').slice(0, 8) });

  // ---------------- identity and boxes ----------------
  function ensureId(p) { if (!p.addr || !p.sk) { p.addr = rnd(16); p.sk = rnd(20); p.mt = Date.now(); KF.touch(S.profiles.indexOf(p)); } return p.addr; }
  // Who may write to p's box: the other family profiles that have a box, and friends not blocked.
  function okList(p) {
    const fam = S.profiles.filter(q => q !== p && KF.used(q) && q.addr).map(q => q.addr);
    const fr = Object.keys(p.fr || {}).filter(a => !(p.blk || {})[a]);
    return [...new Set([...fam, ...fr])].slice(0, 60).sort();
  }
  // Family addresses only: the rules let only these send free-text private messages (dm) to this box.
  const famList = (p) => S.profiles.filter(q => q !== p && KF.used(q) && q.addr).map(q => q.addr).slice(0, 10).sort();
  async function lib() { if (!fb) fb = await KF.Sync.lib(); return fb; }
  const D = (...path) => fb.F.doc(fb.db, ...path);
  const regKey = (p) => 'korkortFamily.box.' + p.addr + '.' + (fb.auth.currentUser || {}).uid;
  // Create the box (first time), register this phone, and keep the allow-list up to date.
  async function ensureBox(p) {
    await lib(); ensureId(p);
    const uid = fb.auth.currentUser.uid, ok = okList(p), fam = famList(p), F = fb.F, k = regKey(p), sig = ok.join(',') + '|' + fam.join(',');
    let reg = localStorage.getItem(k);
    if (!reg) {
      try { await F.setDoc(D('box', p.addr, 'dev', uid), { sk: p.sk }); reg = '1'; }
      catch (e) { // no box yet: create box + secret + this phone in one go
        const b = F.writeBatch(fb.db);
        b.set(D('box', p.addr), { ok, fam, t: Date.now() }); b.set(D('box', p.addr, 'sec', p.sk), { t: Date.now() }); b.set(D('box', p.addr, 'dev', uid), { sk: p.sk });
        await b.commit(); reg = '1'; localStorage.setItem(k + '.ok', sig);
      }
      localStorage.setItem(k, reg);
    }
    if (localStorage.getItem(k + '.ok') !== sig) { await F.setDoc(D('box', p.addr), { ok, fam, t: Date.now() }); localStorage.setItem(k + '.ok', sig); }
  }
  // Called on start and whenever profiles change: every family profile with a box keeps its list fresh.
  let syncing = false;
  async function refresh() {
    if (!on() || S.cur == null || syncing) return; syncing = true;
    try {
      const p = P(); await ensureBox(p);
      // Private messages (Valeria, Dec 14): a phone may only read the boxes of the profiles really used on it.
      // Older versions registered every family profile on every phone: those registrations are removed here.
      const UK = 'korkortFamily.usedHere'; let here = []; try { here = JSON.parse(localStorage.getItem(UK) || '[]'); } catch (e) { }
      if (!here.includes(p.addr)) { here.push(p.addr); localStorage.setItem(UK, JSON.stringify(here)); }
      const uid = fb.auth.currentUser.uid;
      for (const q of S.profiles) if (q !== p && q.addr && !here.includes(q.addr) && localStorage.getItem(regKey(q))) {
        try { await fb.F.deleteDoc(D('box', q.addr, 'dev', uid)); localStorage.removeItem(regKey(q)); localStorage.removeItem(regKey(q) + '.ok'); } catch (e) { } }
      listen(p); listenFam();
      if (broken) { broken = false; if (KF.route === 'family') V.family(); }
    } catch (e) { console.warn('inbox', e && e.message); if (/permission|PERMISSION/.test(String(e && (e.code || e.message)))) broken = true; }
    syncing = false;
  }
  function listen(p) {
    if (curAddr === p.addr && unsub) return;
    unsub && unsub(); curAddr = p.addr; items = []; ready = false;
    const F = fb.F;
    unsub = F.onSnapshot(F.collection(fb.db, 'box', p.addr, 'in'), snap => {
      const now = Date.now(), list = [];
      snap.forEach(d => { const x = Object.assign({ id: d.id }, d.data()); if (now - (x.t || 0) > MAXAGE) { F.deleteDoc(d.ref).catch(() => { }); return; } list.push(x); });
      items = list.filter(x => KINDS.includes(x.k) && !(P().blk || {})[x.fa]).sort((a, b) => b.t - a.t); ready = true;
      autoAccept(); badge(); const c = document.getElementById('ibcard'); if (c && !document.querySelector('.modal')) { c.outerHTML = inboxCard(); bindInbox(); watchSeen(); }
      if (KF.route === 'family' && document.visibilityState === 'visible') { const ks = [...(inView.r ? ['r'] : []), ...(inView.c ? curKeys() : [])]; if (ks.length) setTimeout(() => markSeen(ks), 1500); }
      const fc = document.getElementById('fchat'); if (fc && Array.isArray(chatWith)) { const l = document.getElementById('fcl'); l.innerHTML = chatRows(); l.scrollTop = l.scrollHeight; }
    }, () => { });
  }
  // An "accepted" item adds the friend on this side too.
  function autoAccept() {
    const p = P(); let ch = false;
    items.filter(x => x.k === 'acc' && p.fr && p.fr[x.fa] && p.fr[x.fa].pend).forEach(x => { p.fr[x.fa] = { n: x.n, e: x.e, t: Date.now() }; ch = true; });
    if (ch) { p.mt = Date.now(); KF.touch(); ensureBox(p).catch(() => { }); }
  }
  async function send(addr, data) {
    await lib(); const F = fb.F, p = P(); ensureId(p);
    const d = Object.assign({ fa: p.addr, t: Date.now() }, me(), data);
    await F.setDoc(D('box', addr, 'in', rnd(20)), d);
  }
  KF.inboxSend = send;
  // Report button on everything received (safety.js). One listener, because the lists are redrawn often.
  const flag = (id, n) => `<button class="flag" data-rp="${esc(id)}" aria-label="${esc(tr(T('Anmäl', 'Denunciar', 'Report')) + ' ' + KF.safeName(n || ''))}">🚩</button>`;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rp]'); if (!b) return; const id = b.dataset.rp;
    const g = msgs.find(m => m.id === id), x = items.find(i => i.id === id), f = (P().fr || {})[id];
    if (g) KF.reportPerson({ n: g.n, addr: addrOf(g.i), text: g.x, src: 'group', fam: true });
    else if (x) KF.reportPerson({ n: x.n, addr: x.fa, text: x.tx || '', src: x.k === 'dm' ? 'private' : 'friend', fam: S.profiles.some(q => q.addr === x.fa) });
    else if (f) KF.reportPerson({ n: f.n, addr: id, text: '', src: 'friend' });
  });
  KF.blockAddr = (a) => {
    const p = P(); p.blk = p.blk || {}; p.blk[a] = 1; if (p.fr) delete p.fr[a]; p.mt = Date.now(); KF.touch();
    items = items.filter(x => x.fa !== a); ensureBox(p).catch(() => { }); badge(); if (KF.route === 'family') V.family();
  };

  // ---------------- right to erasure (Dec 14) ----------------
  // Deletes a profile's mailbox in the cloud: every item in it (challenges, results, private messages and
  // this person's own copies), the other phones' registrations, the secret and the box itself. Any phone of
  // the family can do it because the secret travels in the profile. Afterwards the profile gets no address:
  // friends are forgotten and a new, unrelated mailbox is made the next time it is needed.
  // Items this person sent to friends live in the friends' boxes and disappear there after 30 days.
  async function eraseBox(p) {
    if (!on() || !p || !p.addr || !p.sk) return;
    await lib(); const F = fb.F, uid = fb.auth.currentUser.uid, a = p.addr;
    if (curAddr === a) { unsub && unsub(); unsub = null; curAddr = ''; items = []; }
    try { await F.setDoc(D('box', a, 'dev', uid), { sk: p.sk }); } catch (e) { } // may fail if the box was never made
    const del = async (refs) => { for (let i = 0; i < refs.length; i += 400) { const b = F.writeBatch(fb.db); refs.slice(i, i + 400).forEach(r => b.delete(r)); await b.commit(); } };
    try { const s = await F.getDocsFromServer(F.collection(fb.db, 'box', a, 'in')); await del(s.docs.map(d => d.ref)); } catch (e) { }
    // Needs the Dec 14 rules (list + delete of other phones' registrations, delete of the secret).
    try { const s = await F.getDocsFromServer(F.collection(fb.db, 'box', a, 'dev')); await del(s.docs.filter(d => d.id !== uid).map(d => d.ref)); } catch (e) { }
    try { await F.deleteDoc(D('box', a, 'sec', p.sk)); } catch (e) { }
    try { await F.deleteDoc(D('box', a)); } catch (e) { }
    try { await F.deleteDoc(D('box', a, 'dev', uid)); } catch (e) { }
    try { localStorage.removeItem(regKey(p)); localStorage.removeItem(regKey(p) + '.ok');
      const UK = 'korkortFamily.usedHere', here = JSON.parse(localStorage.getItem(UK) || '[]').filter(x => x !== a); localStorage.setItem(UK, JSON.stringify(here)); } catch (e) { }
    delete p.addr; delete p.sk; p.fr = {}; p.blk = {}; p.seen = {}; p.mt = Date.now();
    const i = S.profiles.indexOf(p); if (i >= 0) KF.touch(i);
  }
  // The family group-chat messages written by one profile (index i).
  async function eraseGroupMsgs(i) {
    const c = famCode(); if (!on() || !c) return;
    await lib(); const F = fb.F;
    const s = await F.getDocsFromServer(F.query(F.collection(fb.db, 'families', c, 'msgs'), F.where('i', '==', i)));
    await Promise.all(s.docs.map(d => F.deleteDoc(d.ref)));
  }
  KF.eraseBox = eraseBox; KF.eraseGroupMsgs = eraseGroupMsgs;

  // ---------------- family chat (free text, only inside the family) ----------------
  // families/{code}/msgs/{id} { i, n, e, x, t }: everyone with the family code (the family's phones) reads it,
  // parents included. Messages older than 30 days are deleted.
  let msgs = [], munsub = null, mcode = '';
  const famCode = () => (KF.Sync.linked ? KF.Sync.code.replace(/-/g, '') : '');
  function listenFam() {
    const c = famCode(); if (!c || c === mcode) return; mcode = c; munsub && munsub();
    const F = fb.F;
    munsub = F.onSnapshot(F.query(F.collection(fb.db, 'families', c, 'msgs'), F.orderBy('t', 'desc'), F.limit(150)), snap => {
      const now = Date.now(), list = [];
      snap.forEach(d => { const x = Object.assign({ id: d.id }, d.data()); if (now - (x.t || 0) > MAXAGE || x.to != null) { F.deleteDoc(d.ref).catch(() => { }); return; } list.push(x); });
      msgs = list.reverse(); badge(); if (KF.route === 'family' && chatWith === 'all' && inView.c && document.visibilityState === 'visible') setTimeout(() => markSeen(['all']), 1500);
      const box = document.getElementById('fcl'); if (box) { box.innerHTML = chatRows(); box.scrollTop = box.scrollHeight; const ch = document.querySelector('#fchat .fcw'); if (ch) { ch.outerHTML = chatChips(); bindChat(); } }
    }, () => { });
  }
  // Who the chat shows: 'all' = the family group (families/{code}/msgs), or a list of profile indexes = a private
  // conversation with one or several people (Valeria, Dec 14). Private messages are items in the people's own boxes:
  // 'dm' in each recipient's box and a copy 'dmo' (one per recipient) in the sender's. Only phones registered to
  // those boxes can read them; parents cannot.
  let chatWith = 'all', draft = '', wrote = 0, draftOf = null; // draft = text typed but not sent; wrote = when the last message was sent from this page
  const sel = () => Array.isArray(chatWith) ? chatWith : [];
  const addrOf = (k) => (S.profiles[k] || {}).addr;
  const curKeys = () => chatWith === 'all' ? ['all'] : sel().map(addrOf).filter(Boolean);
  // Messages with the selected people: received from any of them, sent to any of them (one bubble per send).
  function dmRows() {
    const ad = new Set(sel().map(addrOf).filter(Boolean)), out = [], sent = {};
    items.forEach(x => {
      if (x.k === 'dm' && ad.has(x.fa)) out.push({ i: S.profiles.findIndex(q => q.addr === x.fa), id: x.id, n: x.n, e: x.e, x: x.tx, t: x.t });
      else if (x.k === 'dmo' && ad.has(x.to)) { const key = x.t + '|' + x.tx; if (!sent[key]) { sent[key] = { i: S.cur, x: x.tx, t: x.t, to: [] }; out.push(sent[key]); } sent[key].to.push(x.to); }
    });
    return out.sort((x, y) => x.t - y.t);
  }
  const nameOfAddr = (a) => { const i = S.profiles.findIndex(q => q.addr === a); return i >= 0 ? KF.pname(i) : '?'; };
  const muted = (i) => i !== S.cur && !!(P().blk || {})[addrOf(i)]; // family members this player chose not to see
  const chatRows = () => { const pm = sel().length > 0, many = sel().length > 1;
    const list = (pm ? dmRows() : msgs).filter(m => !muted(m.i));
    return list.length ? list.map(m => { const mine = m.i === S.cur;
      const lab = mine ? (many && m.to ? '→ ' + m.to.map(nameOfAddr).map(esc).join(', ') + ' · ' : '') : (!pm || many ? esc(KF.safeName(m.n)) + ' · ' : '');
      return `<div class="fcm${mine ? ' me' : ''}">${mine ? '' : `<span class="av emo" style="background:var(--t1)">${esc(m.e || '🙂')}</span>`}<span><small>${pm ? '🔒 ' : ''}${lab}${fmtT(m.t)}</small>${esc(mine ? m.x : KF.shown(m.x))}</span>${mine ? '' : flag(m.id, m.n)}</div>`; }).join('')
    : `<p class="small">${esc(pm ? (many ? tr(T('Bara ni ser de här meddelandena.', 'Solo vosotros veréis estos mensajes.', 'Only you will see these messages.')) : tr(T('Bara ni två ser de här meddelandena.', 'Solo vosotros dos veréis estos mensajes.', 'Only the two of you will see these messages.'))) : tr(T('Skriv det första meddelandet till familjen.', 'Escribe el primer mensaje a la familia.', 'Write the first message to the family.')))}</p>`; };
  const unseenFrom = (k) => k === 'all' ? nGroup() : nFrom(addrOf(k));
  // Everyone in the family gets a chip. Someone who has not opened the new version yet has no box: their chip
  // explains that instead of hiding them.
  function chatChips() {
    const ppl = S.profiles.map((q, i) => i).filter(i => i !== S.cur && KF.used(S.profiles[i]));
    const on = (k) => k === 'all' ? chatWith === 'all' : sel().includes(k);
    const chip = (k, label, wait) => `<button class="fchip${on(k) ? ' on' : ''}${wait ? ' wait' : ''}" data-cw="${k}" aria-pressed="${on(k)}">${label}${wait ? ' ⏳' : ''}${on(k) ? '' : pill(unseenFrom(k))}</button>`;
    return `<div class="fcw"><div class="fchips">${chip('all', '👨‍👩‍👧 ' + esc(tr(T('Alla', 'Todos', 'Everyone'))))}${ppl.map(i => chip(i, KF.avatar(i, 22) + ' ' + esc(KF.pname(i)), !S.profiles[i].addr)).join('')}</div>
      ${ppl.length ? `<p class="small" style="margin:0 0 6px">${esc(tr(T('Tryck på ett eller flera namn för ett privat meddelande.', 'Toca uno o varios nombres para un mensaje privado.', 'Tap one or more names for a private message.')))}</p>` : ''}</div>`;
  }
  function chatCard() {
    if (!famCode() || broken) return '';
    const names = sel().map(k => KF.pname(k)), pm = names.length > 0;
    return `<section class="card fchat" id="fchat"><h3 style="margin:0 0 8px">💬 ${esc(tr(T('Familjechatt', 'Chat familiar', 'Family chat')))} ${pill(unread() - nRetos())}</h3>${chatChips()}<div class="fcl" id="fcl">${chatRows()}</div>
      <form class="row" id="fcf" style="margin-top:8px;flex-wrap:nowrap"><input id="fci" maxlength="300" autocomplete="off" placeholder="${esc(pm ? tr(T(`Skriv till ${names.join(', ')}…`, `Escribe a ${names.join(', ')}…`, `Write to ${names.join(', ')}…`)) : tr(T('Skriv till alla i familjen…', 'Escribe a toda la familia…', 'Write to the whole family…')))}" style="flex:1;min-height:44px;border-radius:14px;border:2px solid var(--line);padding:8px 12px;background:var(--card);color:var(--ink)"><button class="pri" aria-label="${esc(tr(T('Skicka', 'Enviar', 'Send')))}">➤</button></form>
      <p class="small" style="margin:6px 0 0">🔒 ${esc(pm ? tr(T('Privat: bara ni som är med kan läsa det, inte heller föräldrarna.', 'Privado: solo lo leéis quienes estáis en la conversación, tampoco los padres.', 'Private: only the people in the conversation can read it, not parents either.')) : tr(T('Gruppen: alla i familjen ser det.', 'Grupo: lo ve toda la familia.', 'Group: the whole family sees it.')))}</p></section>`;
  }
  function bindChat() {
    const c = document.getElementById('fchat'); if (!c) return;
    c.querySelectorAll('[data-cw]').forEach(b => b.onclick = () => {
      const v = b.dataset.cw;
      if (v === 'all') chatWith = 'all';
      else { const k = +v; if (!S.profiles[k].addr) return KF.toast(tr(T(`${KF.pname(k)} måste öppna den nya versionen av appen en gång för att få privata meddelanden.`, `${KF.pname(k)} tiene que abrir la versión nueva de la app una vez para recibir mensajes privados.`, `${KF.pname(k)} has to open the new version of the app once to receive private messages.`)), '⏳ ');
        const cur = sel().slice(), at = cur.indexOf(k); at >= 0 ? cur.splice(at, 1) : cur.push(k); chatWith = cur.length ? cur : 'all'; }
      c.outerHTML = chatCard(); bindChat(); markSeen(curKeys()); watchSeen(); const c2 = document.getElementById('fchat'); if (c2) c2.querySelector('.fcw').outerHTML = chatChips(), bindChat();
    });
    const l = document.getElementById('fcl'); l.scrollTop = l.scrollHeight;
    const f = document.getElementById('fcf'); if (!f) return;
    if (draftOf !== S.cur) { draftOf = S.cur; draft = ''; wrote = 0; } // another player on the same phone never sees it
    const inp = document.getElementById('fci'); inp.value = draft; inp.oninput = () => { draft = inp.value; };
    f.onsubmit = async (e) => { e.preventDefault(); const i = document.getElementById('fci'), x = i.value.trim().slice(0, 300); if (!x || !KF.mayI(x)) return; i.value = draft = ''; wrote = Date.now();
      try { await lib();
        if (sel().length) { const p = P(), now = Date.now(), b = fb.F.writeBatch(fb.db), base = Object.assign({ fa: p.addr, tx: x, t: now }, me());
          sel().forEach(k => { const a = addrOf(k); if (!a) return; b.set(D('box', a, 'in', rnd(20)), Object.assign({ k: 'dm' }, base)); b.set(D('box', p.addr, 'in', rnd(20)), Object.assign({ k: 'dmo', to: a }, base)); });
          await b.commit(); }
        else await fb.F.setDoc(D('families', famCode(), 'msgs', rnd(20)), Object.assign({ i: S.cur, x, t: Date.now() }, me())); }
      catch (err) { i.value = draft = x; KF.toast(sel().length ? tr(T('Det gick inte. Den andra måste kanske öppna den nya versionen först.', 'No se pudo. Puede que la otra persona tenga que abrir la versión nueva primero.', 'Could not send. The other person may need to open the new version first.')) : tr(T('Det gick inte att skicka.', 'No se pudo enviar.', 'Could not send.')), '⚠️ '); } };
  }

  // ---------------- unread counters (Valeria, Dec 14) ----------------
  // Seen times per place: r = Challenges list, all = group chat, <addr> = private messages from that person.
  // (p.ibSeen is the older single value, used as the starting point.)
  const seenOf = (k) => { const p = P(); return Math.max((p.seen || {})[k] || 0, p.ibSeen || 0); };
  function markSeen(keys) {
    const p = P(); p.seen = p.seen || {}; let ch = false;
    keys.forEach(k => { const t = k === 'r' ? Math.max(0, ...items.filter(CHAL).map(x => x.t)) : k === 'all' ? Math.max(0, ...msgs.map(m => m.t)) : Math.max(0, ...items.filter(x => x.k === 'dm' && x.fa === k).map(x => x.t));
      if (t > (p.seen[k] || 0)) { p.seen[k] = t; ch = true; } });
    if (ch) { p.mt = Date.now(); KF.touch(); }
    badge();
  }
  const nRetos = () => { const s = seenOf('r'); return items.filter(x => CHAL(x) && x.k !== 'acc' && x.t > s).length; };
  const nGroup = () => { const s = seenOf('all'); return msgs.filter(m => m.t > s && m.i !== S.cur && !muted(m.i)).length; };
  const nFrom = (a) => { if (!a) return 0; const s = seenOf(a); return items.filter(x => x.k === 'dm' && x.fa === a && x.t > s).length; };
  const unread = () => nRetos() + nGroup() + [...new Set(items.filter(x => x.k === 'dm').map(x => x.fa))].reduce((n, a) => n + nFrom(a), 0);
  const pill = (n) => n ? `<b class="ibn">${n > 9 ? '9+' : n}</b>` : '';
  function badge() {
    KF.onMail && KF.onMail();
    const b = document.querySelector('#tabs [data-go="family"]'); if (!b) return;
    let d = b.querySelector('.ibdot'); const n = S.cur == null ? 0 : unread();
    appBadge(n);
    if (!n) { d && d.remove(); return; }
    if (!d) { d = document.createElement('span'); d.className = 'ibdot'; b.appendChild(d); }
    d.textContent = n > 9 ? '9+' : n; b.setAttribute('aria-label', `${t('navFamily')} (${n})`);
  }
  // Number on the app icon too, where the phone allows it (installed app; iPhone asks for notification permission first,
  // so there it only appears if notifications were allowed). Never asks by itself.
  let lastApp = -1;
  const appBadge = (n) => { if (n === lastApp || !('setAppBadge' in navigator)) return; lastApp = n; try { (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => { }); } catch (e) { } };
  new MutationObserver(() => badge()).observe(document.getElementById('tabs'), { childList: true });

  // ---------------- contacts ----------------
  // People you can challenge: family profiles (other than you) with a box, then friends.
  function contacts() {
    const p = P(), out = [];
    S.profiles.forEach((q, i) => { if (q !== p && KF.used(q) && q.addr) out.push({ addr: q.addr, n: KF.pname(i), e: q.emo || '', fam: 1, i }); });
    Object.entries(p.fr || {}).forEach(([a, f]) => { if (!f.pend && !(p.blk || {})[a] && !out.some(o => o.addr === a)) out.push({ addr: a, n: f.n, e: f.e }); });
    return out;
  }
  const avatarOf = (c) => `<span class="av emo" style="background:var(--t1)">${esc(c.e || '🙂')}</span>`;
  function pickPeople(title, onPick) {
    if (!on()) return KF.toast(tr(T('Kräver internet och synk.', 'Necesita conexión a internet.', 'Needs an internet connection.')));
    const cs = contacts();
    KF.modal(`<h2>${esc(title)}</h2>${cs.length ? `<div class="iblist">${cs.map((c, k) => `<label class="ibpick"><input type="checkbox" value="${k}">${avatarOf(c)}<b>${esc(c.n)}</b><small>${esc(c.fam ? tr(T('Familj', 'Familia', 'Family')) : tr(T('Vän', 'Amigo/a', 'Friend')))}</small></label>`).join('')}</div>`
      : `<p>${esc(tr(T('Du har inga kontakter än. Lägg till en vän med din länk.', 'Aún no tienes contactos. Añade a un amigo con tu enlace.', 'No contacts yet. Add a friend with your link.')))}</p>`}
      <div class="row" style="margin-top:12px">${cs.length ? `<button class="pri grow" id="pk-ok">${esc(tr(T('Skicka', 'Enviar', 'Send')))}</button>` : ''}<button class="ghost" id="pk-add">➕ ${esc(tr(T('Lägg till vän', 'Añadir amigo', 'Add friend')))}</button><button class="ghost" id="pk-x">${esc(t('close'))}</button></div>`, (m, close) => {
      m.querySelector('#pk-x').onclick = close; m.querySelector('#pk-add').onclick = () => { close(); addFriend(); };
      const ok = m.querySelector('#pk-ok'); if (ok) ok.onclick = async () => {
        const sel = [...m.querySelectorAll('input:checked')].map(i => cs[+i.value]); if (!sel.length) return;
        ok.disabled = true; let bad = 0;
        for (const c of sel) { try { await onPick(c); } catch (e) { bad++; } }
        close(); KF.toast(bad ? tr(T('Något gick inte att skicka. Försök igen.', 'Algo no se pudo enviar. Inténtalo de nuevo.', 'Something could not be sent. Try again.')) : tr(T('Skickat!', '¡Enviado!', 'Sent!')), bad ? '⚠️ ' : '⚔️ ');
      };
    });
  }
  KF.challengeIds = (ids, score) => pickPeople(tr(T('Utmana', 'Retar a…', 'Challenge…')), (c) => send(c.addr, ids.length === 1 ? { k: 'q', ids } : { k: 'duel', ids, s: score }));

  // Friend link: …#friend=<addr>.<name>.<emoji> (base64 JSON). Opening it asks before connecting.
  const b64e = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64d = (s) => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
  const FKEY = 'korkortFamily.friend';
  const catchFriend = () => { const m = location.hash.match(/^#friend=([\w-]+)/); if (!m) return; try { const d = b64d(m[1]); if (/^[A-Z2-9]{16}$/.test(d.a)) { localStorage.setItem(FKEY, JSON.stringify(d)); history.replaceState(null, '', location.pathname + location.search + '#family'); if (S.cur != null && lastCur != null) setTimeout(offerFriend, 400); } } catch (e) { } };
  window.addEventListener('hashchange', catchFriend);
  function addFriend() {
    const p = P(); ensureId(p);
    const url = location.origin + location.pathname + '#friend=' + b64e(Object.assign({ a: p.addr }, me()));
    KF.modal(`<h2>${esc(tr(T('Lägg till en vän', 'Añadir un amigo', 'Add a friend')))}</h2>
      <p>${esc(tr(T('Skicka din länk till någon du känner. När hen öppnar den och du godkänner blir ni vänner i appen och kan utmana varandra.', 'Envía tu enlace a alguien que conozcas. Cuando lo abra y tú lo aceptes, seréis amigos en la app y podréis retaros.', 'Send your link to someone you know. When they open it and you accept, you become friends in the app and can challenge each other.')))}</p>
      <p class="small">${esc(tr(T('Bara namn, emoji och resultat delas. Ingen chatt.', 'Solo se comparten nombre, emoji y resultados. Sin chat.', 'Only name, emoji and scores are shared. No chat.')))}</p>
      <div class="row"><button class="acc grow" id="af-sh">📤 ${esc(tr(T('Dela min länk', 'Compartir mi enlace', 'Share my link')))}</button><button class="ghost" id="af-x">${esc(t('close'))}</button></div>`, (m, close) => {
      m.querySelector('#af-x').onclick = close;
      m.querySelector('#af-sh').onclick = () => { const text = tr(T('Bli min vän i Körkort Family så kan vi utmana varandra 🚗', 'Hazte mi amigo en Körkort Family y nos retamos 🚗', "Be my friend on Körkort Family and let's challenge each other 🚗"));
        if (navigator.share) navigator.share({ title: 'Körkort Family', text, url }).catch(() => { });
        else (navigator.clipboard ? navigator.clipboard.writeText(text + ' ' + url) : Promise.reject()).then(() => KF.toast(tr(T('Länken är kopierad.', 'Enlace copiado.', 'Link copied.')), '🔗 ')).catch(() => prompt('', url)); };
    });
  }
  KF.addFriend = addFriend;
  // Someone opened a friend link: ask, then send a request (they accept on their side).
  function offerFriend() {
    const d = (() => { try { return JSON.parse(localStorage.getItem(FKEY) || 'null'); } catch (e) { return null; } })(); if (!d || S.cur == null) return false;
    const p = P(); localStorage.removeItem(FKEY);
    if (d.a === p.addr || (p.fr || {})[d.a] && !(p.fr[d.a].pend)) return false;
    KF.modal(`<div class="center"><span class="av emo" style="width:72px;height:72px;font-size:40px;margin:0 auto;background:var(--t1)">${esc(d.e || '🙂')}</span></div><h2 class="center">${esc(tr(T(`Bli vän med ${d.n}?`, `¿Conectar con ${d.n}?`, `Connect with ${d.n}?`)))}</h2>
      <p class="center small">${esc(tr(T('Ni kan skicka utmaningar och emojis till varandra. Ingen chatt.', 'Podréis enviaros retos y emojis. Sin chat.', 'You can send each other challenges and emojis. No chat.')))}</p>
      <div class="row"><button class="pri grow" id="of-y">${esc(tr(T('Ja, skicka förfrågan', 'Sí, enviar solicitud', 'Yes, send request')))}</button><button class="ghost" id="of-n">${esc(t('no'))}</button></div>`, (m, close) => {
      m.querySelector('#of-n').onclick = close;
      m.querySelector('#of-y').onclick = async () => {
        p.fr = p.fr || {}; p.fr[d.a] = { n: String(d.n || '?').slice(0, 16), e: String(d.e || '').slice(0, 8), t: Date.now(), pend: 1 }; p.mt = Date.now(); KF.touch();
        try { await ensureBox(p); await send(d.a, { k: 'req' }); KF.toast(tr(T('Förfrågan skickad.', 'Solicitud enviada.', 'Request sent.')), '🤝 '); }
        catch (e) { KF.toast(tr(T('Det gick inte. Kontrollera internet.', 'No se pudo. Revisa la conexión.', 'It failed. Check the connection.')), '⚠️ '); }
        close();
      };
    });
    return true;
  }

  // ---------------- inbox card on the Family tab ----------------
  const fmtT = (ms) => { const m = Math.round((Date.now() - ms) / 60000); return m < 60 ? `${Math.max(1, m)} min` : m < 1440 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} d`; };
  function itemRow(x, bare) {
    const who = `<b>${esc(KF.safeName(x.n))}</b>`, s = seenOf('r'), nw = x.t > s ? ' new' : '';
    let txt = '', act = '';
    if (x.k === 'req') { txt = tr(T('vill bli din vän', 'quiere conectar contigo', 'wants to connect with you')); act = `<button class="pri" data-ib="acc" data-id="${x.id}">${esc(tr(T('Godkänn', 'Aceptar', 'Accept')))}</button><button class="ghost" data-ib="del" data-id="${x.id}">${esc(tr(T('Nej', 'No', 'No')))}</button><button class="ghost" data-ib="blk" data-id="${x.id}">🚫</button>`; }
    else if (x.k === 'duel') { txt = tr(T(`utmanar dig: ${x.s}/${(x.ids || []).length}. Kan du slå det?`, `te reta: ${x.s}/${(x.ids || []).length}. ¿Le ganas?`, `challenges you: ${x.s}/${(x.ids || []).length}. Can you beat it?`)); act = `<button class="acc" data-ib="play" data-id="${x.id}">${esc(tr(T('Spela', 'Jugar', 'Play')))}</button>`; }
    else if (x.k === 'q') { txt = tr(T('utmanar dig med en svår fråga', 'te reta con una pregunta difícil', 'challenges you with a hard question')); act = `<button class="acc" data-ib="play" data-id="${x.id}">${esc(tr(T('Svara', 'Responder', 'Answer')))}</button>`; }
    else if (x.k === 'res') { const n = (x.ids || []).length, mine = x.r, his = x.s; txt = n === 1 ? (his ? tr(T('klarade din fråga ✅', 'acertó tu pregunta ✅', 'got your question right ✅')) : tr(T('missade din fråga ❌', 'falló tu pregunta ❌', 'missed your question ❌')))
      : `${tr(T('spelade din utmaning', 'jugó tu reto', 'played your challenge'))}: ${his}–${mine} ${his > mine ? '😮' : his === mine ? '🤝' : '🏆'}`; act = RX.map(r => `<button class="rxb" data-ib="rx" data-x="${r}" data-id="${x.id}" aria-label="${r}">${r}</button>`).join(''); }
    else if (x.k === 'rx') { txt = `${tr(T('reagerade', 'reaccionó', 'reacted'))} ${esc(x.x || '')}`; }
    else if (x.k === 'qm') { txt = '💬 “' + tr(QM[x.m] || QM[0]) + '”'; act = RX.slice(0, 3).map(r => `<button class="rxb" data-ib="rx" data-x="${r}" data-id="${x.id}" aria-label="${r}">${r}</button>`).join(''); }
    else if (x.k === 'acc') { txt = tr(T('är nu din vän 🤝', 'ya es tu amigo/a 🤝', 'is now your friend 🤝')); }
    return `<div class="ibrow${nw}"><span class="av emo" style="background:var(--t1)">${esc(x.e || '🙂')}</span><span class="ibtxt">${who} ${esc(txt)}<small>${fmtT(x.t)}</small></span>${bare ? '' : `<span class="ibact">${act}${flag(x.id, x.n)}</span>`}</div>`;
  }
  function inboxCard() {
    if (!KF.inboxOk()) return '';
    const shown = items.filter(CHAL).slice(0, 12);
    return `<section class="card ibcard" id="ibcard"><div class="row" style="justify-content:space-between"><h3 style="margin:0">⚔️ ${esc(tr(T('Utmaningar', 'Retos', 'Challenges')))} ${pill(nRetos())}</h3>
      <span class="row" style="gap:6px"><button class="ghost" id="ib-add">➕ ${esc(tr(T('Vän', 'Amigo', 'Friend')))}</button><button class="ghost" id="ib-fr" aria-label="${esc(tr(T('Mina vänner', 'Mis amigos', 'My friends')))}">👥</button></span></div>
      ${!ready ? `<p class="small">${esc(tr(T('Laddar…', 'Cargando…', 'Loading…')))}</p>` : shown.length ? `<div class="iblist">${shown.map(x => itemRow(x)).join('')}</div>` : `<p class="small">${esc(tr(T('Inga utmaningar än. Utmana familjen eller en vän från vilken fråga som helst (⚔️).', 'Aún no hay retos. Reta a tu familia o a un amigo desde cualquier pregunta (⚔️).', 'No challenges yet. Challenge family or a friend from any question (⚔️).')))}</p>`}
      <button class="pri" id="ib-new" style="width:100%;margin-top:10px">⚔️ ${esc(tr(T('Ny utmaning: 10 frågor', 'Nuevo reto: 10 preguntas', 'New challenge: 10 questions')))}</button></section>`;
  }
  function friendsSheet() {
    const p = P(), fr = Object.entries(p.fr || {}), blk = Object.keys(p.blk || {});
    KF.modal(`<h2>${esc(tr(T('Mina vänner', 'Mis amigos', 'My friends')))}</h2>${fr.length ? `<div class="iblist">${fr.map(([a, f]) => `<div class="ibrow"><span class="av emo" style="background:var(--t1)">${esc(f.e || '🙂')}</span><span class="ibtxt"><b>${esc(KF.safeName(f.n))}</b>${f.pend ? `<small>${esc(tr(T('väntar på svar', 'pendiente', 'pending')))}</small>` : ''}</span><span class="ibact">${f.pend ? '' : `<button class="ghost" data-qm="${a}" aria-label="💬">💬</button>`}<button class="ghost" data-fx="${a}">${esc(tr(T('Ta bort', 'Quitar', 'Remove')))}</button><button class="ghost" data-fb="${a}" aria-label="${esc(tr(T('Blockera', 'Bloquear', 'Block')))}">🚫</button>${flag(a, f.n)}</span></div>`).join('')}</div>` : `<p class="small">${esc(tr(T('Inga vänner än.', 'Aún no tienes amigos aquí.', 'No friends yet.')))}</p>`}
      ${blk.length ? `<p class="small">${esc(tr(T('Blockerade', 'Bloqueados', 'Blocked')))}: ${blk.length} · <button class="linkbtn" id="fr-ub">${esc(tr(T('Häv blockering', 'Desbloquear todos', 'Unblock all')))}</button></p>` : ''}
      <button class="ghost" id="fr-x" style="margin-top:10px">${esc(t('close'))}</button>`, (m, close) => {
      m.querySelector('#fr-x').onclick = close;
      const done = () => { p.mt = Date.now(); KF.touch(); ensureBox(p).catch(() => { }); close(); V.family(); };
      m.querySelectorAll('[data-fx]').forEach(b => b.onclick = () => { delete p.fr[b.dataset.fx]; done(); });
      m.querySelectorAll('[data-fb]').forEach(b => b.onclick = () => { p.blk = p.blk || {}; p.blk[b.dataset.fb] = 1; delete p.fr[b.dataset.fb]; done(); });
      const ub = m.querySelector('#fr-ub'); if (ub) ub.onclick = () => { p.blk = {}; done(); };
      m.querySelectorAll('[data-qm]').forEach(b => b.onclick = () => { close(); quickMsg(b.dataset.qm); });
    });
  }
  function quickMsg(addr) {
    const f = (P().fr || {})[addr] || {};
    KF.modal(`<h2>💬 ${esc(f.n || '')}</h2><div class="iblist">${QM.map((q, k) => `<button class="ghost" data-m="${k}" style="text-align:start">${esc(tr(q))}</button>`).join('')}</div>
      <div class="row" style="margin-top:10px">${RX.map(r => `<button class="rxb" data-x="${r}">${r}</button>`).join('')}</div><button class="ghost" id="qm-x" style="margin-top:10px">${esc(t('close'))}</button>`, (m, close) => {
      m.querySelector('#qm-x').onclick = close;
      const go = (d) => send(addr, d).then(() => KF.toast(tr(T('Skickat!', '¡Enviado!', 'Sent!')), '💬 ')).catch(() => KF.toast(tr(T('Det gick inte.', 'No se pudo enviar.', 'Could not send.')), '⚠️ ')).finally(close);
      m.querySelectorAll('[data-m]').forEach(b => b.onclick = () => go({ k: 'qm', m: +b.dataset.m }));
      m.querySelectorAll('[data-x]').forEach(b => b.onclick = () => go({ k: 'rx', x: b.dataset.x }));
    });
  }
  async function act(b) {
    const x = items.find(i => i.id === b.dataset.id); if (!x) return; const p = P(), F = fb.F, del = () => F.deleteDoc(D('box', p.addr, 'in', x.id)).catch(() => { });
    const a = b.dataset.ib;
    if (a === 'acc') { p.fr = p.fr || {}; p.fr[x.fa] = { n: x.n, e: x.e, t: Date.now() }; p.mt = Date.now(); KF.touch(); await ensureBox(p); try { await send(x.fa, { k: 'acc' }); } catch (e) { } del(); }
    else if (a === 'del') del();
    else if (a === 'blk') { p.blk = p.blk || {}; p.blk[x.fa] = 1; if (p.fr) delete p.fr[x.fa]; p.mt = Date.now(); KF.touch(); ensureBox(p).catch(() => { }); del(); }
    else if (a === 'rx') { try { await send(x.fa, { k: 'rx', x: b.dataset.x }); KF.toast(tr(T('Skickat!', '¡Enviado!', 'Sent!')), b.dataset.x + ' '); } catch (e) { } del(); }
    else if (a === 'play') {
      const ids = (x.ids || []).filter(id => KF.QBY[id]); if (!ids.length) { del(); return KF.toast(tr(T('Frågan finns inte i din version. Uppdatera appen.', 'La pregunta no está en tu versión. Actualiza la app.', 'The question is not in your version. Update the app.'))); }
      KF.runDuel(ids, { n: x.n, e: x.e, s: x.k === 'q' ? null : x.s, from: x });
    }
  }
  // After playing a challenge from the inbox: send the result back and remove the item.
  KF.onDuelDone = (Q, ids, vs) => { if (!vs || !vs.from) return; const x = vs.from; send(x.fa, { k: 'res', ids, s: Q.right, r: x.k === 'q' ? 1 : (x.s || 0), re: x.id.slice(0, 24) }).catch(() => { }); fb && fb.F.deleteDoc(D('box', P().addr, 'in', x.id)).catch(() => { }); };

  function bindInbox() {
    const a = $('#ib-add'); if (!a) return; a.onclick = addFriend; $('#ib-fr').onclick = friendsSheet; $('#ib-new').onclick = () => KF.duelNew();
    document.querySelectorAll('[data-ib]').forEach(b => b.onclick = () => { b.disabled = true; act(b).catch(() => { }); });
  }
  // A list counts as seen only once it is really on the screen (the chat is further down the Family tab).
  const inView = { r: false, c: false }; let io = null;
  function watchSeen() {
    io && io.disconnect(); inView.r = inView.c = false;
    if (!('IntersectionObserver' in window)) { inView.r = inView.c = true; setTimeout(() => markSeen(['r', ...curKeys()]), 1500); return; }
    io = new IntersectionObserver(es => es.forEach(e => { const k = e.target.id === 'ibcard' ? 'r' : 'c'; inView[k] = e.isIntersecting;
      if (e.isIntersecting) setTimeout(() => { if (inView[k] && KF.route === 'family') markSeen(k === 'r' ? ['r'] : curKeys()); }, 1200); }), { threshold: .4 });
    ['ibcard', 'fchat'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
  }
  // ---------------- what the mailbox in the top bar shows (topbar.js) ----------------
  KF.mail = () => {
    if (!on() || broken || S.cur == null) return { ok: false, n: 0, chats: [], news: [] };
    const chats = [];
    if (famCode()) {
      const l = msgs.filter(m => !muted(m.i)).pop();
      chats.push({ k: 'all', n: nGroup(), t: l ? l.t : 0, last: l ? (l.i === S.cur ? l.x : KF.safeName(l.n) + ': ' + KF.shown(l.x)) : '' });
      S.profiles.forEach((q, i) => { if (i === S.cur || !KF.used(q) || !q.addr) return;
        const x = items.find(x => (x.k === 'dm' && x.fa === q.addr) || (x.k === 'dmo' && x.to === q.addr)); // newest first
        if (x) chats.push({ k: i, n: nFrom(q.addr), t: x.t, last: x.k === 'dmo' ? x.tx : KF.shown(x.tx), mine: x.k === 'dmo' }); });
    }
    return { ok: true, ready, linked: !!famCode(), n: unread(), chats, retos: nRetos(), news: items.filter(CHAL).slice(0, 4).map(x => itemRow(x, true)), ago: fmtT };
  };
  // Opens a conversation (k = 'all' or a profile index) or the challenges (k = 'r') on the Family tab.
  KF.openMail = (k) => {
    if (k !== 'r') chatWith = k === 'all' ? 'all' : [+k];
    KF.go('family');
    setTimeout(() => { const el = document.getElementById(k === 'r' ? 'ibcard' : 'fchat'); if (el) el.scrollIntoView({ block: 'start' }); }, 120);
  };
  const famView = V.family;
  V.family = () => {
    famView();
    if (!on()) return;
    const w = document.querySelector('#main .wrap'), h = w && w.querySelector('h1'); if (!w) return;
    // Valeria (Dec 14): the Sunday Cup and the week's points stay on top; challenges and chat come after them.
    const play = w.querySelector(':scope > h2'); if (play) play.insertAdjacentHTML('beforebegin', inboxCard() + chatCard()); else (h || w.firstChild).insertAdjacentHTML(h ? 'afterend' : 'beforebegin', inboxCard() + chatCard()); bindChat();
    bindInbox();
    // Opening the tab marks the Challenges and the open conversation as seen; other conversations keep their number.
    watchSeen();
    if (!ready || broken) refresh(); else if (fb) listenFam();
    // In the middle of a chat: something typed and not sent, or a message sent in the last 5 minutes.
    KF.mid = () => {
      const typed = draft.trim(), w = chatWith; if (!document.getElementById('fchat') || !(typed || Date.now() - wrote < 3e5)) return null;
      return { label: typed ? T('Tillbaka till meddelandet', 'Volver a tu mensaje', 'Back to your message') : T('Tillbaka till chatten', 'Volver al chat', 'Back to the chat'), resume: () => { chatWith = w; setTimeout(() => { const el = document.getElementById('fcf'); if (el) el.scrollIntoView({ block: 'center' }); }, 120); } };
    };
  };
  // Start: after the app has drawn, and again when the player changes.
  let lastCur = null; catchFriend();
  setInterval(() => { if (S.cur !== lastCur && S.cur != null) { lastCur = S.cur; curAddr = ''; refresh().then(offerFriend); } }, 1500);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(); });
})();
