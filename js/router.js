(function (global) {
  'use strict';

  const ROUTES = [
    { pattern: /^\/home\/?$/, name: 'home', render: (m) => PFPages.renderHome(viewRoot()) },
    { pattern: /^\/map\/?$/, name: 'map', render: (m) => PFPages.renderMap(viewRoot()) },
    { pattern: /^\/world\/([\w-]+)\/?$/, name: 'map', render: (m) => PFPages.renderWorld(m[1], viewRoot()) },
    { pattern: /^\/lesson\/([\w-]+)\/?$/, name: 'map', render: (m) => PFLessons.renderLesson(m[1], viewRoot()) },
    { pattern: /^\/boss\/([\w-]+)\/?$/, name: 'map', render: (m) => PFLessons.renderBoss(m[1], viewRoot()) },
    { pattern: /^\/exam\/([\w-]+)\/?$/, name: 'map', render: (m) => PFLessons.renderExam(m[1], viewRoot()) },
    { pattern: /^\/certificate\/([\w-]+)\/?$/, name: 'profile', render: (m) => PFPages.renderCertificate(m[1], viewRoot()) },
    { pattern: /^\/profile\/?$/, name: 'profile', render: () => PFPages.renderProfile(viewRoot()) },
    { pattern: /^\/stats\/?$/, name: 'stats', render: () => PFPages.renderStats(viewRoot()) },
    { pattern: /^\/settings\/?$/, name: 'settings', render: () => PFPages.renderSettings(viewRoot()) },
    { pattern: /^\/achievements\/?$/, name: 'achievements', render: () => PFPages.renderAchievements(viewRoot()) },
    { pattern: /^\/sandbox\/?$/, name: 'sandbox', render: () => PFPages.renderSandbox(viewRoot()) },
    { pattern: /^\/library\/?([\w-]*)\/?$/, name: 'library', render: (m) => PFPages.renderLibrary(viewRoot(), m[1] || 'cheatsheets') },
    { pattern: /^\/daily\/?$/, name: 'home', render: () => PFPages.renderDaily(viewRoot()) }
  ];

  function viewRoot() { return document.getElementById('view-root'); }

  function parseHash() {
    let hash = global.location.hash || '#/home';
    hash = hash.replace(/^#/, '');
    if (!hash) hash = '/home';
    return hash;
  }

  function setActiveNav(routeName) {
    document.querySelectorAll('.nav-item').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('data-route') === routeName);
    });
  }

  function closeMobileNav() {
    document.getElementById('sidenav')?.classList.remove('open');
    document.getElementById('sidenavScrim')?.classList.remove('show');
  }

  function render() {
    const path = parseHash();
    const match = ROUTES.find((r) => r.pattern.test(path));
    closeMobileNav();
    window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
    if (!match) {
      viewRoot().innerHTML = `<div class="empty-state"><i data-lucide="compass"></i><p>Nothing here yet. Let's get you back on the Forge Path.</p><a href="#/home" class="btn btn-primary mt-14">Go Home</a></div>`;
      PFUI.icons();
      setActiveNav('home');
      return;
    }
    const m = path.match(match.pattern);
    try {
      match.render(m);
    } catch (err) {
      console.error('[Router] render failed', err);
      viewRoot().innerHTML = `<div class="empty-state"><i data-lucide="alert-triangle"></i><p>Something went wrong rendering this page.</p></div>`;
      PFUI.icons();
    }
    setActiveNav(match.name);
    PFUI.icons();
  }

  global.addEventListener('hashchange', render);

  global.PFRouter = { render, navigate: (path) => { global.location.hash = '#' + path; } };
})(window);
