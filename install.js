// Körkort Family – "Install the app" (Dec 15, 2026). The app is a PWA: no App Store needed.
// Android/Chrome/Edge: catches beforeinstallprompt and shows a one-tap Install button.
// iPhone/iPad Safari: shows the two steps (Share › Add to Home Screen), because iOS has no install prompt.
// Shown in the profile page, and once as a small card on Home after the first visit; hidden when already installed.
(() => {
  const { $, esc, T, tr, V } = KF;
  const KEY = 'korkortFamily.installSeen';
  let deferred = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', () => { deferred = null; document.querySelectorAll('.kf-inst').forEach(x => x.remove()); });
  const installed = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const D = {
    h: T('Installera appen', 'Instala la app', 'Install the app'),
    p: T('Gratis och utan App Store: appen hamnar på hemskärmen, öppnas i helskärm och fungerar utan internet.', 'Gratis y sin App Store: la app queda en tu pantalla de inicio, se abre a pantalla completa y funciona sin internet.', 'Free and without the App Store: the app goes on your home screen, opens full screen and works offline.'),
    btn: T('Installera', 'Instalar', 'Install'),
    ios: T('På iPhone: tryck på Dela-knappen i Safari (fyrkanten med pil uppåt) och välj "Lägg till på hemskärmen".', 'En iPhone: toca el botón Compartir de Safari (el cuadrado con la flecha hacia arriba) y elige «Añadir a pantalla de inicio».', 'On iPhone: tap Safari\'s Share button (the square with an arrow up) and choose "Add to Home Screen".'),
    other: T('Öppna menyn i webbläsaren och välj "Installera app" eller "Lägg till på startskärmen".', 'Abre el menú del navegador y elige «Instalar app» o «Añadir a pantalla de inicio».', 'Open the browser menu and choose "Install app" or "Add to Home screen".'),
    later: T('Inte nu', 'Ahora no', 'Not now')
  };
  const card = (small) => `<div class="card kf-inst" style="margin:${small ? '0 0 14px' : '14px 0 0'}"><h3>📲 ${esc(tr(D.h))}</h3><p class="small">${esc(tr(D.p))}</p>
    ${deferred ? `<div class="row"><button class="pri" data-inst="go">${esc(tr(D.btn))}</button>${small ? `<button class="ghost" data-inst="no">${esc(tr(D.later))}</button>` : ''}</div>`
      : `<p class="small"><b>${esc(tr(ios() ? D.ios : D.other))}</b></p>${small ? `<button class="ghost" data-inst="no">${esc(tr(D.later))}</button>` : ''}`}</div>`;
  const bind = (root) => {
    root.querySelectorAll('[data-inst="go"]').forEach(b => b.onclick = async () => { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) { } deferred = null; root.querySelectorAll('.kf-inst').forEach(x => x.remove()); });
    root.querySelectorAll('[data-inst="no"]').forEach(b => b.onclick = () => { try { localStorage.setItem(KEY, '1'); } catch (e) { } b.closest('.kf-inst').remove(); });
  };
  const meView = V.settings;
  V.settings = () => { meView(); if (installed()) return; const w = document.querySelector('#main .wrap'); if (!w || w.querySelector('.kf-inst')) return; w.insertAdjacentHTML('beforeend', card(false)); bind(w); };
  const homeView = V.home;
  V.home = () => {
    homeView();
    let seen = '1'; try { seen = localStorage.getItem(KEY); } catch (e) { }
    if (installed() || seen || KF.S.cur == null) return;
    const w = document.querySelector('#main .wrap'); if (!w || w.querySelector('.kf-inst')) return;
    w.insertAdjacentHTML('beforeend', card(true)); bind(w);
  };

  // ---------------- new icon (Dec 25, 2026) ----------------
  // Chrome on Android updates the icon of an installed app by itself (new file names in the manifest). iOS keeps the
  // icon from the day the app was added, so people with the old one get a guide: add the app a second time, move the
  // profiles with the family code, check, and only then delete the old button. iOS gives each copy its own storage.
  const IKEY = 'korkortFamily.icon';
  let icon = ''; try { icon = localStorage.getItem(IKEY) || ''; if (!icon) { icon = KF.S.profiles.some(KF.used) ? 'old' : 'new'; localStorage.setItem(IKEY, icon); } } catch (e) { }
  const needsIcon = () => ios() && installed() && (icon === 'old' || icon === 'later');
  const N = {
    h: T('Ny logga på hemskärmen', 'Logo nuevo en la pantalla de inicio', 'New logo on the home screen'),
    p: T('iPhone byter inte ikonen själv. Med fyra steg får du den nya och behåller allt.', 'El iPhone no cambia el icono solo. Con cuatro pasos tienes el nuevo y conservas todo.', 'iPhone does not change the icon by itself. Four steps give you the new one and you keep everything.'),
    go: T('Visa hur', 'Ver cómo', 'Show me how'),
    warn: T('Ta inte bort den gamla knappen förrän steg 4 är klart.', 'No borres el botón viejo hasta terminar el paso 4.', 'Do not delete the old button until step 4 is done.'),
    s1: T('Spara i familjen', 'Guarda todo en la familia', 'Save it in the family'),
    s1no: T('Den här telefonen är inte kopplad till en familj. Har någon hemma redan skapat en? Stäng och välj ”Jag har en familjekod” i din profil (bilden uppe till höger). Annars skapar du en här.', 'Este teléfono no está conectado a una familia. ¿Alguien en casa ya la creó? Cierra esto y elige «Tengo un código familiar» en tu perfil (icono de arriba a la derecha). Si no, créala aquí.', 'This phone is not linked to a family. Has someone at home already created one? Close this and choose "I have a family code" in your profile (picture at the top right). Otherwise create one here.'),
    mk: T('Skapa familj', 'Crear familia', 'Create family'),
    ok: T('✓ Allt är sparat i familjen', '✓ Todo está guardado en la familia', '✓ Everything is saved in the family'),
    wait: T('Sparar … vänta tills det står klart. Du behöver internet.', 'Guardando… espera a que termine. Necesitas internet.', 'Saving… wait until it is done. You need internet.'),
    s2: T('Lägg till den nya appen', 'Añade la app nueva', 'Add the new app'),
    s2t: T('Kopiera adressen, öppna den i Safari, tryck på Dela och ”Lägg till på hemskärmen”. Skriv namnet Körkort Family, så skiljer du dem åt.', 'Copia la dirección, ábrela en Safari, toca Compartir y «Añadir a pantalla de inicio». Ponle el nombre Körkort Family para distinguirlas.', 'Copy the address, open it in Safari, tap Share and "Add to Home Screen". Name it Körkort Family to tell them apart.'),
    cpA: T('Kopiera adressen', 'Copiar la dirección', 'Copy the address'),
    s3: T('Flytta med familjekoden', 'Pásalo con el código familiar', 'Move with the family code'),
    s3t: T('Kom tillbaka hit och kopiera koden. Öppna den nya appen, tryck på ”Jag har en familjekod” och klistra in.', 'Vuelve aquí y copia el código. Abre la app nueva, toca «Tengo un código familiar» y pégalo.', 'Come back here and copy the code. Open the new app, tap "I have a family code" and paste it.'),
    cpC: T('Kopiera koden', 'Copiar el código', 'Copy the code'),
    s4: T('Kontrollera och ta bort den gamla', 'Comprueba y borra el viejo', 'Check, then delete the old one'),
    s4t: T('Ser du dina profiler och poäng i den nya appen? Först då tar du bort den gamla knappen. En påbörjad frågerunda följer inte med.', '¿Ves tus perfiles y puntos en la app nueva? Solo entonces borra el botón viejo. Una ronda de preguntas a medias no se pasa.', 'Do you see your profiles and points in the new app? Only then delete the old button. A half-finished round does not move.')
  };
  const copy = (x) => { try { navigator.clipboard.writeText(x).then(() => KF.toast(KF.t('copied'))); } catch (e) { } };
  KF.iconGuide = () => KF.modal('<div id="ic-b"></div>', (m, close) => {
    const step = (n, h, b) => `<li><span class="licnum" aria-hidden="true">${n}</span><div><h3>${esc(tr(h))}</h3>${b}</div></li>`;
    let shown = null;
    const draw = () => {
      const on = KF.Sync.linked, code = KF.Sync.code, saved = KF.Sync.saved, k = on + '|' + saved; if (k === shown) return; shown = k;
      m.querySelector('#ic-b').innerHTML = `<div class="row"><img src="icons/mark-128.png" width="56" height="56" alt="" style="border-radius:14px"><h2 class="grow" style="margin:0">${esc(tr(N.h))}</h2></div>
        <div class="thbox thtrap"><b>⚠️ ${esc(tr(N.warn))}</b></div><ol class="licsteps">
        ${step(1, N.s1, on ? `<p>${esc(tr(saved ? N.ok : N.wait))}</p>` : `<p>${esc(tr(N.s1no))}</p><button class="pri" id="ic-mk">${esc(tr(N.mk))}</button>`)}
        ${step(2, N.s2, `<p>${esc(tr(N.s2t))}</p><button class="ghost" id="ic-a">${esc(tr(N.cpA))}</button>`)}
        ${step(3, N.s3, `<p>${esc(tr(N.s3t))}</p>${on ? `<div class="famcode">${esc(code)}</div><button class="ghost" id="ic-c"${saved ? '' : ' disabled'}>${esc(tr(N.cpC))}</button>` : ''}`)}
        ${step(4, N.s4, `<p>${esc(tr(N.s4t))}</p>`)}</ol><button class="ghost" id="ic-x" style="width:100%">${esc(KF.t('close'))}</button>`;
      const b = (id) => m.querySelector('#' + id);
      b('ic-x').onclick = close; b('ic-a').onclick = () => copy(location.origin + location.pathname);
      if (b('ic-c')) b('ic-c').onclick = () => copy(code);
      if (b('ic-mk')) b('ic-mk').onclick = async (e) => { e.target.disabled = true; try { await KF.Sync.create(); } catch (x) { KF.toast(tr(N.wait)); } shown = null; draw(); };
    };
    draw(); const iv = setInterval(() => { if (!m.isConnected) return clearInterval(iv); draw(); }, 1000);
  });
  const iconCard = (small) => `<div class="card kf-icon" style="margin:${small ? '0 0 14px' : '14px 0 0'}"><div class="row" style="flex-wrap:nowrap"><img src="icons/mark-128.png" width="52" height="52" alt="" style="border-radius:13px;flex:none"><div class="grow"><b>${esc(tr(N.h))}</b><p class="small" style="margin:4px 0 0">${esc(tr(N.p))}</p></div></div>
    <div class="row" style="margin-top:10px"><button class="pri" data-ic="go">${esc(tr(N.go))}</button>${small ? `<button class="ghost" data-ic="no">${esc(tr(D.later))}</button>` : ''}</div></div>`;
  const iconBind = (w) => {
    w.querySelector('[data-ic="go"]').onclick = KF.iconGuide;
    const no = w.querySelector('[data-ic="no"]'); if (no) no.onclick = () => { icon = 'later'; try { localStorage.setItem(IKEY, icon); } catch (e) { } w.querySelector('.kf-icon').remove(); };
  };
  // Home shows the card until "Not now"; Me keeps it.
  const home2 = V.home, me2 = V.settings;
  V.home = () => { home2(); if (!needsIcon() || icon === 'later' || KF.S.cur == null) return; const w = document.querySelector('#main .wrap'); if (w && !w.querySelector('.kf-icon')) { w.insertAdjacentHTML('afterbegin', iconCard(true)); iconBind(w); } };
  V.settings = () => { me2(); if (!needsIcon()) return; const w = document.querySelector('#main .wrap'); if (w && !w.querySelector('.kf-icon')) { w.insertAdjacentHTML('beforeend', iconCard(false)); iconBind(w); } };
})();
