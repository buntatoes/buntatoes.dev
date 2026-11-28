// Copyright (c) 2026 buntatoes. All rights reserved.

const PROJECTS = [
  {
    id: 'vodka',
    repo: 'buntatoes/vodka',
    name: 'Vodka',
    subtitle: 'Clean-Room Windows Compatibility Runtime',
    category: 'runtime',
    langs: ['zig', 'asm', 'go'],
    featured: true,
    accent: '#38bdf8',
    icon: 'assets/vodka.png',
    release: 'Vodka_Stable',
    license: 'Apache-2.0',
    platforms: 'Linux (x86_64 · i386 · aarch64)',
    description:
      'Ground-up Windows compatibility runtime engineered in Zig, inline assembly, and Go — designed to power ProtonXR with strict ABI compatibility and zero legacy bloat.',
    highlights: [
      'Freestanding zero-libc ELF & Mach-O preloaders, native 43-opcode vodkaserver NT daemon, and recursive PE64/PE32/WoW64 loader with PE64 TLS.',
      'Zero-dependency Wayland driver, live Vulkan 1.4 & DXGI/D3D11 bridge, PipeWire/ALSA WASAPI audio, 21 pure-Zig tools, and 116 PE64 utilities.',
      '375 multi-architecture Windows PE modules (1,309 built artifacts) covering NT/Kernel/20 .sys drivers, CRT/C++, DirectX 8–12, OpenGL 4.6, XAudio2, and Media Foundation.'
    ],
    deepDetails: [
      '228k+ active lines of original Zig & inline assembly across 668 source files (over 3.22M legacy lines replaced and removed).',
      'Five top-level legacy directories (server/, loader/, loader64/, tools/, programs/) 100% replaced and deleted.',
      'Live-verified on AMD Ryzen + AMD Radeon RX 7900 XT (RADV NAVI31) via freestanding vodka64-preloader -> vodka64 -> libvodka_ntdll.so.',
      'Vodka name, wordmark, and logo remain All Rights Reserved.'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe -Dglibc-compat=true',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/vodka', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/vodka/wiki' }
    ]
  },
  {
    id: 'anvil-browser',
    repo: 'buntatoes/anvil-browser',
    name: 'Anvil Browser',
    subtitle: 'Custom-Engine Desktop Browser (Proof of Concept)',
    category: 'browser',
    langs: ['rust', 'go', 'c++20', 'ts'],
    featured: true,
    accent: '#ff6b24',
    icon: 'assets/anvil-browser.png',
    release: 'v.28',
    license: 'Apache-2.0',
    platforms: 'Windows · Linux (x86_64)',
    description:
      'Small experimental desktop browser built mostly from scratch in Rust, Go, C++20, and TypeScript — running its own Forge HTML/layout, Prism CSS, and Cinder JS/WebAssembly engines.',
    highlights: [
      '14-crate Rust workspace spanning DOM, CSS cascade, flex/grid/table layout, display-list painting, TrueType/OpenType rasterization, and CPU/OpenGL/Direct3D 11 compositing.',
      'Custom Forge (HTML/layout), Prism (CSS), and Cinder (JavaScript/WebAssembly + x86-64 compiler) engines with built-in adblock-rust filtering and process sandboxing.',
      'Clean-room WebM (VP8/Opus) & MP4 media pipeline streaming PCM16 audio directly to native WinMM WaveOut on Windows and ALSA PCM on Linux.'
    ],
    deepDetails: [
      'Stable & testing branches track v.28 (0.28.0); unstable development tracks v.29 (0.29.0) with prebuilt 64-bit Windows and Linux releases.',
      'Includes custom HTTP/1.1, HTTP/2, TLS, AES/SHA-256/HMAC/HKDF cipher primitives, C++20 native windowing (ui/), and TypeScript built-in pages (frontend/).',
      'Source code is Apache-2.0; the "Anvil", "Anvil Browser", "Forge", "Cinder", and "Prism" marks and emblem remain All Rights Reserved.'
    ],
    cmd: 'cargo run --release -p anvil-browser --bin anvil',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/anvil-browser', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/anvil-browser/wiki' },
      { label: 'Releases', url: 'https://github.com/buntatoes/anvil-browser/releases/latest' }
    ]
  },
  {
    id: 'protonxr',
    repo: 'buntatoes/ProtonXR',
    name: 'ProtonXR',
    subtitle: 'Steam Play Compatibility Tool with Native Zig Tooling',
    category: 'runtime',
    langs: ['zig'],
    featured: true,
    accent: '#818cf8',
    icon: 'assets/protonxr.svg',
    release: 'v0.1',
    license: 'Apache-2.0 + Proton',
    platforms: 'Linux · Steam Play · Wayland/X11',
    description:
      'Custom Steam Play compatibility tool pairing a zero-Python native Zig launcher & toolchain with Vodka, native Wayland fractional scaling, and OpenXR support.',
    highlights: [
      'Replaces Python entirely with native compiled Zig binaries: proton launcher, default_pfx, steampipe_fixups, font_merge, symstore, and cross-compiled steam.exe.',
      'Pure-Zig code generators (make_openxr, gen_vrclient) targeting glibc 2.31 for Steam Linux Runtime compatibility.',
      'Opt-in PROTON_ENABLE_WAYLAND=1 with wp_fractional_scale_v1 mixed-DPI support and automatic X11 fallback.'
    ],
    deepDetails: [
      'Includes structured per-game quirk tables, user_settings.json & legacy user_settings.py parsing, and SteamRT SDK container builds.',
      'Points its Vodka submodule directly at buntatoes/vodka (Vodka_Stable branch).',
      'Anti-cheat notice: experimental compatibility runtime — using it with anti-cheat multiplayer titles is strictly at your own risk.'
    ],
    cmd: 'PROTON_ENABLE_WAYLAND=1 %command%',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/ProtonXR', primary: true },
      { label: 'Releases', url: 'https://github.com/buntatoes/ProtonXR/releases/latest' }
    ]
  },
  {
    id: 'cinderboot',
    repo: 'buntatoes/cinderboot',
    name: 'Cinderboot',
    subtitle: 'Zero-Dependency Bootable USB Creator',
    category: 'utility',
    langs: ['go'],
    featured: false,
    accent: '#fb923c',
    icon: 'assets/cinderboot.svg',
    release: 'v0.0.5',
    license: 'GPL-3.0',
    platforms: 'Linux · Windows (x86_64)',
    description:
      'Modern cross-platform replacement for Rufus and Balena Etcher built from scratch in pure Go standard library — desktop UI and CLI in a single ~7 MB static binary.',
    highlights: [
      'Pure Go stdlib (CGO_ENABLED=0): built-in GPT, FAT32, UDF 1.02, ISO9660, and lossless >4 GiB install.wim -> .swm splitting for UEFI Secure Boot.',
      'Handles hybrid Linux ISOs (.iso/.img/.gz/.bz2/.zip) and Windows 10/11 ISOs with optional autounattend.xml customization.',
      'Strictly blocks internal/OS disks, recovers from transient USB I/O stalls, and supports SHA-256 read-back verification.'
    ],
    deepDetails: [
      'Zero external tools required — no Electron, no ntfs-3g, no wimlib, no 7z, and no mkfs.* binaries.',
      'Privilege escalation happens strictly during flashing via pkexec on Linux or UAC on Windows.',
      'Includes list, inspect, flash, and verify subcommands alongside the native desktop UI.'
    ],
    cmd: 'cinderboot flash --image linux.iso --device /dev/sdX --verify',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/cinderboot', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/cinderboot/wiki' },
      { label: 'Releases', url: 'https://github.com/buntatoes/cinderboot/releases/latest' }
    ]
  },
  {
    id: 'eu5-rpc',
    repo: 'buntatoes/eu5-rpc',
    name: 'EU5 RPC',
    subtitle: 'Discord Rich Presence for Europa Universalis V',
    category: 'rpc',
    langs: ['zig'],
    featured: false,
    accent: '#f59e0b',
    icon: 'assets/eu5-rpc.png',
    release: 'v4.1.0',
    license: 'GPL-3.0',
    platforms: 'Windows (.exe) · Linux & Proton',
    description:
      '100% pure Zig Discord Rich Presence daemon showing your live EU5 country, year, historical Age, campaign mode, and active wars/disasters automatically.',
    highlights: [
      'Zero runtime dependencies: telemetry daemon, Discord IPC client, persistent tray icon, GitHub auto-updater, and Windows GUI installer all in pure Zig.',
      '100% VAC-safe, Ironman & Achievement safe — strictly external and read-only across all 11 official EU5 languages.',
      'Detects native, Proton, Wine, Flatpak, Snap, Gamescope, and Vesktop/Canary/PTB Discord clients out of the box.'
    ],
    deepDetails: [
      'Tracks mid-game nation swaps, formables, custom nations, and all six historical Ages starting in 1337.',
      'Persistent native system tray via Win32 Shell_NotifyIconW on Windows and D-Bus StatusNotifierItem on KDE, GNOME, XFCE, and Waybar.',
      'Customizable config.toml templates ({country}, {tag}, {year}, {date}, {age}) and automatic migration from legacy Ruby installs.'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe && ./zig-out/bin/eu5-rpc --once',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/eu5-rpc', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/eu5-rpc/wiki' },
      { label: 'Releases', url: 'https://github.com/buntatoes/eu5-rpc/releases/latest' }
    ]
  },
  {
    id: 'rubylock-rpc',
    repo: 'buntatoes/rubylock-rpc',
    name: 'RubyLock RPC',
    subtitle: 'Discord Rich Presence for Deadlock',
    category: 'rpc',
    langs: ['ruby'],
    featured: false,
    accent: '#f43f5e',
    icon: 'assets/rubylock-rpc.png',
    release: 'v1.3.0',
    license: 'GPL-3.0',
    platforms: 'Windows (.exe) · Linux',
    description:
      'Zero-dependency pure Ruby Discord Rich Presence client for Valve\'s Deadlock displaying your hero, match mode, elapsed timer, party size, and live game phase.',
    highlights: [
      '100% pure Ruby 3.2+ stdlib (zero external gems) with native Windows .exe installer and Linux GUI/CLI setup.',
      'Five hero portrait styles via the Deadlock API with an offline fallback table and persistent Windows/Linux system tray.',
      'VAC-safe read-only -condebug log tailing over local Discord Named Pipes / Unix domain sockets.'
    ],
    deepDetails: [
      'Tracks Standard Match, Ranked Match, Street Brawl, Bot Match, Training Range, Hero Labs, and Hideout party headcounts.',
      'Built-in GitHub Release auto-updater and clean Steam Launch Option integration (--launch-with-command).',
      'Never reads game memory, modifies game files, or intercepts network traffic.'
    ],
    cmd: 'rubylock-rpc --launch-with-command -- %command%',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/rubylock-rpc', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/rubylock-rpc/wiki' },
      { label: 'Releases', url: 'https://github.com/buntatoes/rubylock-rpc/releases/latest' }
    ]
  }
];

const TERMINAL_SNIPPETS = {
  vodka: {
    title: 'buntatoes@linux ~/vodka',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe -Dglibc-compat=true</span>',
      '<span class="t-dim">compiling 375 PE modules (x86_64 · i386 · aarch64) + 116 PE64 utils...</span>',
      '<span class="t-ok">built 1,309 native artifacts · 0 errors</span>',
      '',
      '<span class="t-prompt">$</span> <span class="t-cmd">./zig-out/bin/vodka64-preloader ./zig-out/bin/vodka64 vodka_vk_3d.exe</span>',
      '<span class="t-ok">VODKA_VULKAN_3D_DEPTH_RENDER_OK</span> <span class="t-accent">(AMD Radeon RX 7900 XT · RADV NAVI31)</span>'
    ]
  },
  anvil: {
    title: 'buntatoes@linux ~/anvil-browser',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">cargo test -- --test-threads=1</span>',
      '<span class="t-dim">testing 14 crates: Forge · Prism · Cinder · anvil-gpu · anvil-net · anvil-sandbox...</span>',
      '<span class="t-ok">workspace test suite passed</span>',
      '',
      '<span class="t-prompt">$</span> <span class="t-cmd">cargo run --release -p anvil-browser --bin anvil</span>',
      '<span class="t-accent">Anvil Browser v.28 (0.28.0)</span> <span class="t-ok">· CPU/OpenGL/D3D11 compositor + adblock-rust ready</span>'
    ]
  },
  protonxr: {
    title: 'buntatoes@linux ~/ProtonXR',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe -Dglibc-compat=true &amp;&amp; zig build test</span>',
      '<span class="t-dim">building native proton, default_pfx, font_merge, make_openxr, steam.exe...</span>',
      '<span class="t-ok">All unit tests passed · 0 Python runtime dependencies</span>',
      '',
      '<span class="t-prompt">$</span> <span class="t-cmd">PROTON_ENABLE_WAYLAND=1 %command%</span>',
      '<span class="t-accent">wp_fractional_scale_v1 active · Vodka runtime attached</span>'
    ]
  },
  cinderboot: {
    title: 'buntatoes@linux ~/cinderboot',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">cinderboot inspect Win11_24H2.iso</span>',
      '<span class="t-dim">format: UDF 1.02 · install.wim: 5.42 GiB (auto-split -&gt; .swm)</span>',
      '',
      '<span class="t-prompt">$</span> <span class="t-cmd">cinderboot flash --image Win11_24H2.iso --device /dev/sda --verify</span>',
      '<span class="t-ok">GPT + FAT32 UEFI Secure Boot ready · SHA-256 verified</span>',
      '<span class="t-accent">0 external dependencies · pure Go stdlib</span>'
    ]
  },
  eu5: {
    title: 'buntatoes@linux ~/eu5-rpc',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">eu5-rpc --once</span>',
      '<span class="t-dim">telemetry: Steam Rich Presence + live EU5 log tail (read-only)</span>',
      '<span class="t-accent">Country: Crown of Castile · Year: 1444 · Age of Discovery</span>',
      '<span class="t-ok">Discord IPC connected · VAC-safe · Ironman &amp; Achievement safe</span>'
    ]
  },
  rubylock: {
    title: 'buntatoes@linux ~/rubylock-rpc',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">rubylock-rpc --launch-with-command -- %command%</span>',
      '<span class="t-dim">tailing game/citadel/console.log (-condebug) · 0 external gems</span>',
      '<span class="t-accent">Hero: Haze · Standard Match · Elapsed: 18:42</span>',
      '<span class="t-ok">Discord Rich Presence synced · system tray active</span>'
    ]
  }
};

// State
let activeFilter = 'all';
const liveMeta = new Map();

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function matchesFilter(project, filter) {
  if (filter === 'all') return true;
  if (project.category === filter) return true;
  return project.langs.includes(filter);
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const visible = PROJECTS.filter((p) => matchesFilter(p, activeFilter));
  grid.innerHTML = visible
    .map((p) => {
      const meta = liveMeta.get(p.id);
      const releaseLabel = meta?.release || p.release;
      const starText = typeof meta?.stars === 'number' ? `★ ${meta.stars}` : '';
      const featuredClass = activeFilter === 'all' && p.featured ? ' featured' : '';

      return `
        <article class="project-card${featuredClass}" style="--card-accent: ${p.accent}" data-id="${p.id}">
          <div class="card-top">
            <div class="card-identity">
              <img class="card-icon" src="${p.icon}" alt="${escapeHtml(p.name)} logo" width="52" height="52" loading="lazy" />
              <div class="card-title-wrap">
                <h3>${escapeHtml(p.name)}</h3>
                <div class="card-subtitle">${escapeHtml(p.subtitle)}</div>
              </div>
            </div>
            <div class="card-meta-right">
              <span class="release-pill">${escapeHtml(releaseLabel)}${starText ? ` · ${escapeHtml(starText)}` : ''}</span>
            </div>
          </div>

          <p class="card-desc">${escapeHtml(p.description)}</p>

          <ul class="card-highlights">
            ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>

          <div class="tag-row">
            ${p.langs.map((l) => `<span class="tag">${escapeHtml(l.toUpperCase())}</span>`).join('')}
            <span class="tag">${escapeHtml(p.license)}</span>
            <span class="tag">${escapeHtml(p.platforms)}</span>
          </div>

          <div class="card-cmd">
            <code>${escapeHtml(p.cmd)}</code>
            <button class="copy-btn" type="button" data-copy="${escapeHtml(p.cmd)}">Copy</button>
          </div>

          <div class="card-actions">
            ${p.links
              .map(
                (l) =>
                  `<a class="card-link${l.primary ? ' card-link-primary' : ''}" href="${l.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
              )
              .join('')}
            <button class="card-link" type="button" data-details="${p.id}">Details</button>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderTerminal(key) {
  const snip = TERMINAL_SNIPPETS[key] || TERMINAL_SNIPPETS.vodka;
  const titleEl = document.getElementById('terminalTitle');
  const outEl = document.getElementById('terminalOutput');
  if (titleEl) titleEl.textContent = snip.title;
  if (outEl) {
    outEl.innerHTML = snip.lines
      .map(
        (line, i) =>
          `<span class="terminal-line" style="animation-delay: ${i * 42}ms">${line || '&nbsp;'}</span>`
      )
      .join('');
  }

  document.querySelectorAll('.term-tab').forEach((btn) => {
    const active = btn.dataset.term === key;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function openModal(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  const modal = document.getElementById('projectModal');
  const content = document.getElementById('modalContent');
  if (!p || !modal || !content) return;

  const meta = liveMeta.get(p.id);
  const releaseLabel = meta?.release || p.release;

  content.innerHTML = `
    <div class="card-identity" style="margin-bottom: 1rem;">
      <img class="card-icon" src="${p.icon}" alt="${escapeHtml(p.name)} logo" width="56" height="56" />
      <div class="card-title-wrap">
        <h2 id="modalTitle" style="font-size: 1.6rem;">${escapeHtml(p.name)}</h2>
        <div class="card-subtitle">${escapeHtml(p.subtitle)} · ${escapeHtml(releaseLabel)} · ${escapeHtml(p.license)}</div>
      </div>
    </div>
    <p class="card-desc">${escapeHtml(p.description)}</p>
    <div class="modal-section-title">Key Capabilities</div>
    <ul class="modal-list">
      ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
    </ul>
    <div class="modal-section-title">Technical Notes</div>
    <ul class="modal-list">
      ${p.deepDetails.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
    </ul>
    <div class="modal-section-title">Quick Command</div>
    <div class="card-cmd" style="margin-top: 0.4rem;">
      <code>${escapeHtml(p.cmd)}</code>
      <button class="copy-btn" type="button" data-copy="${escapeHtml(p.cmd)}">Copy</button>
    </div>
    <div class="card-actions" style="margin-top: 1.2rem;">
      ${p.links
        .map(
          (l) =>
            `<a class="card-link${l.primary ? ' card-link-primary' : ''}" href="${l.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
        )
        .join('')}
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function initTheme() {
  const saved = localStorage.getItem('buntatoes_theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.dataset.theme = saved;
  }
  const btn = document.getElementById('themeToggle');
  btn?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('buntatoes_theme', next);
  });
}

async function hydrateGitHubMetadata() {
  try {
    const res = await fetch('https://api.github.com/users/buntatoes/repos?per_page=30', {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return;
    const repos = await res.json();
    if (!Array.isArray(repos)) return;

    for (const p of PROJECTS) {
      const repoName = p.repo.split('/')[1].toLowerCase();
      const match = repos.find((r) => r.name && r.name.toLowerCase() === repoName);
      if (match) {
        liveMeta.set(p.id, {
          stars: typeof match.stargazers_count === 'number' ? match.stargazers_count : undefined,
          release: p.release
        });
      }
    }
    renderProjects();
  } catch {
    // Static defaults already rendered — fail silently when offline or rate-limited.
  }
}

function initReactiveField() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  const canvas = document.getElementById('reactiveField');
  const aura = document.getElementById('cursorAura');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const paletteDark = [
    [56, 189, 248],
    [129, 140, 248],
    [251, 146, 60],
    [244, 63, 94],
    [52, 211, 153]
  ];
  const paletteLight = [
    [2, 132, 199],
    [79, 70, 229],
    [234, 88, 12],
    [225, 29, 72],
    [5, 150, 105]
  ];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  const ripples = [];

  const pointer = {
    x: -9999,
    y: -9999,
    smoothX: window.innerWidth * 0.5,
    smoothY: window.innerHeight * 0.35,
    vx: 0,
    vy: 0,
    active: false
  };

  function createParticles() {
    const count = Math.min(135, Math.max(52, Math.floor((width * height) / 14500)));
    particles = [];
    for (let i = 0; i < count; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const angle = Math.random() * Math.PI * 2;
      particles.push({
        x,
        y,
        homeX: x,
        homeY: y,
        vx: Math.cos(angle) * 0.25,
        vy: Math.sin(angle) * 0.25,
        angle,
        size: 1.5 + Math.random() * 2.1,
        len: 4 + Math.random() * 8,
        colorIdx: i % paletteDark.length,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.65,
        energy: 0
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  window.addEventListener(
    'pointermove',
    (e) => {
      if (pointer.active) {
        pointer.vx = (e.clientX - pointer.x) * 0.55 + pointer.vx * 0.45;
        pointer.vy = (e.clientY - pointer.y) * 0.55 + pointer.vy * 0.45;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      aura?.classList.add('active');
    },
    { passive: true }
  );

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
    aura?.classList.remove('active');
  });

  window.addEventListener(
    'pointerdown',
    (e) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 12,
        maxRadius: 280,
        alpha: 0.45
      });
      if (ripples.length > 5) ripples.shift();
    },
    { passive: true }
  );

  let rafId = 0;
  let lastTime = performance.now();

  function frame(now) {
    rafId = requestAnimationFrame(frame);
    if (document.hidden) return;

    const dt = Math.min(32, now - lastTime) / 16.667;
    lastTime = now;
    const t = now * 0.00045;
    const isLight = document.documentElement.dataset.theme === 'light';
    const palette = isLight ? paletteLight : paletteDark;

    if (pointer.active) {
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.14 * dt;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.14 * dt;
      pointer.vx *= 0.9;
      pointer.vy *= 0.9;
      if (aura) {
        aura.style.transform = `translate3d(${pointer.smoothX}px, ${pointer.smoothY}px, 0)`;
      }
    }

    ctx.clearRect(0, 0, width, height);

    // Update and draw expanding click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += 7.5 * dt;
      r.alpha *= 0.94;
      if (r.radius >= r.maxRadius || r.alpha < 0.015) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = isLight
        ? `rgba(2, 132, 199, ${r.alpha * 0.45})`
        : `rgba(56, 189, 248, ${r.alpha * 0.6})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    const interactRadius = 210;
    const linkRadius = 115;
    const energized = [];

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Ambient fluid flow field drift
      const flowAngle =
        Math.sin(p.x * 0.0032 + t) * Math.cos(p.y * 0.0032 - t * 0.8) * Math.PI * 2;
      p.vx += Math.cos(flowAngle) * 0.022 * p.speed * dt;
      p.vy += Math.sin(flowAngle) * 0.022 * p.speed * dt;

      let targetEnergy = 0;

      // Fluid magnetic cursor swirl & wake
      if (pointer.active) {
        const dx = p.x - pointer.smoothX;
        const dy = p.y - pointer.smoothY;
        const dist = Math.hypot(dx, dy);

        if (dist < interactRadius && dist > 1) {
          const force = 1 - dist / interactRadius;
          const nx = dx / dist;
          const ny = dy / dist;
          targetEnergy = force;

          // Gentle inner repulsion + orbital swirl + cursor wake advection
          const repel = dist < 68 ? (1 - dist / 68) * 0.85 : -force * 0.06;
          const swirl = force * 0.34;
          p.vx += (nx * repel - ny * swirl + pointer.vx * force * 0.032) * dt;
          p.vy += (ny * repel + nx * swirl + pointer.vy * force * 0.032) * dt;
        }
      }

      // Click ripple impulse
      for (let j = 0; j < ripples.length; j++) {
        const r = ripples[j];
        const dx = p.x - r.x;
        const dy = p.y - r.y;
        const dist = Math.hypot(dx, dy);
        if (Math.abs(dist - r.radius) < 34 && dist > 1) {
          const push = (1 - Math.abs(dist - r.radius) / 34) * r.alpha * 2.2;
          p.vx += (dx / dist) * push * dt;
          p.vy += (dy / dist) * push * dt;
          targetEnergy = Math.max(targetEnergy, push);
        }
      }

      p.energy += (targetEnergy - p.energy) * 0.12 * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;

      const speed = Math.hypot(p.vx, p.vy);
      if (speed > 4.2) {
        p.vx = (p.vx / speed) * 4.2;
        p.vy = (p.vy / speed) * 4.2;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Seamless viewport wrap
      if (p.x < -20) p.x = width + 20;
      else if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      else if (p.y > height + 20) p.y = -20;

      if (speed > 0.06) {
        const targetAngle = Math.atan2(p.vy, p.vx);
        let diff = targetAngle - p.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        p.angle += diff * 0.16 * dt;
      }

      if (p.energy > 0.16) energized.push(p);

      // Draw luminous capsule aligned with particle velocity
      const [r, g, b] = palette[p.colorIdx];
      const baseAlpha = isLight ? 0.18 : 0.24;
      const alpha = Math.min(0.92, baseAlpha + p.energy * 0.62);
      const length = p.len + p.energy * 10 + Math.min(speed * 2.2, 7);
      const half = length * 0.5;
      const cos = Math.cos(p.angle);
      const sin = Math.sin(p.angle);

      ctx.beginPath();
      ctx.moveTo(p.x - cos * half, p.y - sin * half);
      ctx.lineTo(p.x + cos * half, p.y + sin * half);
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
      ctx.lineWidth = p.size + p.energy * 0.85;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Draw delicate constellation links among cursor-energized particles
    for (let i = 0; i < energized.length; i++) {
      const a = energized[i];
      for (let j = i + 1; j < energized.length; j++) {
        const b = energized[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < linkRadius) {
          const alpha =
            (1 - dist / linkRadius) * Math.min(a.energy, b.energy) * (isLight ? 0.22 : 0.3);
          const [cr, cg, cb] = palette[a.colorIdx];
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    }
  }

  rafId = requestAnimationFrame(frame);

  window.addEventListener('pagehide', () => cancelAnimationFrame(rafId));
}

function initInteractiveSurfaces() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (reduced || !finePointer) return;

  const surfaceSelector =
    '.project-card, .wiki-card, .principle-card, .notice-card, .terminal-card';
  const magneticSelector = '.btn-primary, .btn-secondary, .icon-btn';

  document.addEventListener(
    'pointermove',
    (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const card = target.closest(surfaceSelector);
      if (card instanceof HTMLElement) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        // Shift global cursor aura toward hovered card's accent
        const cardAccent = card.style.getPropertyValue('--card-accent');
        if (cardAccent) {
          document.documentElement.style.setProperty('--active-accent', cardAccent.trim());
        }

        const nx = (x / rect.width - 0.5) * 2;
        const ny = (y / rect.height - 0.5) * 2;
        const maxTilt = card.classList.contains('terminal-card') ? 2.4 : 3.2;
        card.style.transform = `perspective(950px) rotateX(${(-ny * maxTilt).toFixed(2)}deg) rotateY(${(nx * maxTilt).toFixed(2)}deg) translateY(-3px)`;
      }

      const mag = target.closest(magneticSelector);
      if (mag instanceof HTMLElement) {
        const rect = mag.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
        mag.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const card = target.closest(surfaceSelector);
      if (card instanceof HTMLElement && !card.contains(e.relatedTarget)) {
        card.style.transform = '';
      }

      const mag = target.closest(magneticSelector);
      if (mag instanceof HTMLElement && !mag.contains(e.relatedTarget)) {
        mag.style.transform = '';
      }
    },
    { passive: true }
  );
}

function initScrollEffects() {
  const bar = document.getElementById('scrollProgress');
  const updateProgress = () => {
    if (!bar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  const targets = document.querySelectorAll(
    '.section-head, .wiki-card, .principle-card, .notice-card'
  );
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  targets.forEach((el) => el.classList.add('reveal'));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  targets.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderTerminal('vodka');
  renderProjects();
  hydrateGitHubMetadata();
  initReactiveField();
  initInteractiveSurfaces();
  initScrollEffects();

  document.querySelectorAll('.term-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderTerminal(btn.dataset.term));
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderProjects();
    });
  });

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;

    const copyBtn = target.closest('[data-copy]');
    if (copyBtn instanceof HTMLElement) {
      const text = copyBtn.dataset.copy || '';
      navigator.clipboard?.writeText(text).then(() => {
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1400);
      }).catch(() => {});
      return;
    }

    const detailsBtn = target.closest('[data-details]');
    if (detailsBtn instanceof HTMLElement) {
      openModal(detailsBtn.dataset.details || '');
      return;
    }

    if (target.id === 'projectModal' || target.id === 'modalClose') {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
