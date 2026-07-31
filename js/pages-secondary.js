(function (global) {
  'use strict';

  const esc = PFUI.escapeHtml;
  const { ringSvg, timeAgo } = global.PFPages;

  const SNIPPETS = [
    { id: 'sn1', title: 'Read a number safely', code: 'try:\n    n = int(input("Enter a number: "))\nexcept ValueError:\n    print("That wasn\'t a number")' },
    { id: 'sn2', title: 'Loop with index', code: 'items = ["a", "b", "c"]\nfor i, item in enumerate(items):\n    print(i, item)' },
    { id: 'sn3', title: 'Sort a list of dicts', code: 'people = [{"name": "Zed", "age": 30}, {"name": "Ann", "age": 22}]\npeople.sort(key=lambda p: p["age"])\nprint(people)' },
    { id: 'sn4', title: 'Read/write JSON file', code: 'import json\nwith open("data.json", "w") as f:\n    json.dump({"ok": True}, f)\nwith open("data.json") as f:\n    print(json.load(f))' },
    { id: 'sn5', title: 'List comprehension filter', code: 'nums = range(20)\nresult = [n for n in nums if n % 3 == 0]\nprint(result)' },
    { id: 'sn6', title: 'Class with __str__', code: 'class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __str__(self):\n        return f"({self.x}, {self.y})"\n\nprint(Point(2, 3))' },
    { id: 'sn7', title: 'Try/except/finally', code: 'try:\n    risky = 10 / 0\nexcept ZeroDivisionError:\n    print("can\'t divide by zero")\nfinally:\n    print("done")' },
    { id: 'sn8', title: 'Simple decorator', code: 'def log(func):\n    def wrapper(*a):\n        print(f"calling {func.__name__}")\n        return func(*a)\n    return wrapper\n\n@log\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))' }
  ];

  function renderProfile(container) {
    const state = PFStorage.getState();
    const lvl = PFProgress.levelFromXP(state.progress.xp);
    const summary = PFStats.summary();
    const worlds = PFCourse.allWorlds();
    const achvUnlocked = Object.keys(state.achievements.unlocked).length;
    const achvTotal = PFAchievements.all().length;

    container.innerHTML = `
      <div class="profile-header">
        <div class="avatar-ring"><div class="avatar-inner">${esc(state.profile.avatarEmoji)}</div></div>
        <div style="flex:1">
          <h1>${esc(state.profile.username)}</h1>
          <div class="profile-rank-badge badge badge-accent"><i data-lucide="${lvl.rank.icon}" style="width:13px;height:13px"></i> ${lvl.rank.name} · Level ${lvl.level}</div>
        </div>
        <button class="btn btn-secondary" id="editProfileBtn"><i data-lucide="pencil"></i> Edit Profile</button>
      </div>

      <div class="grid grid-4 mb-14">
        <div class="stat-tile"><div class="stat-tile-icon"><i data-lucide="book-open-check"></i></div><div><div class="stat-tile-value">${summary.lessonsCompleted}</div><div class="stat-tile-label">Lessons Done</div></div></div>
        <div class="stat-tile"><div class="stat-tile-icon"><i data-lucide="flame"></i></div><div><div class="stat-tile-value">${state.progress.streak.longestStreak}</div><div class="stat-tile-label">Longest Streak</div></div></div>
        <div class="stat-tile"><div class="stat-tile-icon"><i data-lucide="target"></i></div><div><div class="stat-tile-value">${summary.avgAccuracy}%</div><div class="stat-tile-label">Avg Accuracy</div></div></div>
        <div class="stat-tile"><div class="stat-tile-icon"><i data-lucide="clock"></i></div><div><div class="stat-tile-value">${summary.hoursStudied}h</div><div class="stat-tile-label">Coding Time</div></div></div>
      </div>

      <div class="grid grid-3">
        <div class="card" style="grid-column: span 2">
          <div class="section-title"><h2>Learning Calendar</h2><span class="text-tertiary" style="font-size:.76rem">Last 26 weeks</span></div>
          ${PFStats.renderHeatmap(state.stats.activityByDate, 26)}
        </div>
        <div class="card">
          <div class="section-title"><h2 style="font-size:.95rem">Medallions</h2></div>
          <div class="text-center" style="padding:10px 0">
            ${ringSvg(Math.round((achvUnlocked / achvTotal) * 100), { gradId: 'profileAchvRing', from: 'var(--spark-500)', to: 'var(--violet-500)' })}
          </div>
          <p class="text-center" style="font-size:.86rem"><strong>${achvUnlocked}</strong> / ${achvTotal} unlocked</p>
          <a href="#/achievements" class="btn btn-secondary btn-block mt-14">View All</a>
        </div>
      </div>

      <div class="card mt-14">
        <div class="section-title"><h2>World Mastery</h2></div>
        ${worlds.map((w) => `<div class="topic-bar-row">
          <span class="topic-label">${esc(w.title)}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${state.progress.worldMastery[w.id] || 0}%;background:${w.color}"></div></div>
          <span class="topic-pct">${state.progress.worldMastery[w.id] || 0}%</span>
        </div>`).join('')}
      </div>
    `;
    PFUI.icons();

    document.getElementById('editProfileBtn').addEventListener('click', () => openEditProfileModal());
  }

  function openEditProfileModal() {
    const state = PFStorage.getState();
    const emojis = ['🦊', '🐙', '🐉', '🦉', '🐺', '🦁', '🐢', '🦄', '🐝', '🦋', '🐧', '🦅'];
    PFUI.openModal({
      title: 'Edit Profile',
      bodyHTML: `
        <div class="field"><label>Username</label><input class="input" id="usernameInput" value="${esc(state.profile.username)}" maxlength="20" /></div>
        <div class="field"><label>Avatar</label><div class="avatar-picker-grid">
          ${emojis.map((e) => `<button type="button" class="avatar-option ${e === state.profile.avatarEmoji ? 'selected' : ''}" data-emoji="${e}">${e}</button>`).join('')}
        </div></div>
      `,
      actionsHTML: `<button class="btn btn-primary" id="saveProfileBtn">Save Changes</button>`,
      onOpen: (backdrop, close) => {
        let chosenEmoji = state.profile.avatarEmoji;
        backdrop.querySelectorAll('.avatar-option').forEach((btn) => {
          btn.addEventListener('click', () => {
            backdrop.querySelectorAll('.avatar-option').forEach((b) => b.classList.remove('selected'));
            btn.classList.add('selected');
            chosenEmoji = btn.getAttribute('data-emoji');
          });
        });
        backdrop.querySelector('#saveProfileBtn').addEventListener('click', () => {
          const username = backdrop.querySelector('#usernameInput').value.trim() || 'Coder';
          PFStorage.update((s) => { s.profile.username = username; s.profile.avatarEmoji = chosenEmoji; });
          close();
          PFRouter.render();
          PFUI.toast({ type: 'success', title: 'Profile updated', body: 'Looking good!' });
        });
      }
    });
  }

  function renderStats(container) {
    const summary = PFStats.summary();
    const weekly = PFStats.weeklyActivity();
    const monthly = PFStats.monthlyActivity();
    const xpTrend = PFStats.xpTrend(14);
    const state = PFStorage.getState();
    const worlds = PFCourse.allWorlds();
    const doneCounts = worlds.map((w) => ({ label: w.title, value: PFCourse.getWorldProgress(w.id).completed, color: w.color }));

    container.innerHTML = `
      <div class="page-header"><div><div class="eyebrow">Your Progress</div><h1>Statistics</h1></div></div>

      <div class="grid grid-4 mb-14">
        <div class="stat-tile"><div class="stat-tile-icon"><i data-lucide="book-open-check"></i></div><div><div class="stat-tile-value">${summary.lessonsCompleted}</div><div class="stat-tile-label">Lessons Completed</div></div></div>
        <div class="stat-tile"><div class="stat-tile-icon"><i data-lucide="clock"></i></div><div><div class="stat-tile-value">${summary.hoursStudied}h</div><div class="stat-tile-label">Hours Studied</div></div></div>
        <div class="stat-tile"><div class="stat-tile-icon"><i data-lucide="wrench"></i></div><div><div class="stat-tile-value">${summary.mistakesFixed}</div><div class="stat-tile-label">Mistakes Fixed</div></div></div>
        <div class="stat-tile"><div class="stat-tile-icon"><i data-lucide="zap"></i></div><div><div class="stat-tile-value">${summary.challengeRate}%</div><div class="stat-tile-label">Challenge Success</div></div></div>
      </div>

      <div class="grid grid-2">
        <div class="card chart-card">
          <h3>XP Earned (Last 14 Days)</h3>
          <div class="chart-sub">${summary.xpEarned} XP all-time</div>
          ${PFStats.renderSparkline(xpTrend)}
        </div>
        <div class="card chart-card">
          <h3>Weekly Activity</h3>
          <div class="chart-sub">Minutes coded per day, last 7 days</div>
          ${PFStats.renderBarChart(weekly.map((d) => ({ label: d.label, value: d.minutes })))}
        </div>
        <div class="card chart-card">
          <h3>Monthly Activity</h3>
          <div class="chart-sub">Minutes coded per day, last 30 days</div>
          ${PFStats.renderBarChart(monthly.map((d) => ({ label: d.label, value: d.minutes })), { height: 140 })}
        </div>
        <div class="card chart-card">
          <h3>Lessons Completed by World</h3>
          <div class="chart-sub">Where your progress is concentrated</div>
          <div class="flex items-center gap-20">
            ${PFStats.renderDonut(doneCounts.filter((d) => d.value > 0).length ? doneCounts : [{ label: 'None yet', value: 1, color: 'var(--surface-3)' }])}
            <div class="donut-legend">
              ${doneCounts.filter((d) => d.value > 0).map((d) => `<div class="donut-legend-row"><span class="donut-legend-dot" style="background:${d.color}"></span>${esc(d.label)} (${d.value})</div>`).join('') || '<span class="text-tertiary" style="font-size:.82rem">Complete a lesson to see this chart fill in.</span>'}
            </div>
          </div>
        </div>
      </div>
    `;
    PFUI.icons();
  }

  function applyTheme() {
    const s = PFStorage.getState().settings;
    document.documentElement.setAttribute('data-theme', s.theme);
    document.documentElement.setAttribute('data-accent', s.accent);
    document.documentElement.setAttribute('data-fontsize', s.fontSize);
    document.documentElement.setAttribute('data-animations', s.animations ? 'on' : 'off');
  }
  global.PFApplyTheme = applyTheme;

  function renderSettings(container) {
    const s = PFStorage.getState().settings;
    container.innerHTML = `
      <div class="page-header"><div><div class="eyebrow">Preferences</div><h1>Settings</h1></div></div>

      <div class="card mb-14">
        <div class="section-title"><h2>Appearance</h2></div>
        <div class="settings-row">
          <div><div class="settings-row-label">Theme</div><div class="settings-row-desc">Light or dark interface</div></div>
          <div class="theme-toggle-group">
            <button class="theme-opt ${s.theme === 'dark' ? 'selected' : ''}" data-theme="dark"><i data-lucide="moon"></i> Dark</button>
            <button class="theme-opt ${s.theme === 'light' ? 'selected' : ''}" data-theme="light"><i data-lucide="sun"></i> Light</button>
          </div>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Accent Color</div><div class="settings-row-desc">Primary highlight color across the app</div></div>
          <div class="accent-swatch-group">
            ${['molten', 'spark', 'forest', 'crimson', 'royal'].map((a) => `<button class="accent-swatch ${s.accent === a ? 'selected' : ''}" data-accent="${a}" style="background:${accentPreview(a)}" aria-label="${a}"></button>`).join('')}
          </div>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Font Size</div><div class="settings-row-desc">Adjust text size across the app</div></div>
          <div class="theme-toggle-group">
            ${['sm', 'md', 'lg'].map((f) => `<button class="theme-opt ${s.fontSize === f ? 'selected' : ''}" data-fontsize="${f}">${f.toUpperCase()}</button>`).join('')}
          </div>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Animations</div><div class="settings-row-desc">Confetti, transitions, and micro-animations</div></div>
          <label class="switch"><input type="checkbox" id="animToggle" ${s.animations ? 'checked' : ''} /><span class="switch-track"></span></label>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Sound Effects</div><div class="settings-row-desc">Short audio cues for correct/incorrect answers</div></div>
          <label class="switch"><input type="checkbox" id="soundToggle" ${s.sound ? 'checked' : ''} /><span class="switch-track"></span></label>
        </div>
      </div>

      <div class="card mb-14">
        <div class="section-title"><h2>Code Editor</h2></div>
        <div class="settings-row">
          <div><div class="settings-row-label">Editor Theme</div><div class="settings-row-desc">Color scheme used inside the Python editor</div></div>
          <div class="theme-toggle-group">
            <button class="theme-opt ${s.editorTheme === 'forge-dark' ? 'selected' : ''}" data-editortheme="forge-dark"><i data-lucide="moon"></i> Forge Dark</button>
            <button class="theme-opt ${s.editorTheme === 'forge-light' ? 'selected' : ''}" data-editortheme="forge-light"><i data-lucide="sun"></i> Forge Light</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="section-title"><h2>Data & Progress</h2></div>
        <div class="settings-row">
          <div><div class="settings-row-label">Export Progress</div><div class="settings-row-desc">Download all your data as a JSON file</div></div>
          <button class="btn btn-secondary" id="exportBtn"><i data-lucide="download"></i> Export</button>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Import Progress</div><div class="settings-row-desc">Restore progress from an exported file</div></div>
          <div><input type="file" id="importFile" accept="application/json" style="display:none" /><button class="btn btn-secondary" id="importBtn"><i data-lucide="upload"></i> Import</button></div>
        </div>
        <div class="settings-row">
          <div><div class="settings-row-label">Reset Progress</div><div class="settings-row-desc">Erase all XP, lessons, and achievements — cannot be undone</div></div>
          <button class="btn btn-danger" id="resetBtn"><i data-lucide="trash-2"></i> Reset</button>
        </div>
      </div>
    `;
    PFUI.icons();

    container.querySelectorAll('[data-theme]').forEach((btn) => btn.addEventListener('click', () => {
      PFStorage.update((st) => { st.settings.theme = btn.getAttribute('data-theme'); });
      applyTheme(); renderSettings(container);
    }));
    container.querySelectorAll('[data-accent]').forEach((btn) => btn.addEventListener('click', () => {
      PFStorage.update((st) => { st.settings.accent = btn.getAttribute('data-accent'); });
      applyTheme(); renderSettings(container);
    }));
    container.querySelectorAll('[data-fontsize]').forEach((btn) => btn.addEventListener('click', () => {
      PFStorage.update((st) => { st.settings.fontSize = btn.getAttribute('data-fontsize'); });
      applyTheme(); renderSettings(container);
    }));
    container.querySelectorAll('[data-editortheme]').forEach((btn) => btn.addEventListener('click', () => {
      PFStorage.update((st) => { st.settings.editorTheme = btn.getAttribute('data-editortheme'); });
      renderSettings(container);
    }));
    document.getElementById('animToggle').addEventListener('change', (e) => {
      PFStorage.update((st) => { st.settings.animations = e.target.checked; });
      applyTheme();
    });
    document.getElementById('soundToggle').addEventListener('change', (e) => {
      PFStorage.update((st) => { st.settings.sound = e.target.checked; });
    });
    document.getElementById('exportBtn').addEventListener('click', () => {
      PFStorage.exportProgress();
      PFUI.toast({ type: 'success', title: 'Exported', body: 'Your progress file has downloaded.' });
    });
    document.getElementById('importBtn').addEventListener('click', () => document.getElementById('importFile').click());
    document.getElementById('importFile').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        await PFStorage.importProgress(file);
        PFUI.toast({ type: 'success', title: 'Imported', body: 'Progress restored successfully.' });
        applyTheme();
        location.hash = '#/home';
      } catch (err) {
        PFUI.toast({ type: 'danger', title: 'Import failed', body: 'That file doesn\'t look like a valid PyForge export.' });
      }
    });
    document.getElementById('resetBtn').addEventListener('click', async () => {
      const ok = await PFUI.confirmModal({ title: 'Reset all progress?', body: 'This permanently erases your XP, lessons, streak, and achievements. This cannot be undone.', confirmText: 'Reset Everything', danger: true });
      if (ok) {
        PFStorage.resetProgress();
        applyTheme();
        location.hash = '#/home';
        PFUI.toast({ type: 'info', title: 'Progress reset', body: 'Starting fresh — good luck!' });
      }
    });
  }

  function accentPreview(a) {
    const map = { molten: 'linear-gradient(135deg,#ff6b35,#ff3d7f)', spark: 'linear-gradient(135deg,#35d0ff,#6c5ce7)', forest: 'linear-gradient(135deg,#2ecc8f,#22a3c0)', crimson: 'linear-gradient(135deg,#ff4d6d,#c9184a)', royal: 'linear-gradient(135deg,#7c6cf0,#3d5afe)' };
    return map[a] || map.molten;
  }

  function renderAchievements(container) {
    const state = PFStorage.getState();
    const all = PFAchievements.all();
    const unlockedCount = Object.keys(state.achievements.unlocked).length;
    container.innerHTML = `
      <div class="page-header"><div><div class="eyebrow">${unlockedCount}/${all.length} Unlocked</div><h1>Medallions</h1></div></div>
      <div class="grid grid-4" id="achvGrid"></div>
    `;
    const grid = document.getElementById('achvGrid');
    all.forEach((a) => {
      const unlocked = !!state.achievements.unlocked[a.id];
      const el = document.createElement('div');
      el.className = `card achv-card ${unlocked ? '' : 'locked'}`;
      el.innerHTML = `<div class="achv-icon"><i data-lucide="${a.icon}"></i></div><h4>${esc(a.title)}</h4><p>${esc(a.desc)}</p>`;
      grid.appendChild(el);
    });
    PFUI.icons();
  }

  function renderSandbox(container) {
    container.innerHTML = `
      <div class="page-header"><div><div class="eyebrow">Free Play</div><h1>Sandbox</h1></div></div>
      <div class="sandbox-shell">
        <div class="snippet-quickload" id="quickload"></div>
        <div id="sandboxEditor"></div>
      </div>
    `;
    const quickload = document.getElementById('quickload');
    SNIPPETS.forEach((sn) => {
      const chip = document.createElement('button');
      chip.className = 'chip'; chip.type = 'button';
      chip.innerHTML = `<i data-lucide="file-code-2" style="width:12px;height:12px"></i> ${esc(sn.title)}`;
      chip.addEventListener('click', () => { editor.setCode(sn.code); });
      quickload.appendChild(chip);
    });
    PFUI.icons();
    const editor = PFEditor.create(document.getElementById('sandboxEditor'), {
      starterCode: '# Welcome to the Sandbox — write anything!\nprint("Hello, PyForge!")\n',
      filename: 'sandbox.py', minHeight: 380
    });
  }

  function renderDaily(container) {
    const record = PFProgress.getDailyChallenge();
    const question = global.PFQuizBank.find((q) => q.id === record.questionId);
    if (!question) { container.innerHTML = `<div class="empty-state"><i data-lucide="calendar-x"></i><p>No challenge available today.</p></div>`; PFUI.icons(); return; }

    container.innerHTML = `
      <a href="#/home" class="btn btn-ghost btn-sm mb-14"><i data-lucide="arrow-left"></i> Home</a>
      <div class="card glass-panel" style="max-width:640px;margin:0 auto">
        <div class="stage-kicker"><span class="lesson-type-icon"><i data-lucide="calendar-days"></i></span><span class="eyebrow">Daily Challenge · ${esc(question.category)}</span></div>
        <h2 class="stage-title">${question.prompt}</h2>
        <div id="dailyBody"></div>
      </div>
    `;
    const body = document.getElementById('dailyBody');

    if (record.completed) {
      body.innerHTML = `<div class="feedback-panel ${record.correct ? 'pass' : 'fail'} mt-14">
        <div class="feedback-icon"><i data-lucide="${record.correct ? 'check' : 'x'}"></i></div>
        <div><div class="feedback-title">${record.correct ? 'Already completed today!' : 'You attempted today\'s challenge'}</div>
        <div class="feedback-body">Come back tomorrow for a new one. Explanation: ${esc(question.explain)}</div></div>
      </div>`;
      PFUI.icons();
      return;
    }

    let selected = null;
    const opts = question.options;
    body.innerHTML = `<div class="option-list mt-14">${opts.map((o, i) => `<button class="option-item" data-opt="${o.id}"><span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${esc(o.text)}</span></button>`).join('')}</div>
      <div class="stage-footer"><span></span><button class="btn btn-primary" id="submitDailyBtn" disabled>Submit Answer</button></div>`;
    body.querySelectorAll('.option-item').forEach((btn) => btn.addEventListener('click', () => {
      body.querySelectorAll('.option-item').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      selected = btn.getAttribute('data-opt');
      document.getElementById('submitDailyBtn').disabled = false;
    }));
    document.getElementById('submitDailyBtn').addEventListener('click', () => {
      const correct = selected === question.correctId;
      body.querySelectorAll('.option-item').forEach((b) => {
        b.disabled = true;
        const id = b.getAttribute('data-opt');
        if (id === question.correctId) b.classList.add('correct');
        else if (id === selected) b.classList.add('incorrect');
      });
      PFProgress.completeDailyChallenge(correct);
      if (correct) PFUI.confetti({});
      const panel = document.createElement('div');
      panel.className = `feedback-panel ${correct ? 'pass' : 'fail'} mt-14`;
      panel.innerHTML = `<div class="feedback-icon"><i data-lucide="${correct ? 'check' : 'x'}"></i></div>
        <div><div class="feedback-title">${correct ? 'Correct! +35 XP' : 'Not quite'}</div><div class="feedback-body">${esc(question.explain)}</div></div>`;
      body.appendChild(panel);
      document.getElementById('submitDailyBtn').remove();
      PFUI.icons();
    });
    PFUI.icons();
  }

  const LIB_TABS = [
    { id: 'cheatsheets', label: 'Cheat Sheets', icon: 'file-text' },
    { id: 'flashcards', label: 'Flashcards', icon: 'layers' },
    { id: 'snippets', label: 'Snippets', icon: 'code-2' },
    { id: 'quiz', label: 'Quiz Generator', icon: 'shuffle' },
    { id: 'notes', label: 'Notes', icon: 'notebook-pen' },
    { id: 'bookmarks', label: 'Bookmarks & Favorites', icon: 'bookmark' }
  ];

  function renderLibrary(container, tab) {
    tab = LIB_TABS.some((t) => t.id === tab) ? tab : 'cheatsheets';
    container.innerHTML = `
      <div class="page-header"><div><div class="eyebrow">Reference</div><h1>Library</h1></div></div>
      <div class="tabs" id="libTabs">${LIB_TABS.map((t) => `<button class="tab-btn ${t.id === tab ? 'active' : ''}" data-tab="${t.id}"><i data-lucide="${t.icon}" style="width:14px;height:14px;vertical-align:-2px;margin-right:4px"></i>${t.label}</button>`).join('')}</div>
      <div id="libContent"></div>
    `;
    PFUI.icons();
    container.querySelectorAll('.tab-btn').forEach((btn) => btn.addEventListener('click', () => { location.hash = `#/library/${btn.getAttribute('data-tab')}`; }));
    const content = document.getElementById('libContent');
    if (tab === 'cheatsheets') renderCheatsheets(content);
    else if (tab === 'flashcards') renderFlashcards(content);
    else if (tab === 'snippets') renderSnippets(content);
    else if (tab === 'quiz') renderQuizGenerator(content);
    else if (tab === 'notes') renderNotes(content);
    else if (tab === 'bookmarks') renderBookmarks(content);
  }

  function renderCheatsheets(content) {
    content.innerHTML = `<div class="grid grid-2">${global.__PF_CHEATSHEETS__.map((cs) => `
      <div class="card cheatsheet-card">
        <div class="flex items-center gap-10 mb-8"><i data-lucide="${cs.icon}"></i><h3 style="font-size:.98rem">${esc(cs.title)}</h3></div>
        ${cs.entries.map((e) => `<details><summary>${esc(e.term)}</summary><div class="cheatsheet-body"><code class="mono" style="display:block;margin-bottom:6px;color:var(--accent-solid)">${esc(e.syntax)}</code>${esc(e.desc)}</div></details>`).join('')}
      </div>`).join('')}</div>`;
    PFUI.icons();
  }

  function renderSnippets(content) {
    content.innerHTML = `<div class="grid grid-2">${SNIPPETS.map((sn) => `
      <div class="card snippet-card">
        <div class="flex items-center justify-between"><h3 style="font-size:.92rem">${esc(sn.title)}</h3><button class="btn btn-ghost btn-sm" data-copy="${sn.id}"><i data-lucide="copy"></i></button></div>
        ${(() => { let html = esc(sn.code); try { if (Prism.languages.python) html = Prism.highlight(sn.code, Prism.languages.python, 'python'); } catch (e) {} return `<pre class="code-block-static"><code>${html}</code></pre>`; })()}
      </div>`).join('')}</div>`;
    PFUI.icons();
    content.querySelectorAll('[data-copy]').forEach((btn) => btn.addEventListener('click', () => {
      const sn = SNIPPETS.find((s) => s.id === btn.getAttribute('data-copy'));
      navigator.clipboard.writeText(sn.code).then(() => PFUI.toast({ type: 'success', title: 'Copied', duration: 1600 }));
    }));
  }

  function renderFlashcards(content) {
    const cats = ['All', ...new Set(global.__PF_FLASHCARDS__.map((c) => c.category))];
    let activeCat = 'All';
    let deck = shuffleArr(global.__PF_FLASHCARDS__);
    let idx = 0;

    content.innerHTML = `<div class="tabs" id="fcCats" style="margin-bottom:18px">${cats.map((c) => `<button class="tab-btn ${c === 'All' ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}</div><div class="flashcard-stage" id="fcStage"></div>`;
    const stage = document.getElementById('fcStage');

    function draw() {
      if (deck.length === 0) { stage.innerHTML = `<div class="empty-state"><i data-lucide="party-popper"></i><p>No cards in this category.</p></div>`; PFUI.icons(); return; }
      const card = deck[idx % deck.length];
      stage.innerHTML = `
        <div class="flashcard" id="flipCard"><div class="flashcard-inner">
          <div class="flashcard-face front">${esc(card.front)}</div>
          <div class="flashcard-face back">${esc(card.back)}</div>
        </div></div>
        <p class="text-tertiary" style="font-size:.78rem">Card ${(idx % deck.length) + 1} of ${deck.length} · Click card to flip</p>
        <div class="flex gap-10">
          <button class="btn btn-secondary" id="fcStillLearning"><i data-lucide="refresh-cw"></i> Still Learning</button>
          <button class="btn btn-primary" id="fcGotIt"><i data-lucide="check"></i> Got It</button>
        </div>
      `;
      PFUI.icons();
      document.getElementById('flipCard').addEventListener('click', function () { this.classList.toggle('flipped'); });
      document.getElementById('fcGotIt').addEventListener('click', () => { markCard(card.id, true); next(); });
      document.getElementById('fcStillLearning').addEventListener('click', () => { markCard(card.id, false); next(); });
    }
    function markCard(id, gotIt) {
      PFStorage.update((s) => {
        const box = s.flashcardBox[id] || { box: 1 };
        box.box = gotIt ? Math.min(5, box.box + 1) : 1;
        box.lastSeen = Date.now();
        s.flashcardBox[id] = box;
      });
    }
    function next() { idx++; draw(); }

    content.querySelectorAll('#fcCats .tab-btn').forEach((btn) => btn.addEventListener('click', () => {
      content.querySelectorAll('#fcCats .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.getAttribute('data-cat');
      deck = shuffleArr(activeCat === 'All' ? global.__PF_FLASHCARDS__ : global.__PF_FLASHCARDS__.filter((c) => c.category === activeCat));
      idx = 0; draw();
    }));
    draw();
  }

  function shuffleArr(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }

  function renderQuizGenerator(content) {
    content.innerHTML = `
      <div class="card" style="max-width:640px">
        <p class="text-secondary mb-14">Generate a quick 5-question quiz pulled randomly from every topic you\'ve learned.</p>
        <button class="btn btn-primary" id="startQuizBtn"><i data-lucide="shuffle"></i> Generate Quiz</button>
        <div id="quizArea" class="mt-20"></div>
      </div>`;
    PFUI.icons();
    document.getElementById('startQuizBtn').addEventListener('click', () => startQuiz());

    function startQuiz() {
      const pool = shuffleArr(global.PFQuizBank).slice(0, 5);
      let qi = 0, correctCount = 0;
      const area = document.getElementById('quizArea');

      function drawQ() {
        if (qi >= pool.length) {
          area.innerHTML = `<div class="feedback-panel ${correctCount >= 4 ? 'pass' : 'fail'}">
            <div class="feedback-icon"><i data-lucide="${correctCount >= 4 ? 'trophy' : 'redo-2'}"></i></div>
            <div><div class="feedback-title">Quiz complete: ${correctCount}/${pool.length}</div>
            <div class="feedback-body">${correctCount >= 4 ? 'Excellent recall!' : 'Review the Library cheat sheets and try again.'}</div></div>
          </div><button class="btn btn-secondary mt-14" id="againBtn">Generate Another</button>`;
          PFUI.icons();
          document.getElementById('againBtn').addEventListener('click', startQuiz);
          return;
        }
        const q = pool[qi];
        area.innerHTML = `<div class="eyebrow mb-8">Question ${qi + 1} of ${pool.length}</div>
          <h3 style="font-size:1.05rem;margin-bottom:12px">${q.prompt}</h3>
          <div class="option-list">${q.options.map((o, i) => `<button class="option-item" data-opt="${o.id}"><span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${esc(o.text)}</span></button>`).join('')}</div>`;
        area.querySelectorAll('.option-item').forEach((btn) => btn.addEventListener('click', () => {
          const correct = btn.getAttribute('data-opt') === q.correctId;
          if (correct) correctCount++;
          area.querySelectorAll('.option-item').forEach((b) => {
            b.disabled = true;
            if (b.getAttribute('data-opt') === q.correctId) b.classList.add('correct');
            else if (b === btn) b.classList.add('incorrect');
          });
          setTimeout(() => { qi++; drawQ(); }, 900);
        }));
      }
      drawQ();
    }
  }

  function renderNotes(content) {
    const state = PFStorage.getState();
    const lessonIds = Object.keys(state.notes).filter((id) => state.notes[id] && state.notes[id].trim());
    const allLessons = PFCourse.allWorlds().flatMap((w) => w.lessons.map((l) => ({ ...l, worldTitle: w.title })));
    content.innerHTML = `
      <div class="card mb-14">
        <div class="field"><label>Add a note to a lesson</label>
          <select class="input" id="noteLessonSelect"><option value="">Choose a lesson…</option>${allLessons.map((l) => `<option value="${l.id}">${esc(l.worldTitle)} — ${esc(l.title)}</option>`).join('')}</select>
        </div>
        <div class="field"><textarea class="input note-input" id="noteText" placeholder="Write your note…"></textarea></div>
        <button class="btn btn-primary" id="saveNoteBtn">Save Note</button>
      </div>
      <div class="notes-list" id="notesList"></div>
    `;
    const list = document.getElementById('notesList');
    if (lessonIds.length === 0) {
      list.innerHTML = `<div class="empty-state"><i data-lucide="notebook-pen"></i><p>No notes yet — jot down anything you want to remember.</p></div>`;
    } else {
      lessonIds.forEach((id) => {
        const lesson = PFCourse.getLesson(id);
        const card = document.createElement('div');
        card.className = 'card mb-14';
        card.innerHTML = `<div class="flex justify-between items-center mb-8"><strong style="font-size:.9rem">${esc(lesson ? lesson.title : id)}</strong>
          <button class="btn btn-ghost btn-sm" data-del="${id}"><i data-lucide="trash-2"></i></button></div>
          <p class="text-secondary" style="font-size:.86rem;white-space:pre-wrap">${esc(state.notes[id])}</p>`;
        list.appendChild(card);
      });
    }
    PFUI.icons();
    document.getElementById('saveNoteBtn').addEventListener('click', () => {
      const lessonId = document.getElementById('noteLessonSelect').value;
      const text = document.getElementById('noteText').value.trim();
      if (!lessonId || !text) { PFUI.toast({ type: 'warning', title: 'Missing info', body: 'Pick a lesson and write something first.' }); return; }
      const isNew = !state.notes[lessonId];
      PFStorage.update((s) => { s.notes[lessonId] = text; });
      PFUI.toast({ type: 'success', title: 'Note saved' });
      renderNotes(content);
    });
    list.querySelectorAll('[data-del]').forEach((btn) => btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-del');
      PFStorage.update((s) => { delete s.notes[id]; });
      renderNotes(content);
    }));
  }

  function renderBookmarks(content) {
    const state = PFStorage.getState();
    function row(lessonId, type) {
      const lesson = PFCourse.getLesson(lessonId);
      if (!lesson) return '';
      const world = PFCourse.getWorld(lesson.worldId);
      return `<div class="${type}-row">
        <a href="#/lesson/${lesson.id}"><strong style="font-size:.88rem">${esc(lesson.title)}</strong> <span class="text-tertiary" style="font-size:.76rem"> — ${esc(world.title)}</span></a>
        <button class="btn btn-ghost btn-sm" data-remove="${lessonId}" data-type="${type}"><i data-lucide="x"></i></button>
      </div>`;
    }
    content.innerHTML = `
      <div class="grid grid-2">
        <div class="card">
          <div class="section-title"><h2 style="font-size:.95rem">Bookmarks</h2></div>
          ${state.bookmarks.length ? state.bookmarks.map((id) => row(id, 'bookmark')).join('') : '<p class="text-tertiary" style="font-size:.84rem">No bookmarks yet.</p>'}
        </div>
        <div class="card">
          <div class="section-title"><h2 style="font-size:.95rem">Favorites</h2></div>
          ${state.favorites.length ? state.favorites.map((id) => row(id, 'favorite')).join('') : '<p class="text-tertiary" style="font-size:.84rem">No favorites yet — heart a lesson from its world page.</p>'}
        </div>
      </div>`;
    PFUI.icons();
    content.querySelectorAll('[data-remove]').forEach((btn) => btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove'), type = btn.getAttribute('data-type');
      PFStorage.update((s) => {
        const arr = type === 'bookmark' ? s.bookmarks : s.favorites;
        const i = arr.indexOf(id);
        if (i !== -1) arr.splice(i, 1);
      });
      renderBookmarks(content);
    }));
  }

  global.PFPages = global.PFPages || {};
  Object.assign(global.PFPages, {
    renderProfile, renderStats, renderSettings, renderAchievements,
    renderSandbox, renderLibrary, renderDaily, applyTheme
  });
})(window);
