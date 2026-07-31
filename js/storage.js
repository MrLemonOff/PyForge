(function (global) {
  'use strict';

  const STORAGE_KEY = 'pyforge_state_v1';
  const SCHEMA_VERSION = 1;

  function defaultState() {
    return {
      version: SCHEMA_VERSION,
      profile: {
        username: 'Coder',
        avatarEmoji: '🦊',
        createdAt: Date.now(),
        favoriteTopics: [],
        onboarded: false
      },
      progress: {
        xp: 0,
        streak: { count: 0, lastActiveDate: null, longestStreak: 0, freezesAvailable: 1 },
        completedLessons: {},
        worldMastery: {},
        unlockedWorlds: ['w1'],
        bossesDefeated: [],
        examsPassed: [],
        certificates: [],
        currentLessonId: null,
        lastLessonId: null,
        dailyQuests: null,
        dailyChallenge: null,
        weeklyChallenge: null,
        monthlyChallenge: null,
        hintsUsedTotal: 0,
        perfectLessons: 0
      },
      stats: {
        totalLessonsCompleted: 0,
        codingTimeMs: 0,
        mistakesFixed: 0,
        challengeSuccess: 0,
        challengeTotal: 0,
        xpHistory: [],
        activityByDate: {},
        scoreHistory: []
      },
      achievements: { unlocked: {} },
      settings: {
        theme: 'dark',
        accent: 'molten',
        animations: true,
        sound: true,
        fontSize: 'md',
        editorTheme: 'forge-dark'
      },
      favorites: [],
      bookmarks: [],
      notes: {},
      flashcardBox: {}
    };
  }

  function deepMerge(base, incoming) {
    if (typeof incoming !== 'object' || incoming === null || Array.isArray(incoming)) {
      return incoming === undefined ? base : incoming;
    }
    const out = Object.assign({}, base);
    Object.keys(incoming).forEach((k) => {
      if (typeof base[k] === 'object' && base[k] !== null && !Array.isArray(base[k])) {
        out[k] = deepMerge(base[k], incoming[k]);
      } else {
        out[k] = incoming[k];
      }
    });
    return out;
  }

  let state = null;
  const listeners = new Set();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        state = defaultState();
      } else {
        const parsed = JSON.parse(raw);
        state = deepMerge(defaultState(), parsed);
      }
    } catch (e) {
      console.warn('[PFStorage] failed to load state, resetting', e);
      state = defaultState();
    }
    return state;
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('[PFStorage] failed to persist state', e);
    }
    listeners.forEach((fn) => {
      try { fn(state); } catch (e) { console.error(e); }
    });
  }

  function getState() {
    if (!state) load();
    return state;
  }

  function update(mutator) {
    if (!state) load();
    mutator(state);
    persist();
    return state;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function todayKey(date) {
    const d = date ? new Date(date) : new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function exportProgress() {
    const data = JSON.stringify(getState(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pyforge-progress-${todayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    return true;
  }

  function importProgress(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = deepMerge(defaultState(), parsed);
          persist();
          resolve(state);
        } catch (e) {
          reject(e);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }

  function resetProgress() {
    const keepSettings = getState().settings;
    state = defaultState();
    state.settings = keepSettings;
    persist();
  }

  global.PFStorage = {
    load, getState, update, subscribe,
    exportProgress, importProgress, resetProgress,
    todayKey, STORAGE_KEY
  };
})(window);
