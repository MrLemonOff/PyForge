(function (global) {
  'use strict';

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function icons() {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  let audioCtx = null;
  function playTone(freq, durationMs, type) {
    const state = PFStorage.getState();
    if (!state.settings.sound) return;
    try {
      audioCtx = audioCtx || new (global.AudioContext || global.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + durationMs / 1000);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + durationMs / 1000);
    } catch (e) {}
  }
  function sfx(name) {
    const map = {
      correct: () => { playTone(880, 120); setTimeout(() => playTone(1180, 140), 90); },
      incorrect: () => playTone(160, 220, 'sawtooth'),
      xp: () => playTone(1046, 90),
      levelup: () => { playTone(660, 100); setTimeout(() => playTone(880, 100), 100); setTimeout(() => playTone(1320, 220), 200); },
      achievement: () => { playTone(523, 90); setTimeout(() => playTone(659, 90), 90); setTimeout(() => playTone(784, 90), 180); setTimeout(() => playTone(1046, 260), 270); },
      click: () => playTone(400, 40)
    };
    if (map[name]) map[name]();
  }

  const ICONS_BY_TYPE = { success: 'check-circle-2', warning: 'alert-triangle', danger: 'x-circle', info: 'info' };

  function toast(opts) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    const type = opts.type || 'info';
    el.className = `toast ${type}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <i data-lucide="${opts.icon || ICONS_BY_TYPE[type] || 'bell'}"></i>
      <div>
        <div class="toast-title">${escapeHtml(opts.title || '')}</div>
        ${opts.body ? `<div class="toast-body">${escapeHtml(opts.body)}</div>` : ''}
      </div>
      <button class="toast-close" aria-label="Dismiss"><i data-lucide="x"></i></button>
    `;
    stack.appendChild(el);
    icons();
    const remove = () => {
      el.style.animation = 'toast-out 180ms ease-in forwards';
      setTimeout(() => el.remove(), 180);
    };
    el.querySelector('.toast-close').addEventListener('click', remove);
    setTimeout(remove, opts.duration || 4200);
    if (type === 'success') sfx('correct'); else if (type === 'danger') sfx('incorrect');
  }

  let lastFocused = null;
  function openModal({ title, bodyHTML, wide, actionsHTML, onOpen, closeOnBackdrop }) {
    const root = document.getElementById('modal-root');
    lastFocused = document.activeElement;
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal-panel glass-panel ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${escapeHtml(title || 'Dialog')}">
        <div class="modal-header">
          <h3>${escapeHtml(title || '')}</h3>
          <button class="icon-btn" data-close-modal aria-label="Close dialog"><i data-lucide="x"></i></button>
        </div>
        <div class="modal-body">${bodyHTML || ''}</div>
        ${actionsHTML ? `<div class="modal-actions flex gap-10 mt-20" style="justify-content:flex-end">${actionsHTML}</div>` : ''}
      </div>
    `;
    root.appendChild(backdrop);
    icons();

    function close() {
      backdrop.remove();
      if (lastFocused && lastFocused.focus) lastFocused.focus();
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') trapFocus(e, backdrop.querySelector('.modal-panel'));
    }
    backdrop.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', close));
    if (closeOnBackdrop !== false) {
      backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
    }
    document.addEventListener('keydown', onKey);
    const panel = backdrop.querySelector('.modal-panel');
    const focusable = panel.querySelector('button, [href], input, select, textarea, [tabindex]');
    if (focusable) focusable.focus();
    if (onOpen) onOpen(backdrop, close);
    return close;
  }

  function trapFocus(e, panel) {
    const focusables = panel.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusables.length) return;
    const first = focusables[0], lastEl = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  }

  function confirmModal({ title, body, confirmText, danger }) {
    return new Promise((resolve) => {
      const close = openModal({
        title, bodyHTML: `<p class="text-secondary">${escapeHtml(body || '')}</p>`,
        actionsHTML: `
          <button class="btn btn-secondary" data-cancel>Cancel</button>
          <button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-confirm>${escapeHtml(confirmText || 'Confirm')}</button>
        `,
        onOpen: (backdrop, closeFn) => {
          backdrop.querySelector('[data-cancel]').addEventListener('click', () => { closeFn(); resolve(false); });
          backdrop.querySelector('[data-confirm]').addEventListener('click', () => { closeFn(); resolve(true); });
        }
      });
    });
  }

  function confetti(opts) {
    opts = opts || {};
    const state = PFStorage.getState();
    if (!state.settings.animations) return;
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = innerWidth; canvas.height = innerHeight;
    const colors = ['#ff6b35', '#ff3d7f', '#35d0ff', '#6c5ce7', '#2ecc8f', '#ffb020'];
    const count = opts.count || 140;
    const originX = opts.x !== undefined ? opts.x : canvas.width / 2;
    const particles = Array.from({ length: count }, () => ({
      x: originX + (Math.random() - 0.5) * 200,
      y: opts.y !== undefined ? opts.y : -20,
      vx: (Math.random() - 0.5) * 8,
      vy: Math.random() * -6 - 4,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vr: (Math.random() - 0.5) * 12,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      gravity: 0.25 + Math.random() * 0.15,
      life: 0
    }));
    let frame = 0;
    const maxFrames = 130;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.vy += p.gravity * 0.12;
        p.x += p.vx; p.y += p.vy; p.rotation += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      if (frame < maxFrames) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    tick();
  }

  function floatReward(text, opts) {
    opts = opts || {};
    const layer = document.getElementById('xp-fx-layer');
    if (!layer) return;
    const el = document.createElement('div');
    el.className = 'xp-float';
    el.textContent = text;
    el.style.left = (opts.x !== undefined ? opts.x : innerWidth / 2) + 'px';
    el.style.top = (opts.y !== undefined ? opts.y : innerHeight / 2) + 'px';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  function showAchievementUnlock(def) {
    sfx('achievement');
    confetti({});
    toast({ type: 'success', icon: def.icon || 'award', title: 'Medallion Unlocked!', body: def.title, duration: 5200 });
  }

  function initTooltips(root) {
    (root || document).querySelectorAll('[data-tip]').forEach((el) => {
      el.setAttribute('title', el.getAttribute('data-tip'));
    });
  }

  global.PFUI = {
    escapeHtml, icons, sfx,
    toast, openModal, confirmModal,
    confetti, floatReward, showAchievementUnlock, initTooltips
  };
})(window);
