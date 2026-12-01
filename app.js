/* Copyright (c) 2026 buntatoes. All rights reserved. */

'use strict';

/**
 * Pisco Compatibility Database entries.
 * Add new games here as objects using status: 'playable' | 'conditions' | 'in-progress' | 'planned' | 'broken'.
 */
const GAMES = [
  {
    appId: '2784470',
    title: '9 Kings',
    status: 'playable',
    engine: 'Unity',
    graphicsApi: 'Direct3D 11',
    summary:
      'Plays smoothly from start to finish — graphics, audio, controls, late-game performance, and clean exit are all tested and working.',
    knownIssues: [],
    checks: [
      { label: 'Gameplay', state: 'ok' },
      { label: 'Rendering', state: 'ok' },
      { label: 'Audio', state: 'ok' },
      { label: 'Input', state: 'ok' },
      { label: 'Late-Game Perf', state: 'ok' },
      { label: 'Clean Exit', state: 'ok' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2784470/header.jpg'
  },
  {
    appId: '548430',
    title: 'Deep Rock Galactic',
    status: 'in-progress',
    engine: 'Unreal Engine 4',
    graphicsApi: 'Direct3D 11 & 12',
    summary:
      'Currently in development — the game launches, connects to Steam, and renders the main menu. In-game stability, audio, and first-person mouse look are being tested next.',
    knownIssues: [
      'Loading into missions, in-game audio, and first-person mouse look are still under active testing.'
    ],
    checks: [
      { label: 'Launches to Menu', state: 'ok' },
      { label: 'Controls & Audio WIP', state: 'wip' },
      { label: 'Unreal Engine 4', state: 'wip' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11/12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/548430/header.jpg'
  },
  {
    appId: '739630',
    title: 'Phasmophobia',
    status: 'in-progress',
    engine: 'Unity 6',
    graphicsApi: 'Direct3D 11',
    summary:
      'Currently in development — the game launches past startup and renders on screen through Bitters. Default screen resolution, full gameplay testing, and in-game voice recognition (via Tonic) are underway.',
    knownIssues: [
      'Default startup resolution, full gameplay flow, and in-game voice recognition are still under active testing.'
    ],
    checks: [
      { label: 'Launches & Renders', state: 'ok' },
      { label: 'Resolution & Gameplay WIP', state: 'wip' },
      { label: 'Unity 6 (D3D11)', state: 'wip' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)', 'Tonic (Voice & Speech)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/739630/header.jpg'
  },
  {
    appId: '2379780',
    title: 'Balatro',
    status: 'playable',
    engine: 'LÖVE (Love2D)',
    graphicsApi: 'OpenGL',
    summary:
      'Plays smoothly from start to finish — runs with OpenGL graphics, full audio, multi-monitor 1080p/4K display support, Steam Cloud saves, and clean exit.',
    knownIssues: [
      'On multi-monitor Wayland desktops with mixed display scaling (such as a 1080p screen next to a scaled 4K screen), the Steam Overlay renders at the scaled desktop resolution.'
    ],
    checks: [
      { label: 'Gameplay', state: 'ok' },
      { label: 'Rendering', state: 'ok' },
      { label: 'Audio', state: 'ok' },
      { label: 'Input', state: 'ok' },
      { label: 'Cloud Saves', state: 'ok' },
      { label: 'Clean Exit', state: 'ok' }
    ],
    stack: ['Pisco', 'Vodka (OpenGL)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2379780/header.jpg'
  },
  {
    appId: '2124490',
    title: 'Silent Hill 2',
    status: 'planned',
    engine: 'Unreal Engine 5',
    graphicsApi: 'Direct3D 12 & 11',
    summary:
      'On the roadmap — testing has not started yet. Planned for Unreal Engine 5 and Direct3D 12/11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D12/11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg'
  },
  {
    appId: '1636440',
    title: 'Silent Hill: Townfall',
    status: 'planned',
    engine: 'Unreal Engine 5',
    graphicsApi: 'Direct3D 12',
    summary:
      'On the roadmap — testing has not started yet. Planned for Unreal Engine 5 and Direct3D 12 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1636440/header.jpg'
  },
  {
    appId: '1326470',
    title: 'Sons of the Forest',
    status: 'planned',
    engine: 'Unity',
    graphicsApi: 'Direct3D 11',
    summary:
      'On the roadmap — testing has not started yet. Planned for Unity and Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1326470/header.jpg'
  },
  {
    appId: '3450310',
    title: 'Europa Universalis V (EU5)',
    status: 'planned',
    engine: 'Clausewitz / Jomini',
    graphicsApi: 'Direct3D 12 & Vulkan',
    summary:
      'On the roadmap — testing has not started yet. Planned for Clausewitz / Jomini engine support (Direct3D 12 & Vulkan) through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3450310/header.jpg'
  },
  {
    appId: '529340',
    title: 'Victoria 3',
    status: 'planned',
    engine: 'Clausewitz / Jomini',
    graphicsApi: 'Direct3D 11 & Vulkan',
    summary:
      'On the roadmap — testing has not started yet. Planned for Clausewitz / Jomini engine support (Direct3D 11 & Vulkan) through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/529340/header.jpg'
  },
  {
    appId: '1304930',
    title: 'The Outlast Trials',
    status: 'planned',
    engine: 'Unreal Engine 4',
    graphicsApi: 'Direct3D 11 & 12',
    summary:
      'On the roadmap — testing has not started yet. Planned for Unreal Engine 4 and Direct3D 11/12 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11/12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1304930/header.jpg'
  },
  {
    appId: '413150',
    title: 'Stardew Valley',
    status: 'planned',
    engine: 'MonoGame (.NET)',
    graphicsApi: 'OpenGL',
    summary:
      'On the roadmap — testing has not started yet. Planned for .NET / MonoGame and OpenGL support through Vodka.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka (OpenGL)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg'
  },
  {
    appId: '4001890',
    title: 'How to Fish',
    status: 'planned',
    engine: 'Unity',
    graphicsApi: 'Direct3D 11 & 12',
    summary:
      'On the roadmap — testing has not started yet. Planned for Unity and Direct3D 11/12 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11/12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4001890/header.jpg'
  },
  {
    appId: '814380',
    title: 'Sekiro: Shadows Die Twice',
    status: 'planned',
    engine: 'FromSoftware Engine',
    graphicsApi: 'Direct3D 11',
    summary:
      'On the roadmap — testing has not started yet. Planned for FromSoftware Engine and Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg'
  },
  {
    appId: '374320',
    title: 'Dark Souls III',
    status: 'planned',
    engine: 'FromSoftware Engine',
    graphicsApi: 'Direct3D 11',
    summary:
      'On the roadmap — testing has not started yet. Planned for FromSoftware Engine and Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg'
  },
  {
    appId: '1245620',
    title: 'Elden Ring',
    status: 'planned',
    engine: 'FromSoftware Engine',
    graphicsApi: 'Direct3D 12',
    summary:
      'On the roadmap — testing has not started yet. Planned for FromSoftware Engine and Direct3D 12 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg'
  }
];

const STATUS_META = {
  playable: {
    label: 'Playable',
    order: 1,
    badgeClass: 'badge-playable',
    dotClass: 'dot-playable'
  },
  conditions: {
    label: 'Works with Conditions',
    order: 2,
    badgeClass: 'badge-conditions',
    dotClass: 'dot-conditions'
  },
  'in-progress': {
    label: 'In Progress',
    order: 3,
    badgeClass: 'badge-in-progress',
    dotClass: 'dot-in-progress'
  },
  planned: {
    label: 'Planned',
    order: 4,
    badgeClass: 'badge-planned',
    dotClass: 'dot-planned'
  },
  broken: {
    label: 'Broken',
    order: 5,
    badgeClass: 'badge-broken',
    dotClass: 'dot-broken'
  }
};

const REPO_URLS = {
  pisco: 'https://github.com/buntatoes/pisco',
  supportedGames: 'https://github.com/buntatoes/pisco/blob/pisco-unstable/docs/SUPPORTED_GAMES.md',
  newIssue: 'https://github.com/buntatoes/pisco/issues/new'
};

const state = {
  query: '',
  status: 'all',
  sort: 'status'
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function steamStoreUrl(appId) {
  return `https://store.steampowered.com/app/${encodeURIComponent(appId)}/`;
}

function reportIssueUrl(game) {
  const title = encodeURIComponent(`[Compatibility] ${game.title} (${game.appId})`);
  const body = encodeURIComponent(
    `### Game\n- **Title:** ${game.title}\n- **Steam AppID:** ${game.appId}\n- **Engine / Graphics API:** ${game.engine} / ${game.graphicsApi}\n\n### System\n- **Pisco Version:** \n- **GPU & Driver:** \n- **Linux Distro / Desktop (Wayland or X11):** \n\n### What Happened\n`
  );
  return `${REPO_URLS.newIssue}?title=${title}&body=${body}`;
}

function updateCounts() {
  const counts = {
    all: GAMES.length,
    playable: 0,
    conditions: 0,
    'in-progress': 0,
    planned: 0,
    broken: 0
  };

  for (const game of GAMES) {
    if (Object.prototype.hasOwnProperty.call(counts, game.status)) {
      counts[game.status] += 1;
    }
  }

  const mappings = [
    ['summaryTotal', counts.all],
    ['summaryPlayable', counts.playable],
    ['summaryConditions', counts.conditions],
    ['summaryInProgress', counts['in-progress']],
    ['summaryPlanned', counts.planned],
    ['summaryBroken', counts.broken],
    ['countAll', counts.all],
    ['countPlayable', counts.playable],
    ['countConditions', counts.conditions],
    ['countInProgress', counts['in-progress']],
    ['countPlanned', counts.planned],
    ['countBroken', counts.broken]
  ];

  for (const [id, count] of mappings) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(count);
  }
}

function matchesSearch(game, query) {
  if (!query) return true;
  const haystack = [
    game.title,
    game.appId,
    game.engine,
    game.graphicsApi,
    game.summary,
    STATUS_META[game.status]?.label || game.status,
    ...(game.checks || []).map((check) => check.label),
    ...(game.knownIssues || []),
    ...(game.stack || [])
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

function getFilteredGames() {
  const q = state.query.trim().toLowerCase();

  const filtered = GAMES.filter((game) => {
    const statusOk = state.status === 'all' || game.status === state.status;
    return statusOk && matchesSearch(game, q);
  });

  filtered.sort((a, b) => {
    if (state.sort === 'title') {
      return a.title.localeCompare(b.title);
    }
    if (state.sort === 'appid') {
      return Number(a.appId) - Number(b.appId);
    }
    const orderDiff =
      (STATUS_META[a.status]?.order ?? 99) - (STATUS_META[b.status]?.order ?? 99);
    if (orderDiff !== 0) return orderDiff;
    return a.title.localeCompare(b.title);
  });

  return filtered;
}

function renderStatusBadge(status) {
  const meta = STATUS_META[status] || STATUS_META['in-progress'];
  return `
    <span class="status-badge ${meta.badgeClass}">
      <span class="status-dot ${meta.dotClass}" aria-hidden="true"></span>
      ${escapeHtml(meta.label)}
    </span>
  `;
}

function renderCheckPills(checks) {
  return (checks || [])
    .map((check) => {
      let cls = 'is-wip';
      let prefix = '•';
      if (check.state === 'ok') {
        cls = 'is-ok';
        prefix = '✓';
      } else if (check.state === 'conditions') {
        cls = 'is-conditions';
        prefix = '!';
      } else if (check.state === 'planned') {
        cls = 'is-planned';
        prefix = '○';
      } else if (check.state === 'broken') {
        cls = 'is-broken';
        prefix = '✕';
      }
      return `<span class="verify-pill ${cls}">${prefix} ${escapeHtml(check.label)}</span>`;
    })
    .join('');
}

function renderGameCard(game) {
  const checksHtml = renderCheckPills(game.checks);

  const knownIssueHtml =
    game.knownIssues && game.knownIssues.length > 0
      ? `
        <div class="known-issue" role="note">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
            <path d="M12 9v4"></path>
            <path d="M12 17h.01"></path>
          </svg>
          <div><strong>Known Issue:</strong> ${escapeHtml(game.knownIssues[0])}</div>
        </div>
      `
      : '';

  return `
    <article class="game-card" data-status="${escapeHtml(game.status)}" data-appid="${escapeHtml(game.appId)}">
      <div class="game-banner">
        <div class="game-banner-fallback" aria-hidden="true">
          <span class="fallback-monogram">${escapeHtml(game.title)}</span>
          <span class="fallback-sub">Steam AppID ${escapeHtml(game.appId)}</span>
        </div>
        ${
          game.headerImage
            ? `<img class="game-banner-img" src="${escapeHtml(game.headerImage)}" alt="${escapeHtml(game.title)} cover art" loading="lazy" decoding="async" />`
            : ''
        }
        <div class="banner-overlay">
          ${renderStatusBadge(game.status)}
          <span class="appid-chip">AppID ${escapeHtml(game.appId)}</span>
        </div>
      </div>

      <div class="game-body">
        <div class="game-header">
          <h3 class="game-title">
            <button class="game-title-btn" type="button" data-open-modal="${escapeHtml(game.appId)}">
              ${escapeHtml(game.title)}
            </button>
          </h3>
        </div>

        <div class="tech-tags">
          <span class="tech-tag">${escapeHtml(game.engine)}</span>
          <span class="tech-tag tech-tag-api">${escapeHtml(game.graphicsApi)}</span>
        </div>

        <p class="game-summary">${escapeHtml(game.summary)}</p>

        ${knownIssueHtml}

        ${checksHtml ? `<div class="verify-pills">${checksHtml}</div>` : ''}

        <div class="game-footer">
          <div class="card-links">
            <a class="card-link" href="${steamStoreUrl(game.appId)}" target="_blank" rel="noopener noreferrer">Steam ↗</a>
            <a class="card-link" href="${reportIssueUrl(game)}" target="_blank" rel="noopener noreferrer">Report Update ↗</a>
          </div>
          <button class="details-btn" type="button" data-open-modal="${escapeHtml(game.appId)}">
            View Details
          </button>
        </div>
      </div>
    </article>
  `;
}

function attachBannerFallbacks(container) {
  const images = container.querySelectorAll('.game-banner-img, .modal-hero-img');
  images.forEach((img) => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
  });
}

function renderGames() {
  const grid = document.getElementById('gamesGrid');
  const emptyState = document.getElementById('emptyState');
  const emptyTitle = document.getElementById('emptyTitle');
  const emptyDesc = document.getElementById('emptyDesc');
  const resultsCount = document.getElementById('resultsCount');

  if (!grid || !emptyState) return;

  const filtered = getFilteredGames();
  const total = GAMES.length;

  if (resultsCount) {
    const noun = filtered.length === 1 ? 'title' : 'titles';
    resultsCount.textContent =
      filtered.length === total
        ? `Showing ${filtered.length} ${noun}`
        : `Showing ${filtered.length} of ${total} titles`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    grid.hidden = true;
    emptyState.hidden = false;

    if (state.status !== 'all' && !state.query.trim()) {
      const label = STATUS_META[state.status]?.label || state.status;
      emptyTitle.textContent = `No "${label}" titles tracked yet`;
      emptyDesc.textContent =
        'Tested a Windows game on Pisco that belongs in this tier? Open a compatibility report on GitHub to help grow the list.';
    } else {
      emptyTitle.textContent = 'No matching titles found';
      emptyDesc.textContent =
        'Try searching by another title, Steam AppID, engine, or graphics API — or submit a compatibility report for this game.';
    }
    return;
  }

  emptyState.hidden = true;
  grid.hidden = false;
  grid.innerHTML = filtered.map(renderGameCard).join('');
  attachBannerFallbacks(grid);
}

function setStatusFilter(nextStatus, scrollToTracker = false) {
  state.status = nextStatus;

  document.querySelectorAll('[data-status-filter]').forEach((btn) => {
    const isActive = btn.dataset.statusFilter === nextStatus;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  renderGames();

  if (scrollToTracker) {
    const section = document.getElementById('compatibility');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

function openGameModal(appId) {
  const game = GAMES.find((entry) => entry.appId === appId);
  const modal = document.getElementById('gameModal');
  const modalBody = document.getElementById('modalBody');
  if (!game || !modal || !modalBody) return;

  const checksHtml = renderCheckPills(game.checks);

  const stackHtml = (game.stack || [])
    .map((layer) => `<span class="tech-tag">${escapeHtml(layer)}</span>`)
    .join('');

  const knownIssuesHtml =
    game.knownIssues && game.knownIssues.length > 0
      ? `
        <div class="modal-section">
          <h4>Known Issues</h4>
          ${game.knownIssues
            .map(
              (issue) => `
                <div class="known-issue">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
                    <path d="M12 9v4"></path>
                    <path d="M12 17h.01"></path>
                  </svg>
                  <div>${escapeHtml(issue)}</div>
                </div>
              `
            )
            .join('')}
        </div>
      `
      : '';

  modalBody.innerHTML = `
    <div class="modal-hero" data-status="${escapeHtml(game.status)}">
      <div class="game-banner-fallback" aria-hidden="true">
        <span class="fallback-monogram">${escapeHtml(game.title)}</span>
        <span class="fallback-sub">Steam AppID ${escapeHtml(game.appId)}</span>
      </div>
      ${
        game.headerImage
          ? `<img class="modal-hero-img" src="${escapeHtml(game.headerImage)}" alt="${escapeHtml(game.title)} cover art" />`
          : ''
      }
      <div class="modal-hero-content">
        <div>
          <h2 id="modalGameTitle">${escapeHtml(game.title)}</h2>
        </div>
        ${renderStatusBadge(game.status)}
      </div>
    </div>

    <div class="modal-content">
      <div class="modal-meta-grid">
        <div class="modal-meta-box">
          <span>Steam AppID</span>
          <strong>${escapeHtml(game.appId)}</strong>
        </div>
        <div class="modal-meta-box">
          <span>Engine</span>
          <strong>${escapeHtml(game.engine)}</strong>
        </div>
        <div class="modal-meta-box">
          <span>Graphics API</span>
          <strong>${escapeHtml(game.graphicsApi)}</strong>
        </div>
      </div>

      <div class="modal-section">
        <h4>Compatibility Summary</h4>
        <p>${escapeHtml(game.summary)}</p>
      </div>

      ${knownIssuesHtml}

      ${
        checksHtml
          ? `
            <div class="modal-section">
              <h4>Tested Features</h4>
              <div class="verify-pills">${checksHtml}</div>
            </div>
          `
          : ''
      }

      ${
        stackHtml
          ? `
            <div class="modal-section">
              <h4>Pisco Components</h4>
              <div class="tech-tags">${stackHtml}</div>
            </div>
          `
          : ''
      }

      <div class="modal-actions">
        <a class="btn btn-primary btn-sm" href="${reportIssueUrl(game)}" target="_blank" rel="noopener noreferrer">
          Submit Update Report ↗
        </a>
        <a class="btn btn-secondary btn-sm" href="${steamStoreUrl(game.appId)}" target="_blank" rel="noopener noreferrer">
          Steam Store Page ↗
        </a>
        <a class="btn btn-ghost btn-sm" href="${REPO_URLS.supportedGames}" target="_blank" rel="noopener noreferrer">
          SUPPORTED_GAMES.md ↗
        </a>
      </div>
    </div>
  `;

  attachBannerFallbacks(modalBody);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  const closeBtn = document.getElementById('modalClose');
  if (closeBtn) closeBtn.focus();
}

function closeGameModal() {
  const modal = document.getElementById('gameModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

async function hydrateLiveRelease() {
  const badge = document.getElementById('liveReleaseBadge');
  if (!badge) return;

  try {
    const resp = await fetch('data/live.json', { cache: 'no-cache' });
    if (!resp.ok) return;
    const data = await resp.json();
    const release = data && data.repos && data.repos.pisco && data.repos.pisco.release;
    if (typeof release === 'string' && release.trim()) {
      badge.textContent = release.trim();
      badge.hidden = false;
    }
  } catch (_) {
    // Static local preview without data/live.json is expected.
  }
}

function init() {
  updateCounts();
  renderGames();
  hydrateLiveRelease();

  const searchInput = document.getElementById('gameSearch');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const sortSelect = document.getElementById('sortSelect');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const gamesGrid = document.getElementById('gamesGrid');
  const modal = document.getElementById('gameModal');
  const modalClose = document.getElementById('modalClose');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      if (clearSearchBtn) {
        clearSearchBtn.hidden = state.query.length === 0;
      }
      renderGames();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.query = '';
      clearSearchBtn.hidden = true;
      renderGames();
      searchInput.focus();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderGames();
    });
  }

  document.querySelectorAll('[data-status-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setStatusFilter(btn.dataset.statusFilter || 'all', false);
    });
  });

  document.querySelectorAll('[data-filter-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setStatusFilter(btn.dataset.filterTrigger || 'all', true);
    });
  });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      state.query = '';
      if (searchInput) searchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      setStatusFilter('all', false);
    });
  }

  if (gamesGrid) {
    gamesGrid.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-modal]');
      if (trigger) {
        openGameModal(trigger.dataset.openModal);
      }
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeGameModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeGameModal();
      }
    });
  }

  if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener('click', () => {
      const expanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && !modal.hidden) {
        closeGameModal();
        return;
      }
      if (document.activeElement === searchInput && searchInput) {
        if (searchInput.value) {
          searchInput.value = '';
          state.query = '';
          if (clearSearchBtn) clearSearchBtn.hidden = true;
          renderGames();
        } else {
          searchInput.blur();
        }
      }
      return;
    }

    const activeTag = document.activeElement?.tagName;
    const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
    if (!isTyping && (event.key === '/' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'))) {
      event.preventDefault();
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
