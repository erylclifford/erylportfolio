/* ==========================================================================
   Eryl Clifford — Interactive Portfolio Engine (Zero-Dependency Vanilla JS)
   ========================================================================== */

(() => {
  'use strict';

  const EMAIL_ADDRESS = 'erylclifford@gmail.com';

  /* ─── 1. Structured Case Study Data ───────────────────────────────────── */
  const CASE_STUDIES = {
    dpe: {
      id: 'dpe',
      category: 'Featured · Enterprise Learning Redesign · Feb 2026',
      title: 'DPE Learning App — Dubai Petroleum',
      client: 'Dubai Petroleum (5,000+ Employees)',
      role: 'Lead Product Designer (End-to-End UX/UI)',
      platforms: 'Responsive Web & Mobile App',
      images: [
        { src: 'assets/dpe-dashboard.png', label: 'Redesigned Dashboard UI' },
        { src: 'assets/dpe-mockup.png', label: 'Multi-Device Mockup' }
      ],
      kpis: [
        { num: '5,000+', label: 'Active employees across Dubai Petroleum' },
        { num: '12', label: 'Critical usability bottlenecks resolved' },
        { num: '60 Days', label: 'To measurable course completion uplift' }
      ],
      challenge:
        'Dubai Petroleum employees needed to complete mandatory safety and technical certifications alongside demanding operational schedules, yet the legacy LMS buried overdue courses, lacked clear progress cues, and created high drop-off on mobile.',
      approach:
        'I conducted competitive benchmarking across enterprise learning platforms and ran moderated usability testing to isolate 12 high-friction pain points. I restructured the experience around an actionable "Continue Learning" hero card, real-time KPI counters (Active, Completed, Avg. Progress, Overdue), and one-tap resume flows.',
      before: [
        'Mandatory overdue courses hidden 3 levels deep in menus',
        'No time-remaining estimates for busy field & offshore staff',
        'Fragmented desktop-only tables that broke on mobile screens'
      ],
      after: [
        'At-a-glance Overdue & Active KPI cards right on login',
        'Explicit "Time Spent vs. Est. Time Left" module breakdown',
        'Unified responsive card architecture driving 60-day completion lift'
      ],
      tags: ['Figma', 'Moderated Usability Testing', 'Competitive Benchmarking', 'Dashboard UX', 'Mobile Design']
    },
    dolphin: {
      id: 'dolphin',
      category: 'Enterprise UX & Information Architecture · Aug 2024 – Jun 2025',
      title: 'Dolphin Energy — Document Management System',
      client: 'Dolphin Energy · Abu Dhabi, UAE (500+ Employees)',
      role: 'Senior Product Designer',
      platforms: 'Microsoft Power Apps · Web & Mobile',
      images: [
        { src: 'assets/dolphin-mockup.png', label: 'Desktop & Mobile DMS Workspace' }
      ],
      kpis: [
        { num: '↓ 40%', label: 'Average document retrieval time' },
        { num: '500+', label: 'Daily enterprise users in Abu Dhabi' },
        { num: '100%', label: 'Shipped within Power Apps constraints' }
      ],
      challenge:
        'Engineers and operations teams at Dolphin Energy relied on a sprawling legacy intranet where locating critical SOPs, approvals, and project documents required repetitive folder hunting and tribal knowledge.',
      approach:
        'Working closely with Power Apps engineers from day one, I redesigned the information architecture around role-adapted dashboards, a persistent Favourites Folder, conversational iHUB Copilot prompt starters, and a chronological Timeline View that respected strict platform component limits.',
      before: [
        'Deep nested SharePoint-style trees causing slow retrieval',
        'Zero personalisation across distinct operational roles',
        'Custom UI concepts often rejected due to Power Apps limits'
      ],
      after: [
        'One-click Favourites Folder & recent activity Timeline View',
        'Guided Copilot prompt chips for natural-language lookup',
        '40% faster document retrieval with zero engineering rework'
      ],
      tags: ['Information Architecture', 'Microsoft Power Apps', 'Enterprise Intranet', 'Figma', 'Stakeholder Workshops']
    },
    almarai: {
      id: 'almarai',
      category: 'Design System & AI-Augmented UX · Dec 2025 – Present',
      title: 'Almarai — Quality & Event Management Suite',
      client: 'Almarai · GCC Operations',
      role: 'Senior Product Designer · Systems & AI Workflow',
      platforms: 'Web, iOS/Android Phone & Plant Floor Tablet',
      images: [
        { src: 'assets/almarai-dashboard.png', label: 'Unified Mobile + Web Task Suite' },
        { src: 'assets/almarai-mockup.png', label: 'Cross-Device System Mockup' }
      ],
      kpis: [
        { num: '2 Apps', label: 'Unified under one tokenised system' },
        { num: '3 Form Factors', label: 'Web, Phone & Plant Tablet parity' },
        { num: 'AI-First', label: 'Accelerated concept-to-wireframe cycles' }
      ],
      challenge:
        'Quality inspectors on production floors and supervisors in control rooms needed two interconnected applications — Quality Inspection and Event Management — to feel effortless whether used one-handed on a phone or on a widescreen desktop.',
      approach:
        'I established a shared multi-platform design token foundation and integrated Figma AI, Claude, and ChatGPT into early ideation and edge-case mapping. This compressed wireframe iteration cycles dramatically and enabled rapid live alignment with operations stakeholders.',
      before: [
        'Disconnected workflows between floor mobile logs and web tables',
        'Slow multi-week wireframe cycles before stakeholder sign-off',
        'High cognitive load when triaging overdue safety audits'
      ],
      after: [
        'Cohesive status-coded task system across phone, tablet, and web',
        'Rapid AI-assisted prototyping for early stakeholder validation',
        'Instant ad-hoc logsheet initiation & clear priority badges'
      ],
      tags: ['Design Tokens', 'Figma AI', 'Claude & ChatGPT', 'Multi-Platform UX', 'Enterprise Operations']
    },
    novicore: {
      id: 'novicore',
      category: 'Brand Identity & Web Platform · May 2025 – Dec 2025',
      title: 'NoviCore — Corporate Platform & Website Redesign',
      client: 'Novigo Solutions (Cross-Functional Squad of 6)',
      role: 'Lead Product & Brand Designer',
      platforms: 'Responsive Web & Internal Portal',
      images: [
        { src: 'assets/novicore-mockup.png', label: 'NoviCore Portal & Responsive System' }
      ],
      kpis: [
        { num: '↓ ~35%', label: 'Key user task completion time' },
        { num: 'n = 5', label: 'Structured qualitative user interviews' },
        { num: '6-Person', label: 'Cross-functional team led end-to-end' }
      ],
      challenge:
        'As the company scaled globally, its digital presence and core portal no longer reflected its engineering maturity, and users struggled to navigate core apps, billing workflows, and service offerings efficiently.',
      approach:
        'Leading UX across a 6-member cross-functional team, I ran structured user interviews (n=5) to pinpoint navigation friction, crafted a fresh visual identity system (typography, accessible colour palette, component guidelines), and redesigned every page around validated user tasks.',
      before: [
        'Inconsistent visual language accumulated over organic growth',
        'Unclear hierarchy across billing, apps, and corporate pages',
        'No documented typography or colour governance for developers'
      ],
      after: [
        ' ~35% reduction in key task completion time post-launch',
        'Search-first hub with clear Recent & General App modules',
        'Complete brand & UI guideline kit adopted across the team'
      ],
      tags: ['User Interviews', 'Brand Identity', 'Design Guidelines', 'Visual Design', 'Figma']
    }
  };

  const CASE_ORDER = ['dpe', 'dolphin', 'almarai', 'novicore'];

  /* ─── 2. Process Stepper Content ──────────────────────────────────────── */
  const PROCESS_STEPS = [
    {
      metric: '20+ Stakeholder Interviews / Year',
      title: 'Uncovering real operational bottlenecks before drawing pixels',
      desc: 'Enterprise software fails when it models org charts instead of daily human workflows. I run structured stakeholder interviews, contextual inquiry, and competitive benchmarking to align product managers, engineers, and business leads around validated user pain points.',
      deliverables: [
        'Stakeholder & end-user interview synthesis',
        'Jobs-to-be-Done (JTBD) & opportunity mapping',
        'Competitive UX benchmarking scorecards',
        'Technical constraint alignment (e.g., Power Apps)'
      ]
    },
    {
      metric: '↓ 40% Information Retrieval Friction',
      title: 'Structuring clarity across dense roles, permissions & data',
      desc: 'Before touching visual polish, I map role-adapted information architectures and task flows that strip out redundant clicks — turning sprawling legacy portals into predictable, scannable workspaces.',
      deliverables: [
        'Role-based Information Architecture (IA)',
        'End-to-end user journey & state blueprints',
        'Low-fidelity structural wireflows',
        'Edge-case, empty-state & error-recovery flows'
      ]
    },
    {
      metric: 'Compressed Concept-to-Wireframe Cycles',
      title: 'AI-augmented ideation for faster stakeholder conviction',
      desc: 'I integrate Figma AI, Claude, and ChatGPT into early exploration — stress-testing copy, generating realistic enterprise data tables, and iterating multiple layout hypotheses rapidly so stakeholders react to tangible flows in days, not weeks.',
      deliverables: [
        'AI-accelerated interactive wireframes',
        'Realistic domain microcopy & table datasets',
        'Multi-device responsive concept variants',
        'Live stakeholder walkthrough prototypes'
      ]
    },
    {
      metric: '80+ Components · 100% WCAG 2.1 AA',
      title: 'Tokenised design systems built for scale & inclusion',
      desc: 'Every screen is powered by reusable Figma components, semantic colour/spacing tokens, and strict WCAG 2.1 AA contrast and keyboard focus standards — ensuring multi-platform consistency across iOS, Android, macOS, Windows, and Web.',
      deliverables: [
        '80+ variant Figma component architecture',
        'Semantic light/dark & multi-brand tokens',
        'WCAG 2.1 AA contrast, focus & target audits',
        'Responsive phone, tablet & desktop rules'
      ]
    },
    {
      metric: '-30% UI Build Effort · ~2 Days Saved / Sprint',
      title: 'Moderated validation & zero-guesswork engineering handoff',
      desc: 'I validate prototypes through 12+ moderated usability tests per year, refine based on behavioural evidence, and deliver developer-ready specs that cut UI implementation effort by 30% and save ~2 days every sprint.',
      deliverables: [
        'Moderated usability test scripts & severity logs',
        'Annotated token & interaction redline specs',
        'Sprint QA pairing with frontend engineers',
        '30–60 day post-launch metric tracking'
      ]
    }
  ];

  /* ─── 3. Field Notes / Writing Content ────────────────────────────────── */
  const ARTICLES = {
    a11y: {
      tag: 'Accessibility · 4 min read brief',
      title: 'Why accessibility-first design is also better enterprise business',
      lead: 'In high-stakes enterprise tools — from plant-floor tablets at Almarai to offshore training modules at Dubai Petroleum — accessibility isn’t a compliance checkbox; it’s a direct multiplier on task speed and error reduction.',
      points: [
        'High-contrast typography (WCAG 2.1 AA+) improves legibility in bright warehouse and field environments for 100% of workers.',
        'Predictable keyboard focus states and generous tap targets reduce input errors for power users processing dozens of forms per shift.',
        'Baking contrast and focus rules into foundational design tokens eliminates expensive late-stage accessibility retrofits.'
      ],
      topicPreset: 'Thoughts on Accessibility-First Enterprise UX'
    },
    ai: {
      tag: 'AI + Design · 5 min read brief',
      title: 'How I used AI tools to compress my concept-to-wireframe cycle',
      lead: 'Pairing human UX judgment with Figma AI, Claude, and ChatGPT transformed how quickly I move from ambiguous stakeholder requirements to testable multi-device prototypes.',
      points: [
        'Using LLMs to synthesise raw interview transcripts and stress-test edge cases ("what happens when an inspection is overdue and offline?") before wireframing.',
        'Generating authentic domain data (realistic safety audit logs rather than Lorem Ipsum) so stakeholders immediately spot workflow gaps.',
        'Spending saved mechanical wireframe hours where human craft matters most: moderated user testing and systems architecture.'
      ],
      topicPreset: 'AI-Augmented Product Design Workflows'
    },
    tokens: {
      tag: 'Design Systems · 4 min read brief',
      title: 'Design tokens: the real bridge between design and engineering',
      lead: 'Scaling an 80+ component library taught me that components alone don’t prevent drift — shared semantic naming between Figma and code is what unlocks a 30% faster UI build.',
      points: [
        'Naming tokens by intent (--accent, --surface-elevated, --danger-soft) rather than raw hex codes makes dark mode and multi-brand theming effortless.',
        'Documenting spacing, radius, and state tokens cut designer–developer Slack back-and-forth and saved ~2 days per sprint.',
        'Try the Interactive Token Lab right on this portfolio to see semantic tokens updating live!'
      ],
      topicPreset: 'Design Tokens & Engineering Handoff'
    },
    research: {
      tag: 'UX Research · 5 min read brief',
      title: 'What 20+ stakeholder interviews taught me about enterprise UX',
      lead: 'When redesigning internal systems like Dolphin Energy’s DMS or NoviCore, the loudest feature request in a kickoff room is rarely the root usability problem.',
      points: [
        'Ask users to share their screen and perform yesterday’s hardest task — workarounds (like personal Excel trackers) reveal the highest-ROI UX opportunities.',
        'Involving engineering leads in research synthesis builds shared empathy and surfaces platform constraints (such as Power Apps) early.',
        'Framing UX proposals around measurable time saved (↓ 40% retrieval time) wins executive buy-in far faster than aesthetic arguments.'
      ],
      topicPreset: 'Enterprise UX Research & Stakeholder Alignment'
    }
  };

  /* ─── 4. Accent Metadata (Verified Contrast Ratios) ───────────────────── */
  const ACCENT_META = {
    cobalt: { label: '--accent: Cobalt (#2563EB)', contrast: '✓ 5.17:1 · WCAG AA Pass' },
    emerald: { label: '--accent: Emerald (#047857)', contrast: '✓ 5.48:1 · WCAG AA Pass' },
    violet: { label: '--accent: Violet (#6D28D9)', contrast: '✓ 7.02:1 · WCAG AAA Pass' },
    terracotta: { label: '--accent: Amber (#C2410C)', contrast: '✓ 5.18:1 · WCAG AA Pass' }
  };

  const RADIUS_META = {
    sharp: 'Sharp (6px)',
    balanced: 'Balanced (16px)',
    soft: 'Soft (22px)'
  };

  /* ─── 5. Helpers: Toast & Clipboard ───────────────────────────────────── */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const text = document.getElementById('toastText');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      showToast('✓ Copied erylclifford@gmail.com');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = EMAIL_ADDRESS;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('✓ Copied erylclifford@gmail.com');
    }
  }

  /* ─── 6. Theme, Accent & Radius Token Engine ──────────────────────────── */
  const root = document.documentElement;

  function applyTheme(theme, announce = false) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    try { localStorage.setItem('ec_theme', theme); } catch {}
    if (announce) showToast(theme === 'dark' ? '🌙 Dark mode activated' : '☀️ Light mode activated');
  }

  function toggleTheme() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark', true);
  }

  function applyAccent(accent, announce = false) {
    if (!ACCENT_META[accent]) return;
    root.setAttribute('data-accent', accent);
    try { localStorage.setItem('ec_accent', accent); } catch {}

    document.querySelectorAll('[data-set-accent]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.setAccent === accent);
    });
    const nameEl = document.getElementById('activeAccentName');
    const wcagEl = document.getElementById('wcagContrastText');
    if (nameEl) nameEl.textContent = ACCENT_META[accent].label;
    if (wcagEl) wcagEl.textContent = ACCENT_META[accent].contrast;
    if (announce) showToast(`🎨 Accent token set to ${accent}`);
  }

  function applyRadius(radius, announce = false) {
    if (!RADIUS_META[radius]) return;
    root.setAttribute('data-radius', radius);
    try { localStorage.setItem('ec_radius', radius); } catch {}

    document.querySelectorAll('[data-set-radius]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.setRadius === radius);
    });
    const radEl = document.getElementById('activeRadiusName');
    if (radEl) radEl.textContent = RADIUS_META[radius];
    if (announce) showToast(`📐 Geometry token set to ${RADIUS_META[radius]}`);
  }

  /* Sync initial token UI state */
  applyAccent(root.getAttribute('data-accent') || 'cobalt', false);
  applyRadius(root.getAttribute('data-radius') || 'balanced', false);

  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);

  document.querySelectorAll('[data-set-accent]').forEach((btn) => {
    btn.addEventListener('click', () => applyAccent(btn.dataset.setAccent, true));
  });

  document.querySelectorAll('[data-set-radius]').forEach((btn) => {
    btn.addEventListener('click', () => applyRadius(btn.dataset.setRadius, true));
  });

  /* Developer Redline Inspect Mode */
  const inspectSwitch = document.getElementById('inspectSwitch');
  const sandbox = document.getElementById('componentSandbox');
  inspectSwitch?.addEventListener('click', () => {
    const next = inspectSwitch.getAttribute('aria-checked') !== 'true';
    inspectSwitch.setAttribute('aria-checked', String(next));
    sandbox?.classList.toggle('inspect-mode', next);
    showToast(next ? '🔍 Token redline specs enabled' : 'Token redline specs hidden');
  });

  document.getElementById('resetTokensBtn')?.addEventListener('click', () => {
    applyAccent('cobalt', false);
    applyRadius('balanced', false);
    inspectSwitch?.setAttribute('aria-checked', 'false');
    sandbox?.classList.remove('inspect-mode');
    showToast('↺ Restored default design tokens');
  });

  /* Interactive Checklist inside Component Sandbox */
  function updateSandboxProgress() {
    const tasks = document.querySelectorAll('.sandbox-task');
    const checked = document.querySelectorAll('.sandbox-task.checked');
    const pct = tasks.length ? Math.round((checked.length / tasks.length) * 100) : 0;
    const fill = document.getElementById('sandboxProgressFill');
    const label = document.getElementById('sandboxProgressPct');
    if (fill) fill.style.width = `${pct}%`;
    if (label) label.textContent = `${pct}%`;
  }

  document.querySelectorAll('.sandbox-task').forEach((task) => {
    const toggle = () => {
      const isChecked = task.classList.toggle('checked');
      task.setAttribute('aria-checked', String(isChecked));
      updateSandboxProgress();
    };
    task.addEventListener('click', toggle);
    task.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    });
  });

  /* ─── 7. Live Udupi IST Clock & Timezone Overlap Helper ───────────────── */
  function updateClocks() {
    const clockEl = document.getElementById('liveClock');
    if (clockEl) {
      try {
        const nowIST = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(new Date());
        clockEl.textContent = `${nowIST.toUpperCase()} IST`;
      } catch {
        clockEl.textContent = 'UTC+5:30 IST';
      }
    }
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  /* Calculate visitor timezone diff relative to IST (+330 mins) */
  const tzEl = document.getElementById('tzComparisonText');
  if (tzEl) {
    try {
      const visitorZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const visitorOffsetMin = -new Date().getTimezoneOffset(); // minutes ahead of UTC
      const istOffsetMin = 330; // UTC+5:30
      const diffHours = (istOffsetMin - visitorOffsetMin) / 60;
      if (diffHours === 0) {
        tzEl.textContent = `🌏 You're in the same timezone as Eryl (${visitorZone || 'IST'}) — easy real-time collaboration!`;
      } else {
        const abs = Math.abs(diffHours);
        const dir = diffHours > 0 ? 'ahead of' : 'behind';
        tzEl.textContent = `🌏 Udupi, India (IST) is ${abs}h ${dir} your local time (${visitorZone || 'local'}) — flexible daily overlap.`;
      }
    } catch {}
  }

  /* ─── 8. Navigation, Scroll Progress, Active Spy & Reveal ─────────────── */
  const progressEl = document.getElementById('scrollProgress');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('#navLinks a'));

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressEl && docHeight > 0) {
      progressEl.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    let currentId = '';
    for (const sec of sections) {
      if (scrollTop >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu drawer */
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer?.classList.remove('open');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  /* IntersectionObserver for Reveal + Count-Up Stats */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('.metric-count:not(.counted)').forEach(animateCounter);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  function animateCounter(el) {
    el.classList.add('counted');
    const raw = el.dataset.target || '0';
    const target = parseFloat(raw);
    const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
    const suffix = el.dataset.suffix || '';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = `${target.toFixed(decimals)}${suffix}`;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = `${decimals ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ─── 9. Work Filtering & Live Mockup/UI Stage Switcher ───────────────── */
  const filterBtns = document.querySelectorAll('#projectFilters .filter-chip');
  const caseCards = document.querySelectorAll('.case-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      caseCards.forEach((card) => {
        const cats = (card.dataset.categories || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* Toggle between Device Mockup and High-Res Live UI inside project cards */
  document.querySelectorAll('.stage-view-toggle').forEach((group) => {
    const card = group.closest('.case-card');
    const img = card?.querySelector('.case-stage-img');
    const buttons = group.querySelectorAll('.stage-view-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        if (img && btn.dataset.img) {
          img.src = btn.dataset.img;
          img.classList.toggle('is-screen', btn.dataset.mode === 'screen');
        }
      });
    });
  });

  /* ─── 10. Interactive Process Stepper & Card Spotlight ────────────────── */
  const processTabs = document.querySelectorAll('.process-tab');
  processTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.dataset.step || '0', 10);
      const data = PROCESS_STEPS[idx];
      if (!data) return;

      processTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      document.getElementById('processDetailMetric').textContent = data.metric;
      document.getElementById('processDetailTitle').textContent = data.title;
      document.getElementById('processDetailDesc').textContent = data.desc;
      const list = document.getElementById('processDeliverables');
      list.innerHTML = data.deliverables.map((item) => `<li>${item}</li>`).join('');
    });
  });

  /* Radial hover spotlight on Capability Cards */
  document.querySelectorAll('.cap-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  /* ─── 11. Accessible Modal Manager (Case Studies & Field Notes) ───────── */
  let activeModal = null;
  let lastFocusedEl = null;
  let currentCaseId = 'dpe';

  function openModal(modalEl) {
    if (!modalEl) return;
    lastFocusedEl = document.activeElement;
    activeModal = modalEl;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const focusTarget = modalEl.querySelector('input, button');
    setTimeout(() => focusTarget?.focus(), 40);
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    activeModal = null;
    lastFocusedEl?.focus();
  }

  /* Render Case Study Modal */
  const csModal = document.getElementById('caseStudyModal');
  function renderCaseStudy(id) {
    const cs = CASE_STUDIES[id];
    if (!cs || !csModal) return;
    currentCaseId = id;

    document.getElementById('csModalCategory').textContent = cs.category;
    document.getElementById('csModalTitle').textContent = cs.title;

    const switcherHtml =
      cs.images.length > 1
        ? `<div style="display:flex;justify-content:center;gap:8px;margin-bottom:14px;">
            ${cs.images
              .map(
                (im, i) =>
                  `<button type="button" class="stage-view-btn ${i === 0 ? 'active' : ''}" data-cs-img="${im.src}" style="border:1px solid var(--border);padding:5px 12px;">${im.label}</button>`
              )
              .join('')}
           </div>`
        : '';

    const body = document.getElementById('csModalBody');
    body.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:16px;font-size:0.84rem;color:var(--text-subtle);padding-bottom:16px;border-bottom:1px solid var(--border);">
        <div><strong style="color:var(--text-heading);">Client:</strong> ${cs.client}</div>
        <div><strong style="color:var(--text-heading);">Role:</strong> ${cs.role}</div>
        <div><strong style="color:var(--text-heading);">Platforms:</strong> ${cs.platforms}</div>
      </div>

      <div class="cs-kpi-grid">
        ${cs.kpis
          .map(
            (k) => `
          <div class="cs-kpi-box">
            <div class="cs-kpi-num">${k.num}</div>
            <div class="cs-kpi-label">${k.label}</div>
          </div>`
          )
          .join('')}
      </div>

      <div class="cs-hero-visual">
        ${switcherHtml}
        <img id="csHeroImg" src="${cs.images[0].src}" alt="${cs.title} interface showcase" />
      </div>

      <div style="display:grid;gap:18px;margin-top:20px;">
        <div>
          <h3 style="font-size:1.05rem;margin-bottom:6px;">The Challenge</h3>
          <p style="color:var(--text-subtle);font-size:0.94rem;">${cs.challenge}</p>
        </div>
        <div>
          <h3 style="font-size:1.05rem;margin-bottom:6px;">Discovery &amp; Design Execution</h3>
          <p style="color:var(--text-subtle);font-size:0.94rem;">${cs.approach}</p>
        </div>
      </div>

      <div class="cs-section-grid">
        <div class="cs-compare-card before">
          <div class="cs-compare-title">✕ Legacy Experience</div>
          <ul class="cs-list">
            ${cs.before.map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </div>
        <div class="cs-compare-card after">
          <div class="cs-compare-title">✓ Redesigned Outcome</div>
          <ul class="cs-list">
            ${cs.after.map((a) => `<li>${a}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="tag-row" style="margin-bottom:0;">
        ${cs.tags.map((t) => `<span class="chip">${t}</span>`).join('')}
      </div>
    `;

    body.scrollTop = 0;

    body.querySelectorAll('[data-cs-img]').forEach((btn) => {
      btn.addEventListener('click', () => {
        body.querySelectorAll('[data-cs-img]').forEach((b) => b.classList.toggle('active', b === btn));
        const heroImg = document.getElementById('csHeroImg');
        if (heroImg) heroImg.src = btn.dataset.csImg;
      });
    });
  }

  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderCaseStudy(btn.dataset.openCase);
      openModal(csModal);
    });
  });

  document.getElementById('csModalClose')?.addEventListener('click', () => closeModal(csModal));
  document.getElementById('csPrevBtn')?.addEventListener('click', () => {
    const idx = CASE_ORDER.indexOf(currentCaseId);
    const prev = CASE_ORDER[(idx - 1 + CASE_ORDER.length) % CASE_ORDER.length];
    renderCaseStudy(prev);
  });
  document.getElementById('csNextBtn')?.addEventListener('click', () => {
    const idx = CASE_ORDER.indexOf(currentCaseId);
    const next = CASE_ORDER[(idx + 1) % CASE_ORDER.length];
    renderCaseStudy(next);
  });

  /* Field Notes / Article Reader Modal */
  const artModal = document.getElementById('articleModal');
  let currentArticleTopic = '';

  document.querySelectorAll('[data-article]').forEach((row) => {
    row.addEventListener('click', () => {
      const art = ARTICLES[row.dataset.article];
      if (!art || !artModal) return;
      currentArticleTopic = art.topicPreset;
      document.getElementById('artModalTag').textContent = art.tag;
      document.getElementById('artModalTitle').textContent = art.title;
      document.getElementById('artModalBody').innerHTML = `
        <p style="font-size:1rem;color:var(--text-heading);font-weight:500;margin-bottom:18px;line-height:1.7;">${art.lead}</p>
        <div style="background:var(--surface-subtle);border:1px solid var(--border);border-radius:var(--radius-sm);padding:20px;">
          <div class="mono" style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--accent);font-weight:700;margin-bottom:12px;">Key Takeaways from Practice</div>
          <ul class="exp-highlights" style="margin-bottom:0;">
            ${art.points.map((p) => `<li>${p}</li>`).join('')}
          </ul>
        </div>
      `;
      openModal(artModal);
    });
  });

  document.getElementById('artModalClose')?.addEventListener('click', () => closeModal(artModal));
  document.getElementById('artDiscussBtn')?.addEventListener('click', () => {
    closeModal(artModal);
    const subj = document.getElementById('subject');
    if (subj && currentArticleTopic) subj.value = currentArticleTopic;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('message')?.focus(), 500);
  });

  /* ─── 12. Command Palette (⌘K / Ctrl+K) ───────────────────────────────── */
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');

  const COMMANDS = [
    { label: 'Case Study: DPE Learning App (Dubai Petroleum)', hint: 'Open Case Study', run: () => { renderCaseStudy('dpe'); openModal(csModal); } },
    { label: 'Case Study: Dolphin Energy DMS', hint: 'Open Case Study', run: () => { renderCaseStudy('dolphin'); openModal(csModal); } },
    { label: 'Case Study: Almarai Quality & Event Suite', hint: 'Open Case Study', run: () => { renderCaseStudy('almarai'); openModal(csModal); } },
    { label: 'Case Study: NoviCore Platform Redesign', hint: 'Open Case Study', run: () => { renderCaseStudy('novicore'); openModal(csModal); } },
    { label: 'Download CV / Resume (PDF)', hint: 'PDF ↓', run: () => triggerCvDownload() },
    { label: 'Toggle Light / Dark Theme', hint: 'Appearance', run: () => toggleTheme() },
    { label: 'Copy Email (erylclifford@gmail.com)', hint: 'Clipboard', run: () => copyEmail() },
    { label: 'Jump to Interactive Design Token Lab', hint: '#systems', run: () => document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Jump to UX Process & Capabilities', hint: '#process', run: () => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Jump to Experience & Education', hint: '#experience', run: () => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Send a Message / Contact Eryl', hint: '#contact', run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Open LinkedIn Profile', hint: 'External ↗', run: () => window.open('https://linkedin.com/in/erylclifford', '_blank', 'noopener') }
  ];

  let cmdIndex = 0;
  let filteredCommands = [...COMMANDS];

  function renderCommands(query = '') {
    const q = query.trim().toLowerCase();
    filteredCommands = COMMANDS.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
    cmdIndex = 0;
    if (!cmdList) return;
    if (!filteredCommands.length) {
      cmdList.innerHTML = `<li style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.88rem;">No matching commands</li>`;
      return;
    }
    cmdList.innerHTML = filteredCommands
      .map(
        (c, i) => `
        <li>
          <button type="button" class="cmd-item ${i === 0 ? 'selected' : ''}" data-cmd-idx="${i}">
            <span>${c.label}</span>
            <span class="cmd-item-hint">${c.hint}</span>
          </button>
        </li>`
      )
      .join('');

    cmdList.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = filteredCommands[parseInt(btn.dataset.cmdIdx, 10)];
        closeModal(cmdModal);
        item?.run();
      });
    });
  }

  function openCommandPalette() {
    if (!cmdModal) return;
    if (cmdInput) cmdInput.value = '';
    renderCommands('');
    openModal(cmdModal);
  }

  document.getElementById('cmdTrigger')?.addEventListener('click', openCommandPalette);
  document.getElementById('cmdCloseBtn')?.addEventListener('click', () => closeModal(cmdModal));

  cmdInput?.addEventListener('input', (e) => renderCommands(e.target.value));
  cmdInput?.addEventListener('keydown', (e) => {
    const items = cmdList?.querySelectorAll('.cmd-item') || [];
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdIndex = (cmdIndex + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdIndex = (cmdIndex - 1 + items.length) % items.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filteredCommands[cmdIndex];
      closeModal(cmdModal);
      chosen?.run();
      return;
    } else {
      return;
    }
    items.forEach((el, i) => el.classList.toggle('selected', i === cmdIndex));
    items[cmdIndex]?.scrollIntoView({ block: 'nearest' });
  });

  /* Global Keyboard Shortcuts & Backdrop Close */
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (activeModal === cmdModal) {
        closeModal(cmdModal);
      } else {
        if (activeModal) closeModal(activeModal);
        openCommandPalette();
      }
    } else if (e.key === 'Escape' && activeModal) {
      closeModal(activeModal);
    }
  });

  [csModal, artModal, cmdModal].forEach((backdrop) => {
    backdrop?.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  /* ─── 13. Copy Buttons, CV Download & Contact Form ────────────────────── */
  function triggerCvDownload() {
    const link = document.createElement('a');
    link.href = 'assets/eryl-clifford-cv.pdf';
    link.download = 'Eryl-Clifford-UI-UX-Designer-CV.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('📄 Downloading Eryl Clifford CV (PDF)…');
  }

  document.querySelectorAll('[data-cv-download]').forEach((el) => {
    el.addEventListener('click', () => {
      showToast('📄 Downloading Eryl Clifford CV (PDF)…');
    });
  });

  document.getElementById('heroCopyEmail')?.addEventListener('click', copyEmail);
  document.getElementById('contactCopyEmail')?.addEventListener('click', copyEmail);

  document.querySelectorAll('.topic-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.topic-pill').forEach((p) => p.classList.toggle('active', p === pill));
      const subjectInput = document.getElementById('subject');
      if (subjectInput) {
        subjectInput.value = pill.dataset.topic || '';
        subjectInput.focus();
      }
    });
  });

  const msgField = document.getElementById('message');
  const charCounter = document.getElementById('charCounter');
  msgField?.addEventListener('input', () => {
    if (charCounter) charCounter.textContent = `${msgField.value.length} / 5000`;
  });

  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const status = document.getElementById('formStatus');

    const payload = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim()
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      status.className = 'form-status error';
      status.textContent = 'Please complete all fields before sending.';
      return;
    }

    btn.disabled = true;
    btn.innerHTML = '<span>Sending message…</span>';
    status.className = 'form-status';
    status.style.display = 'none';

    try {
      const isLocal =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      let res;
      if (isLocal) {
        res = await fetch('/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        const botField = document.getElementById('botField')?.value || '';
        const formBody = new URLSearchParams({
          'form-name': 'contact',
          'bot-field': botField,
          ...payload
        }).toString();

        res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formBody
        });
      }

      if (res.ok) {
        status.className = 'form-status success';
        status.textContent = "✓ Message sent! Thanks for reaching out — I'll get back to you shortly.";
        contactForm.reset();
        if (charCounter) charCounter.textContent = '0 / 5000';
        document.querySelectorAll('.topic-pill').forEach((p) => p.classList.remove('active'));
      } else {
        let errMsg = 'Something went wrong.';
        if (isLocal) {
          const data = await res.json().catch(() => ({}));
          if (data.error) errMsg = data.error;
        }
        throw new Error(errMsg);
      }
    } catch (err) {
      status.className = 'form-status error';
      status.innerHTML = `✗ ${err.message} — You can also email me directly at <a href="mailto:${EMAIL_ADDRESS}" style="text-decoration:underline;font-weight:700;">${EMAIL_ADDRESS}</a>.`;
    } finally {
      btn.disabled = false;
      btn.innerHTML =
        '<span>Send Message</span><svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
    }
  });
})();
