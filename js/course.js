(function (global) {
  'use strict';

  function allWorlds() {
    return (global.__PF_WORLDS__ || []).slice().sort((a, b) => a.order - b.order);
  }

  function getWorld(worldId) {
    return (global.__PF_WORLDS__ || []).find((w) => w.id === worldId) || null;
  }

  function getNextWorld(worldId) {
    const worlds = allWorlds();
    const idx = worlds.findIndex((w) => w.id === worldId);
    if (idx === -1 || idx === worlds.length - 1) return null;
    return worlds[idx + 1];
  }

  function getPrevWorld(worldId) {
    const worlds = allWorlds();
    const idx = worlds.findIndex((w) => w.id === worldId);
    if (idx <= 0) return null;
    return worlds[idx - 1];
  }

  function getLesson(lessonId) {
    for (const w of allWorlds()) {
      const l = w.lessons.find((x) => x.id === lessonId);
      if (l) return l;
    }
    return null;
  }

  function getLessonWorld(lessonId) {
    for (const w of allWorlds()) {
      if (w.lessons.some((x) => x.id === lessonId)) return w;
    }
    return null;
  }

  function getBoss(worldId) {
    const w = getWorld(worldId);
    return w ? w.boss : null;
  }

  function getExam(worldId) {
    const w = getWorld(worldId);
    return w ? w.exam : null;
  }

  function isWorldUnlocked(worldId) {
    const state = PFStorage.getState();
    return state.progress.unlockedWorlds.includes(worldId);
  }

  function isLessonUnlocked(lessonId) {
    const world = getLessonWorld(lessonId);
    if (!world) return false;
    if (!isWorldUnlocked(world.id)) return false;
    const idx = world.lessons.findIndex((l) => l.id === lessonId);
    if (idx <= 0) return true;
    const state = PFStorage.getState();
    const prevLesson = world.lessons[idx - 1];
    return !!state.progress.completedLessons[prevLesson.id];
  }

  function isBossUnlocked(worldId) {
    const world = getWorld(worldId);
    if (!world || !isWorldUnlocked(worldId)) return false;
    const state = PFStorage.getState();
    return world.lessons.every((l) => state.progress.completedLessons[l.id]);
  }

  function isExamUnlocked(worldId) {
    const state = PFStorage.getState();
    return isBossUnlocked(worldId) && state.progress.bossesDefeated.includes(worldId);
  }

  function getWorldProgress(worldId) {
    const world = getWorld(worldId);
    if (!world) return { completed: 0, total: 0, pct: 0 };
    const state = PFStorage.getState();
    const completed = world.lessons.filter((l) => state.progress.completedLessons[l.id]).length;
    return { completed, total: world.lessons.length, pct: Math.round((completed / world.lessons.length) * 100) };
  }

  function overallCompletionPct() {
    const worlds = allWorlds();
    let totalLessons = 0, doneLessons = 0;
    const state = PFStorage.getState();
    worlds.forEach((w) => {
      totalLessons += w.lessons.length;
      doneLessons += w.lessons.filter((l) => state.progress.completedLessons[l.id]).length;
    });
    return totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;
  }

  function findNextIncompleteLesson() {
    for (const w of allWorlds()) {
      if (!isWorldUnlocked(w.id)) continue;
      for (const l of w.lessons) {
        const state = PFStorage.getState();
        if (!state.progress.completedLessons[l.id]) return l;
      }
    }
    return null;
  }

  function lessonTypeIcon(stageTypes) {
    if (stageTypes.includes('project')) return 'rocket';
    if (stageTypes.includes('write_code')) return 'code-2';
    if (stageTypes.includes('fix_code')) return 'bug';
    if (stageTypes.includes('match')) return 'shuffle';
    if (stageTypes.includes('reorder') || stageTypes.includes('code_puzzle')) return 'move-vertical';
    if (stageTypes.includes('fill_blank')) return 'text-cursor-input';
    return 'sparkles';
  }

  function searchContent(query) {
    query = (query || '').trim().toLowerCase();
    if (!query) return [];
    const results = [];
    allWorlds().forEach((w) => {
      w.lessons.forEach((l) => {
        if (l.title.toLowerCase().includes(query) || (l.subtitle || '').toLowerCase().includes(query)) {
          results.push({ type: 'Lesson', icon: 'book-open', label: l.title, sub: w.title, route: `#/lesson/${l.id}` });
        }
      });
      if (w.title.toLowerCase().includes(query)) {
        results.push({ type: 'World', icon: w.icon, label: w.title, sub: w.subtitle, route: `#/world/${w.id}` });
      }
    });
    if (global.__PF_CHEATSHEETS__) {
      global.__PF_CHEATSHEETS__.forEach((cs) => {
        if (cs.title.toLowerCase().includes(query)) {
          results.push({ type: 'Cheat Sheet', icon: 'file-text', label: cs.title, sub: 'Library', route: `#/library/cheatsheets` });
        }
      });
    }
    return results.slice(0, 24);
  }

  global.PFCourse = {
    allWorlds, getWorld, getNextWorld, getPrevWorld,
    getLesson, getLessonWorld, getBoss, getExam,
    isWorldUnlocked, isLessonUnlocked, isBossUnlocked, isExamUnlocked,
    getWorldProgress, overallCompletionPct, findNextIncompleteLesson,
    lessonTypeIcon, searchContent
  };
})(window);
