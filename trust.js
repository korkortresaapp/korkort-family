// Körkort Family – "Why trust it?": sources and method (Dec 15, 2026). Replaces the old plain source list (V.sources).
// Every number on this page is counted live from the question bank, so it never goes out of date:
// questions with an exact paragraph of law (laws.js), safety advice (src FYS), Transportstyrelsen/Trafikverket pages.
(() => {
  const { $, esc, T, tr, t, V } = KF;
  const D = {
    h: T('Varför kan du lita på appen?', '¿Por qué puedes confiar en la app?', 'Why can you trust the app?'),
    unoff: T('Körkort Family är en fristående övningsapp. Den är inte gjord av Trafikverket eller en trafikskola, och ingen app kan lova att du klarar provet. Därför visar vi exakt var varje svar kommer ifrån.',
      'Körkort Family es una app de práctica independiente. No la hace Trafikverket ni una autoescuela, y ninguna app puede prometer que apruebes. Por eso te enseñamos exactamente de dónde sale cada respuesta.',
      'Körkort Family is an independent practice app. It is not made by Trafikverket or a driving school, and no app can promise you will pass. That is why we show exactly where every answer comes from.'),
    lawH: T('Lagen, paragraf för paragraf', 'La ley, artículo por artículo', 'The law, paragraph by paragraph'),
    law: (n, all) => T(`${n} av ${all} frågor visar den exakta paragrafen i lagen under svaret, t.ex. "Trafikförordningen 3 kap. 24 §". Tryck på den så öppnas just den paragrafen i den officiella lagtexten hos Riksdagen.`,
      `${n} de ${all} preguntas muestran bajo la respuesta el artículo exacto de la ley, por ejemplo «Trafikförordningen 3 kap. 24 §». Tócalo y se abre ese mismo artículo en el texto oficial del Parlamento sueco (Riksdagen).`,
      `${n} of ${all} questions show the exact paragraph of the law under the answer, e.g. "Trafikförordningen 3 kap. 24 §". Tap it to open that very paragraph in the official text from the Swedish Parliament (Riksdagen).`),
    rest: (a, w) => T(`Resten är ${a} säkerhetsråd (markerade som rekommendation, inte lag) och ${w} frågor som bygger på en namngiven sida hos Transportstyrelsen, Trafikverket eller en annan myndighet.`,
      `El resto son ${a} consejos de seguridad (marcados como recomendación, no como ley) y ${w} preguntas basadas en una página concreta de Transportstyrelsen, Trafikverket u otra autoridad.`,
      `The rest are ${a} safety tips (marked as advice, not law) and ${w} questions based on a named page from Transportstyrelsen, Trafikverket or another authority.`),
    verH: T('Kontrollerat mot gällande lag', 'Comprobado con la ley vigente', 'Checked against the law in force'),
    ver: (d) => T(`Senast kontrollerat ${d}. Varje månad jämförs lagtexterna automatiskt med den senaste versionen, och frågor vars paragraf har ändrats granskas igen.`,
      `Última comprobación: ${d}. Cada mes se comparan automáticamente los textos legales con la última versión, y se revisan las preguntas cuyo artículo haya cambiado.`,
      `Last checked ${d}. Every month the law texts are compared automatically with the latest version, and questions whose paragraph changed are reviewed again.`),
    upto: T('ändringar t.o.m. SFS', 'cambios hasta SFS', 'amended up to SFS'),
    howH: T('Så tas frågorna fram', 'Cómo se hacen las preguntas', 'How the questions are made'),
    how: [
      T('Varje regel kontrolleras ord för ord mot den officiella texten innan frågan läggs in. Är något osäkert stryks frågan.', 'Cada regla se comprueba palabra por palabra con el texto oficial antes de añadir la pregunta. Si algo es dudoso, la pregunta se elimina.', 'Every rule is checked word for word against the official text before the question goes in. If anything is uncertain, the question is dropped.'),
      T('Frågorna skrivs med hjälp av AI-verktyg och varje omgång granskas sedan separat av en andra granskare, som också kontrollerar översättningarna.', 'Las preguntas se escriben con ayuda de herramientas de IA y cada tanda la revisa después por separado un segundo revisor, que también comprueba las traducciones.', 'Questions are written with the help of AI tools, and every batch is then reviewed separately by a second reviewer, who also checks the translations.'),
      T('Frågorna är egna, i samma stil som provet (situationer, risker, miljö, fordon), aldrig kopierade från riktiga prov eller andra appar.', 'Las preguntas son propias, con el estilo del examen (situaciones, riesgos, medio ambiente, vehículo), nunca copiadas de exámenes reales ni de otras apps.', 'The questions are our own, in the style of the test (situations, risks, environment, vehicle), never copied from real tests or other apps.'),
      T('Vägmärkena är Transportstyrelsens officiella bildfiler. Fotona är riktiga trafikbilder med fri licens.', 'Las señales son los archivos oficiales de Transportstyrelsen. Las fotos son imágenes reales de tráfico con licencia libre.', 'The road signs are Transportstyrelsen\'s official image files. The photos are real traffic pictures with a free licence.')
    ],
    examH: T('Provet som på riktigt', 'El examen como el de verdad', 'The test as it really is'),
    exam: T('Det fullständiga provtestet följer Trafikverkets format: 70 frågor varav 5 provfrågor utan poäng, godkänt med 52 av 65, 50 minuter, alla fem kunskapsområden. Du väljer provspråk (svenska, spanska eller engelska, som hos Trafikverket) och kan lyssna på svenska.',
      'El simulacro completo sigue el formato de Trafikverket: 70 preguntas, 5 de ellas de prueba sin puntos, se aprueba con 52 de 65, 50 minutos y las cinco áreas de conocimiento. Eliges el idioma del examen (sueco, español o inglés, como en Trafikverket) y puedes escucharlo en sueco.',
      'The full mock test follows Trafikverket\'s format: 70 questions, 5 of them unscored test questions, pass with 52 of 65, 50 minutes, all five knowledge areas. You pick the test language (Swedish, Spanish or English, as at Trafikverket) and can listen in Swedish.'),
    errH: T('Hittar du ett fel?', '¿Encuentras un error?', 'Found a mistake?'),
    err: T('Tryck på "Rapportera fel" under svaret. Varje rapport läses och du får svar i appen när den är rättad.', 'Toca «Reportar un error» debajo de la respuesta. Leemos cada aviso y te respondemos en la app cuando está corregido.', 'Tap "Report a mistake" under the answer. Every report is read and you get a reply in the app once it is fixed.'),
    srcH: T('Alla källor', 'Todas las fuentes', 'All sources'),
    q: T('frågor', 'preguntas', 'questions')
  };

  V.sources = () => {
    const Q = KF_QUESTIONS, LAW = window.KF_LAW || {}, DOC = window.KF_LAWDOC || {};
    const withLaw = Q.filter(q => LAW[q.id]).length, advice = Q.filter(q => !LAW[q.id] && q.src === 'FYS').length, web = Q.length - withLaw - advice;
    const by = {}; Q.forEach(q => { by[q.src] = (by[q.src] || 0) + 1; });
    const lawDocs = Object.values(DOC).filter(d => d.upto).map(d => `<li><a href="https://data.riksdagen.se/dokument/sfs-${esc(d.sfs)}.html" target="_blank" rel="noopener">${esc(d.n)}</a> <span class="small">· ${esc(tr(D.upto))} ${esc(d.upto)}</span></li>`).join('');
    const day = window.KF_LAW_CHECKED ? new Date(window.KF_LAW_CHECKED + 'T12:00:00').toLocaleDateString(KF.L() === 'sv' ? 'sv-SE' : KF.L() === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const pc = Math.round(100 * withLaw / Q.length);
    $('#main').innerHTML = `<div class="wrap"><div class="row" style="margin-bottom:6px"><button class="ghost" data-go="${KF.prev === 'learn' ? 'learn' : 'settings'}" aria-label="${esc(t('close'))}">←</button><h1 style="margin:0">${esc(tr(D.h))}</h1></div>
      <p><b>${esc(tr(D.unoff))}</b></p>
      <div class="card"><h3>📜 ${esc(tr(D.lawH))}</h3>
        <div class="row" style="align-items:center;gap:14px"><div class="big" style="font-size:2rem;font-weight:900;color:var(--pri)">${pc}%</div><p class="grow" style="margin:0">${esc(tr(D.law(withLaw, Q.length)))}</p></div>
        <p class="small">${esc(tr(D.rest(advice, web)))}</p></div>
      <div class="card" style="margin-top:12px"><h3>🔄 ${esc(tr(D.verH))}</h3><p>${esc(tr(D.ver(day)))}</p><ul class="src">${lawDocs}</ul></div>
      <div class="card" style="margin-top:12px"><h3>🧪 ${esc(tr(D.howH))}</h3><ul style="padding-left:1.2em">${D.how.map(x => `<li style="margin:6px 0">${esc(tr(x))}</li>`).join('')}</ul></div>
      <div class="card" style="margin-top:12px"><h3>⏱️ ${esc(tr(D.examH))}</h3><p>${esc(tr(D.exam))}</p><p class="small">${KF.srcLink('TVP')}</p><button class="ghost" data-go="exam">${esc(t('examTitle'))}</button></div>
      <div class="card" style="margin-top:12px"><h3>⚑ ${esc(tr(D.errH))}</h3><p>${esc(tr(D.err))}</p></div>
      <details class="card" style="margin-top:12px"><summary style="font-weight:800;cursor:pointer;min-height:44px;display:flex;align-items:center">📚 ${esc(tr(D.srcH))} (${Object.keys(by).length})</summary>
        <ul class="src">${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, n]) => { const s = KF_SOURCES[k]; return s ? `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.n)}</a> <span class="small">· ${n} ${esc(tr(D.q))}</span></li>` : ''; }).join('')}</ul></details>
      <p style="margin-top:14px">${KF.privLink ? KF.privLink() : ''} · <a href="credits.html#${KF.L()}">📷 ${esc(tr(T('Bilder och licenser', 'Fotos y licencias', 'Photos and licences')))}</a></p>
      <button class="ghost" data-go="${KF.prev === 'learn' ? 'learn' : 'settings'}">${esc(t('close'))}</button></div>`;
  };
})();
