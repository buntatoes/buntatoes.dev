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
  if (outEl) outEl.innerHTML = snip.lines.join('\n');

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

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderTerminal('vodka');
  renderProjects();
  hydrateGitHubMetadata();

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
