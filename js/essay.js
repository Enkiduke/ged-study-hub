/* RLA Extended Response (essay): editor with source passages, word count and timer-friendly layout,
   a self-scoring guide based on the three GED traits, and export (text, Word, print, copy). */
(function () {
  'use strict';
  const GED = window.GED;
  const h = GED.h;

  GED.essayPrompts = {};
  GED.essayPrompt = function (p) { GED.essayPrompts[p.id] = p; };

  GED.essayTraits = [
    { name: 'Trait 1: Argument and evidence', levels: [
      'No clear position, or ideas are not based on the passages. Little or no evidence.',
      'Takes a position, but the argument is partly unclear or uses only a little evidence from the passages. May just summarize.',
      'Takes a clear position about which argument is better supported and backs it up with specific, relevant evidence from the passages. Explains *why* the evidence is strong or weak.'] },
    { name: 'Trait 2: Development and organization', levels: [
      'Ideas are not developed or are out of order. No clear introduction, body or conclusion.',
      'Some development and some organization, but ideas may be thin, repeated or jump around. Transitions are weak.',
      'Ideas are well developed with clear reasons. Logical order with an introduction, body paragraphs and a conclusion. Smooth transitions. Formal tone.'] },
    { name: 'Trait 3: Clarity and command of English', levels: [
      'Many errors in grammar, spelling or sentence structure that make the essay hard to understand.',
      'Some errors and some awkward or repetitive sentences, but the meaning is mostly clear.',
      'Varied, clear sentences. Few errors in grammar, usage, spelling, capitalization and punctuation. Good word choice.'] }
  ];

  function wordCount(t) { const m = String(t || '').trim().match(/\S+/g); return m ? m.length : 0; }

  function passagesPane(essay) {
    const tabs = h('div.tabs', { role: 'tablist' });
    const panel = h('div.passage-panel.prose');
    const items = (essay.passages || []).map(function (p, i) {
      const b = h('button.tab', { type: 'button', role: 'tab', onclick: function () { show(i); } }, p.title);
      tabs.appendChild(b);
      return b;
    });
    function show(i) {
      items.forEach(function (b, k) { b.classList.toggle('active', k === i); b.setAttribute('aria-selected', k === i); });
      const p = essay.passages[i];
      panel.innerHTML = GED.md('## ' + p.title + (p.source ? '\n\n*' + p.source + '*' : '') + '\n\n' + p.text);
      panel.scrollTop = 0;
    }
    if (items.length) show(0);
    return h('div.passages', tabs, panel);
  }

  GED.renderEssayEditor = function (essay, value, onChange) {
    const ta = h('textarea.essay-text', { spellcheck: 'false', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', 'aria-label': 'Your essay', placeholder: 'Type your response here. Plan first: pick the better-supported argument, list 3 pieces of evidence, then write an introduction, 2-3 body paragraphs, and a conclusion.' });
    ta.value = value || '';
    const wc = h('span.wc', wordCount(ta.value) + ' words');
    ta.addEventListener('input', function () { wc.textContent = wordCount(ta.value) + ' words'; onChange && onChange(ta.value); });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !essay.essayTask) { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd); ta.setSelectionRange(s + 4, s + 4); ta.dispatchEvent(new Event('input')); }
    });
    return h('div.essay-editor',
      h('div.split',
        h('div.split-left', passagesPane(essay)),
        h('div.split-right',
          h('div.essay-prompt.prose', { html: GED.md(essay.prompt) }),
          h('div.essay-toolbar', h('span.muted.small', 'Spell check is off, like the real test. Aim for 300 to 500 words.'), wc),
          ta)));
  };

  GED.essayExportText = function (essay, text, scores) {
    let s = 'GED Practice Essay\n' + (essay.title ? essay.title + '\n' : '') + new Date().toLocaleString() + '\n\n';
    s += 'PROMPT\n' + GED.stripMd(essay.prompt) + '\n\nMY RESPONSE (' + wordCount(text) + ' words)\n\n' + text + '\n';
    if (scores && scores.some(function (x) { return x != null; })) {
      s += '\nSELF-SCORE\n';
      GED.essayTraits.forEach(function (t, i) { s += t.name + ': ' + (scores[i] != null ? scores[i] + '/2' : '-') + '\n'; });
      s += 'Total: ' + scores.reduce(function (a, b) { return a + (b || 0); }, 0) + '/6\n';
    }
    return s;
  };

  function exportDoc(essay, text, scores) {
    const esc = GED.esc;
    const html = '<html><head><meta charset="utf-8"><title>GED Practice Essay</title></head><body style="font-family:Calibri,Arial,sans-serif;font-size:12pt;line-height:1.5">' +
      '<h1 style="font-size:16pt">GED Practice Essay</h1><p><em>' + esc(new Date().toLocaleString()) + '</em></p>' +
      '<h2 style="font-size:13pt">Prompt</h2>' + GED.md(essay.prompt) +
      '<h2 style="font-size:13pt">My response (' + wordCount(text) + ' words)</h2>' +
      text.split(/\n\s*\n/).map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('') +
      (scores && scores.some(function (x) { return x != null; }) ? '<h2 style="font-size:13pt">Self-score</h2><ul>' + GED.essayTraits.map(function (t, i) { return '<li>' + esc(t.name) + ': ' + (scores[i] != null ? scores[i] + '/2' : '-') + '</li>'; }).join('') + '</ul>' : '') +
      '</body></html>';
    GED.download('ged-essay-' + new Date().toISOString().slice(0, 10) + '.doc', html, 'application/msword');
  }

  function printEssay(essay, text) {
    const w = window.open('', '_blank');
    if (!w) { GED.toast('Allow pop-ups to print.'); return; }
    w.document.write('<html><head><title>GED Practice Essay</title><style>body{font-family:Georgia,serif;max-width:7in;margin:0.6in auto;line-height:1.6;font-size:12pt}h1{font-size:16pt}h2{font-size:13pt;margin-top:1.4em}</style></head><body>' +
      '<h1>GED Practice Essay</h1><h2>Prompt</h2>' + GED.md(essay.prompt) + '<h2>My response (' + wordCount(text) + ' words)</h2>' +
      text.split(/\n\s*\n/).map(function (p) { return '<p>' + GED.esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('') + '</body></html>');
    w.document.close();
    w.focus();
    setTimeout(function () { w.print(); }, 250);
  }

  // Scoring guide + self-score + export. key: where to remember the self-score (essay record id or attempt id).
  GED.renderEssayReview = function (essay, text, key) {
    const Store = GED.store;
    const rec = Store.data.essays.find(function (e) { return e.id === key; }) || { id: key, promptId: essay.id, text: text, savedAt: Date.now(), scores: [null, null, null] };
    const scores = rec.scores || [null, null, null];
    const total = h('div.essay-total');
    const updateTotal = function () {
      const n = scores.filter(function (x) { return x != null; }).length;
      const t = scores.reduce(function (a, b) { return a + (b || 0); }, 0);
      total.innerHTML = n === 3 ? '<strong>Your self-score: ' + t + ' / 6</strong> <span class="muted">This reflection is separate from automatically scored questions.</span>' : '<span class="muted">Score each trait to see your total.</span>';
    };
    const traits = GED.essayTraits.map(function (t, ti) {
      const opts = t.levels.map(function (desc, lv) {
        const b = h('button.trait-level', { type: 'button', onclick: function () {
          scores[ti] = lv; rec.scores = scores; rec.text = text; Store.saveEssay(rec);
          b.parentNode.querySelectorAll('.trait-level').forEach(function (x, k) { x.classList.toggle('selected', k === lv); });
          updateTotal();
        } }, h('span.lv', lv + ' pt' + (lv === 1 ? '' : 's')), h('span', { html: GED.mdInline(desc) }));
        if (scores[ti] === lv) b.classList.add('selected');
        return b;
      });
      return h('div.trait', h('h4', t.name), h('div.trait-levels', opts));
    });
    updateTotal();

    const checklist = [
      'I clearly said which argument is better supported (not just which one I agree with).',
      'I used at least 3 specific pieces of evidence from the passages (quotes, facts, numbers).',
      'I explained HOW each piece of evidence supports my point, or why the other side\'s evidence is weak.',
      'I pointed out at least one weakness in the other argument (opinion, no data, faulty logic).',
      'I have an introduction with a clear claim, 2-3 body paragraphs, and a conclusion.',
      'I used transitions (First, In addition, However, As a result, In conclusion).',
      'I proofread for spelling, capitals, commas, run-ons and fragments.'
    ];

    return h('div.essay-review',
      essay.essayTask ? h('details.card',h('summary','Review the prompt and both sources'),h('div.prose',{html:GED.md(essay.prompt)}),essay.passages.map(p=>h('div.prose',{html:GED.md('## '+p.title+'\n\n'+p.text)}))) : null,
      h('div.card.essay-response', h('h3', 'Your response'), h('div.muted.small', wordCount(text) + ' words'),
        text.trim() ? h('div.essay-body', text.split(/\n\s*\n/).map(function (p) { return h('p', p); })) : h('p.muted', 'No response was written.')),
      h('div.essay-export',
        h('button.btn', { type: 'button', onclick: function () { GED.download('ged-essay-' + new Date().toISOString().slice(0, 10) + '.txt', GED.essayExportText(essay, text, scores)); } }, '⬇ Download .txt'),
        h('button.btn', { type: 'button', onclick: function () { exportDoc(essay, text, scores); } }, '⬇ Download for Word'),
        h('button.btn', { type: 'button', onclick: function () { printEssay(essay, text); } }, '🖶 Print'),
        h('button.btn', { type: 'button', onclick: function () {
          const t = GED.essayExportText(essay, text, scores);
          (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { GED.toast('Copied. Paste it into an email or document to share with a teacher.'); }, function () { GED.toast('Could not copy. Use Download instead.'); });
        } }, '⧉ Copy')),
      h('div.card', h('h3', 'Scoring guide'), h('p.muted', 'Read your essay, then pick the description that fits best for each trait. Be honest: it helps you improve. Ask a teacher or friend to score it too!'), traits, total),
      h('div.card', h('h3', 'Checklist'), h('ul.checklist', checklist.map(function (c) { return h('li', h('label', h('input', { type: 'checkbox' }), ' ' + c)); }))),
      essay.sample ? h('details.card', h('summary', h('strong', 'See a high-scoring sample response')), h('div.prose', { html: GED.md(essay.sample) })) : null);
  };
})();
