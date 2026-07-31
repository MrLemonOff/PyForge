(function (global) {
  'use strict';

  function updateSidenavPills() {
    const state = PFStorage.getState();
    const streakEl = document.getElementById('sidenavStreakCount');
    if (streakEl) streakEl.textContent = state.progress.streak.count;
    const streakPill = document.getElementById('sidenavStreak');
    if (streakPill) streakPill.classList.toggle('anim-streak-flicker', state.progress.streak.count > 0);
  }

  function wireMobileNav() {
    const toggle = document.getElementById('mobileNavToggle');
    const sidenav = document.getElementById('sidenav');
    const scrim = document.getElementById('sidenavScrim');
    function open() { sidenav.classList.add('open'); scrim.classList.add('show'); toggle.setAttribute('aria-expanded', 'true'); }
    function close() { sidenav.classList.remove('open'); scrim.classList.remove('show'); toggle.setAttribute('aria-expanded', 'false'); }
    toggle.addEventListener('click', () => sidenav.classList.contains('open') ? close() : open());
    scrim.addEventListener('click', close);
    sidenav.querySelectorAll('.nav-item').forEach((a) => a.addEventListener('click', close));
  }

  function wireGlobalSearch() {
    const modal = document.getElementById('global-search-modal');
    const input = document.getElementById('globalSearchInput');
    const results = document.getElementById('globalSearchResults');
    const openBtn = document.getElementById('topbarSearchBtn');

    function open() {
      modal.hidden = false;
      input.value = '';
      results.innerHTML = '';
      input.focus();
    }
    function close() { modal.hidden = true; }

    openBtn.addEventListener('click', open);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

    let debounceTimer = null;
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const q = input.value.trim();
        if (!q) { results.innerHTML = ''; return; }
        const matches = PFCourse.searchContent(q);
        results.innerHTML = matches.length
          ? matches.map((m) => `<a class="search-result-item" href="${m.route}"><i data-lucide="${m.icon}"></i><span><strong style="font-size:.86rem">${PFUI.escapeHtml(m.label)}</strong><br/><span class="text-tertiary" style="font-size:.74rem">${PFUI.escapeHtml(m.type)} · ${PFUI.escapeHtml(m.sub || '')}</span></span></a>`).join('')
          : `<div class="search-empty">No results for "${PFUI.escapeHtml(q)}"</div>`;
        results.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
        PFUI.icons();
      }, 180);
    });

    global.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        modal.hidden ? open() : close();
      } else if (e.key === 'Escape' && !modal.hidden) {
        close();
      } else if (e.key === '?' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        showShortcutsModal();
      }
    });
  }

  function showShortcutsModal() {
    PFUI.openModal({
      title: 'Keyboard Shortcuts',
      bodyHTML: `
        <div class="settings-row"><span>Open search</span><kbd>Ctrl/Cmd + K</kbd></div>
        <div class="settings-row"><span>Run code in editor</span><kbd>Ctrl/Cmd + Enter</kbd></div>
        <div class="settings-row"><span>Indent code</span><kbd>Tab</kbd></div>
        <div class="settings-row"><span>Close dialogs</span><kbd>Esc</kbd></div>
        <div class="settings-row"><span>Show this list</span><kbd>?</kbd></div>
      `
    });
  }

  function showOnboardingGate() {
    const emojis = ['🦊', '🐙', '🐉', '🦉', '🐺', '🦁', '🐢', '🦄', '🐝', '🦋', '🐧', '🦅'];
    let chosenEmoji = emojis[0];

    const overlay = document.createElement('div');
    overlay.className = 'onboarding-gate';
    overlay.innerHTML = `
      <div class="onboarding-card glass-panel anim-pop-in">
        <div class="onboarding-brand">
          <svg viewBox="0 0 100 100" width="34" height="34"><path d="M30 70 L50 25 L70 70 M38 55 H62" stroke="url(#onboardGrad)" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="onboardGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF6B35"/><stop offset="1" stop-color="#FF3D7F"/></linearGradient></defs></svg>
          <span>PyForge</span>
        </div>
        <h1>Welcome to PyForge</h1>
        <p class="text-secondary">Set up your profile to start forging your Python skills.</p>
        <div class="field">
          <label for="onboardName">Your name</label>
          <input class="input" id="onboardName" maxlength="24" placeholder="e.g. Alex" autocomplete="off" />
        </div>
        <div class="field">
          <label>Avatar <span class="text-tertiary">(optional)</span></label>
          <div class="avatar-picker-grid">
            ${emojis.map((e, i) => `<button type="button" class="avatar-option ${i === 0 ? 'selected' : ''}" data-emoji="${e}">${e}</button>`).join('')}
          </div>
        </div>
        <button class="btn btn-primary btn-block btn-lg" id="onboardStartBtn" disabled>Start Learning</button>
      </div>
    `;
    document.body.appendChild(overlay);

    const nameInput = overlay.querySelector('#onboardName');
    const startBtn = overlay.querySelector('#onboardStartBtn');

    overlay.querySelectorAll('.avatar-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        overlay.querySelectorAll('.avatar-option').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        chosenEmoji = btn.getAttribute('data-emoji');
      });
    });

    nameInput.addEventListener('input', () => {
      startBtn.disabled = nameInput.value.trim().length === 0;
    });
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !startBtn.disabled) startBtn.click();
    });

    startBtn.addEventListener('click', () => {
      const username = nameInput.value.trim();
      if (!username) return;
      PFStorage.update((s) => {
        s.profile.username = username;
        s.profile.avatarEmoji = chosenEmoji;
        s.profile.onboarded = true;
      });
      overlay.remove();
      updateSidenavPills();
      PFRouter.render();
    });

    nameInput.focus();
  }

  function init() {
    PFStorage.load();
    PFProgress.repairProgress();
    PFPages.applyTheme();
    PFUI.icons();
    updateSidenavPills();
    PFStorage.subscribe(updateSidenavPills);
    wireMobileNav();
    wireGlobalSearch();

    if (!global.location.hash) global.location.hash = '#/home';
    PFRouter.render();

    if (!PFStorage.getState().profile.onboarded) showOnboardingGate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
