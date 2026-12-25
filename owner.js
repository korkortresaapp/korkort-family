// Körkort Family – each phone belongs to one person (Valeria, Dec 25): nobody enters with someone else's name,
// and nobody has to type a PIN of their own. The app opens straight in the owner's profile, without the list.
// Changing the person of a phone, or taking an existing profile on a new phone, needs the parent PIN.
// S.own = the owner's place on this phone (never synced). KF.guest() = a pass-the-phone round of another player.
(() => {
  const { $, esc, T, tr, t, P, S, V } = KF;
  const used = (i) => i != null && KF.used(S.profiles[i]);

  // ---------------- parent PIN: five wrong tries close it for a while ----------------
  const FK = 'korkortFamily.pinFail', check = KF.checkPin;
  const fails = () => { try { return JSON.parse(localStorage.getItem(FK) || 'null') || { n: 0, until: 0 }; } catch (e) { return { n: 0, until: 0 }; } };
  KF.pinWait = () => Math.max(0, Math.ceil((fails().until - Date.now()) / 60000));
  KF.pinNo = () => { const m = KF.pinWait(); KF.toast(m ? tr(T(`För många försök. Vänta ${m} min.`, `Demasiados intentos. Espera ${m} min.`, `Too many tries. Wait ${m} min.`)) : tr(T('Fel PIN', 'PIN incorrecto', 'Wrong PIN')), '🔒 '); };
  KF.checkPin = async (v) => {
    if (KF.pinWait()) return false;
    const ok = await check(v), f = fails();
    try { if (ok) localStorage.removeItem(FK); else { f.n++; if (f.n % 5 === 0) f.until = Date.now() + (f.n >= 10 ? 10 : 1) * 60000; localStorage.setItem(FK, JSON.stringify(f)); } } catch (e) { }
    return ok;
  };

  // ---------------- whose phone is this ----------------
  let openTill = 0; // the list of people is open for a moment after the parent PIN
  const bind = (i) => { openTill = 0; S.own = S.cur = i; KF.saveLocal(); KF.go('home'); };
  KF.bindPhone = bind;
  KF.listOpen = () => S.cur == null || Date.now() < openTill;
  KF.pickPerson = (i) => {
    if (S.cur != null || !used(i)) return bind(i);                 // the PIN has just been typed
    if (KF.hasPin()) return KF.askPin(() => bind(i));
    KF.modal(`<h2>${esc(tr(T('Är du', '¿Eres', 'Are you')))} ${esc(KF.pname(i))}?</h2><p>${esc(tr(T('Telefonen kopplas till dig och öppnar alltid din profil.', 'Este teléfono quedará unido a ti y abrirá siempre tu perfil.', 'This phone will be linked to you and always open your profile.')))}</p>
      <div class="row"><button class="pri grow" id="ow-y">${esc(tr(T('Ja, det är jag', 'Sí, soy yo', "Yes, that's me")))}</button><button class="ghost" id="ow-n">${esc(t('cancel'))}</button></div>`, (m, close) => {
      m.querySelector('#ow-n').onclick = close; m.querySelector('#ow-y').onclick = () => { close(); bind(i); };
    });
  };
  // Always the parent PIN, also when the family has none yet: then only a parent may create it (changing person, erasing the family).
  KF.needParent = (title, ok) => {
    if (KF.hasPin()) return KF.askPin(ok);
    if (S.cur != null && P().parent) return KF.setPin(ok);
    KF.modal(`<h2>🔒 ${esc(tr(title))}</h2><p>${esc(tr(T('Det kräver föräldrarnas PIN, och familjen har ingen ännu. En förälder skapar den på sin telefon: tryck på bilden uppe till höger, Ändra, och kryssa i Förälder.', 'Hace falta el PIN de padres, y tu familia todavía no tiene. Una madre o un padre lo crea en su teléfono: toca su icono arriba a la derecha, Editar, y marca Madre/padre.', 'It needs the parent PIN, and your family has none yet. A parent creates it on their phone: tap the picture at the top right, Edit, and tick Parent.')))}</p>
      <button class="pri" id="ow-x" style="width:100%">${esc(t('close'))}</button>`, (m, close) => { m.querySelector('#ow-x').onclick = close; });
  };
  KF.switchPerson = () => KF.needParent(T('Byt person', 'Cambiar de persona', 'Change person'), () => { openTill = Date.now() + 2 * 60000; KF.go('profiles'); });

  const list = V.profiles;
  V.profiles = () => {
    if (!KF.listOpen()) return KF.go('settings');
    list(); const h = document.querySelector('#main .phero p'); if (!h || !S.profiles.some(KF.used)) return;
    const txt = S.cur != null ? T('Välj vem telefonen ska tillhöra.', 'Elige de quién será este teléfono.', 'Choose whose phone this will be.')
      : KF.hasPin() ? T('Finns din profil redan? En förälder skriver sin PIN en gång. Är du ny, tryck på Ny spelare.', '¿Tu perfil ya existe? Una madre o un padre escribe su PIN una sola vez. Si eres nuevo, pulsa Añadir jugador.', 'Does your profile already exist? A parent types their PIN once. If you are new, tap Add player.')
        : T('Välj din profil. Telefonen öppnar den alltid sedan.', 'Elige tu perfil. Después el teléfono lo abrirá siempre.', 'Choose your profile. The phone will always open it from then on.');
    h.textContent = tr(txt);
  };

  // Phones used before this version: ask once whose phone it is.
  // A parent without a PIN is asked for one, because the PIN is what protects the family.
  let asked = false, pinAsked = false;
  const home = V.home;
  V.home = () => {
    home();
    if (!pinAsked && S.own != null && P().parent && !KF.hasPin() && !document.querySelector('.modal')) { pinAsked = true; KF.setPin(() => KF.toast(tr(T('PIN sparad', 'PIN guardado', 'PIN saved')), '🔒 ')); return; }
    if (asked || S.own != null || S.cur == null || !used(S.cur) || document.querySelector('.modal')) return; asked = true;
    KF.modal(`<div class="center"><div style="display:flex;justify-content:center">${KF.avatar(S.cur, 72)}</div><h2>${esc(tr(T('Är det här din telefon,', '¿Este teléfono es tuyo,', 'Is this your phone,')))} ${esc(KF.pname(S.cur))}?</h2></div><p>${esc(tr(T('Från och med nu öppnar varje telefon bara sin ägares profil.', 'Desde ahora cada teléfono abre solo el perfil de su dueño.', "From now on each phone only opens its owner's profile.")))}</p>
      <button class="pri" id="ow-me" style="width:100%">${esc(tr(T('Ja, jag är', 'Sí, soy', 'Yes, I am')))} ${esc(KF.pname(S.cur))}</button><button class="ghost" id="ow-other" style="width:100%;margin-top:10px">${esc(tr(T('Nej, jag är någon annan', 'No, soy otra persona', 'No, I am someone else')))}</button>`, (m, close) => {
      m.querySelector('#ow-me').onclick = () => { close(); S.own = S.cur; KF.saveLocal(); };
      m.querySelector('#ow-other').onclick = () => { close(); S.cur = null; KF.saveLocal(); KF.go('profiles'); };
    });
  };
})();
