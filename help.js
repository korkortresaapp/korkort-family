// Körkort Family – help under each explanation (Dec 14):
//  • "Jag förstår inte / No lo entiendo": a simpler version with an example, written and checked by us
//    (window.KF_SIMPLE[id] = {sv, es, en}, filled in simple.js). The button only shows where a text exists.
//  • "Fråga ChatGPT": opens chatgpt.com with the question, the app's answer and the official source written in.
//    Free for the user and for us; the note says the app's answer is the one that counts.
//  • "Utmana någon": sends this question to family or friends (inbox.js).
(() => {
  const { $, esc, T, tr } = KF;
  KF.helpHtml = (it, lang) => {
    if (it.id === 'jx') return '';
    const simple = (window.KF_SIMPLE || {})[it.id];
    return `<div class="helprow">${simple ? `<button class="ghost" id="hp-simple">🤔 ${esc(tr(T('Jag förstår inte', 'No lo entiendo', "I don't get it")))}</button>` : ''}
      <button class="ghost" id="hp-gpt">🤖 ${esc(tr(T('Fråga ChatGPT', 'Pregúntale a ChatGPT', 'Ask ChatGPT')))}</button>
      ${KF.inboxOk && KF.inboxOk() ? `<button class="ghost" id="hp-duel">⚔️ ${esc(tr(T('Utmana någon', 'Reta a alguien', 'Challenge someone')))}</button>` : ''}</div>
      <div id="hp-out"></div>`;
  };
  function prompt(it, lang) {
    const v = it.v[lang], src = (typeof KF_SOURCES !== 'undefined' ? KF_SOURCES : {})[it.q.src] || {}, opts = it.order.map((oi, k) => 'ABCD'[k] + ') ' + v.opts[oi]).join('\n');
    const right = v.opts[0];
    const P = {
      sv: `Jag pluggar till kunskapsprovet för B-körkort i Sverige.\n\nFråga: ${v.q}\n${opts}\n\nAppen säger att rätt svar är: ${right}\nFörklaring: ${v.ex}\nOfficiell källa: ${src.n || ''} ${src.u || ''}\n\nKan du förklara det enklare, med ett vardagligt exempel? Följ svenska trafikregler.`,
      es: `Estoy estudiando para el examen teórico del carnet B en Suecia.\n\nPregunta: ${v.q}\n${opts}\n\nLa app dice que la respuesta correcta es: ${right}\nExplicación: ${v.ex}\nFuente oficial: ${src.n || ''} ${src.u || ''}\n\n¿Me lo puedes explicar de forma más sencilla, con un ejemplo de la vida real? Sigue las normas de tráfico suecas.`,
      en: `I'm studying for the Swedish category B driving theory test.\n\nQuestion: ${v.q}\n${opts}\n\nThe app says the right answer is: ${right}\nExplanation: ${v.ex}\nOfficial source: ${src.n || ''} ${src.u || ''}\n\nCan you explain it more simply, with an everyday example? Follow Swedish traffic rules.`
    };
    return P[lang] || P.en;
  }
  KF.helpBind = (it, lang) => {
    const out = $('#hp-out'); if (!out) return;
    const s = $('#hp-simple'); if (s) s.onclick = () => { const x = (window.KF_SIMPLE || {})[it.id]; out.innerHTML = `<div class="simple"><b>🤔 ${esc(tr(T('Enklare', 'Más fácil', 'Simpler')))}</b><p>${esc(tr(x))}</p></div>`; s.remove(); };
    const g = $('#hp-gpt'); if (g) g.onclick = () => {
      out.innerHTML = `<div class="simple"><p class="small" style="margin:0">${esc(tr(T('ChatGPT öppnas med frågan ifylld. Det kan ha fel: appens svar och den officiella källan gäller.', 'Se abrirá ChatGPT con la pregunta ya escrita. Puede equivocarse: vale la respuesta de la app y la fuente oficial.', 'ChatGPT opens with the question filled in. It can be wrong: the app\'s answer and the official source are what count.')))}</p>
        <a class="pri btnlink" href="https://chatgpt.com/?q=${encodeURIComponent(prompt(it, lang))}" target="_blank" rel="noopener">${esc(tr(T('Öppna ChatGPT', 'Abrir ChatGPT', 'Open ChatGPT')))} ↗</a></div>`;
    };
    const d = $('#hp-duel'); if (d) d.onclick = () => KF.challengeIds([it.id], 0);
  };
})();
