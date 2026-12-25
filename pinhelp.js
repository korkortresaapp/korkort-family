// Körkort Family – changing or recovering the parent PIN (Valeria, Dec 26: "many will forget their PIN").
// 1. With the current PIN: at once.
// 2. With the recovery code, given in the welcome when the PIN is made: at once, on any family phone.
// 3. With neither: only on a parent's own phone, after 24 hours. Every parent sees the request and can cancel it.
// In the family document: S.fam.rc = hash of the recovery code (never the code), S.fam.pr = { i, n, t } request, S.fam.pc = { n, t } last change.
(() => {
  const { $, esc, T, tr, t, P, S, V } = KF;
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', WAIT = 24 * 3600000, SEEN = 'korkortFamily.pinSeen';
  const norm = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const hash = async (v) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('korkort-family-rescue|' + v)))].map(x => x.toString(16).padStart(2, '0')).join('');
  const isParent = () => S.own != null && S.cur === S.own && !!P().parent;
  // The server's clock, so moving the phone's clock does not shorten the wait.
  const now = async () => { const r = await fetch('index.html?clock=' + Math.random(), { method: 'HEAD', cache: 'no-store' }), d = Date.parse(r.headers.get('date') || ''); if (!d) throw new Error('clock'); return d; };
  const offline = () => KF.toast(tr(T('Anslut till internet och försök igen.', 'Conéctate a internet e inténtalo de nuevo.', 'Connect to the internet and try again.')), '📡 ');
  const N = {
    code: T('Återställningskod', 'Código de recuperación', 'Recovery code'), forgot: T('Glömt PIN?', '¿Olvidaste el PIN?', 'Forgot the PIN?'),
    make: T('Välj ny PIN', 'Crear PIN nuevo', 'Create a new PIN')
  };
  const seen = () => { try { return +localStorage.getItem(SEEN) || 0; } catch (e) { return 0; } };
  const setSeen = (v) => { try { localStorage.setItem(SEEN, String(v)); } catch (e) { } };

  // ---------------- the recovery code: shown once, never kept in the app or the mailbox ----------------
  KF.showRescue = async (after, welcome) => {
    const raw = [...crypto.getRandomValues(new Uint8Array(12))].map(x => ABC[x % 32]).join(''), code = raw.replace(/(.{4})(?=.)/g, '$1-');
    const old = !!S.fam.rc; S.fam.rc = await hash(raw); KF.touchFam();
    const msg = `Körkort Family. ${tr(T('Återställningskod för föräldra-PIN (inte familjekoden)', 'Código de recuperación del PIN de padres (no es el código familiar)', 'Recovery code for the parent PIN (not the family code)'))}: ${code}`;
    KF.modal(`${welcome ? `<p class="eyebrow">👋 ${esc(tr(T('Välkommen till Körkort Family', 'Te damos la bienvenida a Körkort Family', 'Welcome to Körkort Family')))}</p>` : ''}<h2>🗝️ ${esc(tr(N.code))}</h2>
      <p>${esc(tr(T('Det är reservnyckeln till din föräldra-PIN: glömmer du PIN:en väljer du en ny med koden.', 'Es la llave de repuesto de tu PIN de padres: si lo olvidas, con este código creas otro.', 'It is the spare key to your parent PIN: if you forget it, this code lets you create a new one.')))}</p>
      <div class="famcode">${code}</div><p class="small"><b>${esc(tr(T('Visas bara nu. Det är inte familjekoden: ge den inte till barnen.', 'Solo se muestra ahora. No es el código familiar: no se lo des a tus hijos.', 'Only shown now. It is not the family code: do not give it to the kids.')))}</b>${old ? ' ' + esc(tr(T('Den gamla koden slutar gälla.', 'El código anterior ya no vale.', 'The old code no longer works.'))) : ''}</p>
      <div class="row">${navigator.share ? `<button class="ghost grow" id="rs-send">${esc(tr(T('Skicka till mig själv', 'Enviármelo', 'Send it to myself')))}</button>` : ''}<button class="ghost grow" id="rs-copy">${esc(t('copy'))}</button></div>
      <button class="pri" id="rs-okay" style="width:100%;margin-top:12px">${esc(tr(T('Jag har sparat den', 'Ya lo he guardado', 'I have saved it')))}</button>`, (m, close) => {
      m.addEventListener('click', (e) => { if (e.target === m) e.stopImmediatePropagation(); }, true); // a tap outside must not lose the code
      m.querySelector('#rs-copy').onclick = () => { try { navigator.clipboard.writeText(code).then(() => KF.toast(t('copied')), () => { }); } catch (e) { } };
      const s = m.querySelector('#rs-send'); if (s) s.onclick = () => { navigator.share({ text: msg }).catch(() => { }); };
      m.querySelector('#rs-okay').onclick = () => { close(); after && after(); };
    });
  };

  // ---------------- forgot the PIN ----------------
  const newPin = () => KF.setPin(() => { S.fam.pc = { n: S.cur != null ? KF.pname(S.cur) : '', t: Date.now() }; setSeen(S.fam.pc.t); KF.touchFam(); KF.render(); });
  KF.forgotPin = () => {
    KF.modal(`<h2>${esc(tr(N.forgot))}</h2>
      <h3>🗝️ ${esc(tr(T('Jag har återställningskoden', 'Tengo el código de recuperación', 'I have the recovery code')))}</h3>
      <input id="fp-in" class="field" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" aria-label="${esc(tr(N.code))}"><button class="pri" id="fp-ok" style="width:100%;margin-top:10px">${esc(tr(N.make))}</button>
      <h3 style="margin-top:18px">⏳ ${esc(tr(T('Jag har den inte', 'No lo tengo', 'I do not have it')))}</h3>
      ${!isParent() ? `<p>${esc(tr(T('En förälder kan begära en ny PIN på sin egen telefon.', 'Una madre o un padre puede pedir un PIN nuevo desde su propio teléfono.', 'A parent can ask for a new PIN on their own phone.')))}</p>`
        : S.fam.pr ? `<p>${esc(tr(T('En ny PIN är redan begärd. Se Hem.', 'Ya hay un PIN nuevo pedido. Míralo en Inicio.', 'A new PIN has already been requested. See Home.')))}</p>`
          : `<p>${esc(tr(T('Begär en ny PIN och vänta 24 timmar. Alla föräldrar ser det och kan avbryta.', 'Pide un PIN nuevo y espera 24 horas. Todos los padres lo verán y podrán cancelarlo.', 'Ask for a new PIN and wait 24 hours. Every parent will see it and can cancel it.')))}</p><button class="ghost" id="fp-ask" style="width:100%">${esc(tr(T('Begär ny PIN', 'Pedir un PIN nuevo', 'Ask for a new PIN')))}</button>`}
      <button class="ghost" id="fp-x" style="width:100%;margin-top:14px">${esc(t('cancel'))}</button>`, (m, close) => {
      m.querySelector('#fp-x').onclick = close;
      m.querySelector('#fp-ok').onclick = async () => {
        const v = norm(m.querySelector('#fp-in').value);
        if (!S.fam.rc || v.length !== 12 || (await hash(v)) !== S.fam.rc) return KF.toast(tr(T('Koden stämmer inte. Det är inte familjekoden.', 'El código no es correcto. No es el código familiar.', 'The code is not right. It is not the family code.')));
        close(); newPin();
      };
      const ask = m.querySelector('#fp-ask'); if (ask) ask.onclick = async () => {
        ask.disabled = true; let at; try { at = await now(); } catch (e) { ask.disabled = false; return offline(); }
        S.fam.pr = { i: S.own, n: KF.pname(S.own), t: at }; KF.touchFam(); close(); KF.go('home');
      };
    });
  };
  const askPin = KF.askPin;
  KF.askPin = (after) => {
    const had = KF.hasPin(); askPin(after); const m = [...document.querySelectorAll('.modal')].pop(), row = had && m && m.querySelector('#pin-ok'); if (!row) return;
    row.parentNode.insertAdjacentHTML('afterend', `<button class="linkbtn" id="pin-f" style="display:block;margin:12px auto 0;min-height:44px">${esc(tr(N.forgot))}</button>`);
    m.querySelector('#pin-f').onclick = () => { m.remove(); KF.forgotPin(); };
  };
  // A new PIN closes any open request and brings a new recovery code; the first one comes with the welcome.
  const save = KF.savePin, setPin = KF.setPin;
  KF.savePin = async (v) => { S.fam.pr = null; await save(v); };
  KF.setPin = (after) => { const first = !KF.hasPin(); setPin(() => KF.showRescue(after, first)); };

  // ---------------- what parents see ----------------
  const home = V.home;
  V.home = () => {
    home(); if (!isParent()) return; const w = document.querySelector('#main .wrap'); if (!w) return;
    const pr = S.fam.pr, pc = S.fam.pc, card = (h, b) => w.insertAdjacentHTML('afterbegin', `<div class="card kf-pr" style="border:2px solid var(--acc);margin-bottom:14px"><h3>🔒 ${esc(h)}</h3>${b}</div>`);
    if (pr) {
      const left = Math.ceil((pr.t + WAIT - Date.now()) / 3600000), mine = pr.i === S.own;
      card(tr(T(`${pr.n} har begärt en ny föräldra-PIN`, `${pr.n} ha pedido un PIN de padres nuevo`, `${pr.n} asked for a new parent PIN`)), `<p>${esc(left > 0 ? tr(T(`Den kan väljas om ${left} h. Var det inte ni? Avbryt.`, `Se podrá crear en ${left} h. ¿No fuisteis vosotros? Cancélalo.`, `It can be created in ${left} h. Was it not you? Cancel it.`)) : mine ? tr(T('Väntan är över.', 'La espera ha terminado.', 'The wait is over.')) : tr(T(`${pr.n} kan nu välja den på sin telefon.`, `${pr.n} ya puede crearlo en su teléfono.`, `${pr.n} can now create it on their phone.`)))}</p>
        <div class="row">${mine && left <= 0 ? `<button class="pri grow" id="pr-go">${esc(tr(N.make))}</button>` : ''}<button class="ghost" id="pr-no">${esc(tr(T('Avbryt begäran', 'Cancelar la petición', 'Cancel the request')))}</button></div>`);
      $('#pr-no').onclick = () => { S.fam.pr = null; KF.touchFam(); KF.render(); };
      if ($('#pr-go')) $('#pr-go').onclick = async () => {
        let at; try { at = await now(); } catch (e) { return offline(); }
        const r = S.fam.pr; if (!r || r.i !== S.own) return KF.render();
        if (at < r.t + WAIT) return KF.toast(tr(T('24 timmar har inte gått än.', 'Aún no han pasado 24 horas.', '24 hours have not passed yet.')), '⏳ ');
        newPin();
      };
    } else if (pc && pc.t > seen()) {
      card(tr(T('Föräldra-PIN:en har bytts', 'El PIN de padres ha cambiado', 'The parent PIN has changed')), `<p>${esc(pc.n ? tr(T(`${pc.n} valde en ny. Fråga efter den.`, `${pc.n} creó uno nuevo. Pídeselo.`, `${pc.n} created a new one. Ask for it.`)) : tr(T('Den byttes med återställningskoden.', 'Se cambió con el código de recuperación.', 'It was changed with the recovery code.')))}</p><button class="ghost" id="pc-ok">OK</button>`);
      $('#pc-ok').onclick = () => { setSeen(pc.t); KF.render(); };
    }
  };
  const family = V.family;
  V.family = () => {
    family(); const st = $('#st-open'); if (!st || !isParent() || !KF.hasPin()) return; const has = !!S.fam.rc;
    st.insertAdjacentHTML('afterend', `<div class="card" id="kf-pin" style="margin-top:16px"><h3>🔒 ${esc(tr(T('Föräldra-PIN', 'PIN de padres', 'Parent PIN')))}</h3>
      ${has ? '' : `<p><b>${esc(tr(T('Du har ingen återställningskod än. Med den väljer du en ny PIN om du glömmer den.', 'Aún no tienes código de recuperación. Sirve para crear otro PIN si lo olvidas.', 'You have no recovery code yet. It lets you create a new PIN if you forget it.')))}</b></p>`}
      <div class="row"><button class="${has ? 'ghost' : 'pri'}" id="kp-r">🗝️ ${esc(tr(has ? T('Ny återställningskod', 'Nuevo código de recuperación', 'New recovery code') : T('Hämta återställningskod', 'Sacar mi código de recuperación', 'Get my recovery code')))}</button><button class="ghost" id="kp-c">${esc(tr(T('Byt PIN', 'Cambiar el PIN', 'Change the PIN')))}</button></div></div>`);
    $('#kp-r').onclick = () => KF.askPin(() => KF.showRescue(() => KF.render()));
    $('#kp-c').onclick = () => KF.askPin(newPin);
  };
})();
