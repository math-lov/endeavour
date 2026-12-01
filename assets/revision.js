/* Revision exercises: independent answer reveal, saved worked steps and numeric
 * checks. Uses the same inequality player as the sister s5a-maths site. */
(function (global) {
  'use strict';
  var peeked = {}; // Answers are revealed only for this visit, never from storage.
  var activePlayer = null;

  function normalise(s) {
    return String(s || '').replace(/[０-９]/g, function (c) {
      return String.fromCharCode(c.charCodeAt(0) - 0xfee0);
    }).replace(/[−–]/g, '-').replace(/[\s,]/g, '').replace(/\.$/, '');
  }
  function value(s) {
    var m = /^([+-]?\d+(?:\.\d+)?)(?:\/([+-]?\d+(?:\.\d+)?))?$/.exec(s);
    if (!m) return null;
    var n = Number(m[1]), d = m[2] ? Number(m[2]) : 1;
    return d && Number.isFinite(n / d) ? n / d : null;
  }
  function matches(answer, typed) {
    var got = normalise(typed);
    if (!got) return false;
    return [answer.input].concat(answer.inputAlt || []).some(function (s) {
      var want = normalise(s);
      if (got === want) return true;
      var a = value(got), b = value(want);
      if (a == null || b == null) return false;
      if (Math.abs(a - b) <= Number.EPSILON * Math.max(Math.abs(a), Math.abs(b)) * 4) return true;
      // Counts and other integer answers must be exact. Fractions accept 3 s.f.
      return !Number.isInteger(a) && !Number.isInteger(b) && a.toPrecision(3) === b.toPrecision(3);
    });
  }

  function dispose() {
    if (activePlayer && activePlayer.destroy) activePlayer.destroy();
    activePlayer = null;
  }
  function mount(host, q, ui) {
    dispose();
    var el = ui.el, bi = ui.biNode, btn = ui.btnPair;
    function heading(text, tag, cls) {
      var node = el(tag, cls);
      node.appendChild(bi(text, 'span'));
      return node;
    }
    var state = ui.state, revision = q.revision, sol = q.solution || {};
    var steps = sol.steps || [];
    var shown = Math.max(0, Math.min(Number(state.shown) || 0, steps.length));
    state.answers = state.answers || {};
    var question = el('section', 'card revision-question');
    question.dataset.qid = q.id;
    var head = el('div', 'q-head');
    head.appendChild(el('span', 'q-code', q.code));
    head.appendChild(el('span', 'q-source', q.source));
    head.appendChild(ui.weak);
    question.appendChild(head);
    question.appendChild(bi(q.stem, 'div', 'q-stem'));
    (q.parts || []).forEach(function (part) {
      var row = el('div', 'q-stem revision-part');
      row.appendChild(el('b', '', part.label));
      row.appendChild(bi(part, 'div'));
      question.appendChild(row);
    });
    question.appendChild(bi({
      zh: '先自己想一想、動手寫一寫，再核對答案或逐步看題解。',
      en: 'Work it out on paper first, then check your answers or reveal the worked steps.'
    }, 'p', 'small muted'));
    if (ui.ai) {
      var ai = btn('btn btn-sm btn-ai', {zh: '問 AI（整題）', en: 'Ask AI about this question'});
      ai.dataset.aiDemo = q.id;
      ai.onclick = ui.ai;
      question.appendChild(ai);
    }
    host.appendChild(question);

    if (revision.inequalityAnim && global.S5A_INEQUALITIES) {
      var diagram = el('section', 'card revision-diagram anim-card');
      diagram.appendChild(heading({zh: '逐步圖解', en: 'Figure, step by step'}, 'h2', 'section-title'));
      var holder = el('div', 'anim-host');
      diagram.appendChild(holder);
      host.appendChild(diagram);
      activePlayer = global.S5A_INEQUALITIES.mount(holder, revision.inequalityAnim, {
        initialStep: state.diagramStep || 0,
        onStep: function (at) { state.diagramStep = at; ui.save(); }
      });
    }

    var numeric = revision.answers.filter(function (a) { return a.input; });
    if (numeric.length) {
      var form = el('form', 'card revision-inputs');
      form.appendChild(heading({zh: '自己試一試', en: 'Try it yourself'}, 'h2', 'section-title'));
      var help = bi({zh: '輸入數值或分數（例如 1/4）。數目須準確，概率亦接受 3 位有效數字。',
        en: 'Enter a number or fraction (e.g. 1/4). Counts must be exact; probabilities also accept 3 significant figures.'}, 'p', 'small muted');
      help.id = 'revision-input-help';
      form.appendChild(help);
      var items = [];
      numeric.forEach(function (a, i) {
        var row = el('div', 'revision-answer-row');
        var label = el('label', '', a.part || q.code);
        var inp = el('input', 'revision-input');
        inp.id = 'revision-answer-' + i;
        inp.type = 'text'; inp.autocomplete = 'off';
        inp.setAttribute('aria-describedby', help.id + ' revision-mark-' + i);
        inp.dataset.ans = a.part || String(i);
        label.htmlFor = inp.id;
        inp.value = state.answers[a.part || String(i)] || '';
        var mark = el('span', 'revision-mark');
        mark.id = 'revision-mark-' + i;
        row.appendChild(label); row.appendChild(inp); row.appendChild(mark);
        form.appendChild(row);
        items.push({a:a, row:row, inp:inp, mark:mark});
        inp.oninput = function () {
          state.answers[a.part || String(i)] = inp.value;
          state.checked = false;
          row.classList.remove('ok', 'bad'); mark.replaceChildren();
          inp.removeAttribute('aria-invalid');
          feedback.replaceChildren();
          ui.save(); arm();
        };
      });
      var submit = btn('btn btn-primary', {zh: '提交答案', en: 'Check answers'});
      submit.type = 'submit'; submit.dataset.ansSubmit = '1';
      var feedback = el('div', 'revision-feedback');
      feedback.setAttribute('role', 'status');
      form.appendChild(submit); form.appendChild(feedback);
      function arm() { submit.disabled = items.every(function (it) { return !it.inp.value.trim(); }); }
      form.onsubmit = function (e) {
        e.preventDefault();
        var all = true;
        items.forEach(function (it) {
          var filled = !!it.inp.value.trim(), ok = filled && matches(it.a, it.inp.value);
          if (!ok) all = false;
          it.row.classList.toggle('ok', ok);
          it.row.classList.toggle('bad', filled && !ok);
          it.inp.setAttribute('aria-invalid', String(filled && !ok));
          it.mark.replaceChildren(bi(ok ? {zh:'✓ 正確',en:'✓ Correct'} : filled ?
            {zh:'✗ 再試一次',en:'✗ Try again'} : {zh:'請填答案',en:'Enter an answer'}, 'span'));
        });
        state.checked = all; ui.save();
        feedback.replaceChildren(bi(all ? {zh:'✓ 所有數值答案正確。',en:'✓ All numeric answers are correct.'} :
          {zh:'請檢查標示的答案，可以修改後再提交。',en:'Check the marked answers, then edit and submit again.'}, 'p'));
        // Some inequality questions also require a range on paper; numeric checks
        // alone do not assert that the whole question has been mastered.
      };
      arm();
      if (state.checked) form.onsubmit({preventDefault:function () {}});
      host.appendChild(form);
    }

    var solution = el('section', 'card revision-solution');
    solution.appendChild(heading({zh:'逐步題解',en:'Worked solution'}, 'h2', 'section-title'));
    var controls = el('div', 'row revision-controls');
    var reveal = btn('btn btn-sm btn-ghost', {zh:'顯示答案',en:'Show answers'});
    reveal.dataset.peek = '1';
    var all = btn('btn btn-sm btn-ghost', {zh:'全部顯示',en:'Show all steps'});
    all.dataset.allSteps = '1';
    var hide = btn('btn btn-sm btn-ghost', {zh:'收起題解',en:'Hide worked solution'});
    hide.dataset.solToggle = '1';
    controls.appendChild(reveal); controls.appendChild(all); controls.appendChild(hide);
    solution.appendChild(controls);
    var answerBox = el('div', 'revision-answers hidden');
    answerBox.id = 'revision-answers';
    answerBox.appendChild(bi({zh:'答案',en:'Answers'}, 'b'));
    revision.answers.forEach(function (a) {
      var row = el('div', 'revision-final-answer');
      if (a.part) row.appendChild(el('b', '', a.part));
      var math = el('div', 'formula');
      ui.formulaBlock(math, a.math, false); row.appendChild(math);
      answerBox.appendChild(row);
    });
    solution.appendChild(answerBox);
    reveal.setAttribute('aria-controls', answerBox.id);
    function paintPeek() {
      var on = !!peeked[q.id];
      answerBox.classList.toggle('hidden', !on);
      reveal.setAttribute('aria-expanded', String(on));
      reveal.replaceChildren(bi(on ? {zh:'收起答案',en:'Hide answers'} : {zh:'顯示答案',en:'Show answers'}, 'span'));
    }
    reveal.onclick = function () { peeked[q.id] = !peeked[q.id]; paintPeek(); };
    paintPeek();

    var status = el('p', 'small muted revision-step-status');
    status.setAttribute('role', 'status');
    solution.appendChild(status);
    var stepsHost = el('div', 'steps');
    stepsHost.id = 'revision-steps';
    solution.appendChild(stepsHost);
    var nav = el('div', 'row revision-step-nav');
    var back = btn('btn btn-sm', {zh:'上一步',en:'Previous step'});
    back.dataset.revisionBack = '1';
    var next = btn('btn btn-sm btn-primary', {zh:'顯示下一步',en:'Show next step'});
    next.dataset.revisionNext = '1';
    nav.appendChild(back);nav.appendChild(next);solution.appendChild(nav);
    var end = el('div', 'revision-end hidden');
    var banner = el('div', 'done-banner');
    banner.appendChild(bi({zh:'✓ 看完題解',en:'✓ Worked solution finished'}, 'b'));
    if (sol.tip) banner.appendChild(bi(sol.tip, 'p'));
    end.appendChild(banner);ui.traps(end,sol);ui.alt(end,sol);
    solution.appendChild(end);
    function draw() {
      state.shown = shown;ui.save();
      stepsHost.replaceChildren();
      steps.slice(0, shown).forEach(function (st, i) {
        var box = el('div', 'step');
        var title = heading(st.title, 'h4');
        if (ui.aiStep) title.appendChild(ui.aiStep(st,i));
        box.appendChild(title);
        if (st.math) {
          var math = el('div', 'formula');ui.formulaBlock(math,st.math,true);box.appendChild(math);
        }
        box.appendChild(bi({zh:st.zh,en:st.en},'div','why'));
        if (st.marking) box.appendChild(el('span','marking',st.marking));
        ui.extras(box,st);stepsHost.appendChild(box);
      });
      status.replaceChildren(bi({zh:'已顯示 ' + shown + ' / ' + steps.length + ' 步',en:shown + ' / ' + steps.length + ' steps revealed'}, 'span'));
      back.disabled = shown === 0;next.disabled = shown === steps.length;
      all.disabled = shown === steps.length;hide.disabled = shown === 0;
      hide.setAttribute('aria-expanded', String(shown > 0));
      hide.setAttribute('aria-controls', stepsHost.id);
      end.classList.toggle('hidden', shown < steps.length);
      if (shown === steps.length) ui.complete();
    }
    back.onclick = function () { if(shown) shown--;draw(); };
    next.onclick = function () { if(shown < steps.length) shown++;draw(); };
    all.onclick = function () { shown = steps.length;peeked[q.id] = true;paintPeek();draw(); };
    hide.onclick = function () { shown = 0;peeked[q.id] = false;paintPeek();draw(); };
    draw();host.appendChild(solution);

    var foot = el('nav', 'card row revision-foot');
    foot.setAttribute('aria-label', 'Question navigation / 題目導覽');
    if (ui.previous) {
      var prev = btn('btn', ui.previousIsQuestion ? {zh:'上一題',en:'Previous question'} : {zh:'上一頁',en:'Previous page'});
      prev.onclick=ui.previous;foot.appendChild(prev);
    }
    if (ui.next) { var nx = btn('btn btn-primary', {zh:'下一頁',en:'Next page'});nx.onclick=ui.next;foot.appendChild(nx); }
    var home = btn('btn btn-ghost', {zh:'回主目錄',en:'Home'});home.onclick=ui.home;foot.appendChild(home);
    host.appendChild(foot);
  }
  global.ENDEAVOUR_REVISION = {mount: mount, dispose: dispose, matches: matches};
})(window);
