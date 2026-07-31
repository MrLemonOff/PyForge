(function (global) {
  'use strict';

  const esc = PFUI.escapeHtml;

  function ringSvg(pct, opts) {
    opts = opts || {};
    const size = opts.size || 92, stroke = opts.stroke || 8;
    const r = (size - stroke) / 2, c = size / 2;
    const circumference = 2 * Math.PI * r;
    const offset = circumference - (Math.min(100, Math.max(0, pct)) / 100) * circumference;
    const gradId = opts.gradId || 'ringGradMolten';
    return `<svg class="ring-progress" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${opts.from || 'var(--ember-500)'}"/><stop offset="1" stop-color="${opts.to || 'var(--ember-600)'}"/>
      </linearGradient></defs>
      <circle class="ring-track" cx="${c}" cy="${c}" r="${r}" stroke-width="${stroke}"/>
      <circle class="ring-fill" cx="${c}" cy="${c}" r="${r}" stroke-width="${stroke}" stroke="url(#${gradId})"
        stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/>
    </svg>`;
  }

  function timeAgo(ts) {
    const s = Math.floor((Date.now() - ts) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return Math.floor(s / 60) + 'm ago';
    if (s < 86400) return Math.floor(s / 3600) + 'h ago';
    return Math.floor(s / 86400) + 'd ago';
  }

  function renderHome(container) {
    const state = PFStorage.getState();
    const lvl = PFProgress.levelFromXP(state.progress.xp);
    const quests = PFProgress.getDailyQuests();
    const nextLesson = PFCourse.findNextIncompleteLesson();
    const completionPct = PFCourse.overallCompletionPct();
    const questsDone = quests.quests.filter((q) => q.done).length;
    const goalPct = Math.round((questsDone / quests.quests.length) * 100);

    const recentUnlocks = Object.entries(state.achievements.unlocked)
      .sort((a, b) => b[1] - a[1]).slice(0, 3)
      .map(([id, ts]) => ({ def: PFAchievements.get(id), ts }))
      .filter((x) => x.def);

    const upcoming = [];
    if (nextLesson) {
      const world = PFCourse.getWorld(nextLesson.worldId);
      const idx = world.lessons.findIndex((l) => l.id === nextLesson.id);
      for (let i = idx; i < Math.min(idx + 3, world.lessons.length); i++) {
        upcoming.push({ lesson: world.lessons[i], world });
      }
    }

    const weekly = PFStats.weeklyActivity();
    const weekTotal = weekly.reduce((a, d) => a + d.minutes, 0);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <div class="eyebrow">Rank: ${lvl.rank.name}</div>
          <h1>Welcome back, ${esc(state.profile.username)} ${esc(state.profile.avatarEmoji)}</h1>
        </div>
        <button class="btn btn-secondary" id="dailyBtn"><i data-lucide="calendar-days"></i> Daily Challenge</button>
      </div>

      <div class="hero-banner">
        <div class="hero-banner-text">
          <div class="eyebrow">${nextLesson ? 'Continue Learning' : 'All caught up'}</div>
          <h1>${nextLesson ? esc(nextLesson.title) : 'You\'ve completed every unlocked lesson!'}</h1>
          <p>${nextLesson ? esc(PFCourse.getWorld(nextLesson.worldId).title) + ' — ' + esc(nextLesson.subtitle || '') : 'Head to the Forge Path to unlock what\'s next, or revisit a world to raise your mastery.'}</p>
        </div>
        <div class="hero-banner-actions">
          ${nextLesson ? `<a href="#/lesson/${nextLesson.id}" class="btn btn-primary btn-lg">Continue <i data-lucide="arrow-right"></i></a>` : `<a href="#/map" class="btn btn-primary btn-lg">Open Forge Path <i data-lucide="hexagon"></i></a>`}
        </div>
      </div>

      <div class="grid grid-4 mb-14">
        <div class="stat-tile stagger-child"><div class="stat-tile-icon"><i data-lucide="flame"></i></div><div><div class="stat-tile-value">${state.progress.xp}</div><div class="stat-tile-label">Total XP</div></div></div>
        <div class="stat-tile stagger-child"><div class="stat-tile-icon"><i data-lucide="trending-up"></i></div><div><div class="stat-tile-value">Lv. ${lvl.level}</div><div class="stat-tile-label">${lvl.rank.name}</div></div></div>
        <div class="stat-tile stagger-child"><div class="stat-tile-icon"><i data-lucide="calendar-check"></i></div><div><div class="stat-tile-value">${state.progress.streak.count}</div><div class="stat-tile-label">Day Streak</div></div></div>
        <div class="stat-tile stagger-child"><div class="stat-tile-icon"><i data-lucide="book-open-check"></i></div><div><div class="stat-tile-value">${state.stats.totalLessonsCompleted}</div><div class="stat-tile-label">Lessons Done</div></div></div>
      </div>

      <div class="grid grid-3">
        <div class="card goal-ring-card stagger-child">
          <div class="goal-ring-wrap">${ringSvg(goalPct, { gradId: 'homeGoalRing', from: 'var(--success)', to: 'var(--spark-500)' })}<div class="ring-center"><strong>${questsDone}/${quests.quests.length}</strong><span>QUESTS</span></div></div>
          <div>
            <div class="eyebrow">Today's Goal</div>
            <h3 style="font-size:1rem;margin:4px 0">Daily Quests</h3>
            <p class="text-secondary" style="font-size:.82rem">${goalPct === 100 ? 'All done for today — nice work!' : `${quests.quests.length - questsDone} quest(s) left today.`}</p>
          </div>
        </div>

        <div class="card daily-challenge-card stagger-child">
          <span class="badge badge-accent"><i data-lucide="target" style="width:12px;height:12px"></i> Daily Quests</span>
          <div class="daily-quest-list">
            ${quests.quests.map((q) => `<div class="daily-quest-row ${q.done ? 'done' : ''}">
              <span class="quest-check">${q.done ? '<i data-lucide=\'check\' style=\'width:12px;height:12px\'></i>' : ''}</span>
              <span class="quest-label">${esc(q.label)} ${q.done ? '' : `(${q.progress}/${q.target})`}</span>
              <span class="quest-reward">+${q.rewardXp}xp</span>
            </div>`).join('')}
          </div>
        </div>

        <div class="card stagger-child">
          <div class="section-title" style="margin-bottom:10px"><h2 style="font-size:.95rem">Recent Medallions</h2><a href="#/achievements" class="text-tertiary" style="font-size:.78rem">See all</a></div>
          ${recentUnlocks.length ? recentUnlocks.map((a) => `<div class="achv-mini-row"><div class="achv-mini-icon"><i data-lucide="${a.def.icon}"></i></div><div><div style="font-weight:600;font-size:.86rem">${esc(a.def.title)}</div><div class="text-tertiary" style="font-size:.72rem">${timeAgo(a.ts)}</div></div></div>`).join('')
            : `<p class="text-tertiary" style="font-size:.84rem">Complete lessons to start earning medallions.</p>`}
        </div>
      </div>

      <div class="grid grid-3 mt-14">
        <div class="card" style="grid-column: span 2">
          <div class="section-title"><h2>Upcoming Lessons</h2><span class="badge badge-neutral">${completionPct}% course complete</span></div>
          ${upcoming.length ? upcoming.map((u, i) => `<a href="#/lesson/${u.lesson.id}" class="upcoming-lesson-row" style="display:flex">
            <span class="lesson-num">${i + 1}</span>
            <div style="flex:1"><div style="font-weight:600;font-size:.9rem">${esc(u.lesson.title)}</div><div class="text-tertiary" style="font-size:.76rem">${esc(u.world.title)}</div></div>
            <i data-lucide="chevron-right" class="text-tertiary"></i>
          </a>`).join('') : `<div class="empty-state"><i data-lucide="party-popper"></i><p>Nothing queued — explore the Forge Path for more worlds.</p></div>`}
        </div>
        <div class="card">
          <div class="section-title"><h2 style="font-size:.95rem">This Week</h2></div>
          ${PFStats.renderBarChart(weekly.map((d) => ({ label: d.label, value: d.minutes })), { height: 140 })}
          <p class="text-tertiary mt-8" style="font-size:.78rem">${weekTotal} minutes studied this week</p>
        </div>
      </div>
    `;
    PFUI.icons();
    document.getElementById('dailyBtn').addEventListener('click', () => location.hash = '#/daily');
  }

  function renderMap(container) {
    const worlds = PFCourse.allWorlds();
    container.innerHTML = `
      <div class="page-header map-intro">
        <div><div class="eyebrow">Your Journey</div><h1>The Forge Path</h1></div>
        <span class="badge badge-accent">${PFCourse.overallCompletionPct()}% Complete</span>
      </div>
      <div class="forge-path" id="forgePath"></div>
    `;
    const pathEl = document.getElementById('forgePath');
    worlds.forEach((w, i) => {
      const unlocked = PFCourse.isWorldUnlocked(w.id);
      const progress = PFCourse.getWorldProgress(w.id);
      const isCurrent = unlocked && progress.pct < 100;
      const bossReady = PFCourse.isBossUnlocked(w.id);
      const bossDone = PFStorage.getState().progress.bossesDefeated.includes(w.id);
      const examReady = PFCourse.isExamUnlocked(w.id);
      const examDone = PFStorage.getState().progress.examsPassed.includes(w.id);

      if (i > 0) pathEl.innerHTML += `<div class="forge-path-connector ${unlocked ? 'unlocked' : ''}"></div>`;

      const row = document.createElement('div');
      row.className = `world-node-row ${i % 2 === 0 ? 'align-left' : 'align-right'}`;
      row.innerHTML = `
        <a href="${unlocked ? `#/world/${w.id}` : '#'}" class="world-node ${unlocked ? '' : 'locked'} ${isCurrent ? 'current' : ''}" ${unlocked ? '' : 'aria-disabled="true"'}>
          <div class="world-hex ${unlocked ? 'anim-hex-pulse' : 'locked-hex'}" style="${unlocked ? `background:linear-gradient(135deg, ${w.color}, ${w.color}cc)` : ''}">
            <i data-lucide="${unlocked ? w.icon : 'lock'}"></i>
          </div>
          <div class="world-node-body">
            <div class="eyebrow">World ${w.order}</div>
            <h3>${esc(w.title)}</h3>
            <p>${esc(w.subtitle)}</p>
            <div class="world-node-meta">
              <div class="mastery-bar" style="flex:1">${Array.from({ length: w.lessons.length }, (_, li) => `<span class="${state_lesson_done(w, li) ? 'filled' : ''}"></span>`).join('')}</div>
              <span class="text-tertiary" style="font-size:.74rem;white-space:nowrap">${progress.completed}/${progress.total}</span>
            </div>
          </div>
        </a>`;
      pathEl.appendChild(row);

      if (unlocked) {
        const bossRow = document.createElement('div');
        bossRow.innerHTML = `<a href="${bossReady ? `#/boss/${w.id}` : '#'}" class="boss-node ${bossReady ? '' : 'locked'}" style="${bossReady ? '' : 'opacity:.5'}">
          <i data-lucide="${bossDone ? 'shield-check' : 'swords'}"></i>
          <div><div style="font-weight:600;font-size:.86rem">${bossDone ? 'Boss Defeated' : 'Boss Battle'}: ${esc(w.boss.title)}</div><div class="text-tertiary" style="font-size:.72rem">${bossReady ? (bossDone ? 'Replay anytime' : 'Ready to challenge') : 'Complete all lessons first'}</div></div>
        </a>`;
        pathEl.appendChild(bossRow.firstElementChild);

        const examRow = document.createElement('div');
        examRow.innerHTML = `<a href="${examReady ? `#/exam/${w.id}` : '#'}" class="exam-node ${examReady ? '' : 'locked'}" style="${examReady ? '' : 'opacity:.5'}">
          <i data-lucide="${examDone ? 'graduation-cap' : 'scroll-text'}"></i>
          <div><div style="font-weight:600;font-size:.86rem">${examDone ? 'Exam Passed' : 'Final Exam'}</div><div class="text-tertiary" style="font-size:.72rem">${examReady ? (examDone ? 'Certificate earned' : 'Ready to take') : 'Defeat the boss first'}</div></div>
        </a>`;
        pathEl.appendChild(examRow.firstElementChild);
      }
    });
    PFUI.icons();

    function state_lesson_done(world, lessonIdx) {
      const state = PFStorage.getState();
      return !!state.progress.completedLessons[world.lessons[lessonIdx].id];
    }
  }

  function renderWorld(worldId, container) {
    const world = PFCourse.getWorld(worldId);
    if (!world) { container.innerHTML = `<div class="empty-state"><i data-lucide="alert-triangle"></i><p>World not found.</p></div>`; PFUI.icons(); return; }
    const progress = PFCourse.getWorldProgress(worldId);
    const state = PFStorage.getState();

    container.innerHTML = `
      <a href="#/map" class="btn btn-ghost btn-sm mb-14"><i data-lucide="arrow-left"></i> Forge Path</a>
      <div class="world-hero">
        <div class="world-hex" style="background:linear-gradient(135deg, ${world.color}, ${world.color}cc)"><i data-lucide="${world.icon}"></i></div>
        <div>
          <div class="eyebrow">World ${world.order} · ${progress.pct}% Mastery</div>
          <h1>${esc(world.title)}</h1>
          <p class="text-secondary mt-8" style="max-width:60ch">${esc(world.description)}</p>
        </div>
      </div>
      <div class="progress-track mb-20"><div class="progress-fill molten" style="width:${progress.pct}%"></div></div>

      <div class="section-title"><h2>Lessons</h2><span class="badge badge-neutral">${progress.completed}/${progress.total} complete</span></div>
      <div class="lesson-node-grid mb-20" id="lessonGrid"></div>

      <div class="section-title"><h2>World Trials</h2></div>
      <div class="grid grid-2">
        <a href="${PFCourse.isBossUnlocked(worldId) ? `#/boss/${worldId}` : '#'}" class="card card-hover ${PFCourse.isBossUnlocked(worldId) ? '' : 'locked'}" style="display:flex;gap:14px;align-items:center;${PFCourse.isBossUnlocked(worldId) ? '' : 'opacity:.5'}">
          <div class="continue-card-icon" style="background:linear-gradient(135deg,#ff4757,#ff3d7f)"><i data-lucide="swords"></i></div>
          <div><h3 style="font-size:1rem">${esc(world.boss.title)}</h3><p class="text-tertiary" style="font-size:.78rem">${state.progress.bossesDefeated.includes(worldId) ? 'Defeated — replay anytime' : (PFCourse.isBossUnlocked(worldId) ? 'Ready to challenge' : 'Complete all lessons to unlock')}</p></div>
        </a>
        <a href="${PFCourse.isExamUnlocked(worldId) ? `#/exam/${worldId}` : '#'}" class="card card-hover ${PFCourse.isExamUnlocked(worldId) ? '' : 'locked'}" style="display:flex;gap:14px;align-items:center;${PFCourse.isExamUnlocked(worldId) ? '' : 'opacity:.5'}">
          <div class="continue-card-icon" style="background:linear-gradient(135deg,#ffb020,#ff6b35)"><i data-lucide="scroll-text"></i></div>
          <div><h3 style="font-size:1rem">Final Exam</h3><p class="text-tertiary" style="font-size:.78rem">${state.progress.examsPassed.includes(worldId) ? 'Passed — certificate earned' : (PFCourse.isExamUnlocked(worldId) ? 'Ready to take' : 'Defeat the boss to unlock')}</p></div>
        </a>
      </div>
    `;

    const grid = document.getElementById('lessonGrid');
    world.lessons.forEach((lesson, idx) => {
      const unlocked = PFCourse.isLessonUnlocked(lesson.id);
      const rec = state.progress.completedLessons[lesson.id];
      const stageTypes = lesson.stages.map((s) => s.type);
      const isFav = state.favorites.includes(lesson.id);
      const el = document.createElement('a');
      el.href = unlocked ? `#/lesson/${lesson.id}` : '#';
      el.className = `lesson-node ${unlocked ? '' : 'locked'} ${rec ? 'completed' : ''}`;
      el.innerHTML = `
        <div class="lesson-node-top">
          <span class="lesson-type-icon"><i data-lucide="${unlocked ? PFCourse.lessonTypeIcon(stageTypes) : 'lock'}"></i></span>
          <button class="icon-btn btn-sm fav-btn" data-lesson="${lesson.id}" aria-label="Favorite" style="${isFav ? 'color:var(--danger)' : ''}"><i data-lucide="heart"></i></button>
        </div>
        <div>
          <div style="font-weight:700;font-size:.92rem">${esc(lesson.title)}</div>
          <div class="text-tertiary" style="font-size:.76rem;margin-top:2px">${esc(lesson.subtitle || '')}</div>
        </div>
        <div class="flex items-center justify-between">
          ${rec ? `<span class="stars">${[1, 2, 3].map((n) => `<i data-lucide="star" class="${n <= rec.stars ? 'star-on' : ''}"></i>`).join('')}</span>` : `<span class="text-tertiary" style="font-size:.72rem">${lesson.estMinutes} min</span>`}
          <span class="badge badge-neutral">${'★'.repeat(lesson.difficulty)}</span>
        </div>
      `;
      grid.appendChild(el);
    });
    PFUI.icons();

    grid.querySelectorAll('.fav-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        const lessonId = btn.getAttribute('data-lesson');
        PFStorage.update((s) => {
          const i = s.favorites.indexOf(lessonId);
          if (i === -1) { s.favorites.push(lessonId); }
          else { s.favorites.splice(i, 1); }
        });
        renderWorld(worldId, container);
      });
    });
  }

  function renderCertificate(worldId, container) {
    const world = PFCourse.getWorld(worldId);
    const state = PFStorage.getState();
    const earned = state.progress.certificates.includes(worldId);
    if (!earned) {
      container.innerHTML = `<div class="empty-state"><i data-lucide="lock"></i><p>Pass the ${esc(world.title)} final exam to earn this certificate.</p><a href="#/world/${worldId}" class="btn btn-primary mt-14">Go to World</a></div>`;
      PFUI.icons();
      return;
    }
    const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    container.innerHTML = `
      <a href="#/profile" class="btn btn-ghost btn-sm mb-14"><i data-lucide="arrow-left"></i> Profile</a>
      <div class="certificate-frame">
        <div class="certificate-seal"><i data-lucide="award"></i></div>
        <div class="eyebrow">Certificate of Mastery</div>
        <div class="certificate-name">${esc(state.profile.username)}</div>
        <p class="text-secondary">has successfully demonstrated mastery of</p>
        <h2 class="gradient-text" style="margin:6px 0">${esc(world.title)}</h2>
        <p class="certificate-meta">Issued ${date} · PyForge · Locally generated, no verification server required</p>
      </div>
      <div class="flex gap-10 justify-between mt-20">
        <button class="btn btn-secondary btn-block" id="printBtn"><i data-lucide="printer"></i> Print / Save as PDF</button>
        <a href="#/map" class="btn btn-primary btn-block">Continue Learning <i data-lucide="arrow-right"></i></a>
      </div>
    `;
    PFUI.icons();
    document.getElementById('printBtn').addEventListener('click', () => global.print());
  }

  global.PFPages = global.PFPages || {};
  Object.assign(global.PFPages, { renderHome, renderMap, renderWorld, renderCertificate, ringSvg, timeAgo });
})(window);
