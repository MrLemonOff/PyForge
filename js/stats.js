(function (global) {
  'use strict';

  function last(n, endDate) {
    const out = [];
    const end = endDate ? new Date(endDate) : new Date();
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(end);
      d.setDate(d.getDate() - i);
      out.push(PFStorage.todayKey(d));
    }
    return out;
  }

  function weeklyActivity() {
    const state = PFStorage.getState();
    const days = last(7);
    return days.map((key) => {
      const d = new Date(key + 'T00:00:00');
      return { date: key, label: d.toLocaleDateString(undefined, { weekday: 'short' }), minutes: state.stats.activityByDate[key] || 0 };
    });
  }

  function monthlyActivity() {
    const state = PFStorage.getState();
    const days = last(30);
    return days.map((key) => {
      const d = new Date(key + 'T00:00:00');
      return { date: key, label: String(d.getDate()), minutes: state.stats.activityByDate[key] || 0 };
    });
  }

  function xpTrend(days) {
    const state = PFStorage.getState();
    const keys = last(days || 14);
    return keys.map((key) => {
      const entry = state.stats.xpHistory.find((h) => h.date === key);
      const d = new Date(key + 'T00:00:00');
      return { date: key, label: d.getDate() + '/' + (d.getMonth() + 1), xp: entry ? entry.xp : 0 };
    });
  }

  function accuracyTrend(n) {
    const state = PFStorage.getState();
    const rows = state.stats.scoreHistory.slice(-1 * (n || 20));
    return rows.map((r, i) => ({ label: String(i + 1), accuracy: r.accuracy }));
  }

  function summary() {
    const state = PFStorage.getState();
    const totalMinutes = Math.round(state.stats.codingTimeMs / 60000);
    const avgAccuracy = state.stats.scoreHistory.length
      ? Math.round(state.stats.scoreHistory.reduce((a, r) => a + r.accuracy, 0) / state.stats.scoreHistory.length)
      : 0;
    return {
      lessonsCompleted: state.stats.totalLessonsCompleted,
      hoursStudied: (totalMinutes / 60).toFixed(1),
      totalMinutes,
      xpEarned: state.progress.xp,
      mistakesFixed: state.stats.mistakesFixed,
      avgAccuracy,
      challengeSuccess: state.stats.challengeSuccess,
      challengeTotal: state.stats.challengeTotal,
      challengeRate: state.stats.challengeTotal ? Math.round((state.stats.challengeSuccess / state.stats.challengeTotal) * 100) : 0
    };
  }

  let uidCounter = 0;
  function uid(prefix) { uidCounter += 1; return `${prefix}${uidCounter}`; }

  function renderBarChart(points, opts) {
    opts = opts || {};
    const w = opts.width || 520, h = opts.height || 160, pad = 24;
    const max = Math.max(1, ...points.map((p) => p.value));
    const bw = (w - pad * 2) / points.length;
    const gradId = uid('barGrad');
    const bars = points.map((p, i) => {
      const bh = Math.max(2, ((h - pad * 1.6) * p.value) / max);
      const x = pad + i * bw + bw * 0.18;
      const y = h - pad - bh;
      const bwReal = bw * 0.64;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bwReal.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="url(#${gradId})">
        <title>${p.label}: ${p.value}</title>
      </rect>
      <text x="${(x + bwReal / 2).toFixed(1)}" y="${h - 6}" text-anchor="middle">${p.label}</text>`;
    }).join('');
    return `<svg class="bar-chart-svg" viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Bar chart">
      <defs><linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--ember-500)"/><stop offset="1" stop-color="var(--ember-600)"/>
      </linearGradient></defs>
      <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="var(--border)" stroke-width="1"/>
      ${bars}
    </svg>`;
  }

  function renderSparkline(points, opts) {
    opts = opts || {};
    const w = opts.width || 520, h = opts.height || 120, pad = 14;
    const values = points.map((p) => p.xp !== undefined ? p.xp : p.value);
    const max = Math.max(1, ...values);
    const stepX = (w - pad * 2) / Math.max(1, points.length - 1);
    const coords = values.map((v, i) => {
      const x = pad + i * stepX;
      const y = h - pad - ((h - pad * 2) * v) / max;
      return [x, y];
    });
    const linePath = coords.map((c, i) => (i === 0 ? 'M' : 'L') + c[0].toFixed(1) + ',' + c[1].toFixed(1)).join(' ');
    const areaPath = linePath + ` L${coords[coords.length - 1][0].toFixed(1)},${h - pad} L${coords[0][0].toFixed(1)},${h - pad} Z`;
    const gradId = uid('lineGrad'), areaId = uid('areaGrad');
    const dots = coords.map((c, i) => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="3" fill="var(--spark-500)"><title>${points[i].label}: ${values[i]}</title></circle>`).join('');
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Trend line chart">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="var(--spark-500)"/><stop offset="1" stop-color="var(--violet-500)"/>
        </linearGradient>
        <linearGradient id="${areaId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--spark-500)" stop-opacity="0.28"/><stop offset="1" stop-color="var(--spark-500)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#${areaId})" stroke="none"/>
      <path d="${linePath}" fill="none" stroke="url(#${gradId})" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
    </svg>`;
  }

  function renderDonut(segments, opts) {
    opts = opts || {};
    const size = opts.size || 150, stroke = opts.stroke || 18;
    const r = (size - stroke) / 2, c = size / 2;
    const circumference = 2 * Math.PI * r;
    const total = Math.max(1, segments.reduce((a, s) => a + s.value, 0));
    let offset = 0;
    const circles = segments.map((s) => {
      const frac = s.value / total;
      const dash = frac * circumference;
      const el = `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${stroke}"
        stroke-dasharray="${dash.toFixed(1)} ${(circumference - dash).toFixed(1)}"
        stroke-dashoffset="${(-offset).toFixed(1)}" stroke-linecap="butt" transform="rotate(-90 ${c} ${c})">
        <title>${s.label}: ${s.value}</title>
      </circle>`;
      offset += dash;
      return el;
    }).join('');
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart">
      <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="${stroke}"/>
      ${circles}
    </svg>`;
  }

  function renderHeatmap(activityByDate, weeks) {
    weeks = weeks || 26;
    const days = weeks * 7;
    const cells = [];
    const end = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(end);
      d.setDate(d.getDate() - i);
      const key = PFStorage.todayKey(d);
      const minutes = activityByDate[key] || 0;
      let level = 0;
      if (minutes > 0) level = 1;
      if (minutes >= 15) level = 2;
      if (minutes >= 30) level = 3;
      if (minutes >= 60) level = 4;
      cells.push(`<div class="heat-cell" data-level="${level}" title="${key}: ${minutes} min"></div>`);
    }
    return `<div class="calendar-heatmap">${cells.join('')}</div>`;
  }

  global.PFStats = {
    weeklyActivity, monthlyActivity, xpTrend, accuracyTrend, summary,
    renderBarChart, renderSparkline, renderDonut, renderHeatmap
  };
})(window);
