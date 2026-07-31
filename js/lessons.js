(function (global) {
  'use strict';

  const esc = PFUI.escapeHtml;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(s) { return String(s == null ? '' : s).replace(/\r\n/g, '\n').trim(); }

  function codeBlock(code) {
    let html = esc(code);
    try {
      if (global.Prism && Prism.languages.python) html = Prism.highlight(code, Prism.languages.python, 'python');
    } catch (e) {}
    return `<pre class="code-block-static"><code>${html}</code></pre>`;
  }

  function mountChoice(stage, bodyEl) {
    const opts = shuffle(stage.options);
    let selected = null, locked = false;

    let html = '';
    if (stage.code) html += codeBlock(stage.code);
    if (stage.errorShown) html += `<div class="feedback-expected mb-14">${esc(stage.errorShown)}</div>`;
    html += `<div class="option-list" role="radiogroup">`;
    opts.forEach((o, i) => {
      html += `<button type="button" class="option-item" data-opt="${o.id}" role="radio" aria-checked="false">
        <span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${esc(o.text)}</span>
      </button>`;
    });
    html += `</div>`;
    bodyEl.innerHTML = html;

    bodyEl.querySelectorAll('.option-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        selected = btn.getAttribute('data-opt');
        bodyEl.querySelectorAll('.option-item').forEach((b) => {
          b.classList.toggle('selected', b === btn);
          b.setAttribute('aria-checked', b === btn ? 'true' : 'false');
        });
      });
    });

    function lockVisuals() {
      locked = true;
      bodyEl.querySelectorAll('.option-item').forEach((b) => {
        b.disabled = true;
        const id = b.getAttribute('data-opt');
        if (id === stage.correctId) b.classList.add('correct');
        else if (id === selected) b.classList.add('incorrect');
      });
    }

    return {
      getGrade: () => {
        if (!selected) return null;
        const correct = selected === stage.correctId;
        lockVisuals();
        let feedbackHtml;
        if (correct) {
          feedbackHtml = `<div class="feedback-body">${esc(stage.explainCorrect || stage.explain || 'Exactly right.')}</div>`;
        } else {
          const wrongReason = (stage.explainWrong && stage.explainWrong[selected]) || stage.explain || stage.explainCorrect || '';
          feedbackHtml = `<div class="feedback-body">${esc(wrongReason)}</div>
            <div class="feedback-body mt-8">The correct answer was highlighted in green above.</div>`;
        }
        return { correct, feedbackHtml };
      },
      showSolution: () => { selected = stage.correctId; bodyEl.querySelector(`[data-opt="${stage.correctId}"]`)?.classList.add('selected'); }
    };
  }

  function mountReorder(stage, bodyEl) {
    let order = shuffle(stage.lines.map((line, i) => ({ line, origIndex: i })));
    let locked = false;

    function render() {
      bodyEl.innerHTML = `<div class="reorder-dropzone" data-role="list"></div>
        <p class="text-tertiary" style="font-size:.78rem">Use the arrows to put the lines in the correct order.</p>`;
      const list = bodyEl.querySelector('[data-role="list"]');
      order.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'reorder-slot-line';
        row.innerHTML = `<span class="line-no">${idx + 1}</span>
          <span class="token-chip" style="flex:1;cursor:default;font-family:var(--font-mono)">${esc(item.line)}</span>
          <button type="button" class="icon-btn btn-sm" data-up aria-label="Move up" ${idx === 0 ? 'disabled' : ''}><i data-lucide="chevron-up"></i></button>
          <button type="button" class="icon-btn btn-sm" data-down aria-label="Move down" ${idx === order.length - 1 ? 'disabled' : ''}><i data-lucide="chevron-down"></i></button>`;
        row.querySelector('[data-up]').addEventListener('click', () => { if (locked) return; [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]]; render(); });
        row.querySelector('[data-down]').addEventListener('click', () => { if (locked) return; [order[idx + 1], order[idx]] = [order[idx], order[idx + 1]]; render(); });
        list.appendChild(row);
      });
      PFUI.icons();
    }
    render();

    return {
      getGrade: () => {
        locked = true;
        const correct = order.every((item, idx) => item.origIndex === idx);
        bodyEl.querySelectorAll('[data-up],[data-down]').forEach((b) => (b.disabled = true));
        const feedbackHtml = correct
          ? `<div class="feedback-body">That\'s the correct order — Python would execute these lines exactly top to bottom.</div>`
          : `<div class="feedback-body">Not quite the right order yet. Remember: Python always runs lines strictly top to bottom.</div>
             <div class="feedback-body mt-8">Correct order:</div>${codeBlock(stage.lines.join('\n'))}`;
        return { correct, feedbackHtml };
      },
      showSolution: () => { order = stage.lines.map((line, i) => ({ line, origIndex: i })); render(); }
    };
  }

  function mountFillBlank(stage, bodyEl) {
    let locked = false;
    const parts = stage.template.split(/(\{\{\w+\}\})/g);
    let html = '<pre class="code-block-static"><code>';
    parts.forEach((part) => {
      const m = part.match(/^\{\{(\w+)\}\}$/);
      if (m) {
        const blank = stage.blanks.find((b) => b.id === m[1]);
        const opts = shuffle(blank.options);
        html += `<select class="input" style="display:inline-block;width:auto;padding:2px 6px;font-family:var(--font-mono)" data-blank="${blank.id}">
          <option value="">choose…</option>
          ${opts.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}
        </select>`;
      } else {
        html += esc(part);
      }
    });
    html += '</code></pre>';
    bodyEl.innerHTML = html;

    return {
      getGrade: () => {
        const selects = Array.from(bodyEl.querySelectorAll('select[data-blank]'));
        if (selects.some((s) => !s.value)) return null;
        locked = true;
        let allCorrect = true;
        const missed = [];
        selects.forEach((s) => {
          s.disabled = true;
          const blank = stage.blanks.find((b) => b.id === s.getAttribute('data-blank'));
          const ok = s.value === blank.answer;
          s.style.borderColor = ok ? 'var(--success)' : 'var(--danger)';
          if (!ok) { allCorrect = false; missed.push(blank.answer); }
        });
        const feedbackHtml = allCorrect
          ? `<div class="feedback-body">Every blank is correctly filled.</div>`
          : `<div class="feedback-body">One or more blanks aren\'t right yet. The correct value(s): <code>${esc(missed.join(', '))}</code></div>`;
        return { correct: allCorrect, feedbackHtml };
      },
      showSolution: () => {
        bodyEl.querySelectorAll('select[data-blank]').forEach((s) => {
          const blank = stage.blanks.find((b) => b.id === s.getAttribute('data-blank'));
          s.value = blank.answer;
        });
      }
    };
  }

  function mountMatch(stage, bodyEl) {
    const lefts = stage.pairs.map((p, i) => ({ text: p.left, id: 'l' + i, pairId: i }));
    const rights = shuffle(stage.pairs.map((p, i) => ({ text: p.right, id: 'r' + i, pairId: i })));
    let selectedLeft = null;
    let matchedCount = 0;
    let mistakes = 0;

    bodyEl.innerHTML = `<div class="match-grid">
      <div class="match-col" data-role="left"></div>
      <div class="match-col" data-role="right"></div>
    </div>`;
    const leftCol = bodyEl.querySelector('[data-role="left"]');
    const rightCol = bodyEl.querySelector('[data-role="right"]');

    lefts.forEach((item) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'match-item'; el.textContent = item.text;
      el.addEventListener('click', () => {
        if (el.classList.contains('matched')) return;
        leftCol.querySelectorAll('.match-item').forEach((b) => b.classList.remove('selected'));
        el.classList.add('selected');
        selectedLeft = { item, el };
      });
      leftCol.appendChild(el);
    });
    rights.forEach((item) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'match-item'; el.textContent = item.text;
      el.addEventListener('click', () => {
        if (el.classList.contains('matched') || !selectedLeft) return;
        if (selectedLeft.item.pairId === item.pairId) {
          el.classList.add('matched'); selectedLeft.el.classList.add('matched');
          el.classList.remove('selected'); selectedLeft.el.classList.remove('selected');
          matchedCount++;
          selectedLeft = null;
          if (matchedCount === lefts.length && bodyEl._onAllMatched) bodyEl._onAllMatched();
        } else {
          mistakes++;
          el.classList.add('wrong-flash');
          setTimeout(() => el.classList.remove('wrong-flash'), 400);
        }
      });
      rightCol.appendChild(el);
    });

    return {
      getGrade: () => {
        if (matchedCount < lefts.length) return null;
        const correct = mistakes === 0;
        const feedbackHtml = correct
          ? `<div class="feedback-body">Every pair matched correctly on the first try.</div>`
          : `<div class="feedback-body">All matched — with a few mismatched attempts along the way (${mistakes}). Review the pairs above to lock it in.</div>`;
        return { correct: true, feedbackHtml, meta: { mistakes } };
      },
      isAutoTriggered: true,
      onReady: (cb) => { bodyEl._onAllMatched = cb; },
      showSolution: () => {}
    };
  }

  function mountCodePuzzle(stage, bodyEl) {
    const bank = shuffle([...stage.tokens, ...(stage.distractors || [])].map((t, i) => ({ text: t, id: 'tok' + i })));
    let answer = [];
    let locked = false;

    function render() {
      bodyEl.innerHTML = `
        <div class="reorder-dropzone" data-role="answer"><span class="text-tertiary" style="font-size:.8rem" data-role="placeholder">Click pieces below to build the line…</span></div>
        <div class="token-bank" data-role="bank"></div>`;
      const answerZone = bodyEl.querySelector('[data-role="answer"]');
      const bankZone = bodyEl.querySelector('[data-role="bank"]');
      if (answer.length) {
        answerZone.querySelector('[data-role="placeholder"]')?.remove();
        answer.forEach((tok) => {
          const chip = document.createElement('span');
          chip.className = 'token-chip placed';
          chip.textContent = tok.text;
          if (!locked) chip.addEventListener('click', () => { answer = answer.filter((t) => t.id !== tok.id); render(); });
          answerZone.appendChild(chip);
        });
      }
      bank.filter((t) => !answer.some((a) => a.id === t.id)).forEach((tok) => {
        const chip = document.createElement('button');
        chip.type = 'button'; chip.className = 'token-chip'; chip.textContent = tok.text;
        if (locked) chip.disabled = true;
        chip.addEventListener('click', () => { if (locked) return; answer.push(tok); render(); });
        bankZone.appendChild(chip);
      });
    }
    render();

    return {
      getGrade: () => {
        if (answer.length === 0) return null;
        locked = true;
        const built = answer.map((t) => t.text).join('');
        const correctStr = stage.tokens.join('');
        const correct = built === correctStr;
        render();
        const feedbackHtml = correct
          ? `<div class="feedback-body">That builds exactly the right line.</div>`
          : `<div class="feedback-body">Not quite the right combination yet. The correct line is:</div>${codeBlock(correctStr)}`;
        return { correct, feedbackHtml };
      },
      showSolution: () => { answer = stage.tokens.map((t, i) => ({ text: t, id: 'sol' + i })); render(); }
    };
  }

  function gradeCodeResult(stage, result) {
    if (!result.success) return { correct: false, kind: 'runtime_error' };
    let correct = true;
    const failedChecks = [];
    if (stage.checkExpressions && stage.checkExpressions.length) {
      (result.checkResults || []).forEach((r) => {
        if (!r.pass) { correct = false; failedChecks.push(r.label); }
      });
    }
    if (stage.expectedOutput !== undefined) {
      if (normalize(result.stdout) !== normalize(stage.expectedOutput)) correct = false;
    }
    if (stage.minOutputLines) {
      const lines = result.stdout.split('\n').filter((l) => l.trim().length > 0);
      if (lines.length < stage.minOutputLines) correct = false;
    }
    return { correct, kind: correct ? 'pass' : 'mismatch', failedChecks };
  }

  function suggestionFor(expected, actual) {
    if (!actual || !actual.trim()) return 'Tip: did you forget a print() statement, or call a function without printing its result?';
    if (expected.trim().toLowerCase() === actual.trim().toLowerCase()) return 'Tip: check your capitalization — Python output is case-sensitive.';
    if (expected.replace(/\s+/g, '') === actual.replace(/\s+/g, '')) return 'Tip: check for extra or missing spaces in your output.';
    if (expected.split('\n').length !== actual.split('\n').length) return 'Tip: you\'re printing a different number of lines than expected — check how many print() calls you need.';
    return 'Tip: compare your output to the expected output above, line by line, to spot the difference.';
  }

  function mountCodeStage(stage, bodyEl) {
    const editorMount = document.createElement('div');
    bodyEl.innerHTML = '';
    bodyEl.appendChild(editorMount);
    let lastResult = null;

    const ed = PFEditor.create(editorMount, {
      starterCode: stage.buggyCode || stage.starterCode || '',
      filename: 'solution.py',
      minHeight: 260,
      runOpts: { inputs: stage.scriptedInputs, checkExpressions: stage.checkExpressions },
      onResult: (result) => { lastResult = result; }
    });

    if (stage.scriptedInputs && stage.scriptedInputs.length) {
      const note = document.createElement('p');
      note.className = 'text-tertiary mt-8';
      note.style.fontSize = '.78rem';
      note.textContent = `This exercise auto-supplies input() values when you click Run: ${stage.scriptedInputs.join(', ')}`;
      bodyEl.appendChild(note);
    }

    return {
      getGrade: () => {
        if (!lastResult) return null;
        const grade = gradeCodeResult(stage, lastResult);
        let feedbackHtml;
        if (grade.correct) {
          feedbackHtml = `<div class="feedback-body">Your code ran and produced the correct result.${stage.explanation ? ' ' + esc(stage.explanation) : ''}</div>`;
        } else if (grade.kind === 'runtime_error') {
          feedbackHtml = `<div class="feedback-body">Your code hit an error before it could finish:</div>
            <div class="feedback-expected">${esc(lastResult.error || 'Unknown error')}</div>
            <div class="feedback-body mt-8">Read the last line first — it usually names exactly what went wrong.</div>`;
        } else {
          feedbackHtml = `<div class="feedback-body">Your code ran, but the result isn\'t quite right yet.</div>`;
          if (grade.failedChecks && grade.failedChecks.length) {
            feedbackHtml += `<div class="feedback-body mt-8"><ul>${grade.failedChecks.map((f) => `<li>✗ ${esc(f)}</li>`).join('')}</ul></div>`;
          }
          if (stage.expectedOutput !== undefined) {
            feedbackHtml += `<div class="feedback-body mt-8">Expected output:</div><div class="feedback-expected">${esc(stage.expectedOutput)}</div>
              <div class="feedback-body mt-8">Your output:</div><div class="feedback-expected">${esc(lastResult.stdout || '(nothing printed)')}</div>
              <div class="feedback-body mt-8">${suggestionFor(stage.expectedOutput, lastResult.stdout)}</div>`;
          }
        }
        return { correct: grade.correct, feedbackHtml };
      },
      showSolution: () => { ed.setCode(stage.solutionCode || ''); }
    };
  }

  function mountConcept(stage, bodyEl) {
    let html = (stage.body || []).map((p) => `<p>${p}</p>`).join('');
    bodyEl.innerHTML = `<div class="stage-body">${html}</div>` + (stage.code ? `<div class="stage-visual">${codeBlock(stage.code)}</div>` : '');
    return { getGrade: () => ({ correct: true, feedbackHtml: '' }), ungraded: true };
  }

  function mountExample(stage, bodyEl) {
    let html = (stage.body || []).map((p) => `<p>${p}</p>`).join('');
    bodyEl.innerHTML = `<div class="stage-body">${html}</div>
      <div class="stage-visual">${codeBlock(stage.code)}</div>
      ${stage.output ? `<div class="eyebrow mb-8" style="margin-top:14px">Output</div><div class="code-block-static">${esc(stage.output)}</div>` : ''}`;
    return { getGrade: () => ({ correct: true, feedbackHtml: '' }), ungraded: true };
  }

  const RENDERERS = {
    concept: mountConcept,
    example: mountExample,
    mcq: mountChoice,
    tap_answer: mountChoice,
    predict_output: mountChoice,
    debug_mcq: mountChoice,
    reorder: mountReorder,
    fill_blank: mountFillBlank,
    match: mountMatch,
    code_puzzle: mountCodePuzzle,
    fix_code: mountCodeStage,
    write_code: mountCodeStage,
    project: mountCodeStage,
    interactive_console: mountCodeStage
  };

  const TYPE_LABELS = {
    concept: 'Learn', example: 'Example', mcq: 'Multiple Choice', tap_answer: 'Tap the Answer',
    predict_output: 'Predict the Output', debug_mcq: 'Mini Debug', reorder: 'Reorder the Code',
    fill_blank: 'Fill in the Blank', match: 'Match It', code_puzzle: 'Code Puzzle',
    fix_code: 'Fix the Bug', write_code: 'Write Code', project: 'Build It', interactive_console: 'Interactive Console'
  };

  const TYPE_ICONS = {
    concept: 'lightbulb', example: 'eye', mcq: 'list-checks', tap_answer: 'mouse-pointer-click',
    predict_output: 'brain', debug_mcq: 'search', reorder: 'move-vertical', fill_blank: 'text-cursor-input',
    match: 'shuffle', code_puzzle: 'puzzle', fix_code: 'bug', write_code: 'code-2', project: 'rocket',
    interactive_console: 'terminal'
  };

  function runSession(opts) {

    const { container, stages, mode } = opts;
    const heartsMax = opts.heartsMax || 3;
    let hearts = heartsMax;
    let index = 0;
    let mistakes = 0, hintsUsed = 0, correctFirstTry = 0, gradedTotal = 0;
    let bossHp = mode === 'boss' ? 100 : 0;
    const startTime = performance.now();

    function render() {
      const stage = stages[index];
      const meta = STAGE_META_FOR(stage.type);
      container.innerHTML = `
        <div class="lesson-topbar">
          <button class="btn btn-icon btn-secondary lesson-exit-btn" id="exitBtn" aria-label="Exit"><i data-lucide="x"></i></button>
          <div class="lesson-progress-track"><div class="progress-track"><div class="progress-fill molten" style="width:${Math.round((index / stages.length) * 100)}%"></div></div></div>
          ${mode === 'lesson' ? `<button class="btn btn-icon btn-secondary" id="bookmarkBtn" aria-label="Bookmark this lesson"><i data-lucide="bookmark" style="${PFStorage.getState().bookmarks.includes(opts.lessonId) ? 'color:var(--accent-solid)' : ''}"></i></button>` : ''}
          ${mode !== 'exam' ? `<div class="lesson-hearts">${Array.from({ length: heartsMax }, (_, i) => `<i data-lucide="heart" class="${i < hearts ? '' : 'spent'}"></i>`).join('')}</div>` : `<div class="badge badge-neutral">${index + 1}/${stages.length}</div>`}
        </div>
        ${mode === 'boss' ? `<div class="boss-hp-track mb-14"><div class="flex justify-between mb-8"><span class="eyebrow">Boss HP</span><span class="eyebrow">${Math.max(0, bossHp)}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.max(0, bossHp)}%;background:linear-gradient(135deg,#ff4757,#ff3d7f)"></div></div></div>` : ''}
        <div class="card glass-panel stage-card anim-fade-in">
          <div class="stage-kicker">
            <span class="lesson-type-icon"><i data-lucide="${TYPE_ICONS[stage.type] || 'sparkles'}"></i></span>
            <span class="eyebrow">${TYPE_LABELS[stage.type] || stage.type}</span>
          </div>
          <h2 class="stage-title">${esc(stage.title || '')}</h2>
          ${stage.prompt ? `<div class="stage-body">${stage.prompt}</div>` : ''}
          <div data-role="stage-body"></div>
          <div data-role="hint-box"></div>
          <div class="stage-footer">
            <div class="hint-bar">
              ${(stage.hints && stage.hints.length) ? `<button class="btn btn-ghost btn-sm" id="hintBtn"><i data-lucide="lightbulb"></i> Hint</button>` : ''}
              ${meta.graded ? `<button class="btn btn-ghost btn-sm" id="solutionBtn"><i data-lucide="key-round"></i> Show Solution</button>` : ''}
            </div>
            <div data-role="action-btn"></div>
          </div>
        </div>
      `;
      PFUI.icons();

      const bodyEl = container.querySelector('[data-role="stage-body"]');
      const hintBoxEl = container.querySelector('[data-role="hint-box"]');
      const actionSlot = container.querySelector('[data-role="action-btn"]');
      const mount = RENDERERS[stage.type] || mountConcept;
      const controller = mount(stage, bodyEl);
      let hintIndex = 0;
      let graded = false;

      const bookmarkBtn = container.querySelector('#bookmarkBtn');
      if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', () => {
          const isBookmarked = PFStorage.getState().bookmarks.includes(opts.lessonId);
          PFStorage.update((s) => {
            const i = s.bookmarks.indexOf(opts.lessonId);
            if (i === -1) s.bookmarks.push(opts.lessonId); else s.bookmarks.splice(i, 1);
          });
          bookmarkBtn.querySelector('i').style.color = isBookmarked ? '' : 'var(--accent-solid)';
        });
      }

      container.querySelector('#exitBtn').addEventListener('click', async () => {
        const ok = await PFUI.confirmModal({ title: 'Leave this lesson?', body: 'Your progress on this stage will be lost.', confirmText: 'Leave', danger: true });
        if (ok) {
          location.hash = mode === 'lesson' ? `#/world/${opts.worldId}` : '#/map';
        }
      });

      const hintBtn = container.querySelector('#hintBtn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          if (hintIndex >= stage.hints.length) return;
          hintBoxEl.innerHTML += `<div class="hint-box anim-slide-up"><i data-lucide="lightbulb" style="width:14px;height:14px;vertical-align:-2px"></i> ${esc(stage.hints[hintIndex])}</div>`;
          hintIndex++; hintsUsed++;
          PFUI.icons();
          if (hintIndex >= stage.hints.length) hintBtn.disabled = true;
        });
      }

      const solutionBtn = container.querySelector('#solutionBtn');
      if (solutionBtn) {
        solutionBtn.addEventListener('click', () => {
          controller.showSolution && controller.showSolution();
          hintsUsed += 2;
          PFUI.toast({ type: 'info', title: 'Solution revealed', body: 'Run it to see it in action, then continue.', duration: 3000 });
        });
      }

      function showContinueButton() {
        actionSlot.innerHTML = `<button class="btn btn-primary" id="continueBtn">Continue <i data-lucide="arrow-right"></i></button>`;
        PFUI.icons();
        container.querySelector('#continueBtn').addEventListener('click', () => advance());
      }

      function lockAndShowFeedback(grade) {
        graded = true;
        gradedTotal++;
        if (grade.correct) { correctFirstTry++; PFUI.sfx('correct'); } else { mistakes++; hearts = Math.max(0, hearts - 1); PFUI.sfx('incorrect'); }
        if (mode === 'boss') {
          if (grade.correct) bossHp = Math.max(0, bossHp - Math.ceil(100 / stages.length));
        }
        const panel = document.createElement('div');
        panel.className = `feedback-panel ${grade.correct ? 'pass' : 'fail'}`;
        panel.innerHTML = `
          <div class="feedback-icon"><i data-lucide="${grade.correct ? 'check' : 'x'}"></i></div>
          <div style="flex:1">
            <div class="feedback-title">${grade.correct ? 'Correct!' : 'Not quite'}</div>
            ${grade.feedbackHtml}
          </div>`;
        container.querySelector('.stage-card').appendChild(panel);
        PFUI.icons();

        if (mode === 'boss' && hearts <= 0 && bossHp > 0) {
          setTimeout(() => finishBoss(false), 900);
          return;
        }
        if (mode === 'boss' && bossHp <= 0) {
          setTimeout(() => finishBoss(true), 900);
          return;
        }
        showContinueButton();
      }

      if (controller.ungraded) {
        showContinueButton();
      } else if (controller.isAutoTriggered) {
        controller.onReady(() => {
          const g = controller.getGrade();
          if (g) lockAndShowFeedback(g);
        });
      } else {
        actionSlot.innerHTML = `<button class="btn btn-primary" id="checkBtn">Check Answer</button>`;
        const checkBtn = container.querySelector('#checkBtn');
        checkBtn.addEventListener('click', () => {
          if (graded) return;
          const g = controller.getGrade();
          if (!g) { PFUI.toast({ type: 'warning', title: 'Try it first', body: 'Give it an attempt before checking.', duration: 2400 }); return; }
          lockAndShowFeedback(g);
        });
      }
    }

    function advance() {
      index++;
      if (index >= stages.length) {
        if (mode === 'boss') finishBoss(bossHp <= 0);
        else finishSession();
      } else {
        render();
      }
    }

    function finishSession() {
      const timeMs = performance.now() - startTime;
      const accuracy = gradedTotal ? Math.round((correctFirstTry / gradedTotal) * 100) : 100;
      opts.onFinish({ accuracy, mistakes, hintsUsed, timeMs, correctFirstTry, gradedTotal, hearts });
    }

    function finishBoss(won) {
      const timeMs = performance.now() - startTime;
      opts.onFinish({ won, timeMs, mistakes, hintsUsed, hearts, bossHp });
    }

    render();
  }

  function STAGE_META_FOR(type) {
    return { graded: type !== 'concept' && type !== 'example' };
  }

  function renderLesson(lessonId, container) {
    const lesson = PFCourse.getLesson(lessonId);
    if (!lesson) { container.innerHTML = `<div class="empty-state"><i data-lucide="alert-triangle"></i><p>Lesson not found.</p></div>`; PFUI.icons(); return; }
    if (!PFCourse.isLessonUnlocked(lessonId)) {
      container.innerHTML = `<div class="empty-state"><i data-lucide="lock"></i><p>Complete the previous lesson first to unlock this one.</p><a href="#/world/${lesson.worldId}" class="btn btn-primary mt-14">Back to World</a></div>`;
      PFUI.icons();
      return;
    }
    const shell = document.createElement('div');
    shell.className = 'lesson-shell';
    container.innerHTML = '';
    container.appendChild(shell);

    runSession({
      container: shell, stages: lesson.stages, mode: 'lesson', worldId: lesson.worldId, lessonId: lesson.id,
      onFinish: (result) => {
        let stars = 1;
        if (result.accuracy >= 95 && result.hintsUsed === 0) stars = 3;
        else if (result.accuracy >= 70) stars = 2;
        let xp = lesson.xpReward;
        if (stars === 3) xp += 10;
        if (result.timeMs < lesson.estMinutes * 60000 * 0.6) xp += 5;

        PFProgress.recordLessonComplete(lesson.id, {
          stars, accuracy: result.accuracy, timeMs: result.timeMs,
          mistakes: result.mistakes, hintsUsed: result.hintsUsed, xp
        });
        PFProgress.updateDailyQuestProgress('no_hint_lesson', result.hintsUsed === 0 ? 1 : 0);
        if (stars === 3) PFUI.confetti({});

        renderLessonComplete(shell, lesson, stars, xp, result);
      }
    });
  }

  function renderLessonComplete(container, lesson, stars, xp, result) {
    const world = PFCourse.getWorld(lesson.worldId);
    const nextLesson = world.lessons[world.lessons.findIndex((l) => l.id === lesson.id) + 1];
    container.innerHTML = `
      <div class="card glass-panel lesson-complete-card anim-pop-in">
        <div class="lesson-complete-badge"><i data-lucide="sparkles"></i></div>
        <h2>Lesson Complete!</h2>
        <p class="text-secondary mt-8">${esc(lesson.title)}</p>
        <div class="stars mt-14" style="justify-content:center;font-size:0;">
          ${[1, 2, 3].map((n) => `<i data-lucide="star" class="${n <= stars ? 'star-on' : ''}" style="width:26px;height:26px"></i>`).join('')}
        </div>
        <div class="lesson-complete-rewards">
          <div class="reward-item"><i data-lucide="flame" style="color:var(--ember-500)"></i><span class="reward-value">+${xp}</span><span class="text-tertiary" style="font-size:.74rem">XP</span></div>
          <div class="reward-item"><i data-lucide="target" style="color:var(--success)"></i><span class="reward-value">${result.accuracy}%</span><span class="text-tertiary" style="font-size:.74rem">Accuracy</span></div>
        </div>
        <div class="flex gap-10 justify-between mt-20">
          <a href="#/world/${lesson.worldId}" class="btn btn-secondary btn-block">Back to World</a>
          ${nextLesson ? `<a href="#/lesson/${nextLesson.id}" class="btn btn-primary btn-block">Next Lesson <i data-lucide="arrow-right"></i></a>` : `<a href="#/map" class="btn btn-primary btn-block">Continue <i data-lucide="arrow-right"></i></a>`}
        </div>
      </div>`;
    PFUI.icons();
  }

  function renderBoss(worldId, container) {
    const world = PFCourse.getWorld(worldId);
    if (!world) { container.innerHTML = `<div class="empty-state"><i data-lucide="alert-triangle"></i><p>World not found.</p></div>`; PFUI.icons(); return; }
    if (!PFCourse.isBossUnlocked(worldId)) {
      container.innerHTML = `<div class="empty-state"><i data-lucide="lock"></i><p>Complete every lesson in ${esc(world.title)} to unlock this boss battle.</p><a href="#/world/${worldId}" class="btn btn-primary mt-14">Back to World</a></div>`;
      PFUI.icons();
      return;
    }
    const boss = world.boss;
    container.innerHTML = `
      <div class="lesson-shell">
        <div class="card glass-panel boss-hero mb-20">
          <div class="boss-avatar"><i data-lucide="skull"></i></div>
          <h2>${esc(boss.title)}</h2>
          <p class="text-secondary mt-8" style="max-width:52ch;margin:8px auto 0">${esc(boss.intro)}</p>
        </div>
        <div data-role="session"></div>
      </div>`;
    PFUI.icons();
    const session = container.querySelector('[data-role="session"]');

    runSession({
      container: session, stages: boss.questions, mode: 'boss', heartsMax: 3, worldId,
      onFinish: (result) => {
        if (result.won) {
          PFProgress.recordBossDefeat(worldId);
          PFProgress.addXP(boss.xpReward, 'boss_defeated:' + worldId);
          PFUI.confetti({});
          session.innerHTML = `<div class="card glass-panel lesson-complete-card anim-pop-in">
            <div class="lesson-complete-badge"><i data-lucide="trophy"></i></div>
            <h2>Boss Defeated!</h2>
            <p class="text-secondary mt-8">${esc(boss.title)} has been vanquished.</p>
            <div class="lesson-complete-rewards">
              <div class="reward-item"><i data-lucide="flame" style="color:var(--ember-500)"></i><span class="reward-value">+${boss.xpReward}</span><span class="text-tertiary" style="font-size:.74rem">XP</span></div>
            </div>
            <a href="#/world/${worldId}" class="btn btn-primary btn-block mt-20">Back to World <i data-lucide="arrow-right"></i></a>
          </div>`;
        } else {
          session.innerHTML = `<div class="card glass-panel lesson-complete-card anim-pop-in">
            <div class="lesson-complete-badge" style="background:var(--surface-3)"><i data-lucide="shield-off" style="color:var(--text-tertiary)"></i></div>
            <h2>Defeated... for now</h2>
            <p class="text-secondary mt-8">The boss stood strong this time. Review the world's lessons and try again.</p>
            <div class="flex gap-10 justify-between mt-20">
              <a href="#/world/${worldId}" class="btn btn-secondary btn-block">Back to World</a>
              <a href="#/boss/${worldId}" class="btn btn-primary btn-block" id="retryBossBtn">Try Again</a>
            </div>
          </div>`;
        }
        PFUI.icons();
      }
    });
  }

  function renderExam(worldId, container) {
    const world = PFCourse.getWorld(worldId);
    if (!world) { container.innerHTML = `<div class="empty-state"><i data-lucide="alert-triangle"></i><p>World not found.</p></div>`; PFUI.icons(); return; }
    if (!PFCourse.isExamUnlocked(worldId)) {
      container.innerHTML = `<div class="empty-state"><i data-lucide="lock"></i><p>Defeat the ${esc(world.title)} boss to unlock the final exam.</p><a href="#/world/${worldId}" class="btn btn-primary mt-14">Back to World</a></div>`;
      PFUI.icons();
      return;
    }
    const exam = world.exam;
    container.innerHTML = `
      <div class="lesson-shell">
        <div class="card glass-panel boss-hero mb-20" style="padding:32px 20px">
          <div class="boss-avatar" style="background:linear-gradient(135deg,#ffb020,#ff6b35)"><i data-lucide="scroll-text"></i></div>
          <h2>${esc(exam.title)}</h2>
          <p class="text-secondary mt-8" style="max-width:52ch;margin:8px auto 0">${esc(exam.intro)}</p>
          <p class="text-tertiary mt-8" style="font-size:.8rem">Passing score: ${exam.passingPct}%</p>
        </div>
        <div data-role="session"></div>
      </div>`;
    PFUI.icons();
    const session = container.querySelector('[data-role="session"]');

    runSession({
      container: session, stages: exam.questions, mode: 'exam', worldId,
      onFinish: (result) => {
        const passed = result.accuracy >= exam.passingPct;
        if (passed) {
          PFProgress.recordExamPass(worldId);
          PFProgress.recordCertificate(worldId);
          PFProgress.addXP(exam.xpReward, 'exam_passed:' + worldId);
          PFUI.confetti({});
        }
        session.innerHTML = `<div class="card glass-panel lesson-complete-card anim-pop-in">
          <div class="lesson-complete-badge" style="${passed ? '' : 'background:var(--surface-3)'}"><i data-lucide="${passed ? 'graduation-cap' : 'redo-2'}" style="${passed ? '' : 'color:var(--text-tertiary)'}"></i></div>
          <h2>${passed ? 'Exam Passed!' : 'Not Yet — Keep Studying'}</h2>
          <p class="text-secondary mt-8">Score: ${result.accuracy}% (needed ${exam.passingPct}%)</p>
          ${passed ? `<div class="lesson-complete-rewards">
            <div class="reward-item"><i data-lucide="flame" style="color:var(--ember-500)"></i><span class="reward-value">+${exam.xpReward}</span><span class="text-tertiary" style="font-size:.74rem">XP</span></div>
          </div>` : ''}
          <div class="flex gap-10 justify-between mt-20">
            <a href="#/world/${worldId}" class="btn btn-secondary btn-block">Back to World</a>
            ${passed ? `<a href="#/certificate/${worldId}" class="btn btn-primary btn-block">View Certificate <i data-lucide="award"></i></a>` : `<a href="#/exam/${worldId}" class="btn btn-primary btn-block">Retry Exam</a>`}
          </div>
        </div>`;
        PFUI.icons();
      }
    });
  }

  global.PFLessons = { renderLesson, renderBoss, renderExam, gradeCodeResult, TYPE_LABELS, TYPE_ICONS };
})(window);
