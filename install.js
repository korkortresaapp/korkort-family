// Körkort Family – "Install the app" (Dec 15, 2026). The app is a PWA: no App Store needed.
// Android/Chrome/Edge: catches beforeinstallprompt and shows a one-tap Install button.
// iPhone/iPad Safari: shows the two steps (Share › Add to Home Screen), because iOS has no install prompt.
// Shown at the top of Me, and once as a small card on Home after the first visit; hidden when already installed.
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
  const meView = V.me;
  V.me = () => { meView(); if (installed()) return; const w = document.querySelector('#main .wrap'); if (!w || w.querySelector('.kf-inst')) return; w.insertAdjacentHTML('beforeend', card(false)); bind(w); };
  const homeView = V.home;
  V.home = () => {
    homeView();
    let seen = '1'; try { seen = localStorage.getItem(KEY); } catch (e) { }
    if (installed() || seen || KF.S.cur == null) return;
    const w = document.querySelector('#main .wrap'); if (!w || w.querySelector('.kf-inst')) return;
    w.insertAdjacentHTML('beforeend', card(true)); bind(w);
  };
})();
