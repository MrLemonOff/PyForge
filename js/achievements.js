(function (global) {
  'use strict';

  const WORLD_TITLES = {
    w1: 'Basics', w2: 'Variables', w3: 'Numbers', w4: 'Strings', w5: 'Conditions',
    w6: 'Loops', w7: 'Functions', w8: 'Collections', w9: 'Modules', w10: 'Files',
    w11: 'Errors', w12: 'OOP', w13: 'Advanced Python', w14: 'Real Projects', w15: 'Final Challenges'
  };

  function worldMedallion(worldId) {
    const title = WORLD_TITLES[worldId];
    return {
      id: `world_${worldId}_forged`,
      title: `${title}, Forged`,
      desc: `Reach full mastery in the ${title} world.`,
      icon: 'hexagon',
      check: (s) => (s.progress.worldMastery[worldId] || 0) >= 100
    };
  }

  const DEFS = [
    { id: 'first_spark', title: 'First Spark', desc: 'Complete your very first lesson.', icon: 'sparkles',
      check: (s) => s.stats.totalLessonsCompleted >= 1 },
    { id: 'forge_novice', title: 'Forge Novice', desc: 'Complete 10 lessons.', icon: 'flame',
      check: (s) => s.stats.totalLessonsCompleted >= 10 },
    { id: 'forge_adept', title: 'Forge Adept', desc: 'Complete 25 lessons.', icon: 'flame',
      check: (s) => s.stats.totalLessonsCompleted >= 25 },
    { id: 'forge_master', title: 'Forge Master', desc: 'Complete 50 lessons.', icon: 'flame',
      check: (s) => s.stats.totalLessonsCompleted >= 50 },
    { id: 'century_coder', title: 'Century Coder', desc: 'Complete 100 lessons.', icon: 'trophy',
      check: (s) => s.stats.totalLessonsCompleted >= 100 },

    { id: 'flame_3', title: 'Kindling', desc: 'Reach a 3-day flame streak.', icon: 'flame',
      check: (s) => s.progress.streak.longestStreak >= 3 },
    { id: 'flame_7', title: 'Steady Burn', desc: 'Reach a 7-day flame streak.', icon: 'flame',
      check: (s) => s.progress.streak.longestStreak >= 7 },
    { id: 'flame_30', title: 'Eternal Flame', desc: 'Reach a 30-day flame streak.', icon: 'flame',
      check: (s) => s.progress.streak.longestStreak >= 30 },
    { id: 'flame_100', title: 'Undying Forge', desc: 'Reach a 100-day flame streak.', icon: 'flame',
      check: (s) => s.progress.streak.longestStreak >= 100 },

    { id: 'perfectionist', title: 'Perfectionist', desc: 'Earn 3 stars on 10 different lessons.', icon: 'star',
      check: (s) => Object.values(s.progress.completedLessons).filter((l) => l.stars === 3).length >= 10 },
    { id: 'flawless_25', title: 'Flawless Form', desc: 'Earn 3 stars on 25 different lessons.', icon: 'star',
      check: (s) => Object.values(s.progress.completedLessons).filter((l) => l.stars === 3).length >= 25 },
    { id: 'hint_free_20', title: 'No Hand-Holding', desc: 'Complete 20 lessons with zero hints used.', icon: 'brain',
      check: (s) => s.progress.perfectLessons >= 20 },

    { id: 'boss_slayer', title: 'Boss Slayer', desc: 'Defeat your first boss battle.', icon: 'swords',
      check: (s) => s.progress.bossesDefeated.length >= 1 },
    { id: 'boss_slayer_5', title: 'Boss Veteran', desc: 'Defeat 5 boss battles.', icon: 'swords',
      check: (s) => s.progress.bossesDefeated.length >= 5 },
    { id: 'boss_slayer_all', title: 'Boss Vanquisher', desc: 'Defeat every boss battle.', icon: 'swords',
      check: (s) => s.progress.bossesDefeated.length >= 15 },

    { id: 'examiner', title: 'Examiner', desc: 'Pass your first world final exam.', icon: 'scroll-text',
      check: (s) => s.progress.examsPassed.length >= 1 },
    { id: 'scholar', title: 'Grand Scholar', desc: 'Pass every world final exam.', icon: 'graduation-cap',
      check: (s) => s.progress.examsPassed.length >= 15 },

    { id: 'bug_hunter', title: 'Bug Hunter', desc: 'Fix 25 bugs across debugging exercises.', icon: 'bug',
      check: (s) => s.stats.mistakesFixed >= 25 },
    { id: 'debugger_pro', title: 'Debugger Pro', desc: 'Fix 100 bugs across debugging exercises.', icon: 'bug-off',
      check: (s) => s.stats.mistakesFixed >= 100 },

    { id: 'daily_devotee', title: 'Daily Devotee', desc: 'Complete 7 daily challenges.', icon: 'calendar-check',
      check: (s) => s.stats.challengeSuccess >= 7 },
    { id: 'daily_fanatic', title: 'Daily Fanatic', desc: 'Complete 30 daily challenges.', icon: 'calendar-check',
      check: (s) => s.stats.challengeSuccess >= 30 },

    { id: 'explorer', title: 'Path Explorer', desc: 'Unlock 5 worlds on the Forge Path.', icon: 'compass',
      check: (s) => s.progress.unlockedWorlds.length >= 5 },
    { id: 'pathfinder', title: 'Pathfinder', desc: 'Unlock every world on the Forge Path.', icon: 'map',
      check: (s) => s.progress.unlockedWorlds.length >= 15 },

    { id: 'certified', title: 'Certified', desc: 'Earn your first mastery certificate.', icon: 'award',
      check: (s) => s.progress.certificates.length >= 1 },
    { id: 'polymath', title: 'Polymath', desc: 'Earn every mastery certificate.', icon: 'award',
      check: (s) => s.progress.certificates.length >= 15 },

    { id: 'note_taker', title: 'Note Taker', desc: 'Write notes on 5 different lessons.', icon: 'notebook-pen',
      check: (s) => Object.keys(s.notes || {}).filter((k) => (s.notes[k] || '').trim().length > 0).length >= 5 },
    { id: 'collector', title: 'Collector', desc: 'Bookmark 10 lessons for later.', icon: 'bookmark',
      check: (s) => (s.bookmarks || []).length >= 10 },
    { id: 'curator', title: 'Curator', desc: 'Favorite 10 lessons.', icon: 'heart',
      check: (s) => (s.favorites || []).length >= 10 },

    { id: 'level_10', title: 'Rising Journeyman', desc: 'Reach level 10.', icon: 'trending-up',
      check: (s) => global.PFProgress.levelFromXP(s.progress.xp).level >= 10 },
    { id: 'level_25', title: 'Skilled Artisan', desc: 'Reach level 25.', icon: 'trending-up',
      check: (s) => global.PFProgress.levelFromXP(s.progress.xp).level >= 25 },
    { id: 'level_50', title: 'Master Engineer', desc: 'Reach level 50.', icon: 'trending-up',
      check: (s) => global.PFProgress.levelFromXP(s.progress.xp).level >= 50 },
    { id: 'level_100', title: 'Grandmaster', desc: 'Reach level 100.', icon: 'crown',
      check: (s) => global.PFProgress.levelFromXP(s.progress.xp).level >= 100 },

    ...Object.keys(WORLD_TITLES).map(worldMedallion)
  ];

  function evaluate(state) {
    const unlockedNow = [];
    state.achievements = state.achievements || { unlocked: {} };
    DEFS.forEach((def) => {
      if (state.achievements.unlocked[def.id]) return;
      let pass = false;
      try { pass = !!def.check(state); } catch (e) { pass = false; }
      if (pass) {
        state.achievements.unlocked[def.id] = Date.now();
        unlockedNow.push(def);
      }
    });
    if (unlockedNow.length) {
      PFStorage.update((s) => { s.achievements.unlocked = state.achievements.unlocked; });
    }
    return unlockedNow;
  }

  function all() { return DEFS; }
  function get(id) { return DEFS.find((d) => d.id === id); }

  global.PFAchievements = { all, get, evaluate, DEFS };
})(window);
