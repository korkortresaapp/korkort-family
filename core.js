// Körkort Family – core: state, saving/sync, shared helpers, quiz engine, navigation.
// Other files (home.js, learn.js, play.js, family.js) add views to KF.V. KF.start() runs last.
window.KF = (() => {
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dkey = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => dkey(new Date());
  const weekKey = (d = new Date()) => { const x = new Date(d); const wd = (x.getDay() + 6) % 7; x.setDate(x.getDate() - wd); return dkey(x); };
  const LANGS = ['sv', 'es', 'en'];
  const VOICE = { sv: 'sv-SE', es: 'es-ES', en: 'en-GB' };
  const T = (sv, es, en) => ({ sv, es, en });
  const COLORS = ['#7650e8', '#2f76e8', '#d95f84', '#1a8a4a', '#ff8a3d', '#e63946', '#0f9fb5', '#b5179e', '#6a994e', '#f4a261'];
  const PALS = {
    lavender: { n: 'Lavender Pop', c: ['#7650e8', '#c8f26c', '#f4f1ff', '#2a2150'] },
    ocean: { n: 'Ocean Vibes', c: ['#2f76e8', '#66e3d5', '#eef5ff', '#17324f'] },
    peach: { n: 'Peach Club', c: ['#ef7fa0', '#ffbb80', '#fff4ee', '#6f3a55'] },
    midnight: { n: 'Midnight Neon', c: ['#1c2033', '#c2f55c', '#8068ff', '#f3f3f8'] },
    sverige: { n: 'Sverige', c: ['#0a4ea2', '#ffcd00', '#ffffff', '#10213f'] }
  };
  const DEFPAL = ['lavender', 'ocean', 'peach', 'midnight', 'sverige', 'lavender', 'ocean', 'peach', 'sverige', 'midnight'];
  const N = 10; // profiles per family (grandparents and friends too)

  // ---------------- state ----------------
  const KEY = 'korkortFamily.v1';
  const blank = (i) => ({ name: '', color: COLORS[i], pal: DEFPAL[i], lang: 'es', showSv: false, xp: 0, best: {}, failed: {}, ans: {}, exams: [], badges: {}, days: [], vids: {}, cross: {}, signOk: 0,
    run: 0, bestRun: 0, fixed: 0, jx: 0, err: {}, haz: {}, pk: {}, parks: 0, daily: {}, week: {}, dq: {}, lvOk: {}, lvMig: 0, wins: 0, real: 0, thr: {}, lic: {},
    car: { v: 0, paint: '#ff5d8f', rims: 0, plate: 'KRK 123' }, emo: '', parent: false, mt: 0, t: 0, rz: 0 });
  const S = { cur: null, own: null, lang: 'es', profiles: [...Array(N).keys()].map(blank), fam: { rewards: null, pin: '', given: {}, t: 0 } };
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (d && Array.isArray(d.profiles)) {
      S.own = d.own ?? null; S.cur = S.own ?? d.cur ?? null; S.lang = d.lang || 'es';
      d.profiles.forEach((p, i) => { if (i < N) S.profiles[i] = Object.assign(blank(i), p, { car: Object.assign(blank(i).car, p.car || {}) }); });
      if (d.fam) S.fam = Object.assign(S.fam, d.fam);
    }
  } catch (e) { }
  const P = () => S.profiles[S.cur ?? 0];
  const L = () => (S.cur == null ? S.lang : P().lang);
  const t = (k) => (KF_I18N[L()][k] ?? KF_I18N.en[k] ?? k);
  const tr = (o) => (o ? (o[L()] ?? o.en) : '');
  // A profile someone has really used (named or with progress).
  const used = (p) => !!(p && (p.name || p.xp > 0 || Object.keys(p.ans || {}).length));
  const active = () => { const a = S.profiles.map((p, i) => i).filter(i => used(S.profiles[i]) || i === S.cur); return a.length ? a : [0, 1, 2, 3]; };
  const pname = (i) => S.profiles[i].name || (t('player') + ' ' + (i + 1));
  // Saving can fail (storage full, some private modes). Say so once a minute instead of failing silently;
  // the session keeps the progress in memory and the next successful save writes all of it.
  let saveFailAt = 0, saveRetry = 0;
  function saveLocal() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); if (saveFailAt) { saveFailAt = 0; try { toast(tr(T('Sparat igen på den här telefonen.', 'Guardado de nuevo en este móvil.', 'Saved again on this phone.')), '✅'); } catch (x) { } } }
    catch (e) { const now = Date.now(); clearTimeout(saveRetry); saveRetry = setTimeout(saveLocal, 30000); if (now - saveFailAt > 60000) { saveFailAt = now; try { toast(tr(T('Kunde inte spara på den här telefonen (fullt minne eller privat läge). Stäng inte appen – vi försöker igen.', 'No se pudo guardar en este móvil (memoria llena o modo privado). No cierres la app: lo volvemos a intentar.', 'Could not save on this phone (storage full or private mode). Keep the app open – we will try again.')), '⚠️'); } catch (x) { } } }
  }
  function touch(i = S.cur) { S.profiles[i].t = Date.now(); saveLocal(); Sync.dirty('p' + i); }
  // Start one profile from zero. keepName: keep name, colour, language and theme. Other profiles are not touched.
  function resetProfile(i, keepName = true) {
    try { localStorage.setItem(KEY + '.beforeReset.' + i, JSON.stringify(S.profiles[i])); } catch (e) { }
    delete shownAll()[i]; try { localStorage.setItem(SHOWNKEY, JSON.stringify(shownAll())); } catch (e) { }
    const o = S.profiles[i], n = blank(i);
    if (keepName) ['name', 'emo', 'color', 'pal', 'lang', 'showSv', 'parent'].forEach(k => n[k] = o[k]);
    n.rz = Date.now(); n.mt = n.rz; S.profiles[i] = n;
    if (!keepName && S.cur === i) S.cur = null; if (!keepName && S.own === i) S.own = null;
    touch(i);
  }
  function touchFam() { S.fam.t = Date.now(); saveLocal(); Sync.dirty('fam'); }
  // Parent PIN: only a salted hash (fam.ph) is stored and synced, never the digits, so no screen,
  // backup code or synced copy can show it. Older versions kept the digits in fam.pin: fixPin() replaces them.
  const hasPin = () => !!(S.fam.ph || S.fam.pin);
  async function pinHash(v) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('korkort-family-parent-pin|' + v));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  async function checkPin(v) { v = String(v || ''); if (!/^\d{4}$/.test(v)) return false; if (S.fam.pin) return v === S.fam.pin; return !!S.fam.ph && (await pinHash(v)) === S.fam.ph; }
  async function savePin(v) { S.fam.ph = await pinHash(v); S.fam.pin = ''; touchFam(); }
  async function fixPin() { if (!S.fam.pin) return; const v = S.fam.pin; try { const h = await pinHash(v); if (S.fam.pin === v) { S.fam.ph = h; S.fam.pin = ''; touchFam(); } } catch (e) { } }

  // Merge two copies of one profile: progress only grows, nothing earned is ever lost.
  function merge(a, b) {
    if (!a) return b; if (!b) return a;
    // "Start from zero": the newest reset wins, so a reset on one phone reaches the others.
    if ((a.rz || 0) !== (b.rz || 0)) return JSON.parse(JSON.stringify((a.rz || 0) > (b.rz || 0) ? a : b));
    const r = JSON.parse(JSON.stringify((b.mt || 0) > (a.mt || 0) ? b : a));
    ['xp', 'signOk', 'bestRun', 'fixed', 'jx', 'parks', 'wins', 'real', 'lvMig'].forEach(k => r[k] = Math.max(a[k] || 0, b[k] || 0));
    const maxMap = (k) => { r[k] = {}; for (const x of new Set([...Object.keys(a[k] || {}), ...Object.keys(b[k] || {})])) r[k][x] = Math.max((a[k] || {})[x] || 0, (b[k] || {})[x] || 0); };
    ['best', 'failed', 'daily', 'week', 'err', 'haz', 'vids', 'cross', 'dq', 'lvOk', 'thr', 'pk'].forEach(maxMap);
    // Licence guide ticks: { 'b:0': time }, negative when unticked. The latest tap wins.
    r.lic = {}; for (const k of new Set([...Object.keys(a.lic || {}), ...Object.keys(b.lic || {})])) { const x = (a.lic || {})[k] || 0, y = (b.lic || {})[k] || 0; r.lic[k] = Math.abs(y) > Math.abs(x) ? y : x; }
    r.ans = {}; for (const k of new Set([...Object.keys(a.ans || {}), ...Object.keys(b.ans || {})])) { const x = (a.ans || {})[k], y = (b.ans || {})[k]; if (!x || !y) { r.ans[k] = x || y; continue; }
      // Counters come from the copy with more answers; the review schedule from the latest answer,
      // so a wrong answer on another phone brings the question back sooner.
      // Ties are broken the same way whichever copy comes first, so both phones end up equal.
      const tot = (v) => [v[0] + v[1], v[0], v[5] || 0], gt = (u, v) => { for (let n = 0; n < 3; n++) if (u[n] !== v[n]) return u[n] > v[n]; return false; };
      const c = gt(tot(y), tot(x)) ? y : x, s = (y[5] || 0) > (x[5] || 0) || ((y[5] || 0) === (x[5] || 0) && JSON.stringify(y) > JSON.stringify(x)) ? y : x;
      r.ans[k] = [c[0], c[1], ...s.slice(2)]; }
    const ex = {}; [...(a.exams || []), ...(b.exams || [])].forEach(e => ex[e.d] = e); r.exams = Object.values(ex).sort((x, y) => x.d - y.d).slice(-60);
    r.badges = Object.assign({}, b.badges, a.badges);
    // Chosen prizes: the first choice of each level is kept, whichever phone made it.
    r.rwc = {}; for (const k of new Set([...Object.keys(a.rwc || {}), ...Object.keys(b.rwc || {})])) { const x = (a.rwc || {})[k], y = (b.rwc || {})[k]; r.rwc[k] = !x ? y : !y ? x : (y.d || 0) < (x.d || 0) ? y : x; }
    r.days = [...new Set([...(a.days || []), ...(b.days || [])])].sort().slice(-400);
    r.t = Math.max(a.t || 0, b.t || 0); r.mt = Math.max(a.mt || 0, b.mt || 0);
    return r;
  }

  // ---------------- family sync (Firebase, free plan) ----------------
  // The family shares a secret code. Data lives in Firestore at families/{code}/docs/{p0..p9, fam},
  // each doc { p: JSON string, t: time }. localStorage stays the offline copy, and merge() means
  // progress only grows, so nothing earned is ever lost. Without firebase-config.js values, the app
  // simply saves on this phone as before.
  const VER = ((document.currentScript && /[?&]v=(\d+)/.exec(document.currentScript.src)) || [])[1] || '';
  const CODEKEY = 'korkortFamily.code', FBV = '13.5.0';
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const normCode = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '').split('').filter(ch => ABC.includes(ch)).join('');
  const fmtCode = (c) => c.replace(/(.{4})(?=.)/g, '$1-');
  const normProfile = (i, p) => Object.assign(blank(i), p, { car: Object.assign(blank(i).car, (p && p.car) || {}) });
  const Sync = (() => {
    let fb = null, ready = false, pending = new Set(), timer = null, busy = false, on = false, unsub = null;
    let code = ''; try { code = normCode(localStorage.getItem(CODEKEY)); } catch (e) { }
    const ids = () => [...S.profiles.map((_, i) => 'p' + i), 'fam'];
    const local = (id) => id === 'fam' ? S.fam : S.profiles[+id.slice(1)];
    const configured = () => !!(window.KF_FIREBASE && window.KF_FIREBASE.apiKey && window.KF_FIREBASE.projectId);
    async function lib() {
      if (fb) return fb;
      if (!configured()) throw new Error('noconfig');
      const base = 'https://www.gstatic.com/firebasejs/' + FBV + '/';
      const [A, Au, F] = await Promise.all(['app', 'auth', 'firestore'].map(m => import(base + 'firebase-' + m + '.js')));
      const app = A.initializeApp(window.KF_FIREBASE), auth = Au.getAuth(app), db = F.getFirestore(app);
      const emu = window.KF_FIREBASE_EMU; // only used by tests
      if (emu) { Au.connectAuthEmulator(auth, 'http://' + emu.auth, { disableWarnings: true }); F.connectFirestoreEmulator(db, emu.host, emu.port); }
      await auth.authStateReady(); if (!auth.currentUser) await Au.signInAnonymously(auth);
      fb = { F, db, auth }; return fb;
    }
    const col = (c) => fb.F.collection(fb.db, 'families', c, 'docs');
    const put = (c, id) => fb.F.setDoc(fb.F.doc(fb.db, 'families', c, 'docs', id), { p: JSON.stringify(local(id)), t: Date.now() });
    function apply(id, remote) {
      if (id === 'fam') { if ((remote.t || 0) > (S.fam.t || 0)) { S.fam = Object.assign(S.fam, remote); fixPin(); return true; } if ((remote.t || 0) < (S.fam.t || 0)) pending.add(id); return false; }
      const i = +id.slice(1); if (!(i >= 0 && i < N)) return false;
      const before = JSON.stringify(S.profiles[i]), rem = normProfile(i, remote), m = merge(S.profiles[i], rem); migrateLv(m);
      if (JSON.stringify(m) !== JSON.stringify(rem)) pending.add(id);
      if (JSON.stringify(m) !== before) { S.profiles[i] = m; return true; }
      return false;
    }
    async function listen() {
      if (!code || !configured()) { on = false; status(); return; }
      try {
        await lib(); unsub && unsub(); ready = false;
        unsub = fb.F.onSnapshot(col(code), { includeMetadataChanges: true }, snap => {
          if (snap.metadata.fromCache) { on = false; status(); return; }
          let changed = false; const seen = new Set();
          snap.forEach(d => { seen.add(d.id); let r = null; try { r = JSON.parse(d.data().p); } catch (e) { } if (r && ids().includes(d.id) && apply(d.id, r)) changed = true; });
          ids().forEach(id => { if (!seen.has(id) && (id === 'fam' || used(local(id)))) pending.add(id); });
          ready = true; on = true; status();
          if (changed) { saveLocal(); KF.soft(); }
          kick();
        }, () => { on = false; status(); });
      } catch (e) { on = false; status(); setTimeout(listen, 60000); }
    }
    function kick(ms = 1500) { clearTimeout(timer); timer = setTimeout(flush, ms); }
    async function flush() {
      if (!fb || !ready || busy || !code || wiping) return; busy = true;
      let failed = false;
      for (const id of [...pending]) { pending.delete(id); try { await put(code, id); } catch (e) { pending.add(id); failed = true; break; } }
      busy = false; if (pending.size) kick(failed ? 30000 : 1500);
    }
    function genCode() { const b = new Uint8Array(16); crypto.getRandomValues(b); return [...b].map(x => ABC[x % 32]).join(''); }
    // First phone: make a new family code and upload this phone's profiles.
    async function create() {
      await lib(); const c = genCode();
      await Promise.all(ids().filter(id => id === 'fam' || used(local(id))).map(id => put(c, id)));
      code = c; localStorage.setItem(CODEKEY, c); listen(); return fmtCode(c);
    }
    // Other phones: join with the code. Local profiles go to the family profile with the same name,
    // otherwise to a free place. Nothing is deleted: a copy of this phone's data is kept first.
    async function join(raw) {
      const c = normCode(raw); if (c.length !== 16) throw new Error('badcode');
      await lib();
      const snap = await fb.F.getDocsFromServer(col(c));
      if (snap.empty) throw new Error('notfound');
      const rem = {}; snap.forEach(d => { try { rem[d.id] = JSON.parse(d.data().p); } catch (e) { } });
      try { localStorage.setItem(KEY + '.beforeJoin', JSON.stringify(S)); } catch (e) { }
      if (rem.fam && (rem.fam.t || 0) >= (S.fam.t || 0)) { S.fam = Object.assign(S.fam, rem.fam); fixPin(); }
      // A PIN made on this phone never comes along: only the family's own PIN counts.
      S.fam.ph = (rem.fam && rem.fam.ph) || ''; S.fam.pin = (rem.fam && rem.fam.pin) || ''; ['rc', 'pr', 'pc'].forEach(k => { S.fam[k] = (rem.fam && rem.fam[k]) || null; }); fixPin();
      const R = S.profiles.map((_, i) => rem['p' + i] ? normProfile(i, rem['p' + i]) : blank(i));
      const nm = (p) => (p.name || '').trim().toLowerCase();
      const target = new Set(), map = {}, left = [], same = new Set(); // same = joined to a profile that already existed
      S.profiles.forEach((p, i) => {
        if (!used(p)) return;
        let j = nm(p) ? R.findIndex((r, k) => !target.has(k) && used(r) && nm(r) === nm(p)) : -1;
        if (j < 0) j = R.findIndex((r, k) => !target.has(k) && !used(r));
        if (j < 0) { left.push(p); return; }
        target.add(j); map[i] = j; if (used(R[j])) same.add(i); R[j] = merge(R[j], p); R[j].parent = !!(rem['p' + j] || {}).parent; R[j].t = R[j].mt = Date.now(); // joining never makes anyone a parent
      });
      if (left.length) try { localStorage.setItem(KEY + '.left', JSON.stringify(left)); } catch (e) { }
      R.forEach(migrateLv); S.profiles = R; S.cur = S.cur != null && map[S.cur] != null && !(same.has(S.cur) && hasPin()) ? map[S.cur] : null; S.own = S.cur; // an existing profile needs the parent PIN (owner.js)
      Object.values(map).forEach(j => pending.add('p' + j)); pending.add('fam');
      code = c; localStorage.setItem(CODEKEY, c); saveLocal(); listen();
      return { joined: Object.keys(map).length, left: left.length };
    }
    function leave() { unsub && unsub(); unsub = null; code = ''; ready = false; on = false; localStorage.removeItem(CODEKEY); status(); }
    // Erase this family's copy in the cloud, then unlink this phone. Other linked phones keep their own copy.
    // Since Dec 14 (right to erasure) this also deletes the family group chat and every profile's mailbox
    // (challenges, friend list and private messages, see KF.eraseBox in inbox.js). Progress stays on this phone.
    let wiping = false;
    async function wipe() {
      if (!code) return; await lib();
      const F = fb.F;
      if (KF.eraseBox) for (const p of S.profiles) if (p.addr && p.sk) { try { await KF.eraseBox(p); } catch (e) { console.warn('eraseBox', e && e.message); } }
      wiping = true; pending.clear();
      try { const m = await F.getDocsFromServer(F.collection(fb.db, 'families', code, 'msgs')); await Promise.all(m.docs.map(d => F.deleteDoc(d.ref))); } catch (e) { console.warn('msgs', e && e.message); }
      try {
        const snap = await F.getDocsFromServer(col(code));
        await Promise.all(snap.docs.map(d => F.deleteDoc(d.ref)));
      } finally { wiping = false; }
      pending.clear(); leave(); saveLocal();
    }
    // Anonymous usage count for the beta: once a day each device adds 1 to that day's counter
    // (and 1 to the total on its first day). Nothing identifies the device or the person.
    const STATKEY = 'korkortFamily.stats', PINGKEY = 'korkortFamily.ping', INSTKEY = 'korkortFamily.inst';
    const statsOn = () => { try { return localStorage.getItem(STATKEY) !== 'off'; } catch (e) { return false; } };
    function setStats(v) { try { localStorage.setItem(STATKEY, v ? 'on' : 'off'); } catch (e) { } }
    async function ping() {
      if (!configured() || !statsOn() || !navigator.onLine) return;
      const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      try { if (localStorage.getItem(PINGKEY) === day) return; } catch (e) { return; }
      try {
        await lib(); const F = fb.F, one = F.increment(1), first = !localStorage.getItem(INSTKEY);
        const data = { devices: one }; if (code) data.family = one; if (first) data.installs = one;
        await F.setDoc(F.doc(fb.db, 'usage', day), data, { merge: true });
        if (first) { await F.setDoc(F.doc(fb.db, 'usage', 'total'), { installs: one }, { merge: true }); localStorage.setItem(INSTKEY, day); }
        localStorage.setItem(PINGKEY, day);
      } catch (e) { }
    }
    // Beta feedback: free text, the kind, the app language and version, a question id when reporting one,
    // and up to 2 screenshots already shrunk to small JPEGs (data URLs). "at" is the server time, used to
    // delete it after 90 days. The phone keeps the random id so it can later read the answer (fbstatus/{id}).
    const MINEKEY = 'korkortFamily.fbMine', DAY = 864e5;
    const mine = () => { try { return JSON.parse(localStorage.getItem(MINEKEY) || '[]').filter(x => x && x.id && Date.now() - x.t < 100 * DAY); } catch (e) { return []; } };
    const saveMine = (l) => { try { localStorage.setItem(MINEKEY, JSON.stringify(l)); } catch (e) { } };
    const mineRead = () => { const l = mine(); if (l.some(x => x.un)) { l.forEach(x => { delete x.un; }); saveMine(l); } };
    async function feedback(kind, text, q, img) {
      await lib(); const F = fb.F;
      const data = { kind, text: String(text).slice(0, 1000), lang: L(), v: VER, q: q || '', t: Date.now(), at: F.serverTimestamp() };
      if (img && img.length) data.img = img.slice(0, 2);
      const ref = await F.addDoc(F.collection(fb.db, 'feedback'), data);
      saveMine([...mine(), { id: ref.id, t: Date.now(), k: kind, q: q || '', s: '' }]);
      return ref.id;
    }
    // Valeria's phone only: after she signs in once in admin.html with the app's Google account,
    // that page leaves a flag here, and the app counts feedback that arrived since she last opened it.
    const ADMKEY = 'korkortFamily.admin', ADMEMAIL = 'korkortresa.app@gmail.com';
    const isAdminPhone = () => { try { return localStorage.getItem(ADMKEY) === '1'; } catch (e) { return false; } };
    async function adminNew() {
      if (!configured() || !isAdminPhone() || !navigator.onLine) return null;
      try {
        await lib(); const u = fb.auth.currentUser;
        if (!u || u.isAnonymous || u.email !== ADMEMAIL) return null;
        const seen = +localStorage.getItem(ADMKEY + '.seen') || 0, F = fb.F;
        const c = await F.getCountFromServer(F.query(F.collection(fb.db, 'feedback'), F.where('t', '>', seen)));
        return c.data().count;
      } catch (e) { return null; }
    }
    // Answers to this phone's feedback: Valeria marks a report as seen, fixed or answered in admin.html.
    // Checked at most every 6 hours; each new answer is shown once.
    async function replies(force) {
      const l = mine(); saveMine(l);
      if (!configured() || !navigator.onLine || !l.length) return [];
      try { if (!force && Date.now() - (+localStorage.getItem(MINEKEY + '.chk') || 0) < 6 * 3600e3) return []; } catch (e) { return []; }
      const out = [];
      try {
        await lib();
        for (const x of l) {
          const d = await fb.F.getDoc(fb.F.doc(fb.db, 'fbstatus', x.id));
          if (!d.exists()) continue;
          const r = d.data(), key = r.st + ':' + r.t;
          if (x.s !== key || x.st == null) { Object.assign(x, { st: r.st, r: r.r || '' }); } // kept, so the mailbox can show it again
          if (x.s !== key) { x.s = key; x.un = 1; out.push({ id: x.id, k: x.k, ft: x.t, st: r.st, r: r.r || '' }); }
        }
        saveMine(l); localStorage.setItem(MINEKEY + '.chk', String(Date.now()));
      } catch (e) { }
      return out;
    }
    return {
      init: () => { listen(); setTimeout(ping, 4000); setTimeout(() => KF.showReplies && KF.showReplies(), 7000); setTimeout(() => KF.adminNudge && KF.adminNudge(), 9000); }, create, join, leave, wipe, configured, feedback, replies, mine, mineRead, isAdminPhone, adminNew, statsOn, setStats,
      get saved() { return on && ready && !busy && !pending.size; }, // everything on this phone is in the family copy
      dirty(id) { pending.add(id); if (fb && ready) kick(); },
      lib, // inbox.js (challenges between family and friends) uses the same Firebase app and anonymous user
      get on() { return on; }, get linked() { return !!code; }, get code() { return code ? fmtCode(code) : ''; }
    };
  })();
  function status() { document.querySelectorAll('.syncstat').forEach(el => el.textContent = Sync.on ? t('syncOn') : Sync.linked ? t('syncWait') : t('syncOff')); }

  // ---------------- levels ("Road to Körkort") ----------------
  // q: which question levels from questions.js feed this level's Boss test.
  const LEVELS = [
    { n: 'Rookie', m: T('Grundregler och ansvar', 'Normas básicas', 'Basic rules'), q: [1], veh: 'bike', learn: ['signs'] },
    { n: 'Sign Hunter', m: T('Vägmärken', 'Señales de tráfico', 'Road signs'), q: [2, 3], veh: 'scooter', learn: ['signs', 'signquiz'] },
    { n: 'City Explorer', m: T('Korsningar och företräde', 'Cruces y prioridades', 'Junctions and priority'), q: [4], veh: 'mini', learn: ['cross', 'gen'] },
    { n: 'Traffic Hero', m: T('Stad, parkering och cirkulation', 'Ciudad, aparcar y glorietas', 'City, parking and roundabouts'), q: [7], veh: 'paint', learn: ['err', 'park', 'video:round'] },
    { n: 'Road Master', m: T('Fart, avstånd och motorväg', 'Velocidad, distancia y autopista', 'Speed, distance and motorways'), q: [5, 6], veh: 'sport', learn: ['lab', 'video:zip', 'video:gap'] },
    { n: 'Winter Warrior', m: T('Snö, is och mörker', 'Nieve, hielo y oscuridad', 'Snow, ice and darkness'), q: [8], veh: 'suv', learn: ['lab', 'video:dark'] },
    { n: 'Safety Expert', m: T('Säkerhet och risker', 'Seguridad y riesgos', 'Safety and risks'), q: [9, 10], veh: 'ev', learn: ['haz', 'video:blind'] },
    { n: 'Pro Driver', m: T('Svåra situationer, blandat', 'Situaciones complejas, mezcla', 'Complex situations, mixed'), q: 'mix', veh: 'premium', learn: ['gen', 'err', 'haz'] },
    { n: 'Exam Challenger', m: T('Klara ett helt provtest', 'Aprobar un simulacro completo', 'Pass a full mock test'), q: 'exam', veh: 'garage', learn: ['exam'] },
    { n: 'Körkort Champion', m: T('Mästare på teorin: 20 frågor, 90 %', 'Dominio de la teoría: 20 preguntas, 90 %', 'Theory master: 20 questions, 90 %'), q: 'final', veh: 'trophy', learn: ['exam'] }
  ];
  const levelIds = (lv) => { const q = LEVELS[lv - 1].q; return Array.isArray(q) ? KF_QUESTIONS.filter(x => q.includes(x.lv)).map(x => x.id) : []; };
  // Levels take real study (Dec 2026, Valeria: "months"). To finish a level you need
  //  1) mastery: a share of the level's questions answered right on 3 separate occasions (spaced box >= 3:
  //     right, again 1+ day later, again 3+ days later), 2) enough practice days in total, and 3) the Boss test.
  // Levels already won are kept (lvOk), including those won under the old, easier rule.
  const REQ = [ // [share of pool mastered, total practice days, boss %]
    [0.8, 3, 85], [0.8, 8, 85], [0.8, 14, 85], [0.8, 20, 85], [0.8, 28, 85], [0.8, 36, 85], [0.8, 45, 85], [0.6, 54, 85], [0.7, 62, 0], [0.85, 70, 90]];
  const levelPool = (lv) => lv <= 7 ? levelIds(lv) : Object.keys(QBY);
  const mastered = (p, id) => ((p.ans[id] || [])[3] || 0) >= 3;
  // Would a right answer now move this question one step up? Not if it was already right and its review is not due yet.
  // Answers saved before spaced review existed have no date and always count.
  const DUE_SLACK = 2 * 3600e3;
  const advances = (a) => !a || !(a[3] > 0) || !a[4] || Date.now() >= a[4] - DUE_SLACK;
  function req(p, lv) {
    const [share, days, boss] = REQ[lv - 1], pool = levelPool(lv), need = Math.ceil(pool.length * share);
    // steps = how many questions have 0, 1, 2 or 3 of the 3 right answers; now = questions that can move up right now;
    // next = when the next one becomes due if none can.
    const steps = [0, 0, 0, 0]; let now = 0, next = 0;
    pool.forEach(id => { const a = p.ans[id], b = Math.min(3, (a && a[3]) || 0); steps[b]++;
      if (b < 3) { if (advances(a)) now++; else next = next ? Math.min(next, a[4]) : a[4]; } });
    const m = steps[3], d = p.days.length, okM = m >= need, okD = d >= days;
    // The bar moves with every step, not only when a question is fully mastered (best `need` questions, 3 steps each).
    let left = need, sum = 0; for (let b = 3; b > 0 && left > 0; b--) { const n = Math.min(left, steps[b]); sum += n * b; left -= n; }
    return { pool: pool.length, m, need, d, days, boss, okM, okD, steps, now, next, ready: okM && okD, pc: Math.round(100 * (0.65 * sum / (3 * need) + 0.35 * Math.min(1, d / days))) };
  }
  // "tomorrow", "today from 22:30" or "Friday 26 Dec" for a review date.
  function whenTxt(ms) {
    const day = (x) => { const d = new Date(x); d.setHours(12, 0, 0, 0); return Math.round(d.getTime() / 864e5); }, n = day(ms - DUE_SLACK) - day(Date.now());
    const hm = new Date(ms - DUE_SLACK).toLocaleTimeString('sv', { hour: '2-digit', minute: '2-digit' });
    return n <= 0 ? tr(T(`i dag från ${hm}`, `hoy desde las ${hm}`, `today from ${hm}`)) : n === 1 ? tr(T('i morgon', 'mañana', 'tomorrow'))
      : (L() === 'es' ? 'el ' : L() === 'en' ? 'on ' : 'på ') + new Date(ms - DUE_SLACK).toLocaleDateString(L(), { weekday: 'long', day: 'numeric', month: 'short' });
  }
  // One line under an answer that counted: where this question stands for the player's current level.
  function levelNote(id, ok, adv) {
    const p = P(), lv = curLevel(p), a = p.ans[id]; if (!a || p.free || !levelPool(lv).includes(id)) return '';
    const b = Math.min(3, a[3] || 0), w = b < 3 && a[4] ? whenTxt(a[4]) : '';
    const s = !ok ? T('frågan börjar om på 0 av 3 rätt. Du kan svara rätt redan i dag.', 'la pregunta vuelve a 0 de 3 aciertos. Puedes acertarla hoy mismo.', 'the question goes back to 0 of 3 right answers. You can get it right today.')
      : b >= 3 ? T('frågan är behärskad ✅', 'pregunta dominada ✅', 'question mastered ✅')
      : adv ? T(`${b} av 3 rätt. Nästa räknas ${w}.`, `${b} de 3 aciertos. El siguiente cuenta ${w}.`, `${b} of 3 right answers. The next one counts ${w}.`)
      : T(`fortfarande ${b} av 3 rätt, den räknades redan. Nästa räknas ${w}.`, `sigue en ${b} de 3 aciertos, ya había contado. El siguiente cuenta ${w}.`, `still ${b} of 3 right answers, it had already counted. The next one counts ${w}.`);
    return `<p class="small ptsnote">📈 ${esc(t('level'))} ${lv}: ${esc(tr(s))}</p>`;
  }
  const oldPassed = (p, lv) => lv === 9 ? p.exams.some(e => e.full && e.pass && !e.free) || (p.best[9] || 0) >= 80 : (p.best[lv] || 0) >= (lv === 10 ? 90 : 80);
  function migrateLv(p) { if (p.lvMig) return; p.lvOk = p.lvOk || {}; for (let l = 1; l <= 10 && oldPassed(p, l); l++) p.lvOk[l] = p.lvOk[l] || 1; p.lvMig = 1; }
  const passed = (p, lv) => !!(p.lvOk || {})[lv];
  function winLevel(p, lv) { p.lvOk = p.lvOk || {}; if (!p.lvOk[lv]) { p.lvOk[lv] = Date.now(); return true; } return false; }
  const unlocked = (p, lv) => lv === 1 || passed(p, lv - 1);
  const curLevel = (p) => { for (let l = 1; l <= 10; l++) if (!passed(p, l)) return l; return 10; };
  const starsOf = (pct) => pct >= 100 ? 3 : pct >= 80 ? 2 : pct >= 60 ? 1 : 0;

  // ---------------- questions ----------------
  const QBY = {};
  KF_QUESTIONS.forEach(q => QBY[q.id] = q);
  // A sign marked dup is the same official sign as another id (D2: keepRight/mandPass). The id stays so
  // saved progress and questions keep working, but it gets no card or recognition question of its own.
  const SIGNQ = KF_SIGNS.filter(s => !s.dup).map(s => ({ id: 's_' + s.id, lv: s.lv || 2, src: 'VMF', sign: s.id, isSign: true }));
  SIGNQ.forEach(q => QBY[q.id] = q);
  // Progressive unlock: a question opens when the player reaches the game level that teaches its topic.
  // Earlier questions stay open for review. The full mock exam uses every question.
  const TOPIC_LV = {}; LEVELS.forEach((L1, i) => { if (Array.isArray(L1.q)) L1.q.forEach(tp => { if (!TOPIC_LV[tp]) TOPIC_LV[tp] = i + 1; }); });
  const openUpTo = (lv) => Object.keys(QBY).filter(id => (TOPIC_LV[QBY[id].lv] || 1) <= lv);
  // Free mode (Valeria, Dec 13): everything open for practice, e.g. when the exam is soon.
  // It never wins levels or prizes; answers still feed the spaced review.
  const free = (p) => !!(p && p.free);
  const openIds = (p) => free(p) ? Object.keys(QBY) : openUpTo(curLevel(p));
  // Wrong answers for a sign question: signs that are easy to mix up with it (signs-confuse.js),
  // never one with the same artwork or the same name. Only a sign with too few of them gets
  // signs of its own category, and only then any sign.
  function signFoils(s) {
    const ok = (x) => x && x.id !== s.id && !x.dup && x.svg !== s.svg && LANGS.every(l => x.n[l] !== s.n[l]);
    const pick = [], seen = new Set();
    const add = (xs) => { for (const x of shuffle(xs)) { if (pick.length >= 3) return; if (ok(x) && !seen.has(x.n.es)) { seen.add(x.n.es); pick.push(x); } } };
    add(((window.KF_SIGN_CONFUSE || {})[s.id] || []).map(id => KF_SIGN[id]));
    add(KF_SIGNS.filter(x => x.cat === s.cat));
    add(KF_SIGNS);
    return pick;
  }
  function item(id) {
    const q = QBY[id], v = {};
    if (q.isSign) {
      const s = KF_SIGN[q.sign], others = signFoils(s);
      LANGS.forEach(l => v[l] = { q: KF_I18N[l].whatSign, opts: [s.n[l], ...others.map(o => o.n[l])], ex: s.m[l] });
    } else LANGS.forEach(l => { const [m, ex] = q.t[l].split('#'); const p = m.split('|'); v[l] = { q: p[0], opts: p.slice(1), ex }; });
    return { id, q, v, order: shuffle([...Array(v.es.opts.length).keys()]), pick: null };
  }
  // A generated junction as a quiz item ("visual question").
  function jxItem() {
    const sc = KF_genJunction(), first = sc.order[0][0], v = {};
    const o = { sv: ['Bil A kör först', 'Bil B kör först', 'Den som kom först'], es: ['Pasa primero el coche A', 'Pasa primero el coche B', 'El que llegó antes'], en: ['Car A goes first', 'Car B goes first', 'Whoever arrived first'] };
    LANGS.forEach(l => v[l] = { q: KF_I18N[l].whoFirst, opts: first === 'A' ? [o[l][0], o[l][1], o[l][2]] : [o[l][1], o[l][0], o[l][2]], ex: sc.ex[l] });
    return { id: 'jx', q: { src: sc.src, scene: sc, lv: 3 }, v, order: shuffle([0, 1, 2]), pick: null };
  }
  const SR_DAYS = [1, 3, 7, 21];
  // Questions due for review, most urgent first. Answers saved before spaced review existed have no date:
  // the ones still weak come first, the rest count as due (after anything overdue) so they get scheduled.
  function dueIds(p) {
    const now = Date.now(), weak = (a) => a[2] === 0 || a[1] > a[0];
    const key = (a) => a[4] != null ? a[4] : weak(a) ? 0 : now;
    return Object.entries(p.ans).filter(([id, a]) => QBY[id] && key(a) <= now).sort((x, y) => key(x[1]) - key(y[1]) || weak(y[1]) - weak(x[1])).map(([id]) => id);
  }
  // When each question was last on screen on this phone, per profile. Practice answers are not saved in the
  // profile, so without this a new round could not know what the last one asked.
  const SHOWNKEY = KEY + '.shown';
  let shown = null;
  const shownAll = () => { if (!shown) { try { shown = JSON.parse(localStorage.getItem(SHOWNKEY) || '{}') || {}; } catch (e) { shown = {}; } } return shown; };
  function markShown(id) { const s = shownAll(), m = s[S.cur] = s[S.cur] || {}; m[id] = Date.now(); try { localStorage.setItem(SHOWNKEY, JSON.stringify(s)); } catch (e) { } }
  const shownAt = (p, id) => Math.max((shownAll()[S.profiles.indexOf(p)] || {})[id] || 0, (p.ans[id] || [])[5] || 0);
  // The last ten questions on screen, if that was in the last half hour.
  const lastRound = (p) => new Set(Object.keys(QBY).map(id => [id, shownAt(p, id)]).filter(x => x[1] >= Date.now() - 30 * 60000).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0]));
  // Order ids so that nothing asked in the last half hour comes back while there is something else to ask.
  // The given order is kept inside each group; the ones just asked come last, longest ago first.
  function notJustAsked(p, ids) {
    const from = Date.now() - 30 * 60000, at = new Map(ids.map(id => [id, shownAt(p, id)]));
    return [...ids.filter(id => at.get(id) < from), ...ids.filter(id => at.get(id) >= from).sort((a, b) => at.get(a) - at.get(b))];
  }

  // ---------------- practice vs scoring ----------------
  // Every profile starts in practice: answers add no points, no level progress, no practice days, no marks.
  // Scoring starts only when the profile switches it on (after a warning) or opens a graded round
  // (Boss, mock exam, daily challenge, battles, friend challenges), which always warns before it starts.
  // record/addXp/markDay/addWeek do nothing while this is false, so every screen follows the same rule.
  function counting() {
    if (S.cur == null) return false;
    if (route === 'quiz' && quiz) return quiz.graded ? true : quiz.practice ? false : !!P().pts;
    if (route === 'exam') return true;
    return !!P().pts;
  }
  const PTS_ON = () => tr(T('Från och med nu ger dina svar poäng och räknas för din nivå, dina övningsdagar och dina resultat. Du kan gå tillbaka till övning när du vill.',
    'A partir de ahora tus respuestas suman puntos y cuentan para tu nivel, tus días de práctica y tus resultados. Puedes volver a práctica cuando quieras.',
    'From now on your answers earn points and count for your level, your practice days and your results. You can go back to practice whenever you like.'));
  function setPts(on) { const p = P(); p.pts = on ? 1 : 0; p.mt = Date.now(); touch(); }
  // The switch shown on every answering screen. Graded rounds show a fixed "counts" badge instead.
  // One line under each answer's feedback: did this answer count?
  const ptsNote = (Q) => `<p class="small ptsnote">${(Q && Q.graded) || (!(Q && Q.practice) && counting()) ? '🏆 ' + esc(tr(T('Det här svaret räknades.', 'Esta respuesta ha puntuado.', 'This answer counted.'))) : '🧪 ' + esc(tr(T('Övning: det här svaret räknades inte.', 'Práctica: esta respuesta no ha puntuado.', 'Practice: this answer did not count.')))}</p>`;
  function ptsPill(Q) {
    if (Q && Q.graded) return `<span class="ptspill on">🏆 ${esc(tr(T('Räknas: poäng och resultat', 'Puntúa y califica', 'Counts: points and score')))}</span>`;
    if (Q && Q.practice) return `<span class="ptspill">🧪 ${esc(tr(T('Övning: inga poäng', 'Práctica: sin puntos', 'Practice: no points')))}</span>`;
    const on = !!(S.cur != null && P().pts);
    return `<button type="button" class="ptspill${on ? ' on' : ''}" id="pts-tg" aria-pressed="${on}">${on ? '🏆 ' + esc(tr(T('Räknas: poäng och resultat', 'Puntúa y califica', 'Counts: points and score'))) : '🧪 ' + esc(tr(T('Övning: inga poäng', 'Práctica: sin puntos', 'Practice: no points')))}<small>${esc(on ? tr(T('Byt till övning', 'Cambiar a práctica', 'Switch to practice')) : tr(T('Börja räkna', 'Empezar a puntuar', 'Start scoring')))}</small></button>`;
  }
  function ptsBind(after) {
    const b = document.getElementById('pts-tg'); if (!b) return;
    after = after || (() => { const r = b.closest('.ptsrow'); if (r) { r.innerHTML = ptsPill(); ptsBind(); } });
    b.onclick = () => {
      if (P().pts) { setPts(0); toast(tr(T('Övning: inget räknas förrän du väljer att räkna igen.', 'Práctica: nada cuenta hasta que vuelvas a elegir puntuar.', 'Practice: nothing counts until you choose scoring again.')), '🧪 '); after && after(); return; }
      modal(`<h2>🏆 ${esc(tr(T('Börja räkna?', '¿Empezar a puntuar?', 'Start scoring?')))}</h2><p>${esc(PTS_ON())}</p>
        <div class="row" style="margin-top:14px"><button class="ghost" id="pt-no">🧪 ${esc(tr(T('Fortsätt öva', 'Seguir practicando', 'Keep practising')))}</button><span class="grow"></span><button class="pri" id="pt-yes">🏆 ${esc(tr(T('Ja, räkna', 'Sí, puntuar', 'Yes, score')))}</button></div>`, (m, close) => {
        m.querySelector('#pt-no').onclick = close;
        m.querySelector('#pt-yes').onclick = () => { close(); setPts(1); toast(tr(T('Nu räknas dina svar.', 'Ahora tus respuestas cuentan.', 'Your answers count now.')), '🏆 '); after && after(); };
      });
    };
  }
  // Same switch on the other answering screens (junctions, spot the error, danger, parking, lab, videos):
  // placed under the screen's title and intro.
  function ptsMount() {
    const w = document.querySelector('#main .wrap'); if (!w || w.querySelector('.ptsrow')) return;
    const r = document.createElement('div'); r.className = 'ptsrow center'; r.innerHTML = ptsPill();
    let at = w.firstElementChild; if (at && at.nextElementSibling && at.nextElementSibling.tagName === 'P') at = at.nextElementSibling;
    at ? at.after(r) : w.prepend(r); ptsBind();
  }
  // Warning before any graded round. practice() (optional) runs the same thing without points.
  function graded(start, practice, what) {
    modal(`<h2>🏆 ${esc(tr(T('Det här räknas', 'Esto puntúa y califica', 'This one counts')))}</h2><p>${esc(what || tr(T('Dina svar ger poäng och ett resultat, och räknas för din nivå och familjens statistik.', 'Tus respuestas suman puntos y tienen nota, y cuentan para tu nivel y las estadísticas de la familia.', 'Your answers earn points and a score, and count for your level and the family stats.')))}</p>
      <p class="small">${esc(tr(T('Vill du först öva utan poäng? Det kan du alltid göra.', '¿Prefieres practicar antes sin puntos? Siempre puedes.', 'Rather practise first without points? You always can.')))}</p>
      <div class="row" style="margin-top:14px">${practice ? `<button class="ghost" id="gd-pr">🧪 ${esc(tr(T('Öva först', 'Practicar primero', 'Practise first')))}</button>` : `<button class="ghost" id="gd-x">${esc(t('cancel'))}</button>`}<span class="grow"></span><button class="pri" id="gd-go">🏆 ${esc(tr(T('Starta, det räknas', 'Empezar, puntúa', 'Start, it counts')))}</button></div>`, (m, close) => {
      const pr = m.querySelector('#gd-pr'); if (pr) pr.onclick = () => { close(); practice(); };
      const x = m.querySelector('#gd-x'); if (x) x.onclick = close;
      m.querySelector('#gd-go').onclick = () => { close(); start(); };
    });
  }
  function record(id, ok) {
    if (!counting()) return;
    const p = P(), d = today(); p.dq = p.dq || {}; p.dq[d] = (p.dq[d] || 0) + 1; // answers per day, for the family stats
    const dks = Object.keys(p.dq).sort(); if (dks.length > 120) dks.slice(0, dks.length - 120).forEach(k => delete p.dq[k]);
    if (id === 'jx') { if (ok) p.jx++; } else {
      const a = p.ans[id] || [0, 0, 1];
      if (ok && a[1] > 0 && a[2] === 0) p.fixed++;
      ok ? a[0]++ : a[1]++; a[2] = ok ? 1 : 0;
      // Spaced review: a[3] = box 0..4, a[4] = next review (ms), a[5] = time of this answer.
      // Right moves up one box (1, 3, 7, 21 days); wrong goes back to box 0 and is due again now.
      // A right answer before the question is due again keeps its box: mastery needs answers on different days.
      const now = Date.now(), due = advances(a);
      if (!ok) { a[3] = 0; a[4] = now; } else if (due) { a[3] = Math.min((a[3] || 0) + 1, 4); a[4] = now + SR_DAYS[a[3] - 1] * 864e5; }
      a[5] = now;
      p.ans[id] = a;
    }
    p.run = ok ? p.run + 1 : 0; p.bestRun = Math.max(p.bestRun, p.run);
    if (ok) addWeek(1);
    markDay();
  }
  function markDay() { if (!counting()) return; const p = P(), d = today(); if (!p.days.includes(d)) p.days.push(d); }
  function addWeek(n) { if (!counting()) return; const p = P(), w = weekKey(); p.week[w] = (p.week[w] || 0) + n; }
  const addXp = (n) => { if (counting()) P().xp += n; };
  const totals = (p) => { let r = 0, w = 0; Object.values(p.ans).forEach(a => { r += a[0]; w += a[1]; }); return { r, w, n: r + w, acc: r + w ? Math.round(100 * r / (r + w)) : 0 }; };
  const accLv = (p, qlv) => { let r = 0, w = 0; KF_QUESTIONS.filter(q => q.lv === qlv).forEach(q => { const a = p.ans[q.id]; if (a) { r += a[0]; w += a[1]; } }); return { r, w, n: r + w, pc: r + w ? Math.round(100 * r / (r + w)) : null }; };

  // ---------------- UI helpers ----------------
  let toastT;
  function toast(msg, icon = '') {
    document.querySelectorAll('.toast').forEach(e => e.remove());
    const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = icon + '<span></span>'; d.querySelector('span').textContent = msg;
    document.body.appendChild(d); clearTimeout(toastT); toastT = setTimeout(() => d.remove(), 3400);
  }
  function modal(html, bind) {
    const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
    m.addEventListener('click', e => { if (e.target === m) m.remove(); });
    document.body.appendChild(m); bind && bind(m, () => m.remove()); return m;
  }
  // Text to speech. iOS Safari needs: a kept reference to the utterance, a short pause after cancel()
  // before the next speak(), voices that load late, and the ring/silent switch off.
  let curU = null, voices = [], lastCancel = 0, hinted = false, unlockBusy = false;
  const SS = () => window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null;
  const loadVoices = () => { try { voices = SS() ? SS().getVoices() || [] : []; } catch (e) { } };
  if (SS()) { loadVoices(); try { SS().addEventListener('voiceschanged', loadVoices); } catch (e) { } }
  const pickVoice = (code) => { const l = code.toLowerCase(), b = l.slice(0, 2), n = (v) => String(v.lang || '').toLowerCase().replace('_', '-');
    return voices.find(v => n(v) === l && v.localService) || voices.find(v => n(v) === l) || voices.find(v => n(v).startsWith(b)); };
  const sayHint = (msg) => toast(msg || tr(T('Hör du inget? Stäng av ljudlöst läge på iPhone och höj volymen.', '¿No se oye? Quita el modo silencio del iPhone y sube el volumen.', "Can't hear it? Turn off silent mode on the iPhone and raise the volume.")), '🔊 ');
  // Visible "reading aloud" pill with a stop button, plus a pulsing state on the button that started it.
  let lastBtn = null, talkBtn = null;
  document.addEventListener('pointerdown', (e) => { lastBtn = e.target.closest && e.target.closest('button'); }, true);
  function talking(on) {
    if (talkBtn) talkBtn.classList.remove('talking'); talkBtn = null;
    let pill = document.getElementById('saypill');
    if (!on) { if (pill) pill.remove(); return; }
    if (lastBtn && document.body.contains(lastBtn)) { talkBtn = lastBtn; talkBtn.classList.add('talking'); }
    if (!pill) { pill = document.createElement('div'); pill.id = 'saypill'; pill.innerHTML = '<span class="wave"><i></i><i></i><i></i></span><span></span><button type="button">■</button>'; document.body.appendChild(pill); pill.querySelector('button').onclick = () => hush(); }
    pill.querySelector('span:nth-child(2)').textContent = tr(T('Läser upp…', 'Leyendo en voz alta…', 'Reading aloud…'));
    pill.querySelector('button').setAttribute('aria-label', tr(T('Stoppa', 'Parar', 'Stop')));
  }
  function speak(text, lang = L(), onend) {
    const s = SS();
    if (!s) { sayHint(tr(T('Den här webbläsaren kan inte läsa upp text.', 'Este navegador no puede leer en voz alta.', 'This browser cannot read aloud.'))); onend && onend(); return; }
    if (!voices.length) loadVoices();
    const u = new SpeechSynthesisUtterance(String(text)); u.lang = VOICE[lang]; u.rate = 0.95;
    const v = pickVoice(VOICE[lang]); if (v) u.voice = v;
    curU = u;
    u.onend = () => { if (curU === u) curU = null; onend && onend(); setTimeout(() => { if (!curU) talking(false); }, onend ? 1500 : 0); };
    u.onerror = (e) => { if (curU === u) { curU = null; talking(false); } if (e && e.error !== 'interrupted' && e.error !== 'canceled') sayHint(); };
    const go = () => { try { if (s.paused) s.resume(); s.speak(u); talking(true); } catch (e) { sayHint(); } };
    if ((s.speaking || s.pending) && !unlockBusy) { s.cancel(); lastCancel = Date.now(); }
    if (Date.now() - lastCancel < 120) setTimeout(go, 120); else go();
    if (!hinted) { hinted = true; sayHint(); } // we cannot detect the silent switch, so say it once per visit
  }
  // First tap anywhere unlocks speech on iOS, so later speak() calls (also after a delay) are allowed.
  function unlockSpeech() { const s = SS(); if (!s) return; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; unlockBusy = true; u.onend = u.onerror = () => { unlockBusy = false; }; setTimeout(() => { unlockBusy = false; }, 1500); s.speak(u); } catch (e) { unlockBusy = false; } }
  const hush = () => { const s = SS(); if (s && (s.speaking || s.pending)) { try { s.cancel(); lastCancel = Date.now(); } catch (e) { } } curU = null; talking(false); };
  const EMO = ['🦊', '🐼', '🦄', '🐯', '🐸', '🐨', '🦉', '🐙', '🦁', '🐧'];
  const avatar = (i, size) => { const p = S.profiles[i], e = p.emo || (used(p) ? '' : EMO[i % EMO.length]); return `<span class="av${e ? ' emo' : ''}" style="background:${p.color}${size ? `;width:${size}px;height:${size}px;font-size:${Math.round(size / (e ? 1.7 : 2.2))}px` : ''}">${e ? e : esc(pname(i).trim().charAt(0).toUpperCase() || '?')}</span>`; };
  const srcLink = (k) => { const s = KF_SOURCES[k] || KF_SOURCES.FYS; return `<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.n)}</a>`; };
  // Exact paragraph(s) of the law (laws.js): "Trafikförordningen (1998:1276) 3 kap. 24 §", linked to that paragraph on riksdagen.se.
  const lawRefs = (id) => String((window.KF_LAW || {})[id] || (window.KF_LAW_SC || {})[id] || '').split(',').filter(Boolean).map(r => { const [c, ks] = r.trim().split(' '), d = (window.KF_LAWDOC || {})[c]; if (!d) return null;
    const [k, p] = ks.split(':'); return { c, d, txt: (k === '0' ? '' : k + ' kap. ') + p + ' §', u: `https://data.riksdagen.se/dokument/sfs-${d.sfs}.html#${k === '0' ? '' : 'K' + k}P${p}` }; }).filter(Boolean);
  const srcFull = (q) => { const refs = lawRefs(q.id); if (!refs.length) return srcLink(q.src);
    const by = {}; refs.forEach(r => (by[r.c] = by[r.c] || []).push(r));
    const laws = Object.values(by).map(rs => `${esc(rs[0].d.n)} ${rs.map(r => `<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.txt)}</a>`).join(', ')}`);
    return (by[q.src] || !KF_SOURCES[q.src] || /data\.riksdagen/.test(KF_SOURCES[q.src].u) ? '' : srcLink(q.src) + ' · ') + laws.join(' · ') + ` <span class="lawok">✓ ${esc(tr(T('kontrollerad mot gällande lag', 'comprobado con la ley vigente', 'checked against the law in force')))}</span>`; };
  // Real photo (questions-photos.js): free licence, credit shown under the picture as the licence requires.
  const photoImg = (q, small) => { const f = (window.KF_PHOTOS || {})[q.ph]; if (!f) return '';
    return `<figure class="qphoto${small ? ' sm' : ''}"><img src="${esc(f.f)}" alt="" loading="lazy" decoding="async">${small ? '' : `<figcaption>${esc(tr(T('Foto', 'Foto', 'Photo')))}: <a href="${esc(f.u)}" target="_blank" rel="noopener">${esc(f.by)}</a>, <a href="${esc(f.lu)}" target="_blank" rel="noopener">${esc(f.lic)}</a>${f.mod ? ` · ${esc(tr(f.mod))}` : ''}</figcaption>`}</figure>`; };
  const signImg = (q, cls = 'qsign') => q.ph ? photoImg(q) : q.sign ? `<div class="${cls}">${KF_SIGN[q.sign].svg}</div>` : q.scene ? `<svg class="stage" viewBox="0 0 400 400" style="max-width:340px;margin-bottom:10px">${KF_crossRenderer(q.scene)(null)}</svg>` : '';
  const star = (x, y, s, on) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -12 l3.5 7 8 1 -6 5.5 1.6 8 -7.1 -4 -7.1 4 1.6 -8 -6 -5.5 8 -1z" fill="${on ? 'var(--acc)' : 'rgba(127,127,127,.3)'}"/>`;

  // ---------------- practice quiz (instant feedback) ----------------
  let quiz = null;
  function startQuiz(cfg) {
    quiz = Object.assign({ i: 0, right: 0, run: 0, done: false }, cfg, { who: S.cur, guest: guest(), hide: false }); left = null; go('quiz');
    if (!quiz.graded && !quiz.practice && P().pts) setTimeout(() => toast(tr(T('Den här rundan räknas: poäng och nivå.', 'Esta ronda puntúa: suma puntos y cuenta para tu nivel.', 'This round counts: points and level.')), '🏆 '), 300);
  }
  function optList(it, lang, reveal) {
    const v = it.v[lang];
    return it.order.map((oi, k) => {
      let c = 'opt'; if (it.pick === oi) c += ' sel';
      if (reveal) { if (oi === 0) c += ' ok'; else if (it.pick === oi) c += ' no'; }
      return `<button class="${c}" data-oi="${oi}" ${reveal ? 'aria-disabled="true"' : ''}><span class="k">${k + 1}</span><span>${esc(v.opts[oi])}</span></button>`;
    }).join('');
  }
  // "Next" stays centred just above the bottom bar, so it can be reached with one thumb without scrolling.
  const nextBar = (id, before = '', label = t('next'), cls = 'pri') => `<div class="qbar">${before}<button class="${cls} qnext" id="${id}">${esc(label)}</button></div>`;
  function putNext(el, id) { const w = el.parentNode; w.querySelectorAll('.qbar').forEach(x => x.remove()); w.insertAdjacentHTML('beforeend', nextBar(id)); return $('#' + id); }
  // The bar must never hide the result: bring the start of the explanation into view above it.
  function showFb() {
    const m = $('#main'), h = m.querySelector('.fb h3'), bar = m.querySelector('.qbar'); if (!h || !bar) return;
    const over = h.getBoundingClientRect().top + 130 - bar.getBoundingClientRect().top;
    if (over > 0) m.scrollBy({ top: over, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function quizView() {
    const Q = quiz, lang = L(), main = $('#main');
    if (Q.done) { const pct = Math.round(100 * Q.right / Q.items.length); Q.onDone ? Q.onDone(pct, Q) : quizEnd(pct, Q); return; }
    const it = Q.items[Q.i], v = it.v[lang], reveal = it.pick != null, ok = it.pick === 0;
    if (!reveal && it.id !== 'jx') markShown(it.id);
    const sv = P().showSv && lang !== 'sv' ? `<p class="qsv" lang="sv">${esc(it.v.sv.q)}</p>` : '';
    const run = counting() ? P().run : Q.run;
    main.innerHTML = `<div class="wrap qcard">
      <div class="qhead"><span>${esc(Q.title)}</span><span class="qmeta">${run >= 3 ? `<b class="combo" aria-label="${run}">🔥 ×${run}</b>` : ''}${it.id !== 'jx' && KF.toggleBm ? `<button class="bmk${KF.isBm(it.id) ? ' on' : ''}" id="qz-bm" aria-pressed="${KF.isBm(it.id)}" aria-label="${esc(tr(T('Spara frågan', 'Guardar la pregunta', 'Save the question')))}">${KF.isBm(it.id) ? '★' : '☆'}</button>` : ''}<span>${Q.i + 1} / ${Q.items.length}</span></span></div><div class="prog"><i style="width:${100 * Q.i / Q.items.length}%"></i></div>
      <div class="ptsrow">${ptsPill(Q)}</div>
      ${signImg(it.q)}<p class="qtext">${esc(v.q)}</p>${sv}<div class="opts">${optList(it, lang, reveal)}</div>
      ${reveal ? `<div class="fb"><h3 style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${esc(ok ? t('correct') : t('wrong'))}</h3>${ptsNote(Q)}${it.rec ? levelNote(it.id, ok, it.adv) : ''}<p>${esc(v.ex)}</p>${P().showSv && lang !== 'sv' ? `<p class="qsv" lang="sv">${esc(it.v.sv.ex)}</p>` : ''}<p class="small">${esc(t('source'))}: ${srcFull(it.q)}${Sync.configured() && !it.q.gen ? ` · <button class="linkbtn" id="qz-rep">⚑ ${esc(tr(T('Rapportera fel', 'Reportar un error', 'Report a mistake')))}</button>` : ''}</p>${KF.helpHtml ? KF.helpHtml(it, lang) : ''}</div>` : ''}
      <div class="row" style="margin-top:14px"><button class="ghost" id="qz-say">🔊 ${esc(t('listen'))}</button>${P().showSv && lang !== 'sv' ? `<button class="ghost" id="qz-sv">🇸🇪 ${esc(t('listenSv'))}</button>` : ''}</div>${reveal ? nextBar('qz-next') : ''}</div>`;
    // Listen = always the language chosen in the app; Swedish only as an extra button when "also show in Swedish" is on.
    const sayIn = (l) => { const w = it.v[l]; hush(); speak(w.q + (/[.?!]$/.test(w.q) ? ' ' : '. ') + it.order.map((oi, k) => (k + 1) + ': ' + w.opts[oi]).join('. ') + (reveal ? '. ' + w.ex : ''), l); };
    $('#qz-say').onclick = () => sayIn(lang);
    const qsv = $('#qz-sv'); if (qsv) qsv.onclick = () => sayIn('sv');
    const rep = $('#qz-rep'); if (rep) rep.onclick = () => KF.feedbackForm('error', it.id);
    KF.helpBind && KF.helpBind(it, lang);
    ptsBind(quizView);
    const bm = $('#qz-bm'); if (bm) bm.onclick = () => { const on = KF.toggleBm(it.id); bm.classList.toggle('on', on); bm.textContent = on ? '★' : '☆'; bm.setAttribute('aria-pressed', String(on)); toast(tr(on ? T('Sparad under Sparade', 'Guardada en Guardadas', 'Saved under Saved') : T('Borttagen', 'Quitada', 'Removed')), on ? '★ ' : ''); };
    if (!reveal) main.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      it.pick = +b.dataset.oi; const ok = it.pick === 0; if (ok) Q.right++;
      KF.sfx && KF.sfx(ok ? 'ok' : 'bad'); try { navigator.vibrate && navigator.vibrate(ok ? 12 : [30, 40, 30]); } catch (e) { }
      Q.run = ok ? Q.run + 1 : 0;
      if (counting()) { it.adv = advances(P().ans[it.id]); it.rec = !Q.noRecord; if (!Q.noRecord) record(it.id, ok); addXp(ok ? 10 : 2); if (it.q.isSign && ok) P().signOk++; touch(); KF.badges(); }
      quizView(); showFb();
    });
    else $('#qz-next').onclick = () => { Q.i++; if (Q.i >= Q.items.length) Q.done = true; quizView(); top(); };
  }
  function quizEnd(pct, Q) {
    const main = $('#main'); let extra = '';
    if (!Q.saved) { Q.saved = true; if (Q.onSave) extra = Q.onSave(pct) || ''; touch(); KF.badges(); }
    else if (Q.extra) extra = Q.extra;
    Q.extra = extra;
    if (!Q.graded && !counting()) extra += `<p class="small">🧪 ${esc(tr(T('Övning: den här rundan räknades inte.', 'Práctica: esta ronda no ha contado.', 'Practice: this round did not count.')))}</p>`;
    else if (!Q.onSave && KF.levelLine) extra += KF.levelLine();
    if (Q.more && KF.repeatLine) extra += KF.repeatLine();
    const st = starsOf(pct);
    if (!Q.sfx) { Q.sfx = 1; KF.sfx && KF.sfx(pct >= 80 ? 'win' : 'done'); }
    main.innerHTML = `<div class="wrap qcard"><div class="result"><h2>${esc(Q.title)}</h2><b>${pct} %</b><p>${Q.right} / ${Q.items.length}</p>
      <svg viewBox="0 0 120 40" width="180" aria-label="${st}">${[0, 1, 2].map(k => star(20 + k * 40, 20, 1.2, k < st)).join('')}</svg>${extra}</div>
      <div class="row center" style="margin-top:16px"><button class="pri" id="qz-again">${esc(Q.more ? tr(T('Fler frågor', 'Más preguntas', 'More questions')) : t('retry'))}</button><button class="ghost" data-go="${Q.back || 'home'}">${esc(t('continue'))}</button></div></div>`;
    const again = () => startQuiz(Object.assign({}, Q, { items: Q.remake ? Q.remake() : Q.items.map(i => item(i.id)), saved: false, extra: '', i: 0, right: 0, run: 0, done: false, sfx: 0 }));
    $('#qz-again').onclick = () => Q.graded ? graded(again, () => startQuiz({ title: Q.title, items: Q.remake ? Q.remake() : Q.items.map(i => item(i.id)), back: Q.back, practice: true })) : again();
  }

  const guest = () => S.own != null && S.cur !== S.own;

  // ---------------- navigation ----------------
  const V = {};
  let prev = 'home', route = 'home', anim = null, left = null; // left = activity left half-done: { r, who, label, resume }
  // Bottom bar: line icons (stroke), current tab gets a soft pill.
  const ICON = {
    home: '<path d="M4 11 L12 4 L20 11 V20 H14.5 V14.5 H9.5 V20 H4 Z"/>',
    learn: '<path d="M3 5.5 Q7.5 3.5 12 6.5 Q16.5 3.5 21 5.5 V19 Q16.5 17 12 20 Q7.5 17 3 19 Z M12 6.5 V20"/>',
    play: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5 V14.5 M5.5 12.5 H9.5 M15.5 11.5 h.01 M18 13.5 h.01"/>',
    family: '<circle cx="8.5" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 20 Q3.5 13.5 8.5 13.5 Q13.5 13.5 14 20 M14.5 14.5 Q15.5 14 16.5 14 Q20.5 14 21 20"/>',
    me: '<circle cx="5.5" cy="18.5" r="2"/><path d="M7.500 18.5 H15.5 A3 3 0 0 0 15.5 12.5 H9.5 A3 3 0 0 1 9.500 6.500 H12"/><path d="M17.5 11 C15 8.300 14.300 7 14.300 5.700 A3.200 3.200 0 0 1 20.700 5.700 C20.700 7 20 8.300 17.500 11 Z"/>'
  };
  const TABS = [['home', 'navHome'], ['learn', 'navLearn'], ['play', 'navPlay'], ['family', 'navFamily'], ['me', 'navMe']];
  const TABOF = { signs: 'learn', psign: 'learn', cross: 'learn', video: 'learn', lab: 'learn', tutor: 'learn', theory: 'learn', study: 'learn', licence: 'learn', road: 'me', err: 'play', haz: 'play', park: 'play', exam: 'play', battle: 'family', rewards: 'family', stats: 'family', sources: 'settings', profiles: 'settings' };
  function stopAnim() { if (anim) { cancelAnimationFrame(anim.raf); clearInterval(anim.iv); anim.stop && anim.stop(); anim = null; } hush(); }
  function setAnim(a) { stopAnim(); anim = a; return a; }
  const top = () => { const m = document.getElementById('main'); if (m) m.scrollTop = 0; };
  function go(r) { if (location.hash.slice(1) !== r) location.hash = r; else render(); }
  function applyPal() { document.documentElement.dataset.pal = S.cur == null ? 'lavender' : P().pal; const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); }
  // Left something half-done by mistake? A strip above the bottom bar takes you back to the same point.
  // Only for things really in the middle (Valeria, Dec 25): an unfinished round, or a view that says so through
  // KF.mid = () => null | { label, resume }: half a video, half a chapter, a chat being written, a parking try…
  function backStrip() {
    let el = $('#backto'); if (left && left.who !== S.cur) left = null;
    const q = quiz && !quiz.done && !quiz.hide && (quiz.who === S.cur || quiz.guest) ? quiz : null;
    // An unfinished round can also be left through the search, which opens pages that are not in the bottom bar.
    if (S.cur == null || route === 'quiz' || route === 'exam' || !(left || q)) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'backto'; $('#tabs').before(el); }
    const n = q && `${q.i + 1} / ${q.items.length}`;
    el.innerHTML = `<button class="acc" id="bt-go">↩ ${esc(left ? tr(left.label) : tr(T(`Tillbaka till fråga ${n}`, `Volver a la pregunta ${n}`, `Back to question ${n}`)))}</button><button class="ghost" id="bt-x" aria-label="${esc(t('close'))}">✕</button>`;
    $('#bt-go').onclick = () => { if (left) { const b = left; left = null; b.resume && b.resume(); go(b.r); } else { S.cur = q.who; go('quiz'); } };
    $('#bt-x').onclick = () => { if (left) left = null; else q.hide = true; backStrip(); };
  }
  let mid = null, own = false; // own = the page's own button was used, so leaving was no mistake
  function chrome() {
    applyPal(); document.documentElement.lang = L();
    LANGS.forEach(l => $('#l-' + l).setAttribute('aria-pressed', String(L() === l)));
    $('#who').innerHTML = S.cur == null ? `<span class="av" style="background:var(--pri)">?</span>` : `${avatar(S.cur)}<span>${esc(pname(S.cur))}</span>`;
    const tab = TABOF[route] || route; $('#who').classList.toggle('on', tab === 'settings');
    $('#tabs').innerHTML = TABS.map(([r, k]) => `<button data-go="${r}" ${tab === r ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON[r]}</svg>${esc(t(k))}</button>`).join('');
    $('#tabs').style.display = S.cur == null ? 'none' : '';
    document.body.dataset.route = route; backStrip(); if (window.KF && KF.onChrome) KF.onChrome();
  }
  function render() {
    let r = location.hash.slice(1) || 'home';
    const m = mid && !own && r !== route ? mid() : null; if (m) left = Object.assign(m, { r: route, who: S.cur }); // asked before the animation stops
    mid = null; own = false; stopAnim();
    if (r !== 'quiz' && guest()) { S.cur = S.own; saveLocal(); } // another player's pass-the-phone round never opens their pages
    if (S.cur == null) r = 'profiles';
    if (r === 'quiz' && (!quiz || quiz.who !== S.cur)) r = 'home'; // a round belongs to the profile that started it
    if (KF.examLock && KF.examLock() && r !== 'exam') r = 'exam';
    if (left && left.r === r) left = null;
    if (r !== route) prev = route;
    route = r; chrome();
    // A view that throws must never leave the previous screen behind (a level-1 tip once broke Home).
    try { (r === 'quiz' ? quizView : (V[r] || V.home))(); }
    catch (e) { console.error(e); $('#main').innerHTML = `<div class="wrap"><h1>${esc(tr(T('Något gick fel', 'Algo ha fallado', 'Something went wrong')))}</h1><p>${esc(tr(T('Dina framsteg är sparade. Prova en annan flik eller ladda om appen.', 'Tu progreso está guardado. Prueba otra pestaña o vuelve a abrir la app.', 'Your progress is saved. Try another tab or reopen the app.')))}</p><p class="small">${esc(String(e && e.message || e))}</p></div>`; }
    top(); status();
  }
  function soft() { if (['home', 'family', 'me', 'settings', 'profiles', 'road'].includes(route) && !document.querySelector('.modal')) { chrome(); V[route](); status(); } }
  function start() {
    S.profiles.forEach(migrateLv); fixPin();
    window.addEventListener('hashchange', render);
    document.addEventListener('touchstart', () => { }, { passive: true }); // lets iOS show :active (pressed) styles
    document.addEventListener('touchend', unlockSpeech, { once: true }); document.addEventListener('click', unlockSpeech, { once: true });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('button,[data-go]'); if (!b) return;
      if (b.dataset.lang) { if (S.cur == null) S.lang = b.dataset.lang; else { P().lang = b.dataset.lang; P().mt = Date.now(); touch(); } saveLocal(); if (route === 'quiz') { chrome(); quizView(); } else if (route === 'exam') { chrome(); V.exam(); } else render(); return; }
      if (b.dataset.go) { own = !!b.closest('#main'); go(b.dataset.go); return; }
      if (b.id === 'who') go(S.cur == null ? 'profiles' : 'settings');
    });
    render(); setTimeout(() => Sync.init(), 0);
  }

  return { guest, top, merge, resetProfile, EMO, N, used, active, blank, $, esc, shuffle, today, weekKey, LANGS, VOICE, T, COLORS, PALS, S, P, L, t, tr, pname, saveLocal, touch, touchFam, hasPin, checkPin, savePin, fixPin, Sync, LEVELS, levelIds, passed, unlocked, curLevel, starsOf, req, advances, whenTxt, mastered, winLevel, levelPool,
    QBY, SIGNQ, dueIds, shownAt, lastRound, notJustAsked, VER, openUpTo, openIds, free, item, jxItem, record, markDay, addWeek, addXp, counting, setPts, ptsPill, ptsNote, ptsBind, ptsMount, graded, totals, accLv, toast, modal, speak, hush, avatar, srcLink, srcFull, lawRefs, signImg, photoImg, star, startQuiz, optList, nextBar, putNext, showFb, V, go, render, soft, start, setAnim, stopAnim, chrome, status, anim: () => anim,
    get quiz() { return quiz; }, set quiz(q) { quiz = q; }, get route() { return route; }, get prev() { return prev; }, set mid(f) { mid = f; } };
})();
