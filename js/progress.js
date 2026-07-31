(function (global) {
  'use strict';

  const RANKS = [
    { min: 1, max: 10, name: 'Apprentice', icon: 'flame' },
    { min: 11, max: 25, name: 'Journeyman', icon: 'hammer' },
    { min: 26, max: 45, name: 'Artisan', icon: 'wand-2' },
    { min: 46, max: 70, name: 'Engineer', icon: 'cog' },
    { min: 71, max: 100, name: 'Architect', icon: 'landmark' },
    { min: 101, max: Infinity, name: 'Grandmaster', icon: 'crown' }
  ];

  function xpRequiredForLevel(level) {
    return Math.round(55 * Math.pow(level, 1.28)) + 45;
  }

  function levelFromXP(xp) {
    let level = 1, remaining = Math.max(0, xp | 0);
    while (level < 500) {
      const need = xpRequiredForLevel(level);
      if (remaining < need) break;
      remaining -= need;
      level++;
    }
    const need = xpRequiredForLevel(level);
    const rank = RANKS.find((r) => level >= r.min && level <= r.max) || RANKS[RANKS.length - 1];
    return { level, xpIntoLevel: remaining, xpForNextLevel: need, pct: Math.round((remaining / need) * 100), rank };
  }

  function addXP(amount, reason) {
    const state = PFStorage.getState();
    const before = levelFromXP(state.progress.xp);
    let leveledUp = false, newLevel = before.level;
    PFStorage.update((s) => {
      s.progress.xp = Math.max(0, s.progress.xp + amount);
      const after = levelFromXP(s.progress.xp);
      if (after.level > before.level) { leveledUp = true; newLevel = after.level; }
      const today = PFStorage.todayKey();
      const histEntry = s.stats.xpHistory.find((h) => h.date === today);
      if (histEntry) histEntry.xp += amount; else s.stats.xpHistory.push({ date: today, xp: amount });
      if (s.stats.xpHistory.length > 120) s.stats.xpHistory.shift();
    });
    if (leveledUp) {
      checkAchievements();
    }
    return { leveledUp, newLevel };
  }

  function daysBetween(a, b) {
    const MS = 86400000;
    const da = new Date(a + 'T00:00:00');
    const db = new Date(b + 'T00:00:00');
    return Math.round((db - da) / MS);
  }

  function touchStreak() {
    const today = PFStorage.todayKey();
    let result = { changed: false, streak: 0, usedFreeze: false, broke: false };
    PFStorage.update((s) => {
      const st = s.progress.streak;
      if (st.lastActiveDate === today) { result.streak = st.count; return; }
      if (!st.lastActiveDate) {
        st.count = 1;
      } else {
        const gap = daysBetween(st.lastActiveDate, today);
        if (gap === 1) {
          st.count += 1;
        } else if (gap > 1) {
          if (st.freezesAvailable > 0 && gap === 2) {
            st.freezesAvailable -= 1;
            st.count += 1;
            result.usedFreeze = true;
          } else {
            result.broke = st.count > 0;
            st.count = 1;
          }
        }
      }
      st.lastActiveDate = today;
      st.longestStreak = Math.max(st.longestStreak, st.count);
      result.changed = true;
      result.streak = st.count;
    });
    if (result.changed) {
      checkAchievements();
    }
    return result;
  }

  function recomputeWorldMastery(worldId) {
    if (!global.PFCourse) return 0;
    const world = PFCourse.getWorld(worldId);
    if (!world) return 0;
    const state = PFStorage.getState();
    const lessons = world.lessons;
    if (lessons.length === 0) return 0;
    let scoreSum = 0;
    lessons.forEach((lesson) => {
      const rec = state.progress.completedLessons[lesson.id];
      if (rec) scoreSum += (rec.stars / 3);
    });
    let bossBonus = state.progress.bossesDefeated.includes(worldId) ? 1 : 0;
    let examBonus = state.progress.examsPassed.includes(worldId) ? 1 : 0;
    const totalUnits = lessons.length + 2;
    const pct = Math.round(((scoreSum + bossBonus + examBonus) / totalUnits) * 100);
    PFStorage.update((s) => { s.progress.worldMastery[worldId] = pct; });
    return pct;
  }

  function maybeUnlockNextWorld(worldId) {
    if (!global.PFCourse) return;
    const mastery = recomputeWorldMastery(worldId);
    const state = PFStorage.getState();
    const allLessonsDone = PFCourse.getWorld(worldId).lessons.every((lesson) => state.progress.completedLessons[lesson.id]);
    if (allLessonsDone) {
      const next = PFCourse.getNextWorld(worldId);
      if (next && !state.progress.unlockedWorlds.includes(next.id)) {
        PFStorage.update((s) => { s.progress.unlockedWorlds.push(next.id); });
        if (global.PFUI) PFUI.toast({ type: 'success', title: 'New World Unlocked!', body: next.title, icon: 'hexagon' });
        checkAchievements();
      }
    }
    return mastery;
  }

  function recordLessonComplete(lessonId, result) {
    const state = PFStorage.getState();
    const isFirstTime = !state.progress.completedLessons[lessonId];
    PFStorage.update((s) => {
      const prev = s.progress.completedLessons[lessonId];
      s.progress.completedLessons[lessonId] = {
        stars: Math.max(result.stars, prev ? prev.stars : 0),
        accuracy: result.accuracy,
        completedAt: Date.now(),
        bestTimeMs: prev ? Math.min(prev.bestTimeMs, result.timeMs) : result.timeMs,
        attempts: (prev ? prev.attempts : 0) + 1
      };
      s.progress.lastLessonId = lessonId;
      s.progress.hintsUsedTotal += (result.hintsUsed || 0);
      if (result.stars === 3 && result.hintsUsed === 0) s.progress.perfectLessons += 1;
      s.stats.totalLessonsCompleted += (isFirstTime ? 1 : 0);
      s.stats.codingTimeMs += (result.timeMs || 0);
      s.stats.mistakesFixed += (result.mistakes || 0);
      s.stats.scoreHistory.push({ date: PFStorage.todayKey(), accuracy: result.accuracy });
      if (s.stats.scoreHistory.length > 200) s.stats.scoreHistory.shift();
      const today = PFStorage.todayKey();
      s.stats.activityByDate[today] = (s.stats.activityByDate[today] || 0) + Math.round((result.timeMs || 0) / 60000);
    });

    touchStreak();
    addXP(result.xp || 0, 'lesson_complete:' + lessonId);
    if (global.PFCourse) {
      const lesson = PFCourse.getLesson(lessonId);
      if (lesson) maybeUnlockNextWorld(lesson.worldId);
    }
    updateDailyQuestProgress('complete_lesson', 1);
    if (result.stars === 3) updateDailyQuestProgress('perfect_lesson', 1);
    checkAchievements();
  }

  function recordBossDefeat(worldId) {
    PFStorage.update((s) => { if (!s.progress.bossesDefeated.includes(worldId)) s.progress.bossesDefeated.push(worldId); });
    maybeUnlockNextWorld(worldId);
    checkAchievements();
  }

  function recordExamPass(worldId) {
    PFStorage.update((s) => { if (!s.progress.examsPassed.includes(worldId)) s.progress.examsPassed.push(worldId); });
    maybeUnlockNextWorld(worldId);
    checkAchievements();
  }

  function recordCertificate(worldId) {
    PFStorage.update((s) => { if (!s.progress.certificates.includes(worldId)) s.progress.certificates.push(worldId); });
    checkAchievements();
  }

  function seededRandom(seedStr) {
    let h = 0;
    for (let i = 0; i < seedStr.length; i++) { h = (h << 5) - h + seedStr.charCodeAt(i); h |= 0; }
    return function () { h = (h * 1103515245 + 12345) & 0x7fffffff; return (h % 10000) / 10000; };
  }

  const QUEST_POOL = [
    { id: 'complete_lesson', label: 'Complete 3 lessons', target: 3, rewardXp: 30 },
    { id: 'perfect_lesson', label: 'Earn 1 perfect (3-star) lesson', target: 1, rewardXp: 25 },
    { id: 'run_code', label: 'Run code 5 times in the editor', target: 5, rewardXp: 20 },
    { id: 'no_hint_lesson', label: 'Finish a lesson without a hint', target: 1, rewardXp: 20 },
    { id: 'quiz_correct', label: 'Answer 8 practice questions correctly', target: 8, rewardXp: 25 }
  ];

  function getDailyQuests() {
    const state = PFStorage.getState();
    const today = PFStorage.todayKey();
    if (state.progress.dailyQuests && state.progress.dailyQuests.date === today) {
      return state.progress.dailyQuests;
    }
    const rnd = seededRandom(today + '-quests');
    const shuffled = [...QUEST_POOL].sort(() => rnd() - 0.5);
    const quests = shuffled.slice(0, 3).map((q) => ({ ...q, progress: 0, done: false }));
    const record = { date: today, quests };
    PFStorage.update((s) => { s.progress.dailyQuests = record; });
    return record;
  }

  function updateDailyQuestProgress(questId, amount) {
    const record = getDailyQuests();
    let justCompleted = null;
    PFStorage.update((s) => {
      const q = s.progress.dailyQuests.quests.find((x) => x.id === questId);
      if (!q || q.done) return;
      q.progress = Math.min(q.target, q.progress + amount);
      if (q.progress >= q.target) { q.done = true; justCompleted = q; }
    });
    if (justCompleted) {
      addXP(justCompleted.rewardXp, 'daily_quest:' + questId);
      if (global.PFUI) PFUI.toast({ type: 'success', title: 'Quest Complete!', body: justCompleted.label, icon: 'target' });
      checkAllDailyQuestsBonus();
    }
    return record;
  }

  function checkAllDailyQuestsBonus() {
    const record = getDailyQuests();
    if (record.quests.every((q) => q.done) && !record.bonusGiven) {
      PFStorage.update((s) => { s.progress.dailyQuests.bonusGiven = true; });
      addXP(40, 'daily_quests_bonus');
      if (global.PFUI) PFUI.toast({ type: 'success', title: 'Daily Goal Smashed!', body: '+40 XP bonus for finishing every quest today', icon: 'sparkles' });
    }
  }

  function getDailyChallenge() {
    const state = PFStorage.getState();
    const today = PFStorage.todayKey();
    if (state.progress.dailyChallenge && state.progress.dailyChallenge.date === today) {
      return state.progress.dailyChallenge;
    }
    let question = null;
    if (global.PFQuizBank && PFQuizBank.length) {
      const rnd = seededRandom(today + '-challenge');
      question = PFQuizBank[Math.floor(rnd() * PFQuizBank.length)];
    }
    const record = { date: today, questionId: question ? question.id : null, completed: false, correct: null };
    PFStorage.update((s) => { s.progress.dailyChallenge = record; });
    return record;
  }

  function completeDailyChallenge(wasCorrect) {
    PFStorage.update((s) => {
      s.progress.dailyChallenge.completed = true;
      s.progress.dailyChallenge.correct = wasCorrect;
      s.stats.challengeTotal += 1;
      if (wasCorrect) s.stats.challengeSuccess += 1;
    });
    if (wasCorrect) {
      addXP(35, 'daily_challenge');
    }
    touchStreak();
    checkAchievements();
  }

  function repairProgress() {
    if (!global.PFCourse) return;
    const worlds = PFCourse.allWorlds();
    const state = PFStorage.getState();
    let changed = false;
    for (let i = 0; i < worlds.length - 1; i++) {
      const world = worlds[i];
      const next = worlds[i + 1];
      if (!state.progress.unlockedWorlds.includes(world.id)) break;
      const allLessonsDone = world.lessons.every((lesson) => state.progress.completedLessons[lesson.id]);
      if (allLessonsDone && !state.progress.unlockedWorlds.includes(next.id)) {
        state.progress.unlockedWorlds.push(next.id);
        changed = true;
      }
    }
    if (changed) {
      PFStorage.update((s) => { s.progress.unlockedWorlds = state.progress.unlockedWorlds; });
    }
    return changed;
  }

  function checkAchievements() {
    if (global.PFAchievements) {
      const unlocked = PFAchievements.evaluate(PFStorage.getState());
      unlocked.forEach((a) => {
        if (global.PFUI) PFUI.showAchievementUnlock(a);
      });
    }
  }

  global.PFProgress = {
    RANKS, levelFromXP, xpRequiredForLevel,
    addXP,
    touchStreak, recomputeWorldMastery, maybeUnlockNextWorld, repairProgress,
    recordLessonComplete, recordBossDefeat, recordExamPass, recordCertificate,
    getDailyQuests, updateDailyQuestProgress, getDailyChallenge, completeDailyChallenge,
    checkAchievements
  };
})(window);
