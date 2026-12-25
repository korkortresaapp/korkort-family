// Körkort Family – safe messages (Valeria, Dec 25).
// 1. KF.badText(text): violent, sexual, abusive or discriminatory words, links and phone-made pictures are stopped
//    before sending, and hidden on arrival (a phone with an older version could still send them).
// 2. KF.reportPerson(...): report a received message or a person to the app's administrator, and block them.
// 3. KF.snap(): the app draws a picture of its own current page for an error report. There is no way to pick a photo.
// A word list never catches everything: that is why reporting and blocking exist too.
(() => {
  const { $, esc, T, tr, t, S, P, L } = KF;

  // ---------------- words ----------------
  // "Beat you" / "slå dig" is how people talk about a quiz, so those need more words to count as a threat.
  // Matched against text without accents, in lower case. Beware of ordinary words in the other languages:
  // hora (es: hour), slut (sv: end), sex (sv: six), negro (es: black), cono (es: cone), döda vinkeln (sv: blind spot).
  // Sentences where someone says they want to hurt themselves are NOT stopped: the family must be able to read them.
  const w = (s) => new RegExp('(?:^| )(?:' + s + ')(?= |$)');
  const BAD = {
    violence: [
      w('te (?:voy a|vamos a|quiero|pienso) (?:matar(?! de)|pegar(?! un (?:grito|susto|abrazo))|golpear|violar|rajar|apunalar|disparar|reventar|quemar|(?:partir|romper) (?:la|los|las|el) (?:cara|boca|madre|dientes|piernas|huesos|cuello|cabeza|culo))'), w('(?:los|las|le|les|lo|la) voy a (?:matar|golpear|violar|apunalar)'), w('voy a (?:matarte|pegarte|golpearte|violarte|matarlos|matarlas|matarlo|matarla|apunalarte|reventarte)'),
      w('te mato|te mataria|te reviento|te rajo|matate|suicidate|muerete|ahorcate|cortate las venas|ojala te (?:mueras|maten|violen|atropellen)|deberias morirte|mereces morir'),
      w('(?:jag )?(?:ska|kommer|tanker|vill) (?:att )?(?:doda|morda|sla (?:ihjal|ner|sonder)|valdta|misshandla|knivhugga|skjuta|sparka) (?:ihjal )?(?:dig|er|henne|honom|dem)|(?:ska|kommer att) sla (?:dig|er) (?:ihjal|gul|sonder|sa)'), w('jag (?:dodar|skjuter|mordar|slar ihjal) (?:dig|er)'), w('ta livet av dig|ta sjalvmord|ga och do|hoppas (?:att )?du dor|du (?:borde|ska) do|hang dig'),
      w('(?:i ll|i will|im going to|i m going to|i am going to|im gonna|i m gonna|gonna|i want to) (?:(?:kill|murder|hurt|stab|shoot|rape|punch|strangle) (?:you|u|him|her|them)|beat (?:you|him|her|them) (?:up|to death))'), w('kill (?:your ?self|urself|you)|kys|go die|hope you die|you should die|hang yourself')
    ],
    sexual: [
      w('porno\\w*|porn|porr\\w*|xxx|follar\\w*|follamos|follame|te follo|polla|pollas|verga|vergas|pene|penes|vagina|mamada|mamadas|tetas|tetitas|culiar\\w*|masturb\\w*|orgasmo|sexo|sexting|erotic\\w*|pajero'),
      w('nudes?|naked|desnud[oa]s?|desnudate|knull\\w*|kuk|kukar|kuken|fitta\\w*|fittor|runka\\w*|naken|nakna|nakenbild\\w*|snopp|bollarna dina'),
      w('fuck\\w*|motherfuck\\w*|pussy|dick|dicks|dickhead|cock|cocks|cunt|cunts|boobs|tits|blowjob|handjob|horny|penis|anal|jerk off|have sex|sex with (?:me|you)|ha sex|sex med (?:mig|dig)|send (?:me )?(?:a )?(?:sexy|hot) pic\\w*')
    ],
    hate: [
      w('nigg\\w+|negrata\\w*|(?:negr[oa]|mor[oa]|indi[oa]|chin[oa]|gitan[oa]|judi[oa]|gordo|gorda) (?:de mierda|asquero\\w+|suci[oa])|(?:put[oa]|pinche|maldit[oa]) (?:negr[oa]|mor[oa]|indi[oa]|chin[oa]|gitan[oa]|judi[oa]|gay|gorda|gordo)|sudaca\\w*|marica|maricas|maricon\\w*|tortillera|subnormal\\w*|mongolic[oa]s?|retrasad[oa] mental|travelo'),
      w('neger\\w*|blatte\\w*|blattar\\w*|svartskall\\w*|bogjavel\\w*|bogjavlar|(?:javla|javlar|akta) (?:bog|cp|mongo|invandrar\\w*|jude|judar|muslim\\w*|arab\\w*|zigenar\\w*|flata)|cp skadad|mongo|zigenarjavel'),
      w('fag|fags|faggot\\w*|retard|retards|retarded|tranny|spic|spics|kike|kikes|chink|chinks|paki|pakis|wetback\\w*|sand ?nigg\\w+|heil hitler|sieg heil|hitler had\\w* right')
    ],
    abuse: [
      w('put[oa]s?|putit[oa]s?|hdp|hijo ?de ?puta|hijos de puta|hijueputa\\w*|jueputa|malparid[oa]s?|gonorrea|cabron\\w*|gilipollas|pendej[oa]s?|zorra|zorras|imbecil\\w*|estupid[oa]s?|idiotas?|vete a la mierda|(?:eres|sos) (?:una|un) (?:mierda|asco|basura|perra)|pedazo de mierda|das asco|te odio|os odio|nadie te quiere'),
      w('idiot|idioter|jav(?:el|lar)|din javel|(?:javla|din|dina) (?:hora|horor|horunge|subba|luder|kossa)|horunge\\w*|horor|luder|subba|hall kaften|dra at helvete|jag hatar dig|ingen gillar dig|du ar (?:acklig|vardelos|ful|dum i huvudet|fet)'),
      w('bitch\\w*|whore\\w*|asshole\\w*|bastards?|moron|morons|stupid|shut the|i hate you|nobody likes you|you are (?:ugly|worthless|disgusting|trash)|you re (?:ugly|worthless|disgusting|trash)|piece of shit|go to hell')
    ]
  };
  const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' };
  function plain(s) {
    s = String(s || '').normalize('NFD').replace(/[\u0300-\u036f\u200b-\u200f\ufeff]/g, '').toLowerCase();
    // p0rn0, @sshole: only inside words that also have letters, so "30 km/h" stays as it is
    s = s.replace(/[a-z0-9@$!]+/g, x => /[a-z]/.test(x) ? x.replace(/[013457@$]|!(?=[a-z])/g, c => LEET[c]) : x);
    s = s.replace(/[^a-z0-9]+/g, ' ').trim();
    s = s.replace(/(?:^| )((?:[a-z] ){2,}[a-z])(?= |$)/g, (m, x) => ' ' + x.replace(/ /g, '')); // p u t a
    return ' ' + s.trim();
  }
  const LINK = /https?:|www\.|data:|\b[a-z0-9-]{2,}\.(?:com|net|org|io|gg|tv|ly|app|info|xyz|link|site|online|ru)\b|\b[a-z0-9-]{2,}\.[a-z]{2,3}\/\w/i;
  // Returns null, or why the text cannot be sent: violence | sexual | hate | abuse | link.
  KF.badText = (text) => {
    const raw = String(text || ''); if (LINK.test(raw)) return 'link';
    if (/(^|[^a-zñ])co[ñ]o(s|$|[^a-z])/i.test(raw.normalize('NFC'))) return 'sexual';
    const a = plain(raw), forms = [a, a.replace(/([a-z])\1{2,}/g, '$1$1'), a.replace(/([a-z])\1+/g, '$1')]; // puuuta, fuuuck
    for (const k of ['violence', 'sexual', 'hate', 'abuse']) if (BAD[k].some(r => forms.some(f => r.test(f)))) return k;
    return null;
  };
  const WHY = {
    violence: T('våld eller hot', 'violencia o amenazas', 'violence or threats'), sexual: T('sexuellt innehåll', 'contenido sexual', 'sexual content'),
    hate: T('diskriminering', 'discriminación', 'discrimination'), abuse: T('kränkande ord', 'insultos', 'insults'), other: T('något annat', 'otra cosa', 'something else')
  };
  // Call before sending. true = it may be sent.
  KF.mayI = (text) => {
    const k = KF.badText(text); if (!k) return true;
    KF.modal(`<h2>🛑 ${esc(tr(T('Meddelandet skickades inte', 'El mensaje no se ha enviado', 'The message was not sent')))}</h2>
      <p>${esc(k === 'link' ? tr(T('Länkar kan inte skickas i chatten.', 'En el chat no se pueden enviar enlaces.', 'Links cannot be sent in the chat.')) : tr(T(`Det verkar innehålla ${WHY[k].sv}. Skriv om det och försök igen.`, `Parece que contiene ${WHY[k].es}. Cámbialo e inténtalo de nuevo.`, `It seems to contain ${WHY[k].en}. Change it and try again.`)))}</p>
      <button class="pri" id="mi-x" style="width:100%">OK</button>`, (m, close) => { m.querySelector('#mi-x').onclick = close; });
    return false;
  };
  KF.shown = (text) => KF.badText(text) ? '🚫 ' + tr(T('Dolt meddelande', 'Mensaje oculto', 'Hidden message')) : text;
  KF.safeName = (n) => KF.badText(n) ? '•••' : n;

  // ---------------- report a person ----------------
  // d = { n: name, addr, text: the message as received (may be empty), src: 'group' | 'private' | 'friend', fam: true for family }
  KF.reportPerson = (d) => {
    if (!KF.Sync.configured()) return;
    const who = KF.safeName(d.n || '?'); let why = '';
    KF.modal(`<h2>🚩 ${esc(tr(T(`Anmäl ${who}`, `Denunciar a ${who}`, `Report ${who}`)))}</h2>
      ${d.text ? `<p class="small">${esc(tr(T('Meddelandet', 'El mensaje', 'The message')))}:</p><blockquote class="rpq">${esc(d.text)}</blockquote>` : ''}
      <p><b>${esc(tr(T('Vad är det för fel?', '¿Qué ha pasado?', 'What is wrong?')))}</b></p>
      <div class="liclist" id="rp-w">${Object.entries(WHY).map(([k, v]) => { const x = tr(v); return `<button class="licbtn" data-w="${k}" aria-pressed="false">${esc(x[0].toUpperCase() + x.slice(1))}</button>`; }).join('')}</div>
      <label class="rpb"><input type="checkbox" id="rp-b" checked> <span>${esc(d.fam ? tr(T(`Dölj meddelanden från ${who}`, `Dejar de ver los mensajes de ${who}`, `Stop seeing messages from ${who}`)) : tr(T(`Blockera ${who} också`, `Bloquear también a ${who}`, `Block ${who} too`)))}</span></label>
      <p class="small">${esc(tr(T('Bara det här meddelandet, namnet och orsaken skickas till appens ansvariga. Personen får inget veta.', 'Solo se envían este mensaje, el nombre y el motivo a la responsable de la app. La otra persona no se entera.', 'Only this message, the name and the reason are sent to the person in charge of the app. The other person is not told.')))}</p>
      <p class="small">${esc(tr(T('Berätta också för en vuxen du litar på. Vid fara: ring 112. Bris för dig under 18: 116 111.', 'Cuéntaselo también a un adulto de confianza. Si hay peligro, llama al 112. Bris, para menores de 18: 116 111.', 'Tell an adult you trust too. In danger, call 112. Bris, for under-18s: 116 111.')))}</p>
      <div class="row" style="margin-top:10px"><button class="pri grow" id="rp-s" disabled>${esc(tr(T('Skicka anmälan', 'Enviar denuncia', 'Send report')))}</button><button class="ghost" id="rp-x">${esc(t('cancel'))}</button></div>`, (m, close) => {
      const go = m.querySelector('#rp-s'); m.querySelector('#rp-x').onclick = close;
      m.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { why = b.dataset.w; go.disabled = false; m.querySelectorAll('[data-w]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
      go.onclick = async () => {
        go.disabled = true; const block = m.querySelector('#rp-b').checked;
        const where = { group: 'chat familiar', private: 'mensaje privado (familia)', friend: 'amigo/a' }[d.src] || d.src; // read by the administrator, in Spanish
        const text = `DENUNCIA: ${WHY[why].es}\nPersona: ${d.n || '?'} · ${where} · buzón ${d.addr || '-'}\n${d.text ? 'Mensaje: ' + d.text : 'Sin mensaje'}`;
        try {
          await Promise.race([KF.Sync.feedback('other', text, '@report'), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 20000))]);
          if (block && d.addr && KF.blockAddr) KF.blockAddr(d.addr);
          close(); KF.toast(tr(T('Anmälan är skickad. Svaret kommer i brevlådan.', 'Denuncia enviada. La respuesta llegará a tu buzón.', 'Report sent. The answer will arrive in your mailbox.')), '🚩 ');
        } catch (e) { go.disabled = false; KF.toast(tr(T('Det gick inte att skicka. Kontrollera internet.', 'No se pudo enviar. Revisa la conexión.', 'Could not send. Check the connection.')), '⚠️ '); }
      };
    });
  };

  // ---------------- picture of the app's own page ----------------
  // The page is copied into an SVG image and drawn on a canvas. Chats, codes and anything typed are left out.
  const LIMIT = 140000; let css = null;
  const b64 = async (url) => { const b = await (await fetch(url)).blob(); return new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); }); };
  async function styles() {
    if (css) return css;
    let s = ''; for (const sh of document.styleSheets) { try { for (const r of sh.cssRules) if (r.type !== CSSRule.FONT_FACE_RULE) s += r.cssText + '\n'; } catch (e) { /* not ours */ } }
    s = s.replace(/:root/g, 'html').replace(/url\((?!["']?data:)[^)]*\)/g, 'none');
    const face = async (n, f, w) => { try { return `@font-face{font-family:${n};font-weight:${w};src:url(${await b64(f)}) format("woff2")}`; } catch (e) { return ''; } };
    s = await face('Fredoka', 'fonts/fredoka-latin.woff2', '300 700') + await face('Nunito', 'fonts/nunito-latin.woff2', '200 1000') + s;
    return css = s + '*{animation:none!important;transition:none!important}';
  }
  KF.snap = () => {
    if (S.cur == null || KF.route === 'profiles') return Promise.resolve(null);
    // Copied at once, before the report window opens.
    const W = innerWidth, H = innerHeight, y = $('#main').scrollTop, html = document.createElement('html'), root = document.documentElement;
    for (const a of root.attributes) html.setAttribute(a.name, a.value);
    const body = document.body.cloneNode(false); html.append(body);
    ['header', '#main', '#backto', '#tabs'].forEach(q => { const el = document.querySelector(q); if (el) body.append(el.cloneNode(true)); });
    const main = body.querySelector('#main'); main.style.overflow = 'hidden'; if (main.firstElementChild) main.firstElementChild.style.marginTop = -y + 'px';
    body.querySelectorAll('#fchat,#ibcard,.famcode').forEach(e => { e.innerHTML = ''; e.style.minHeight = '120px'; e.style.background = '#999'; });
    body.querySelectorAll('input').forEach(e => { if (e.type !== 'range') e.setAttribute('value', ''); });
    body.querySelectorAll('script,iframe,video,audio').forEach(e => e.remove());
    const pics = [...body.querySelectorAll('img')].map(im => [im, im.src]);
    return (async () => {
      for (const [im, src] of pics) { try { if (new URL(src).origin !== location.origin) throw 0; im.src = await b64(src); im.removeAttribute('loading'); } catch (e) { im.remove(); } }
      const st = document.createElement('style'); st.textContent = await styles(); const head = document.createElement('head'); head.append(st); html.prepend(head);
      const xml = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject width="100%" height="100%">${new XMLSerializer().serializeToString(html)}</foreignObject></svg>`;
      const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml); await im.decode();
      for (const k of [1.6, 1.25, 1, .8]) {
        const c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k); const g = c.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
        if (k === 1.6) await new Promise(r => setTimeout(r, 60)), g.drawImage(im, 0, 0, c.width, c.height); // Safari fills in pictures and fonts on the second draw
        for (const q of [.75, .6, .45]) { const u = c.toDataURL('image/jpeg', q); if (u.startsWith('data:image/jpeg') && u.length <= LIMIT) return u; }
      }
      return null;
    })().catch(e => { console.warn('snap', e && e.message); return null; });
  };
})();
