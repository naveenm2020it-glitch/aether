/* ==========================================================================
   AETHER — Spatial Productivity Workspace Engine
   Full State Management, Persistence, Web Audio, Canvas Confetti & Modules
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'aether_workspace_v1';

  /* -------------------- SVG Icon Library (Zero External CDN Needed) -------------------- */
  const ICONS = {
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    sliders: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>',
    x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    pause: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    'rotate-ccw': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    'arrow-right': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    'arrow-left': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    list: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',
    columns: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>',
    grid: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
    compass: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    'check-circle': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>',
    'file-text': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    flame: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    pencil: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>',
    trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    pin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>',
    'check-square': '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    maximize: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>',
    download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    upload: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    'chevron-left': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    'chevron-right': '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || '';
  }

  function hydrateStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      if (ICONS[name]) el.innerHTML = ICONS[name];
    });
  }

  /* -------------------- Date Helpers -------------------- */
  function dateKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatShortDate(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  function uid(prefix = 'id') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  /* -------------------- Synthesized Tactile Web Audio -------------------- */
  const AudioFX = {
    ctx: null,
    ensure() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new Ctx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },
    play(type) {
      if (!state.prefs.sound) return;
      try {
        this.ensure();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        if (type === 'tap') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(280, now + 0.045);
          gain.gain.setValueAtTime(0.05, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
          osc.start(now);
          osc.stop(now + 0.055);
        } else if (type === 'complete') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(587.33, now);
          osc.frequency.setValueAtTime(880, now + 0.07);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.start(now);
          osc.stop(now + 0.25);
        } else if (type === 'timer') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, now);
          osc.frequency.setValueAtTime(880, now + 0.14);
          osc.frequency.setValueAtTime(1174.66, now + 0.28);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
          osc.start(now);
          osc.stop(now + 0.56);
        } else if (type === 'delete') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(300, now);
          osc.frequency.exponentialRampToValueAtTime(140, now + 0.11);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.start(now);
          osc.stop(now + 0.13);
        }
      } catch (_) {}
    }
  };

  /* -------------------- Micro-Confetti Engine -------------------- */
  function burstConfetti(x, y) {
    if (state.prefs.reducedMotion) return;
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#38bdf8', '#34d399', '#818cf8', '#f59e0b', '#f43f5e'];
    const particles = Array.from({ length: 28 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 5.5;
      return {
        x: x || canvas.width / 2,
        y: y || canvas.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 4 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1
      };
    });

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.alpha -= 0.025;
        if (p.alpha > 0) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      frame++;
      if (frame < 42) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- Seed Demo Data -------------------- */
  function createDemoState() {
    const today = dateKey(0);
    const yesterday = dateKey(-1);
    const twoDaysAgo = dateKey(-2);

    // Generate realistic 84-day history for habits
    function genHistory(prob) {
      const arr = [];
      for (let i = 83; i >= 1; i--) {
        if (Math.random() < prob) arr.push(dateKey(-i));
      }
      return arr;
    }

    const h1Hist = genHistory(0.78);
    if (!h1Hist.includes(yesterday)) h1Hist.push(yesterday);
    if (!h1Hist.includes(twoDaysAgo)) h1Hist.push(twoDaysAgo);

    const h2Hist = genHistory(0.72);
    if (!h2Hist.includes(yesterday)) h2Hist.push(yesterday);

    const h3Hist = genHistory(0.65);
    const h4Hist = genHistory(0.82);
    if (!h4Hist.includes(yesterday)) h4Hist.push(yesterday);

    // 14-day task completion telemetry
    const taskCompletionsByDate = {};
    for (let i = 13; i >= 1; i--) {
      taskCompletionsByDate[dateKey(-i)] = 2 + Math.floor(Math.random() * 5);
    }
    taskCompletionsByDate[today] = 2;

    return {
      activeView: 'overview',
      taskViewMode: 'list',
      taskStatusFilter: 'all',
      taskPriorityFilter: 'all',
      taskSort: 'priority',
      habitRitualFilter: 'all',
      activeNoteId: 'note_1',
      noteTagFilter: 'all',
      noteSearch: '',
      zenMode: false,
      prefs: {
        theme: 'obsidian',
        viewport: 'auto',
        blur: 20,
        density: 'airy',
        sound: true,
        reducedMotion: false
      },
      focus: {
        mode: 'focus',
        durationSec: 25 * 60,
        remainingSec: 25 * 60,
        running: false,
        linkedTaskId: 'task_1',
        sessionsToday: 2,
        minutesToday: 50,
        goalMinutes: 120
      },
      tasks: [
        {
          id: 'task_1',
          title: 'Architect spatial Liquid Glass design tokens',
          notes: 'Verify contrast ratios across Obsidian, Alabaster, and Phosphor OLED themes.',
          status: 'in-progress',
          priority: 'urgent',
          quadrant: 'q1',
          dueDate: today,
          tag: 'Design System',
          createdAt: Date.now() - 86400000,
          subtasks: [
            { id: 'st_1', title: 'Calibrate backdrop-filter blur levels', done: true },
            { id: 'st_2', title: 'Test mobile 390px touch targets', done: true },
            { id: 'st_3', title: 'Audit keyboard focus rings', done: false }
          ]
        },
        {
          id: 'task_2',
          title: 'Ship interactive Kanban & Eisenhower Matrix sync',
          notes: 'Ensure drag-and-drop and mobile move buttons stay synchronized.',
          status: 'todo',
          priority: 'high',
          quadrant: 'q1',
          dueDate: today,
          tag: 'Engineering',
          createdAt: Date.now() - 72000000,
          subtasks: [
            { id: 'st_4', title: 'Add quadrant quick-switcher in inspector', done: true },
            { id: 'st_5', title: 'Verify localStorage persistence', done: false }
          ]
        },
        {
          id: 'task_3',
          title: 'Outline Q4 product strategy & roadmap memo',
          notes: 'Focus on offline-first PWA reliability and zero-latency interactions.',
          status: 'todo',
          priority: 'high',
          quadrant: 'q2',
          dueDate: dateKey(2),
          tag: 'Strategy',
          createdAt: Date.now() - 50000000,
          subtasks: []
        },
        {
          id: 'task_4',
          title: 'Review weekly analytics & user feedback notes',
          notes: '',
          status: 'todo',
          priority: 'medium',
          quadrant: 'q3',
          dueDate: dateKey(3),
          tag: 'Operations',
          createdAt: Date.now() - 36000000,
          subtasks: []
        },
        {
          id: 'task_5',
          title: 'Configure GitHub Pages automated deployment workflow',
          notes: 'Added .github/workflows/deploy.yml for zero-config static hosting.',
          status: 'done',
          priority: 'high',
          quadrant: 'q1',
          dueDate: today,
          tag: 'DevOps',
          createdAt: Date.now() - 120000000,
          subtasks: []
        },
        {
          id: 'task_6',
          title: 'Refine Web Audio synthesized completion chimes',
          notes: 'Subtle harmonic fifths on task completion.',
          status: 'done',
          priority: 'low',
          quadrant: 'q4',
          dueDate: yesterday,
          tag: 'Audio UX',
          createdAt: Date.now() - 150000000,
          subtasks: []
        }
      ],
      notes: [
        {
          id: 'note_1',
          title: 'AETHER Product Vision & Spatial Principles',
          tag: 'vision',
          pinned: true,
          updatedAt: Date.now() - 3600000,
          body: '# Spatial Productivity Principles\n\nGreat tools disappear into flow. Every surface in AETHER is built around three pillars:\n\n- **Immediate Clarity**: Zero latency between thought and capture.\n- **Tactile Feedback**: Subtle audio cues, micro-confetti, and specular depth.\n- **Local Sovereignty**: Your tasks, notes, and habit streaks live in your browser with instant JSON portability.\n\n> "Consistency compounds faster than intensity."'
        },
        {
          id: 'note_2',
          title: 'Deep Work Protocol — 90 Minute Blocks',
          tag: 'focus',
          pinned: true,
          updatedAt: Date.now() - 18000000,
          body: '## Daily Deep Work Cadence\n\n1. Silence notifications and enter Zen Mode.\n2. Pick a single Q1 priority task in the Focus Engine.\n3. Run two 25-minute Pomodoro sprints with a 5-minute mobility break.\n\n- [x] Morning hydration & sunlight\n- [ ] Complete primary architectural deliverable before noon'
        },
        {
          id: 'note_3',
          title: 'Release Checklist & GitHub Deployment',
          tag: 'engineering',
          pinned: false,
          updatedAt: Date.now() - 42000000,
          body: '## Pre-Launch Verification\n\n- Responsive breakpoints verified on Mobile (390px), Tablet (820px), and Desktop.\n- Habit Lab supports inline Modify & Delete with Undo recovery.\n- Spotlight search (`Cmd/Ctrl + K`) indexes all modules in real time.'
        }
      ],
      habits: [
        {
          id: 'hab_1',
          title: 'Morning Sunlight & Hydration',
          ritual: 'Morning',
          goal: 7,
          emoji: '💧',
          color: '#38bdf8',
          completedDates: h1Hist
        },
        {
          id: 'hab_2',
          title: '45m Deep Reading (No Screens)',
          ritual: 'Evening',
          goal: 5,
          emoji: '📚',
          color: '#818cf8',
          completedDates: h2Hist
        },
        {
          id: 'hab_3',
          title: 'Zone 2 Cardio / Mobility',
          ritual: 'Anytime',
          goal: 5,
          emoji: '🏃',
          color: '#34d399',
          completedDates: h3Hist
        },
        {
          id: 'hab_4',
          title: 'Evening Shutdown & Journal',
          ritual: 'Evening',
          goal: 6,
          emoji: '🧘',
          color: '#f59e0b',
          completedDates: h4Hist
        }
      ],
      taskCompletionsByDate
    };
  }

  /* -------------------- Load & Persist State -------------------- */
  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDemoState();
      const parsed = JSON.parse(raw);
      const demo = createDemoState();
      return {
        ...demo,
        ...parsed,
        prefs: { ...demo.prefs, ...(parsed.prefs || {}) },
        focus: { ...demo.focus, ...(parsed.focus || {}), running: false }
      };
    } catch (_) {
      return createDemoState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  /* -------------------- Toast Notification System -------------------- */
  function showToast(message, undoCallback = null) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';

    const span = document.createElement('span');
    span.textContent = message;
    toast.appendChild(span);

    if (typeof undoCallback === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-undo-btn';
      btn.textContent = 'Undo';
      btn.addEventListener('click', () => {
        undoCallback();
        toast.remove();
        AudioFX.play('complete');
      });
      toast.appendChild(btn);
    }

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-6px)';
      setTimeout(() => toast.remove(), 200);
    }, 4500);
  }

  /* -------------------- Preferences & Theme Application -------------------- */
  function applyPreferences() {
    const html = document.documentElement;
    html.setAttribute('data-theme', state.prefs.theme);
    html.setAttribute('data-density', state.prefs.density);
    html.setAttribute('data-viewport', state.prefs.viewport);
    html.setAttribute('data-reduced-motion', String(Boolean(state.prefs.reducedMotion)));
    html.style.setProperty('--glass-blur', `${state.prefs.blur}px`);

    const themeColors = {
      obsidian: '#06080f',
      alabaster: '#f2efe9',
      phosphor: '#000000'
    };
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', themeColors[state.prefs.theme] || '#06080f');

    // Sync controls inside Preferences Popover
    document.querySelectorAll('#theme-selector .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeVal === state.prefs.theme);
    });
    document.querySelectorAll('#viewport-selector .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.viewportVal === state.prefs.viewport);
    });
    document.querySelectorAll('#density-selector .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.densityVal === state.prefs.density);
    });

    const blurSlider = document.getElementById('blur-slider');
    const blurLabel = document.getElementById('blur-value-label');
    if (blurSlider) blurSlider.value = state.prefs.blur;
    if (blurLabel) blurLabel.textContent = `${state.prefs.blur}px`;

    const soundToggle = document.getElementById('sound-toggle');
    const motionToggle = document.getElementById('motion-toggle');
    if (soundToggle) soundToggle.checked = Boolean(state.prefs.sound);
    if (motionToggle) motionToggle.checked = Boolean(state.prefs.reducedMotion);
  }

  /* -------------------- Navigation & Routing -------------------- */
  const MODULE_TITLES = {
    overview: 'Overview',
    tasks: 'Tasks Studio',
    notes: 'Notes Atelier',
    habits: 'Habit Lab'
  };

  function switchView(viewName) {
    if (!MODULE_TITLES[viewName]) return;
    state.activeView = viewName;
    saveState();

    document.querySelectorAll('.workspace-view').forEach((sec) => {
      const match = sec.id === `view-${viewName}`;
      sec.hidden = !match;
      sec.classList.toggle('active', match);
    });

    document.querySelectorAll('.dock-item[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });

    const label = document.getElementById('active-module-label');
    if (label) label.textContent = MODULE_TITLES[viewName];

    AudioFX.play('tap');
    renderAll();
  }

  /* -------------------- Live Clock & Greeting -------------------- */
  function updateClockAndGreeting() {
    const now = new Date();
    const clockEl = document.getElementById('live-clock');
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    const dateEl = document.getElementById('greeting-date');
    if (dateEl) {
      const dayStr = now.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }).toUpperCase();
      dateEl.textContent = `${dayStr} · SPATIAL TELEMETRY`;
    }

    const titleEl = document.getElementById('greeting-title');
    if (titleEl) {
      const hr = now.getHours();
      const greet = hr < 12 ? 'Good Morning, Architect' : hr < 18 ? 'Command Your Flow' : 'Evening Reflection';
      titleEl.textContent = greet;
    }
  }

  /* -------------------- Focus Timer Engine -------------------- */
  let timerInterval = null;

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderTimer() {
    const display = document.getElementById('timer-display');
    const stateLabel = document.getElementById('timer-state-label');
    const startLabel = document.getElementById('timer-start-label');
    const startBtn = document.getElementById('timer-start-btn');
    const ring = document.getElementById('timer-progress-ring');
    const topText = document.getElementById('top-focus-text');
    const topDot = document.getElementById('top-focus-dot');

    const formatted = formatMMSS(state.focus.remainingSec);
    if (display) display.textContent = formatted;
    if (topText) topText.textContent = `${state.focus.mode === 'focus' ? 'Focus' : 'Break'} ${formatted}`;
    if (topDot) topDot.classList.toggle('running', state.focus.running);
    if (stateLabel) stateLabel.textContent = state.focus.running ? 'IN FLOW' : 'READY';
    if (startLabel) startLabel.textContent = state.focus.running ? 'Pause' : 'Start Session';
    if (startBtn) {
      const iconSpan = startBtn.querySelector('[data-icon]');
      if (iconSpan) iconSpan.innerHTML = icon(state.focus.running ? 'pause' : 'play');
    }

    if (ring) {
      const circumference = 2 * Math.PI * 68;
      ring.style.strokeDasharray = `${circumference}`;
      const ratio = state.focus.durationSec > 0 ? state.focus.remainingSec / state.focus.durationSec : 1;
      ring.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
    }

    const sessEl = document.getElementById('sessions-today-count');
    const minsEl = document.getElementById('focus-mins-today');
    if (sessEl) sessEl.textContent = state.focus.sessionsToday;
    if (minsEl) minsEl.textContent = `${state.focus.minutesToday} min`;

    document.querySelectorAll('#timer-mode-btns .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.focus.mode);
    });

    // Populate task selector
    const sel = document.getElementById('focus-task-select');
    if (sel) {
      const openTasks = state.tasks.filter((t) => t.status !== 'done');
      sel.innerHTML = '<option value="">Unassigned Deep Work Session</option>' +
        openTasks.map((t) => `<option value="${t.id}" ${t.id === state.focus.linkedTaskId ? 'selected' : ''}>${escapeHtml(t.title)}</option>`).join('');
    }
  }

  function toggleTimer() {
    if (state.focus.running) {
      state.focus.running = false;
      clearInterval(timerInterval);
      AudioFX.play('tap');
    } else {
      state.focus.running = true;
      AudioFX.play('tap');
      timerInterval = setInterval(() => {
        if (state.focus.remainingSec > 0) {
          state.focus.remainingSec -= 1;
          renderTimer();
        } else {
          clearInterval(timerInterval);
          state.focus.running = false;
          if (state.focus.mode === 'focus') {
            const earned = Math.round(state.focus.durationSec / 60);
            state.focus.sessionsToday += 1;
            state.focus.minutesToday += earned;
            showToast(`Deep Work complete! +${earned} min logged.`);
            burstConfetti(window.innerWidth * 0.6, window.innerHeight * 0.35);
          } else {
            showToast('Break complete — ready for next focus block.');
          }
          state.focus.remainingSec = state.focus.durationSec;
          AudioFX.play('timer');
          saveState();
          renderAll();
        }
      }, 1000);
    }
    renderTimer();
  }

  function setTimerMode(mode, mins) {
    clearInterval(timerInterval);
    state.focus.running = false;
    state.focus.mode = mode;
    state.focus.durationSec = mins * 60;
    state.focus.remainingSec = mins * 60;
    AudioFX.play('tap');
    saveState();
    renderTimer();
  }

  /* -------------------- Habit Streak & Heatmap Calculations -------------------- */
  function calculateHabitStreaks(habit) {
    const set = new Set(habit.completedDates || []);
    let current = 0;
    let offset = set.has(dateKey(0)) ? 0 : -1;
    while (set.has(dateKey(offset))) {
      current++;
      offset--;
    }

    // Best streak across sorted dates
    const sorted = Array.from(set).sort();
    let best = 0;
    let run = 0;
    let prevTime = null;
    sorted.forEach((iso) => {
      const [y, m, d] = iso.split('-').map(Number);
      const t = new Date(y, m - 1, d).getTime();
      if (prevTime !== null && Math.round((t - prevTime) / 86400000) === 1) {
        run++;
      } else {
        run = 1;
      }
      if (run > best) best = run;
      prevTime = t;
    });

    return { current, best: Math.max(best, current) };
  }

  function toggleHabitDate(habitId, isoDate, event = null) {
    const habit = state.habits.find((h) => h.id === habitId);
    if (!habit) return;
    const idx = habit.completedDates.indexOf(isoDate);
    if (idx >= 0) {
      habit.completedDates.splice(idx, 1);
      AudioFX.play('tap');
    } else {
      habit.completedDates.push(isoDate);
      AudioFX.play('complete');
      if (event && event.clientX) {
        burstConfetti(event.clientX, event.clientY);
      }
    }
    saveState();
    renderAll();
  }

  /* -------------------- Render Module 1: Overview -------------------- */
  function renderOverview() {
    const today = dateKey(0);
    const totalTasks = state.tasks.length;
    const doneTasks = state.tasks.filter((t) => t.status === 'done').length;
    const taskPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

    const totalHabits = state.habits.length;
    const doneHabitsToday = state.habits.filter((h) => h.completedDates.includes(today)).length;
    const habitPct = totalHabits ? Math.round((doneHabitsToday / totalHabits) * 100) : 0;

    const focusPct = Math.min(100, Math.round((state.focus.minutesToday / state.focus.goalMinutes) * 100));
    const overallScore = Math.round((taskPct + habitPct + focusPct) / 3);

    const setRing = (id, radius, pct) => {
      const el = document.getElementById(id);
      if (!el) return;
      const c = 2 * Math.PI * radius;
      el.style.strokeDasharray = `${c}`;
      el.style.strokeDashoffset = `${c * (1 - pct / 100)}`;
    };

    setRing('ring-tasks', 82, taskPct);
    setRing('ring-habits', 64, habitPct);
    setRing('ring-focus', 46, focusPct);

    const centerPct = document.getElementById('ring-center-pct');
    const scorePill = document.getElementById('momentum-score-pill');
    if (centerPct) centerPct.textContent = `${overallScore}%`;
    if (scorePill) scorePill.textContent = `${overallScore}% Aligned`;

    const lTasks = document.getElementById('legend-tasks-val');
    const lHabits = document.getElementById('legend-habits-val');
    const lFocus = document.getElementById('legend-focus-val');
    if (lTasks) lTasks.textContent = `${doneTasks} / ${totalTasks} done`;
    if (lHabits) lHabits.textContent = `${doneHabitsToday} / ${totalHabits} today`;
    if (lFocus) lFocus.textContent = `${state.focus.minutesToday} / ${state.focus.goalMinutes} min`;

    // Habit Pulse Strip
    const pulseWrap = document.getElementById('overview-habit-pulse');
    if (pulseWrap) {
      if (!state.habits.length) {
        pulseWrap.innerHTML = '<p class="muted-xs">No habits configured yet. Add one in Habit Lab.</p>';
      } else {
        pulseWrap.innerHTML = state.habits.map((h) => {
          const isDone = h.completedDates.includes(today);
          const { current } = calculateHabitStreaks(h);
          return `
            <button type="button" class="pulse-chip ${isDone ? 'completed' : ''}" data-pulse-habit="${h.id}">
              <div class="pulse-chip-left">
                <span class="pulse-emoji">${escapeHtml(h.emoji)}</span>
                <div>
                  <span class="pulse-title">${escapeHtml(h.title)}</span>
                  <span class="pulse-streak">🔥 ${current}d streak · ${escapeHtml(h.ritual)}</span>
                </div>
              </div>
              <span class="pulse-check-circle">${isDone ? icon('check') : ''}</span>
            </button>
          `;
        }).join('');

        pulseWrap.querySelectorAll('[data-pulse-habit]').forEach((btn) => {
          btn.addEventListener('click', (e) => toggleHabitDate(btn.dataset.pulseHabit, today, e));
        });
      }
    }

    // Priority Stream
    const priorityWrap = document.getElementById('overview-priority-list');
    if (priorityWrap) {
      const rank = { urgent: 0, high: 1, medium: 2, low: 3 };
      const streamTasks = [...state.tasks]
        .sort((a, b) => (a.status === 'done') - (b.status === 'done') || rank[a.priority] - rank[b.priority])
        .slice(0, 5);

      priorityWrap.innerHTML = streamTasks.map((t) => {
        const checked = t.status === 'done';
        return `
          <div class="stream-task-row">
            <button type="button" class="task-check-btn ${checked ? 'checked' : ''}" data-toggle-task="${t.id}" aria-label="Toggle task">
              ${checked ? icon('check') : ''}
            </button>
            <span class="stream-task-title ${checked ? 'done' : ''}" data-inspect-task="${t.id}">${escapeHtml(t.title)}</span>
            <span class="priority-badge ${t.priority}">${t.priority}</span>
          </div>
        `;
      }).join('');

      priorityWrap.querySelectorAll('[data-toggle-task]').forEach((btn) => {
        btn.addEventListener('click', (e) => toggleTaskDone(btn.dataset.toggleTask, e));
      });
      priorityWrap.querySelectorAll('[data-inspect-task]').forEach((el) => {
        el.addEventListener('click', () => openTaskInspector(el.dataset.inspectTask));
      });
    }

    renderTelemetryChart();
  }

  function renderTelemetryChart() {
    const svg = document.getElementById('telemetry-svg');
    const tooltip = document.getElementById('telemetry-tooltip');
    if (!svg) return;

    const days = [];
    for (let i = 13; i >= 0; i--) {
      const key = dateKey(-i);
      const tCount = state.taskCompletionsByDate[key] || 0;
      const hCount = state.habits.filter((h) => h.completedDates.includes(key)).length;
      days.push({ key, label: formatShortDate(key), tasks: tCount, habits: hCount });
    }

    const maxVal = Math.max(6, ...days.map((d) => Math.max(d.tasks, d.habits)));
    const w = 520;
    const h = 190;
    const padX = 22;
    const padTop = 20;
    const padBot = 28;
    const plotW = w - padX * 2;
    const plotH = h - padTop - padBot;

    const ptsTasks = days.map((d, idx) => {
      const x = padX + (idx / (days.length - 1)) * plotW;
      const y = padTop + plotH - (d.tasks / maxVal) * plotH;
      return { x, y, d };
    });

    const ptsHabits = days.map((d, idx) => {
      const x = padX + (idx / (days.length - 1)) * plotW;
      const y = padTop + plotH - (d.habits / maxVal) * plotH;
      return { x, y, d };
    });

    const linePath = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaPath = (pts) => `${linePath(pts)} L ${pts[pts.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

    svg.innerHTML = `
      <defs>
        <linearGradient id="areaTasks" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0.32" />
          <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="areaHabits" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-emerald)" stop-opacity="0.28" />
          <stop offset="100%" stop-color="var(--accent-emerald)" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path d="${areaPath(ptsTasks)}" fill="url(#areaTasks)" />
      <path d="${areaPath(ptsHabits)}" fill="url(#areaHabits)" />
      <path d="${linePath(ptsTasks)}" fill="none" stroke="var(--accent-primary)" stroke-width="2.5" stroke-linecap="round" />
      <path d="${linePath(ptsHabits)}" fill="none" stroke="var(--accent-emerald)" stroke-width="2.5" stroke-linecap="round" />
      ${ptsTasks.map((p, i) => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="var(--accent-primary)" />
        <circle cx="${ptsHabits[i].x.toFixed(1)}" cy="${ptsHabits[i].y.toFixed(1)}" r="3.5" fill="var(--accent-emerald)" />
        ${i % 3 === 0 || i === 13 ? `<text x="${p.x.toFixed(1)}" y="${h - 6}" text-anchor="middle" fill="var(--text-muted)" font-size="10" font-family="var(--font-mono)">${p.d.label}</text>` : ''}
        <rect x="${(p.x - 14).toFixed(1)}" y="0" width="28" height="${h}" fill="transparent" data-chart-idx="${i}" style="cursor:pointer" />
      `).join('')}
    `;

    svg.querySelectorAll('[data-chart-idx]').forEach((rect) => {
      const idx = Number(rect.dataset.chartIdx);
      const item = days[idx];
      const show = () => {
        if (!tooltip) return;
        tooltip.hidden = false;
        tooltip.textContent = `${item.label}: ${item.tasks} tasks · ${item.habits} habits`;
      };
      rect.addEventListener('mouseenter', show);
      rect.addEventListener('click', show);
    });
  }

  /* -------------------- Render Module 2: Tasks Studio -------------------- */
  function getFilteredSortedTasks() {
    const rank = { urgent: 0, high: 1, medium: 2, low: 3 };
    return state.tasks
      .filter((t) => {
        if (state.taskStatusFilter === 'active' && t.status === 'done') return false;
        if (state.taskStatusFilter === 'done' && t.status !== 'done') return false;
        if (state.taskPriorityFilter !== 'all' && t.priority !== state.taskPriorityFilter) return false;
        return true;
      })
      .sort((a, b) => {
        if (state.taskSort === 'priority') return rank[a.priority] - rank[b.priority];
        if (state.taskSort === 'due') return (a.dueDate || '9999-99-99').localeCompare(b.dueDate || '9999-99-99');
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }

  function toggleTaskDone(taskId, event = null) {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) return;
    const today = dateKey(0);
    if (task.status === 'done') {
      task.status = 'todo';
      state.taskCompletionsByDate[today] = Math.max(0, (state.taskCompletionsByDate[today] || 1) - 1);
      AudioFX.play('tap');
    } else {
      task.status = 'done';
      state.taskCompletionsByDate[today] = (state.taskCompletionsByDate[today] || 0) + 1;
      AudioFX.play('complete');
      if (event && event.clientX) burstConfetti(event.clientX, event.clientY);
    }
    saveState();
    renderAll();
  }

  function renderTasksStudio() {
    // Switcher buttons
    document.querySelectorAll('#tasks-view-switcher .seg-pill-btn').forEach((btn) => {
      const active = btn.dataset.taskView === state.taskViewMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('#task-status-filters .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filterStatus === state.taskStatusFilter);
    });

    const listPane = document.getElementById('tasks-list-container');
    const kanbanPane = document.getElementById('tasks-kanban-container');
    const matrixPane = document.getElementById('tasks-matrix-container');

    if (listPane) listPane.hidden = state.taskViewMode !== 'list';
    if (kanbanPane) kanbanPane.hidden = state.taskViewMode !== 'kanban';
    if (matrixPane) matrixPane.hidden = state.taskViewMode !== 'matrix';

    const tasks = getFilteredSortedTasks();

    // A. List View
    if (listPane) {
      if (!tasks.length) {
        listPane.innerHTML = '<div class="bento-card glass-surface"><p class="muted-sm">No tasks match the current filters.</p></div>';
      } else {
        listPane.innerHTML = `<div class="tasks-list-stack">${tasks.map((t) => {
          const checked = t.status === 'done';
          const subTotal = (t.subtasks || []).length;
          const subDone = (t.subtasks || []).filter((s) => s.done).length;
          return `
            <div class="task-item-card glass-surface">
              <div class="task-item-left">
                <button type="button" class="task-check-btn ${checked ? 'checked' : ''}" data-list-toggle="${t.id}" aria-label="Complete task">
                  ${checked ? icon('check') : ''}
                </button>
                <div class="task-item-info" data-list-inspect="${t.id}">
                  <span class="task-item-title ${checked ? 'done' : ''}">${escapeHtml(t.title)}</span>
                  <div class="task-meta-line">
                    <span class="priority-badge ${t.priority}">${t.priority}</span>
                    <span class="mono-badge">${t.quadrant.toUpperCase()}</span>
                    ${t.tag ? `<span>#${escapeHtml(t.tag)}</span>` : ''}
                    ${t.dueDate ? `<span>Due ${formatShortDate(t.dueDate)}</span>` : ''}
                    ${subTotal ? `<span>☑ ${subDone}/${subTotal}</span>` : ''}
                  </div>
                </div>
              </div>
              <div class="task-item-actions">
                <button type="button" class="icon-btn-sm" data-list-inspect="${t.id}" aria-label="Edit task">${icon('pencil')}</button>
              </div>
            </div>
          `;
        }).join('')}</div>`;

        listPane.querySelectorAll('[data-list-toggle]').forEach((b) => {
          b.addEventListener('click', (e) => toggleTaskDone(b.dataset.listToggle, e));
        });
        listPane.querySelectorAll('[data-list-inspect]').forEach((el) => {
          el.addEventListener('click', () => openTaskInspector(el.dataset.listInspect));
        });
      }
    }

    // B. Kanban Board View
    if (kanbanPane) {
      const statuses = ['todo', 'in-progress', 'done'];
      statuses.forEach((st) => {
        const colTasks = tasks.filter((t) => t.status === st);
        const countEl = document.getElementById(`kanban-count-${st}`);
        if (countEl) countEl.textContent = colTasks.length;

        const zone = document.getElementById(`kanban-zone-${st}`);
        if (!zone) return;

        zone.innerHTML = colTasks.map((t) => {
          const idx = statuses.indexOf(st);
          const prevSt = idx > 0 ? statuses[idx - 1] : null;
          const nextSt = idx < statuses.length - 1 ? statuses[idx + 1] : null;
          return `
            <div class="kanban-card" draggable="true" data-drag-task="${t.id}">
              <div class="kanban-card-top">
                <span class="priority-badge ${t.priority}">${t.priority}</span>
                <span class="muted-xs">${t.dueDate ? formatShortDate(t.dueDate) : ''}</span>
              </div>
              <div class="kanban-card-title" data-k-inspect="${t.id}">${escapeHtml(t.title)}</div>
              <div class="kanban-card-footer">
                <span class="muted-xs">${t.tag ? `#${escapeHtml(t.tag)}` : t.quadrant.toUpperCase()}</span>
                <div class="kanban-move-btns">
                  ${prevSt ? `<button type="button" class="icon-btn-sm" data-move-task="${t.id}" data-target-status="${prevSt}" title="Move left">${icon('chevron-left')}</button>` : ''}
                  ${nextSt ? `<button type="button" class="icon-btn-sm" data-move-task="${t.id}" data-target-status="${nextSt}" title="Move right">${icon('chevron-right')}</button>` : ''}
                </div>
              </div>
            </div>
          `;
        }).join('');

        zone.querySelectorAll('[data-k-inspect]').forEach((el) => {
          el.addEventListener('click', () => openTaskInspector(el.dataset.kInspect));
        });
        zone.querySelectorAll('[data-move-task]').forEach((btn) => {
          btn.addEventListener('click', () => moveTaskStatus(btn.dataset.moveTask, btn.dataset.targetStatus));
        });
        zone.querySelectorAll('[data-drag-task]').forEach((card) => {
          card.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', card.dataset.dragTask);
          });
        });
      });
    }

    // C. 2x2 Eisenhower Matrix View
    if (matrixPane) {
      ['q1', 'q2', 'q3', 'q4'].forEach((q) => {
        const qTasks = tasks.filter((t) => (t.quadrant || 'q2') === q);
        const zone = document.getElementById(`matrix-zone-${q}`);
        if (!zone) return;

        zone.innerHTML = qTasks.length ? qTasks.map((t) => `
          <div class="stream-task-row" draggable="true" data-drag-task="${t.id}">
            <button type="button" class="task-check-btn ${t.status === 'done' ? 'checked' : ''}" data-m-toggle="${t.id}">
              ${t.status === 'done' ? icon('check') : ''}
            </button>
            <span class="stream-task-title ${t.status === 'done' ? 'done' : ''}" data-m-inspect="${t.id}">${escapeHtml(t.title)}</span>
            <span class="priority-badge ${t.priority}">${t.priority}</span>
          </div>
        `).join('') : '<p class="muted-xs">Drop or assign tasks here</p>';

        zone.querySelectorAll('[data-m-toggle]').forEach((b) => {
          b.addEventListener('click', (e) => toggleTaskDone(b.dataset.mToggle, e));
        });
        zone.querySelectorAll('[data-m-inspect]').forEach((el) => {
          el.addEventListener('click', () => openTaskInspector(el.dataset.mInspect));
        });
        zone.querySelectorAll('[data-drag-task]').forEach((card) => {
          card.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', card.dataset.dragTask);
          });
        });
      });
    }
  }

  function moveTaskStatus(taskId, newStatus) {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task || task.status === newStatus) return;
    task.status = newStatus;
    if (newStatus === 'done') {
      const today = dateKey(0);
      state.taskCompletionsByDate[today] = (state.taskCompletionsByDate[today] || 0) + 1;
      AudioFX.play('complete');
    } else {
      AudioFX.play('tap');
    }
    saveState();
    renderAll();
  }

  /* -------------------- Task Inspector Drawer -------------------- */
  let inspectingTaskId = null;

  function openTaskInspector(taskId) {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) return;
    inspectingTaskId = taskId;

    document.getElementById('inspector-title').value = task.title;
    document.getElementById('inspector-status').value = task.status;
    document.getElementById('inspector-priority').value = task.priority;
    document.getElementById('inspector-quadrant').value = task.quadrant || 'q2';
    document.getElementById('inspector-due').value = task.dueDate || '';
    document.getElementById('inspector-tag').value = task.tag || '';
    document.getElementById('inspector-notes').value = task.notes || '';

    renderInspectorSubtasks(task);
    document.getElementById('task-inspector-backdrop').hidden = false;
    AudioFX.play('tap');
  }

  function renderInspectorSubtasks(task) {
    const list = document.getElementById('inspector-subtasks-list');
    if (!list) return;
    const subs = task.subtasks || [];
    list.innerHTML = subs.length ? subs.map((s) => `
      <div class="subtask-row">
        <label class="subtask-left">
          <input type="checkbox" ${s.done ? 'checked' : ''} data-sub-toggle="${s.id}" />
          <span style="${s.done ? 'text-decoration:line-through;opacity:0.6' : ''}">${escapeHtml(s.title)}</span>
        </label>
        <button type="button" class="icon-btn-sm danger-hover" data-sub-del="${s.id}" aria-label="Remove subtask">${icon('x')}</button>
      </div>
    `).join('') : '<p class="muted-xs">No subtasks yet.</p>';

    list.querySelectorAll('[data-sub-toggle]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const sub = task.subtasks.find((item) => item.id === cb.dataset.subToggle);
        if (sub) sub.done = cb.checked;
        saveState();
        renderInspectorSubtasks(task);
        renderTasksStudio();
      });
    });

    list.querySelectorAll('[data-sub-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        task.subtasks = task.subtasks.filter((item) => item.id !== btn.dataset.subDel);
        saveState();
        renderInspectorSubtasks(task);
        renderTasksStudio();
      });
    });
  }

  function closeTaskInspector() {
    inspectingTaskId = null;
    document.getElementById('task-inspector-backdrop').hidden = true;
  }

  /* -------------------- Render Module 3: Notes Atelier -------------------- */
  function renderNotesAtelier() {
    const tags = ['all', ...new Set(state.notes.map((n) => n.tag).filter(Boolean))];
    const tagStrip = document.getElementById('notes-tag-filters');
    if (tagStrip) {
      tagStrip.innerHTML = tags.map((tg) => `
        <button type="button" class="chip-btn ${state.noteTagFilter === tg ? 'active' : ''}" data-note-tag="${escapeHtml(tg)}">
          ${tg === 'all' ? 'All' : `#${escapeHtml(tg)}`}
        </button>
      `).join('');
      tagStrip.querySelectorAll('[data-note-tag]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.noteTagFilter = btn.dataset.noteTag;
          renderNotesAtelier();
        });
      });
    }

    const q = state.noteSearch.trim().toLowerCase();
    const filtered = [...state.notes]
      .filter((n) => {
        if (state.noteTagFilter !== 'all' && n.tag !== state.noteTagFilter) return false;
        if (q && !n.title.toLowerCase().includes(q) && !n.body.toLowerCase().includes(q) && !(n.tag || '').toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || (b.updatedAt || 0) - (a.updatedAt || 0));

    const listEl = document.getElementById('notes-list');
    if (listEl) {
      listEl.innerHTML = filtered.length ? filtered.map((n) => `
        <button type="button" class="note-list-card ${n.id === state.activeNoteId ? 'active' : ''}" data-select-note="${n.id}">
          <div class="note-card-head">
            <span class="note-card-title">${n.pinned ? '📌 ' : ''}${escapeHtml(n.title || 'Untitled Note')}</span>
            ${n.tag ? `<span class="mono-badge">#${escapeHtml(n.tag)}</span>` : ''}
          </div>
          <p class="note-card-snippet">${escapeHtml((n.body || 'Empty note...').replace(/[#>*`-]/g, ''))}</p>
        </button>
      `).join('') : '<p class="muted-xs">No matching notes.</p>';

      listEl.querySelectorAll('[data-select-note]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeNoteId = btn.dataset.selectNote;
          document.getElementById('notes-atelier-shell').classList.add('mobile-detail-open');
          AudioFX.play('tap');
          renderNotesAtelier();
        });
      });
    }

    const activeNote = state.notes.find((n) => n.id === state.activeNoteId) || filtered[0] || null;
    if (activeNote && activeNote.id !== state.activeNoteId) {
      state.activeNoteId = activeNote.id;
    }

    const titleInput = document.getElementById('note-title-input');
    const bodyArea = document.getElementById('note-body-textarea');
    const tagInput = document.getElementById('note-tag-input');
    const pinBtn = document.getElementById('note-pin-btn');

    if (activeNote) {
      if (titleInput && document.activeElement !== titleInput) titleInput.value = activeNote.title;
      if (bodyArea && document.activeElement !== bodyArea) bodyArea.value = activeNote.body;
      if (tagInput && document.activeElement !== tagInput) tagInput.value = activeNote.tag || '';
      if (pinBtn) pinBtn.style.color = activeNote.pinned ? 'var(--accent-amber)' : '';
      updateNoteStats(activeNote.body);
    } else {
      if (titleInput) titleInput.value = '';
      if (bodyArea) bodyArea.value = '';
      if (tagInput) tagInput.value = '';
      updateNoteStats('');
    }
  }

  function updateNoteStats(text) {
    const clean = (text || '').trim();
    const words = clean ? clean.split(/\s+/).length : 0;
    const chars = (text || '').length;
    const mins = Math.max(1, Math.ceil(words / 200));
    const el = document.getElementById('note-stats-readout');
    if (el) el.textContent = `${words} words · ${chars} chars · ${mins} min read`;
  }

  /* -------------------- Render Module 4: Habit Lab (with Modify & Delete) -------------------- */
  let pendingDeleteHabitId = null;

  function renderHabitLab() {
    document.querySelectorAll('#habit-ritual-filters .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ritual === state.habitRitualFilter);
    });

    // Last 7 days array (oldest -> today)
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const iso = dateKey(-i);
      const [y, m, d] = iso.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      last7.push({
        iso,
        dow: dt.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2),
        dayNum: d,
        isToday: i === 0
      });
    }

    const visibleHabits = state.habits.filter((h) => {
      if (state.habitRitualFilter === 'all') return true;
      return h.ritual === state.habitRitualFilter;
    });

    // Compute weekly rate & best streak
    let totalGoalChecks = 0;
    let totalActualChecks = 0;
    let maxStreak = 0;

    state.habits.forEach((h) => {
      const { best } = calculateHabitStreaks(h);
      if (best > maxStreak) maxStreak = best;
      totalGoalChecks += Number(h.goal || 5);
      const weekHits = last7.filter((d) => h.completedDates.includes(d.iso)).length;
      totalActualChecks += Math.min(Number(h.goal || 5), weekHits);
    });

    const weeklyRate = totalGoalChecks ? Math.round((totalActualChecks / totalGoalChecks) * 100) : 0;
    const rateEl = document.getElementById('habit-completion-rate');
    const streakEl = document.getElementById('habit-top-streak');
    if (rateEl) rateEl.textContent = `${weeklyRate}% Weekly Rate`;
    if (streakEl) streakEl.textContent = `Best Streak: ${maxStreak}d`;

    const grid = document.getElementById('habits-cards-grid');
    if (grid) {
      if (!visibleHabits.length) {
        grid.innerHTML = '<div class="bento-card glass-surface"><p class="muted-sm">No habits in this ritual window. Click "+ New Habit" to create one.</p></div>';
      } else {
        grid.innerHTML = visibleHabits.map((h) => {
          const { current, best } = calculateHabitStreaks(h);
          const weekDone = last7.filter((d) => h.completedDates.includes(d.iso)).length;
          return `
            <article class="habit-card glass-surface specular-card" style="--habit-accent:${escapeHtml(h.color || '#34d399')}">
              <div class="habit-card-top">
                <div class="habit-identity">
                  <div class="habit-emoji-badge" style="box-shadow: 0 0 18px -4px ${escapeHtml(h.color || '#34d399')}">${escapeHtml(h.emoji || '✨')}</div>
                  <div class="habit-title-wrap">
                    <h3 class="habit-name">${escapeHtml(h.title)}</h3>
                    <div class="habit-meta-tags">
                      <span>${escapeHtml(h.ritual)}</span>
                      <span>·</span>
                      <span>${weekDone}/${h.goal} wk</span>
                      <span>·</span>
                      <span class="streak-pill">🔥 ${current}d (Best ${best}d)</span>
                    </div>
                  </div>
                </div>
                <div class="habit-card-actions">
                  <button type="button" class="icon-btn-sm" data-edit-habit="${h.id}" aria-label="Modify habit" title="Modify Habit">
                    ${icon('pencil')}
                  </button>
                  <button type="button" class="icon-btn-sm danger-hover" data-del-habit="${h.id}" aria-label="Delete habit" title="Delete Habit">
                    ${icon('trash')}
                  </button>
                </div>
              </div>

              <div class="habit-week-matrix">
                ${last7.map((day) => {
                  const checked = h.completedDates.includes(day.iso);
                  return `
                    <button type="button"
                      class="day-pill-btn ${day.isToday ? 'today' : ''} ${checked ? 'checked' : ''}"
                      data-habit-id="${h.id}"
                      data-habit-date="${day.iso}"
                      aria-pressed="${checked}"
                      title="${day.iso}">
                      <span class="day-pill-dow">${day.dow}</span>
                      <span class="day-pill-num">${checked ? '✓' : day.dayNum}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </article>
          `;
        }).join('');

        grid.querySelectorAll('[data-habit-id]').forEach((btn) => {
          btn.addEventListener('click', (e) => toggleHabitDate(btn.dataset.habitId, btn.dataset.habitDate, e));
        });

        grid.querySelectorAll('[data-edit-habit]').forEach((btn) => {
          btn.addEventListener('click', () => openHabitModal(btn.dataset.editHabit));
        });

        grid.querySelectorAll('[data-del-habit]').forEach((btn) => {
          btn.addEventListener('click', () => openDeleteHabitModal(btn.dataset.delHabit));
        });
      }
    }

    renderHabitHeatmap();
  }

  function renderHabitHeatmap() {
    const container = document.getElementById('habit-heatmap-grid');
    const info = document.getElementById('heatmap-hover-info');
    if (!container) return;

    const totalHabits = Math.max(1, state.habits.length);
    const cells = [];

    for (let i = 83; i >= 0; i--) {
      const iso = dateKey(-i);
      const completedCount = state.habits.filter((h) => h.completedDates.includes(iso)).length;
      const ratio = completedCount / totalHabits;
      let lvl = 0;
      if (completedCount > 0) {
        if (ratio >= 0.9) lvl = 4;
        else if (ratio >= 0.65) lvl = 3;
        else if (ratio >= 0.35) lvl = 2;
        else lvl = 1;
      }
      cells.push({ iso, label: formatShortDate(iso), completedCount, lvl });
    }

    container.innerHTML = cells.map((c) => `
      <div class="heatmap-day-box lvl-${c.lvl}" data-hm-info="${c.label}: ${c.completedCount} of ${state.habits.length} rituals completed" title="${c.label}: ${c.completedCount} rituals"></div>
    `).join('');

    container.querySelectorAll('[data-hm-info]').forEach((box) => {
      const show = () => { if (info) info.textContent = box.dataset.hmInfo; };
      box.addEventListener('mouseenter', show);
      box.addEventListener('click', show);
    });
  }

  function openHabitModal(habitId = null) {
    const backdrop = document.getElementById('habit-modal-backdrop');
    const heading = document.getElementById('habit-modal-heading');
    const editIdInput = document.getElementById('habit-edit-id');
    const titleInput = document.getElementById('habit-title-input');
    const ritualInput = document.getElementById('habit-ritual-input');
    const goalInput = document.getElementById('habit-goal-input');

    let selectedEmoji = '🧘';
    let selectedColor = '#38bdf8';

    if (habitId) {
      const habit = state.habits.find((h) => h.id === habitId);
      if (!habit) return;
      heading.textContent = 'Modify Habit';
      editIdInput.value = habit.id;
      titleInput.value = habit.title;
      ritualInput.value = habit.ritual;
      goalInput.value = String(habit.goal || 5);
      selectedEmoji = habit.emoji || '🧘';
      selectedColor = habit.color || '#38bdf8';
    } else {
      heading.textContent = 'Create New Habit';
      editIdInput.value = '';
      titleInput.value = '';
      ritualInput.value = 'Morning';
      goalInput.value = '5';
    }

    document.querySelectorAll('#habit-emoji-picker .emoji-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.emoji === selectedEmoji);
    });
    document.querySelectorAll('#habit-color-picker .color-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.color === selectedColor);
    });

    backdrop.hidden = false;
    setTimeout(() => titleInput.focus(), 40);
    AudioFX.play('tap');
  }

  function closeHabitModal() {
    document.getElementById('habit-modal-backdrop').hidden = true;
  }

  function openDeleteHabitModal(habitId) {
    const habit = state.habits.find((h) => h.id === habitId);
    if (!habit) return;
    pendingDeleteHabitId = habitId;
    const desc = document.getElementById('delete-habit-desc');
    if (desc) desc.textContent = `Remove "${habit.title}" and its streak history? You can undo immediately afterward.`;
    document.getElementById('delete-habit-backdrop').hidden = false;
    AudioFX.play('tap');
  }

  function closeDeleteHabitModal() {
    pendingDeleteHabitId = null;
    document.getElementById('delete-habit-backdrop').hidden = true;
  }

  /* -------------------- Spotlight Command Palette (Cmd/Ctrl + K) -------------------- */
  let spotlightSelectedIdx = 0;
  let currentSpotlightItems = [];

  function openSpotlight() {
    const backdrop = document.getElementById('spotlight-backdrop');
    const input = document.getElementById('spotlight-input');
    backdrop.hidden = false;
    input.value = '';
    spotlightSelectedIdx = 0;
    renderSpotlightResults('');
    setTimeout(() => input.focus(), 30);
    AudioFX.play('tap');
  }

  function closeSpotlight() {
    document.getElementById('spotlight-backdrop').hidden = true;
  }

  function renderSpotlightResults(query) {
    const q = query.trim().toLowerCase();
    const items = [
      { type: 'Action', title: 'Create New Task', sub: 'Jump to Tasks Studio', run: () => { switchView('tasks'); document.getElementById('task-title-input').focus(); } },
      { type: 'Action', title: 'Create New Note', sub: 'Open blank canvas in Notes Atelier', run: () => { createNewNote(); switchView('notes'); } },
      { type: 'Action', title: 'Create New Habit', sub: 'Add daily ritual in Habit Lab', run: () => { switchView('habits'); openHabitModal(); } },
      { type: 'Action', title: state.focus.running ? 'Pause Focus Timer' : 'Start Focus Timer', sub: 'Deep Work Engine', run: () => toggleTimer() },
      { type: 'Theme', title: 'Theme: Obsidian Glass', sub: 'Dark spatial aurora', run: () => { state.prefs.theme = 'obsidian'; applyPreferences(); saveState(); } },
      { type: 'Theme', title: 'Theme: Alabaster Atelier', sub: 'Editorial light studio', run: () => { state.prefs.theme = 'alabaster'; applyPreferences(); saveState(); } },
      { type: 'Theme', title: 'Theme: Phosphor OLED', sub: 'High-contrast terminal', run: () => { state.prefs.theme = 'phosphor'; applyPreferences(); saveState(); } }
    ];

    state.tasks.forEach((t) => {
      items.push({
        type: 'Task',
        title: t.title,
        sub: `${t.priority.toUpperCase()} · ${t.status}`,
        run: () => { switchView('tasks'); openTaskInspector(t.id); }
      });
    });

    state.notes.forEach((n) => {
      items.push({
        type: 'Note',
        title: n.title || 'Untitled Note',
        sub: n.tag ? `#${n.tag}` : 'Notes Atelier',
        run: () => { state.activeNoteId = n.id; switchView('notes'); document.getElementById('notes-atelier-shell').classList.add('mobile-detail-open'); }
      });
    });

    state.habits.forEach((h) => {
      items.push({
        type: 'Habit',
        title: `${h.emoji} ${h.title}`,
        sub: `${h.ritual} Ritual`,
        run: () => switchView('habits')
      });
    });

    currentSpotlightItems = q
      ? items.filter((it) => it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q) || it.type.toLowerCase().includes(q))
      : items.slice(0, 9);

    if (spotlightSelectedIdx >= currentSpotlightItems.length) spotlightSelectedIdx = 0;

    const list = document.getElementById('spotlight-results');
    if (!list) return;
    list.innerHTML = currentSpotlightItems.length ? currentSpotlightItems.map((it, idx) => `
      <button type="button" class="spotlight-item ${idx === spotlightSelectedIdx ? 'selected' : ''}" data-spot-idx="${idx}">
        <div>
          <div style="font-weight:600;font-size:0.9rem">${escapeHtml(it.title)}</div>
          <div class="muted-xs">${escapeHtml(it.sub)}</div>
        </div>
        <span class="mono-badge">${escapeHtml(it.type)}</span>
      </button>
    `).join('') : '<p class="muted-sm" style="padding:14px">No matching commands or items.</p>';

    list.querySelectorAll('[data-spot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = currentSpotlightItems[Number(btn.dataset.spotIdx)];
        closeSpotlight();
        if (chosen) chosen.run();
      });
    });
  }

  /* -------------------- Note Creation & Formatting Helpers -------------------- */
  function createNewNote() {
    const note = {
      id: uid('note'),
      title: 'Untitled Note',
      tag: 'notes',
      pinned: false,
      updatedAt: Date.now(),
      body: ''
    };
    state.notes.unshift(note);
    state.activeNoteId = note.id;
    saveState();
    renderNotesAtelier();
    document.getElementById('notes-atelier-shell').classList.add('mobile-detail-open');
    setTimeout(() => document.getElementById('note-title-input').focus(), 40);
  }

  function applyMarkdownFormat(fmt) {
    const area = document.getElementById('note-body-textarea');
    const note = state.notes.find((n) => n.id === state.activeNoteId);
    if (!area || !note) return;

    const start = area.selectionStart;
    const end = area.selectionEnd;
    const selected = area.value.slice(start, end);
    let insert = selected;

    if (fmt === 'h1') insert = `\n# ${selected || 'Heading 1'}\n`;
    else if (fmt === 'h2') insert = `\n## ${selected || 'Heading 2'}\n`;
    else if (fmt === 'bold') insert = `**${selected || 'bold text'}**`;
    else if (fmt === 'italic') insert = `*${selected || 'italic text'}*`;
    else if (fmt === 'bullet') insert = `\n- ${selected || 'List item'}`;
    else if (fmt === 'check') insert = `\n- [ ] ${selected || 'Action item'}`;
    else if (fmt === 'quote') insert = `\n> ${selected || 'Quote'}`;
    else if (fmt === 'code') insert = `\n\`\`\`\n${selected || 'code'}\n\`\`\`\n`;

    area.value = area.value.slice(0, start) + insert + area.value.slice(end);
    note.body = area.value;
    note.updatedAt = Date.now();
    saveState();
    updateNoteStats(note.body);
    area.focus();
  }

  /* -------------------- Escape HTML Helper -------------------- */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* -------------------- Master Render -------------------- */
  function renderAll() {
    applyPreferences();
    renderTimer();
    renderOverview();
    renderTasksStudio();
    renderNotesAtelier();
    renderHabitLab();
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    // Cursor-tracking specular highlight
    document.addEventListener('pointermove', (e) => {
      if (state.prefs.reducedMotion) return;
      const card = e.target.closest('.specular-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });

    // Bottom Dock & Brand Navigation
    document.querySelectorAll('.dock-item[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.nav));
    });
    document.querySelectorAll('[data-nav-target]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.navTarget));
    });
    document.getElementById('brand-home-btn').addEventListener('click', () => switchView('overview'));
    document.getElementById('top-focus-pill').addEventListener('click', () => switchView('overview'));

    // Dock Quick Add (+) context-aware action
    document.getElementById('dock-quick-add-btn').addEventListener('click', () => {
      if (state.activeView === 'notes') {
        createNewNote();
      } else if (state.activeView === 'habits') {
        openHabitModal();
      } else {
        switchView('tasks');
        setTimeout(() => document.getElementById('task-title-input').focus(), 40);
      }
    });

    // Studio Preferences Popover
    const prefsTrigger = document.getElementById('prefs-trigger');
    const prefsPopover = document.getElementById('prefs-popover');
    prefsTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = prefsPopover.hidden;
      prefsPopover.hidden = !willOpen;
      prefsTrigger.setAttribute('aria-expanded', String(willOpen));
      AudioFX.play('tap');
    });
    document.getElementById('prefs-close-btn').addEventListener('click', () => {
      prefsPopover.hidden = true;
      prefsTrigger.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', (e) => {
      if (!prefsPopover.hidden && !prefsPopover.contains(e.target) && !prefsTrigger.contains(e.target)) {
        prefsPopover.hidden = true;
        prefsTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    // Theme Universe Selector
    document.querySelectorAll('#theme-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.prefs.theme = btn.dataset.themeVal;
        applyPreferences();
        saveState();
        AudioFX.play('tap');
      });
    });

    // Preview Viewport Selector
    document.querySelectorAll('#viewport-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.prefs.viewport = btn.dataset.viewportVal;
        applyPreferences();
        saveState();
        AudioFX.play('tap');
      });
    });

    // Blur Slider
    document.getElementById('blur-slider').addEventListener('input', (e) => {
      state.prefs.blur = Number(e.target.value);
      applyPreferences();
      saveState();
    });

    // Density Selector
    document.querySelectorAll('#density-selector .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.prefs.density = btn.dataset.densityVal;
        applyPreferences();
        saveState();
        AudioFX.play('tap');
      });
    });

    // Sound & Reduced Motion Toggles
    document.getElementById('sound-toggle').addEventListener('change', (e) => {
      state.prefs.sound = e.target.checked;
      saveState();
      if (state.prefs.sound) AudioFX.play('tap');
    });
    document.getElementById('motion-toggle').addEventListener('change', (e) => {
      state.prefs.reducedMotion = e.target.checked;
      applyPreferences();
      saveState();
    });

    // Export / Import / Reset Data
    document.getElementById('export-json-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `aether-workspace-${dateKey(0)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Workspace exported as JSON.');
    });

    const importInput = document.getElementById('import-json-input');
    document.getElementById('import-json-btn').addEventListener('click', () => importInput.click());
    importInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed.tasks || !parsed.habits || !parsed.notes) throw new Error('Invalid schema');
          state = { ...createDemoState(), ...parsed, focus: { ...createDemoState().focus, ...(parsed.focus || {}), running: false } };
          saveState();
          renderAll();
          showToast('Workspace restored from JSON backup.');
        } catch (_) {
          showToast('Invalid AETHER JSON backup file.');
        }
      };
      reader.readAsText(file);
      importInput.value = '';
    });

    document.getElementById('reset-demo-btn').addEventListener('click', () => {
      state = createDemoState();
      saveState();
      renderAll();
      showToast('Demo workspace restored.');
    });

    // Focus Timer Controls
    document.getElementById('timer-start-btn').addEventListener('click', toggleTimer);
    document.getElementById('timer-reset-btn').addEventListener('click', () => {
      clearInterval(timerInterval);
      state.focus.running = false;
      state.focus.remainingSec = state.focus.durationSec;
      AudioFX.play('tap');
      renderTimer();
    });
    document.getElementById('timer-plus5-btn').addEventListener('click', () => {
      state.focus.durationSec += 300;
      state.focus.remainingSec += 300;
      AudioFX.play('tap');
      renderTimer();
    });
    document.querySelectorAll('#timer-mode-btns .chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => setTimerMode(btn.dataset.mode, Number(btn.dataset.mins)));
    });
    document.getElementById('focus-task-select').addEventListener('change', (e) => {
      state.focus.linkedTaskId = e.target.value;
      saveState();
    });

    // Overview Quick Task Add
    document.getElementById('overview-quick-task-btn').addEventListener('click', () => {
      const inp = document.getElementById('overview-task-input');
      if (inp) inp.focus();
    });
    document.getElementById('overview-quick-task-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('overview-task-input');
      const title = inp.value.trim();
      if (!title) return;
      state.tasks.unshift({
        id: uid('task'),
        title,
        notes: '',
        status: 'todo',
        priority: 'high',
        quadrant: 'q1',
        dueDate: dateKey(0),
        tag: 'Priority',
        createdAt: Date.now(),
        subtasks: []
      });
      inp.value = '';
      saveState();
      AudioFX.play('complete');
      renderAll();
    });

    // Tasks Studio Composer & Switchers
    document.getElementById('tasks-create-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const titleEl = document.getElementById('task-title-input');
      const title = titleEl.value.trim();
      if (!title) return;
      state.tasks.unshift({
        id: uid('task'),
        title,
        notes: '',
        status: 'todo',
        priority: document.getElementById('task-priority-input').value,
        quadrant: document.getElementById('task-quadrant-input').value,
        dueDate: document.getElementById('task-due-input').value || dateKey(0),
        tag: '',
        createdAt: Date.now(),
        subtasks: []
      });
      titleEl.value = '';
      saveState();
      AudioFX.play('complete');
      renderAll();
    });

    document.querySelectorAll('#tasks-view-switcher .seg-pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.taskViewMode = btn.dataset.taskView;
        saveState();
        AudioFX.play('tap');
        renderTasksStudio();
      });
    });

    document.querySelectorAll('#task-status-filters .chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.taskStatusFilter = btn.dataset.filterStatus;
        renderTasksStudio();
      });
    });

    document.getElementById('task-priority-filter').addEventListener('change', (e) => {
      state.taskPriorityFilter = e.target.value;
      renderTasksStudio();
    });

    document.getElementById('task-sort-select').addEventListener('change', (e) => {
      state.taskSort = e.target.value;
      renderTasksStudio();
    });

    // Kanban & Matrix Drag-and-Drop Zones
    document.querySelectorAll('.kanban-dropzone').forEach((zone) => {
      zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('drag-over'); });
      zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        const id = e.dataTransfer.getData('text/plain');
        if (id) moveTaskStatus(id, zone.dataset.status);
      });
    });

    document.querySelectorAll('.quadrant-list').forEach((zone) => {
      zone.addEventListener('dragover', (e) => e.preventDefault());
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData('text/plain');
        const task = state.tasks.find((t) => t.id === id);
        if (task) {
          task.quadrant = zone.dataset.quadrant;
          saveState();
          AudioFX.play('tap');
          renderTasksStudio();
        }
      });
    });

    // Task Inspector Drawer Events
    document.getElementById('close-inspector-btn').addEventListener('click', closeTaskInspector);
    document.getElementById('task-inspector-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'task-inspector-backdrop') closeTaskInspector();
    });

    document.getElementById('inspector-subtask-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const task = state.tasks.find((t) => t.id === inspectingTaskId);
      const inp = document.getElementById('inspector-subtask-input');
      const val = inp.value.trim();
      if (!task || !val) return;
      task.subtasks = task.subtasks || [];
      task.subtasks.push({ id: uid('st'), title: val, done: false });
      inp.value = '';
      saveState();
      renderInspectorSubtasks(task);
      renderTasksStudio();
    });

    document.getElementById('inspector-save-btn').addEventListener('click', () => {
      const task = state.tasks.find((t) => t.id === inspectingTaskId);
      if (!task) return;
      const newTitle = document.getElementById('inspector-title').value.trim();
      if (newTitle) task.title = newTitle;
      task.status = document.getElementById('inspector-status').value;
      task.priority = document.getElementById('inspector-priority').value;
      task.quadrant = document.getElementById('inspector-quadrant').value;
      task.dueDate = document.getElementById('inspector-due').value;
      task.tag = document.getElementById('inspector-tag').value.trim();
      task.notes = document.getElementById('inspector-notes').value;
      saveState();
      closeTaskInspector();
      AudioFX.play('complete');
      renderAll();
    });

    document.getElementById('inspector-delete-btn').addEventListener('click', () => {
      const idx = state.tasks.findIndex((t) => t.id === inspectingTaskId);
      if (idx === -1) return;
      const [removed] = state.tasks.splice(idx, 1);
      saveState();
      closeTaskInspector();
      AudioFX.play('delete');
      renderAll();
      showToast(`Deleted "${removed.title}"`, () => {
        state.tasks.splice(idx, 0, removed);
        saveState();
        renderAll();
      });
    });

    // Notes Atelier Events
    document.getElementById('new-note-btn').addEventListener('click', createNewNote);
    document.getElementById('notes-search-input').addEventListener('input', (e) => {
      state.noteSearch = e.target.value;
      renderNotesAtelier();
    });
    document.getElementById('notes-mobile-back-btn').addEventListener('click', () => {
      document.getElementById('notes-atelier-shell').classList.remove('mobile-detail-open');
    });

    document.getElementById('note-title-input').addEventListener('input', (e) => {
      const note = state.notes.find((n) => n.id === state.activeNoteId);
      if (!note) return;
      note.title = e.target.value;
      note.updatedAt = Date.now();
      saveState();
      renderNotesAtelier();
    });

    document.getElementById('note-body-textarea').addEventListener('input', (e) => {
      const note = state.notes.find((n) => n.id === state.activeNoteId);
      if (!note) return;
      note.body = e.target.value;
      note.updatedAt = Date.now();
      saveState();
      updateNoteStats(note.body);
    });

    document.getElementById('note-tag-input').addEventListener('input', (e) => {
      const note = state.notes.find((n) => n.id === state.activeNoteId);
      if (!note) return;
      note.tag = e.target.value.replace(/^#/, '').trim();
      saveState();
      renderNotesAtelier();
    });

    document.getElementById('note-pin-btn').addEventListener('click', () => {
      const note = state.notes.find((n) => n.id === state.activeNoteId);
      if (!note) return;
      note.pinned = !note.pinned;
      saveState();
      AudioFX.play('tap');
      renderNotesAtelier();
    });

    document.getElementById('note-zen-btn').addEventListener('click', () => {
      state.zenMode = !state.zenMode;
      document.getElementById('notes-atelier-shell').classList.toggle('zen-mode', state.zenMode);
      AudioFX.play('tap');
    });

    document.getElementById('note-to-task-btn').addEventListener('click', () => {
      const note = state.notes.find((n) => n.id === state.activeNoteId);
      if (!note) return;
      state.tasks.unshift({
        id: uid('task'),
        title: note.title || 'Follow up on note',
        notes: note.body.slice(0, 240),
        status: 'todo',
        priority: 'medium',
        quadrant: 'q2',
        dueDate: dateKey(0),
        tag: note.tag || 'Note',
        createdAt: Date.now(),
        subtasks: []
      });
      saveState();
      AudioFX.play('complete');
      renderTasksStudio();
      showToast('Converted note into a task!');
    });

    document.getElementById('note-delete-btn').addEventListener('click', () => {
      const idx = state.notes.findIndex((n) => n.id === state.activeNoteId);
      if (idx === -1) return;
      const [removed] = state.notes.splice(idx, 1);
      state.activeNoteId = state.notes[0] ? state.notes[0].id : null;
      document.getElementById('notes-atelier-shell').classList.remove('mobile-detail-open');
      saveState();
      AudioFX.play('delete');
      renderNotesAtelier();
      showToast(`Deleted note "${removed.title || 'Untitled'}"`, () => {
        state.notes.splice(idx, 0, removed);
        state.activeNoteId = removed.id;
        saveState();
        renderNotesAtelier();
      });
    });

    document.querySelectorAll('.formatting-toolbar .fmt-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyMarkdownFormat(btn.dataset.fmt));
    });

    // Habit Lab Events (Create, Modify, Delete & Undo)
    document.getElementById('open-new-habit-btn').addEventListener('click', () => openHabitModal(null));
    document.getElementById('close-habit-modal-btn').addEventListener('click', closeHabitModal);
    document.getElementById('cancel-habit-modal-btn').addEventListener('click', closeHabitModal);
    document.getElementById('habit-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'habit-modal-backdrop') closeHabitModal();
    });

    document.querySelectorAll('#habit-emoji-picker .emoji-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#habit-emoji-picker .emoji-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    document.querySelectorAll('#habit-color-picker .color-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#habit-color-picker .color-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    document.getElementById('habit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('habit-edit-id').value;
      const title = document.getElementById('habit-title-input').value.trim();
      if (!title) return;
      const ritual = document.getElementById('habit-ritual-input').value;
      const goal = Number(document.getElementById('habit-goal-input').value) || 5;
      const activeEmojiBtn = document.querySelector('#habit-emoji-picker .emoji-opt.active');
      const activeColorBtn = document.querySelector('#habit-color-picker .color-opt.active');
      const emoji = activeEmojiBtn ? activeEmojiBtn.dataset.emoji : '🧘';
      const color = activeColorBtn ? activeColorBtn.dataset.color : '#38bdf8';

      if (editId) {
        const existing = state.habits.find((h) => h.id === editId);
        if (existing) {
          existing.title = title;
          existing.ritual = ritual;
          existing.goal = goal;
          existing.emoji = emoji;
          existing.color = color;
          showToast(`Updated "${title}"`);
        }
      } else {
        state.habits.push({
          id: uid('hab'),
          title,
          ritual,
          goal,
          emoji,
          color,
          completedDates: []
        });
        showToast(`Added "${title}" ritual`);
      }

      saveState();
      closeHabitModal();
      AudioFX.play('complete');
      renderAll();
    });

    // Delete Habit Confirmation Events
    document.getElementById('cancel-delete-habit-btn').addEventListener('click', closeDeleteHabitModal);
    document.getElementById('delete-habit-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'delete-habit-backdrop') closeDeleteHabitModal();
    });
    document.getElementById('confirm-delete-habit-btn').addEventListener('click', () => {
      if (!pendingDeleteHabitId) return;
      const idx = state.habits.findIndex((h) => h.id === pendingDeleteHabitId);
      if (idx !== -1) {
        const [removed] = state.habits.splice(idx, 1);
        saveState();
        AudioFX.play('delete');
        renderAll();
        showToast(`Deleted "${removed.title}"`, () => {
          state.habits.splice(idx, 0, removed);
          saveState();
          renderAll();
        });
      }
      closeDeleteHabitModal();
    });

    document.querySelectorAll('#habit-ritual-filters .chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.habitRitualFilter = btn.dataset.ritual;
        renderHabitLab();
      });
    });

    // Spotlight Command Palette Events
    document.getElementById('spotlight-trigger').addEventListener('click', openSpotlight);
    document.getElementById('spotlight-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'spotlight-backdrop') closeSpotlight();
    });
    document.getElementById('spotlight-input').addEventListener('input', (e) => {
      spotlightSelectedIdx = 0;
      renderSpotlightResults(e.target.value);
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const backdrop = document.getElementById('spotlight-backdrop');
        if (backdrop.hidden) openSpotlight();
        else closeSpotlight();
        return;
      }

      const spotOpen = !document.getElementById('spotlight-backdrop').hidden;
      if (spotOpen) {
        if (e.key === 'Escape') closeSpotlight();
        else if (e.key === 'ArrowDown') {
          e.preventDefault();
          spotlightSelectedIdx = (spotlightSelectedIdx + 1) % Math.max(1, currentSpotlightItems.length);
          renderSpotlightResults(document.getElementById('spotlight-input').value);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          spotlightSelectedIdx = (spotlightSelectedIdx - 1 + currentSpotlightItems.length) % Math.max(1, currentSpotlightItems.length);
          renderSpotlightResults(document.getElementById('spotlight-input').value);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const chosen = currentSpotlightItems[spotlightSelectedIdx];
          closeSpotlight();
          if (chosen) chosen.run();
        }
        return;
      }

      if (e.key === 'Escape') {
        closeTaskInspector();
        closeHabitModal();
        closeDeleteHabitModal();
        document.getElementById('prefs-popover').hidden = true;
        if (state.zenMode) {
          state.zenMode = false;
          document.getElementById('notes-atelier-shell').classList.remove('zen-mode');
        }
      }
    });
  }

  /* -------------------- Register Service Worker for Offline PWA -------------------- */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  /* -------------------- Bootstrap -------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateStaticIcons();
    updateClockAndGreeting();
    setInterval(updateClockAndGreeting, 15000);
    bindEvents();
    switchView(state.activeView || 'overview');
    registerServiceWorker();
  });
})();
