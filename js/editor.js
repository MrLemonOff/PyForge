(function (global) {
  'use strict';

  let pyodideReadyPromise = null;
  let pyodideBusy = false;
  let activeInputProvider = null;
  let activeEchoFn = null;

  function getPyodide(onStatus) {
    if (!pyodideReadyPromise) {
      pyodideReadyPromise = (async () => {
        if (typeof global.loadPyodide !== 'function') {
          throw new Error('Pyodide could not be loaded from the CDN. Check your internet connection and reload.');
        }
        onStatus && onStatus('Downloading the Python runtime (first run only)…');
        const inst = await global.loadPyodide({ stdLibURL: undefined });
        onStatus && onStatus('Preparing the console…');
        inst.globals.set('__pf_input_bridge', (promptText) => {
          let val;
          if (activeInputProvider) {
            val = activeInputProvider();
            if (val === undefined) val = '';
          } else {
            val = global.prompt(promptText || '');
            if (val === null) val = '';
          }
          if (activeEchoFn) activeEchoFn(String(val));
          return String(val);
        });
        await inst.runPythonAsync([
          'import builtins as __pf_builtins',
          "def __pf_input(prompt=''):",
          '    try:',
          '        print(prompt, end="")',
          '    except Exception:',
          '        pass',
          '    return __pf_input_bridge(prompt)',
          '__pf_builtins.input = __pf_input'
        ].join('\n'));
        return inst;
      })();
    }
    return pyodideReadyPromise;
  }

  function highlight(code) {
    try {
      if (global.Prism && global.Prism.languages && global.Prism.languages.python) {
        return global.Prism.highlight(code, global.Prism.languages.python, 'python');
      }
    } catch (e) {}
    return PFUI.escapeHtml(code);
  }

  let instanceCounter = 0;

  function create(container, options) {
    options = options || {};
    instanceCounter += 1;
    const id = 'pfed' + instanceCounter;
    const starter = options.starterCode || '';
    let running = false;

    container.innerHTML = `
      <div class="pf-editor ${PFStorage.getState().settings.editorTheme === 'forge-light' ? 'pf-editor--light' : ''}" id="${id}">
        <div class="pf-editor-titlebar">
          <div class="flex items-center gap-8">
            <div class="pf-editor-dots"><span></span><span></span><span></span></div>
            <span class="pf-editor-filename"><i data-lucide="file-code-2" style="width:13px;height:13px"></i><span class="hide-mobile">${PFUI.escapeHtml(options.filename || 'main.py')}</span></span>
          </div>
          <div class="pf-editor-titlebar-actions">
            <button class="pf-editor-btn" data-act="copy" data-tip="Copy code"><i data-lucide="copy"></i><span class="hide-mobile">Copy</span></button>
            <button class="pf-editor-btn" data-act="reset" data-tip="Reset to starter code"><i data-lucide="rotate-ccw"></i><span class="hide-mobile">Reset</span></button>
            <button class="pf-editor-btn" data-act="clear" data-tip="Clear console"><i data-lucide="eraser"></i><span class="hide-mobile">Clear</span></button>
            <button class="pf-editor-btn" data-act="fullscreen" data-tip="Toggle fullscreen"><i data-lucide="maximize-2"></i></button>
            <button class="pf-editor-btn run-btn" data-act="run"><i data-lucide="play"></i><span>Run</span></button>
          </div>
        </div>
        <div class="pf-editor-body">
          <div class="pf-editor-gutter" data-role="gutter">1</div>
          <div class="pf-editor-code-wrap" data-role="codewrap">
            <pre class="pf-editor-highlight" data-role="highlight"><code></code></pre>
            <textarea class="pf-editor-textarea" data-role="textarea" spellcheck="false" autocapitalize="off" autocomplete="off"
              aria-label="Python code editor">${PFUI.escapeHtml(starter)}</textarea>
          </div>
        </div>
        <div class="pf-editor-console">
          <div class="pf-editor-console-head">
            <span><i data-lucide="terminal" style="width:12px;height:12px;vertical-align:-2px"></i> Console</span>
            <span class="pf-editor-exec-time" data-role="exectime"></span>
          </div>
          <div class="pf-editor-console-body" data-role="console"><span class="pf-editor-console-empty">Output will appear here once you run your code.</span></div>
        </div>
      </div>
    `;

    const root = container.querySelector(`#${id}`);
    const body = root.querySelector('.pf-editor-body');
    const gutter = root.querySelector('[data-role="gutter"]');
    const codeWrap = root.querySelector('[data-role="codewrap"]');
    const highlightEl = root.querySelector('[data-role="highlight"] code');
    const highlightPre = root.querySelector('[data-role="highlight"]');
    const textarea = root.querySelector('[data-role="textarea"]');
    const consoleBody = root.querySelector('[data-role="console"]');
    const execTimeEl = root.querySelector('[data-role="exectime"]');
    const runBtn = root.querySelector('[data-act="run"]');

    function updateGutter() {
      const lines = textarea.value.split('\n').length;
      let html = '';
      for (let i = 1; i <= lines; i++) html += i + '\n';
      gutter.textContent = html.trim();
      gutter.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br/>');
    }

    function updateHighlight() {
      highlightEl.innerHTML = highlight(textarea.value) + '\n';
    }

    function syncScroll() {
      highlightPre.scrollTop = textarea.scrollTop;
      highlightPre.scrollLeft = textarea.scrollLeft;
      gutter.scrollTop = textarea.scrollTop;
    }

    function autoGrow() {
      if (root.classList.contains('fullscreen')) {
        const titlebarH = root.querySelector('.pf-editor-titlebar').offsetHeight;
        const consoleH = root.querySelector('.pf-editor-console').offsetHeight;
        const available = root.clientHeight - titlebarH - consoleH;
        body.style.height = Math.max(160, available) + 'px';
        return;
      }
      const cs = getComputedStyle(textarea);
      const lineHeight = parseFloat(cs.lineHeight) || 24;
      const padV = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      const lines = textarea.value.split('\n').length;
      const contentHeight = lines * lineHeight + padV + 6;
      const minH = options.minHeight || 260;
      const maxH = Math.max(320, Math.min(640, Math.round(global.innerHeight * 0.55)));
      body.style.height = Math.max(minH, Math.min(contentHeight, maxH)) + 'px';
    }

    function refresh() {
      updateGutter();
      updateHighlight();
      autoGrow();
      syncScroll();
    }

    function clearConsole(showEmpty) {
      consoleBody.innerHTML = showEmpty === false ? '' : '<span class="pf-editor-console-empty">Output will appear here once you run your code.</span>';
      execTimeEl.textContent = '';
    }

    function appendConsole(text, cls) {
      const emptyMsg = consoleBody.querySelector('.pf-editor-console-empty');
      if (emptyMsg) emptyMsg.remove();
      const row = document.createElement('div');
      row.className = cls === 'err' ? 'err-line' : (cls === 'sys' ? 'sys-line' : 'out-line');
      row.textContent = text;
      consoleBody.appendChild(row);
      consoleBody.scrollTop = consoleBody.scrollHeight;
    }

    function insertAtCursor(text) {
      const start = textarea.selectionStart, end = textarea.selectionEnd;
      const val = textarea.value;
      textarea.value = val.slice(0, start) + text + val.slice(end);
      textarea.selectionStart = textarea.selectionEnd = start + text.length;
      refresh();
    }

    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        if (e.shiftKey) {
          const start = textarea.selectionStart;
          const lineStart = textarea.value.lastIndexOf('\n', start - 1) + 1;
          const slice = textarea.value.slice(lineStart, lineStart + 4);
          const removeCount = slice.match(/^ {1,4}/);
          if (removeCount) {
            textarea.value = textarea.value.slice(0, lineStart) + textarea.value.slice(lineStart + removeCount[0].length);
            textarea.selectionStart = textarea.selectionEnd = Math.max(lineStart, start - removeCount[0].length);
            refresh();
          }
        } else {
          insertAtCursor('    ');
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const start = textarea.selectionStart;
        const lineStart = textarea.value.lastIndexOf('\n', start - 1) + 1;
        const currentLine = textarea.value.slice(lineStart, start);
        const indentMatch = currentLine.match(/^[ \t]*/);
        let indent = indentMatch ? indentMatch[0] : '';
        if (/:\s*$/.test(currentLine.trim() ? currentLine : '')) indent += '    ';
        insertAtCursor('\n' + indent);
      } else if (e.key === '(' || e.key === '[' || e.key === '{') {
        const pairs = { '(': ')', '[': ']', '{': '}' };
        const start = textarea.selectionStart, end = textarea.selectionEnd;
        if (start === end) {
          e.preventDefault();
          insertAtCursor(e.key + pairs[e.key]);
          textarea.selectionStart = textarea.selectionEnd = start + 1;
        }
      } else if (e.key === ')' || e.key === ']' || e.key === '}') {

        const start = textarea.selectionStart, end = textarea.selectionEnd;
        if (start === end && textarea.value[start] === e.key) {
          e.preventDefault();
          textarea.selectionStart = textarea.selectionEnd = start + 1;
        }
      }
    });

    textarea.addEventListener('input', refresh);
    textarea.addEventListener('scroll', syncScroll);

    root.querySelector('[data-act="copy"]').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(textarea.value);
        PFUI.toast({ type: 'success', title: 'Copied', body: 'Code copied to clipboard.', duration: 1800 });
      } catch (e) {
        PFUI.toast({ type: 'warning', title: 'Copy failed', body: 'Your browser blocked clipboard access.' });
      }
    });
    root.querySelector('[data-act="reset"]').addEventListener('click', () => {
      textarea.value = starter;
      refresh();
    });
    root.querySelector('[data-act="clear"]').addEventListener('click', () => clearConsole());
    root.querySelector('[data-act="fullscreen"]').addEventListener('click', () => {
      root.classList.toggle('fullscreen');
      refresh();
    });
    runBtn.addEventListener('click', () => run(options.runOpts || {}));

    textarea.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(options.runOpts || {}); }
    });

    async function run(runOpts) {
      runOpts = runOpts || {};
      if (running) return null;
      running = true;
      runBtn.disabled = true;
      runBtn.innerHTML = '<span class="spinner"></span><span>Running…</span>';
      clearConsole(false);

      let pyodideInst;
      try {
        pyodideInst = await getPyodide((msg) => appendConsole(msg + '\n', 'sys'));
      } catch (e) {
        appendConsole('✗ ' + e.message, 'err');
        running = false; runBtn.disabled = false; runBtn.innerHTML = '<i data-lucide="play"></i><span>Run</span>'; PFUI.icons();
        return { success: false, stdout: '', stderr: e.message, error: e.message, executionMs: 0 };
      }

      while (pyodideBusy) { await new Promise((r) => setTimeout(r, 60)); }
      pyodideBusy = true;

      let stdout = '', stderr = '';
      activeEchoFn = (text) => { stdout += text + '\n'; appendConsole(text, 'out'); };
      const inputQueue = (runOpts.inputs || []).slice();
      activeInputProvider = runOpts.inputs ? (() => (inputQueue.length ? inputQueue.shift() : '')) : null;

      pyodideInst.setStdout({ batched: (s) => { stdout += s + '\n'; appendConsole(s, 'out'); } });
      pyodideInst.setStderr({ batched: (s) => { stderr += s + '\n'; appendConsole(s, 'err'); } });

      const code = textarea.value;
      const t0 = performance.now();
      let success = true, errorMsg = '';
      let namespace = null;
      const checkResults = [];

      try {
        namespace = pyodideInst.globals.get('dict')();
        await pyodideInst.runPythonAsync(code, { globals: namespace });
      } catch (e) {
        success = false;
        errorMsg = formatPyError(e.message || String(e));
        appendConsole(errorMsg, 'err');
      }

      if (success && runOpts.checkExpressions && runOpts.checkExpressions.length) {
        for (const expr of runOpts.checkExpressions) {
          let pass = false, evalErr = null;
          try {
            const res = pyodideInst.runPython(expr.code, { globals: namespace });
            pass = res === true || res === 1;
          } catch (e) {
            pass = false; evalErr = e.message;
          }
          checkResults.push({ label: expr.label || expr.code, pass, error: evalErr });
        }
      }

      const execMs = Math.round(performance.now() - t0);
      execTimeEl.innerHTML = `<i data-lucide="timer" style="width:11px;height:11px;vertical-align:-1px"></i> ${execMs}ms`;
      PFUI.icons();

      pyodideBusy = false;
      running = false;
      runBtn.disabled = false;
      runBtn.innerHTML = '<i data-lucide="play"></i><span>Run</span>';
      PFUI.icons();

      const result = {
        success, stdout: stdout.replace(/\n$/, ''), stderr: stderr.replace(/\n$/, ''),
        error: success ? null : errorMsg, executionMs: execMs, checkResults, code
      };
      if (options.onResult) options.onResult(result);
      return result;
    }

    function formatPyError(raw) {
      const lines = String(raw).trim().split('\n');
      return lines.slice(-3).join('\n');
    }

    refresh();
    PFUI.icons();

    return {
      el: root,
      getCode: () => textarea.value,
      setCode: (code) => { textarea.value = code; refresh(); },
      focus: () => textarea.focus(),
      run,
      reset: () => { textarea.value = starter; refresh(); clearConsole(); },
      clearConsole,
      destroy: () => { container.innerHTML = ''; }
    };
  }

  function preload() { return getPyodide(); }

  global.PFEditor = { create, preload };
})(window);
