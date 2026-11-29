// Copyright (c) 2026 buntatoes. All rights reserved.

const PROJECTS = [
  {
    id: 'vodka',
    repo: 'buntatoes/vodka',
    name: 'Vodka',
    subtitle: 'Standalone Windows Compatibility Runtime',
    category: 'runtime',
    langs: ['zig', 'asm'],
    featured: true,
    accent: '#38bdf8',
    icon: 'assets/vodka.png',
    release: 'Vodka_Stable',
    license: 'Apache-2.0',
    platforms: 'Linux (x86_64 · i386 · aarch64)',
    description:
      'Standalone Apache-2.0 Windows compatibility runtime built from scratch in Zig and inline assembly — powering Pisco, Bitters, and Tonic with zero legacy C or LGPL code.',
    highlights: [
      'Freestanding zero-libc ELF/Mach-O preloaders, 43-opcode vodkaserver RPC with /dev/ntsync, hardware CS=0x23 PE32/WoW64, and real x86_64 SEH/VEH.',
      'Native Wayland display driver (wp_fractional_scale_v1), PipeWire/ALSA WASAPI audio, and dynamic Win64->SysV Vulkan 1.4 WSI bridge with experimental NVIDIA RTX 2000+ & Intel Arc/Xe quirk profiles.',
      '731 cross-compiled multi-arch Windows PE modules (x86_64 · i386 · aarch64), 116 PE64 utilities, and 21 pure-Zig developer/compiler tools.'
    ],
    deepDetails: [
      '315k+ active lines of original Zig & inline assembly in a standalone non-fork Apache-2.0 repository with zero legacy C or LGPL code.',
      'Live-verified on AMD Ryzen + AMD Radeon RX 7900 XT (RADV NAVI31) running MinGW PE64/PE32 C++ executables, hardware CS=0x23 WoW64, Vulkan 1.4 WSI, and Bitters DXGI/D3D11 3D rendering.',
      'Includes experimental Vulkan/Wayland WSI quirk profiles (vk_vendor_quirks.zig) for NVIDIA RTX 2000+ (explicit sync, FIFO Wayland) and Intel Arc/Xe (ANV clamping, iGPU VRAM synthesis).',
      'Vodka name, wordmark, and logo remain All Rights Reserved.'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe -Dglibc-compat=true',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/vodka', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/vodka/wiki' }
    ]
  },
  {
    id: 'pisco',
    repo: 'buntatoes/pisco',
    name: 'Pisco',
    subtitle: 'Steam Play Compatibility Tool with Native Zig Tooling',
    category: 'runtime',
    langs: ['zig'],
    featured: true,
    accent: '#818cf8',
    icon: 'assets/pisco-logo.png',
    release: 'Pisco_Stable',
    license: 'Apache-2.0 + Proton',
    platforms: 'Linux · Steam Play · Wayland/X11',
    description:
      'Standalone Steam Play compatibility tool pairing a zero-Python native Zig launcher & toolchain with Vodka, native Wayland fractional scaling, PCI sysfs GPU vendor detection, and royalty-free open codecs.',
    highlights: [
      'Replaces Python entirely with native Zig binaries targeting glibc 2.31: pisco launcher, default_pfx, steampipe_fixups, font_merge, symstore, make_openxr, gen_vrclient, and 3-arch steam.exe.',
      'Automatic PCI sysfs GPU vendor detection (AMD verified; experimental NVIDIA RTX 2000+ & Intel Arc/Xe defaults) and opt-in PISCO_ENABLE_WAYLAND=1 mixed-DPI fractional scaling with X11 fallback.',
      'Royalty-free open media codecs and audio only (AV1 via dav1d, Opus, Vorbis, VP8/VP9, and FAudio) — zero patented codec bundles or proprietary SDK headers.'
    ],
    deepDetails: [
      'Standalone non-fork repository pointing its Vodka submodule directly at buntatoes/vodka (Vodka_Stable branch), with structured per-game quirk tables and user_settings.json / legacy user_settings.py parsing.',
      'Live-verified on AMD Ryzen + AMD Radeon RX 7900 XT (RADV); experimental Wayland/Vulkan defaults apply automatically for NVIDIA RTX 2000+ (explicit sync, GBM_BACKEND=nvidia-drm) and Intel Arc/Xe (ANV mailbox).',
      'Anti-cheat notice: experimental compatibility runtime — using it with anti-cheat multiplayer titles is strictly at your own risk.',
      'Pisco name, wordmark, and logo remain All Rights Reserved.'
    ],
    cmd: 'PISCO_ENABLE_WAYLAND=1 %command%',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/pisco', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/pisco/wiki' }
    ]
  },
  {
    id: 'bitters',
    repo: 'buntatoes/bitters',
    name: 'Bitters',
    subtitle: 'From-Scratch DXGI & D3D8–11 to Vulkan 1.4 Translator',
    category: 'runtime',
    langs: ['zig'],
    featured: true,
    accent: '#d94626',
    icon: 'assets/bitters-logo.png',
    release: 'unstable (Alpha)',
    license: 'Apache-2.0',
    platforms: 'Windows PE (x86_64 · i386 · aarch64)',
    description:
      'Standalone Apache-2.0 Direct3D 8/9/10/11 & DXGI to Vulkan 1.4 translation layer built from scratch in Zig with @Vector SIMD for Vodka and Pisco — with inline Direct3D 12 support planned.',
    highlights: [
      'Live-verified DXGI + D3D11 + Vulkan 1.3/1.4 3D cube rendering under Vodka on AMD RX 7900 XT (RADV) via a pure-Zig Vulkan dynamic loader, segregated GPU allocator, Sync2 barriers, and timeline semaphores.',
      'From-scratch DXBC (SM 4.0/5.0) -> SSA IR -> SPIR-V 1.6 shader compiler (VS/PS/CS, spirv-val validated) with explicit COM ABI vtables and Zig @Vector SIMD + BLAKE3 state kernels.',
      'Cross-compiles native Windows PE DLLs (dxgi.dll, d3d11.dll, d3d10core.dll, d3d9.dll, d3d8.dll) across x86_64, i386, and aarch64 directly from Linux via zig build.'
    ],
    deepDetails: [
      'Active development on unstable: DXGI/Vulkan 1.4 core backend, Direct3D 11 core, and the DXBC->SPIR-V 1.6 shader compiler are live-verified under Vodka.',
      'Built-in GPU vendor profiles (src/vk/vendor.zig) verified on AMD RX 7900 XT (RADV NAVI31), with experimental NVIDIA RTX 2000+ (explicit sync, ReBAR/staging guards) and Intel Arc/Xe (unified memory) support.',
      'Roadmap covers D3D10/D3D9 + DXSO (SM 1.1–3.0) shader compilation, async graphics pipeline library caching, Pisco integration, and planned inline Direct3D 12 support.',
      'Source code is Apache-2.0; Bitters name, wordmark, and logo remain All Rights Reserved.'
    ],
    cmd: 'zig build && zig build test',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/bitters', primary: true },
      { label: 'Architecture', url: 'https://github.com/buntatoes/bitters/blob/unstable/docs/ARCHITECTURE.md' },
      { label: 'Roadmap', url: 'https://github.com/buntatoes/bitters/blob/unstable/docs/ROADMAP.md' }
    ]
  },
  {
    id: 'tonic',
    repo: 'buntatoes/tonic',
    name: 'Tonic',
    subtitle: 'From-Scratch SAPI 5 Speech Synthesis & Voice-Command Engine',
    category: 'runtime',
    langs: ['zig'],
    featured: true,
    accent: '#10b981',
    icon: 'assets/tonic-logo.png',
    release: 'unstable (Early Alpha)',
    license: 'Apache-2.0',
    platforms: 'Windows PE (x86_64 · i386 · aarch64) · Linux',
    description:
      'Standalone Apache-2.0 SAPI 5 (sapi.dll) speech synthesis and finite-grammar voice-command engine built from scratch in Zig for Pisco and Vodka — with zero GPLv3 speech dependencies.',
    highlights: [
      'Pure-Zig Klatt formant TTS synthesizer (22050 Hz, rule-based G2P, RIFF WAV) plus an optional runtime host libspeechd bridge that falls back cleanly whenever speech-dispatcher is unavailable.',
      'Finite-grammar MFCC/DTW voice-command ASR (Radix-2 FFT, 26-band Mel filterbank, VAD, Sakoe-Chiba banded DTW) supporting SRGS/SAPI XML command grammars.',
      'Cross-compiles multi-arch Windows PE sapi.dll (x86_64, i386, aarch64) alongside a native Linux CLI (tonic) and libtonic.so with zero GPLv3 speech dependencies.'
    ],
    deepDetails: [
      'Early Alpha on unstable: exports DllMain, DllGetClassObject, DllCanUnloadNow, DllRegisterServer, and DllUnregisterServer with comptime-verified SAPI 5 COM vtables (ISpVoice, ISpRecognizer, ISpRecoContext, ISpRecoGrammar, and voice token enumeration).',
      'Zero GPLv3 speech dependencies and zero prebuilt binary blobs — text normalizer, G2P, Klatt formant synthesizer, MFCC/DTW recognizer, and SAPI 5 COM ABI are all written from scratch in pure Zig.',
      'Engineered for closed-vocabulary game voice commands and accessibility/HUD speech synthesis under Pisco and Vodka.',
      'Source code is Apache-2.0; Tonic name, wordmark, and logo remain All Rights Reserved. Windows and SAPI are trademarks of Microsoft Corporation.'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe && zig build test',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/tonic', primary: true }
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
      'Detects native, Proton, Flatpak, Snap, Gamescope, and Vesktop/Canary/PTB Discord clients out of the box.'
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
      "Zero-dependency pure Ruby Discord Rich Presence client for Valve's Deadlock displaying your hero, match mode, elapsed timer, party size, and live game phase.",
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
    title: 'buntatoes@linux ~/vodka (Vodka_Stable)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe -Dglibc-compat=true</span>',
      '<span class="t-dim">compiling 731 multi-arch PE modules, 116 PE64 utilities &amp; 21 Zig tools...</span>',
      '<span class="t-ok">standalone Zig + inline asm runtime built · 0 errors</span>',
      '',
      '<span class="t-prompt">$</span> <span class="t-cmd">./zig-out/bin/vodka64-preloader ./zig-out/bin/vodka64 vodka_vk_3d.exe</span>',
      '<span class="t-ok">PE64 · CS=0x23 WoW64 · SEH/VEH · Vulkan 1.4 WSI OK</span> <span class="t-accent">(AMD RADV NAVI31)</span>'
    ]
  },
  pisco: {
    title: 'buntatoes@linux ~/pisco (Pisco_Stable)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe -Dglibc-compat=true &amp;&amp; zig build test</span>',
      '<span class="t-dim">building native pisco launcher, default_pfx, font_merge, make_openxr, steam.exe...</span>',
      '<span class="t-ok">All unit tests passed · 0 Python runtime dependencies · open codecs (dav1d/FAudio)</span>',
      '',
      '<span class="t-prompt">$</span> <span class="t-cmd">PISCO_ENABLE_WAYLAND=1 %command%</span>',
      '<span class="t-accent">PCI sysfs GPU profile active · wp_fractional_scale_v1 · Vodka attached</span>'
    ]
  },
  bitters: {
    title: 'buntatoes@linux ~/bitters (unstable)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build &amp;&amp; zig build test</span>',
      '<span class="t-dim">building dxgi, d3d11, d3d10core, d3d9, d3d8 PE DLLs (x86_64 · i386 · aarch64)...</span>',
      '<span class="t-accent">DXBC (SM 4/5) -&gt; SSA IR -&gt; SPIR-V 1.6 (spirv-val verified) -&gt; Vulkan 1.4</span>',
      '<span class="t-ok">live D3D11 3D cube verified under Vodka · AMD RADV (exp. NVIDIA RTX 2000+ / Intel Arc)</span>'
    ]
  },
  tonic: {
    title: 'buntatoes@linux ~/tonic (unstable)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe &amp;&amp; zig build test</span>',
      '<span class="t-dim">building tonic CLI, libtonic.so &amp; multi-arch sapi.dll (x86_64 · i386 · aarch64)...</span>',
      '<span class="t-accent">Klatt formant TTS · runtime libspeechd bridge · MFCC/DTW SRGS/SAPI XML ASR</span>',
      '<span class="t-ok">All unit tests passed · SAPI 5 COM vtables verified · 0 GPLv3 speech deps</span>'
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

const LANG_COLORS = {
  Zig: '#f7a41d',
  Rust: '#ff6b24',
  Go: '#00add8',
  'C++': '#f34b7d',
  C: '#94a3b8',
  TypeScript: '#3178c6',
  JavaScript: '#facc15',
  Ruby: '#f43f5e',
  Shell: '#4ade80',
  Assembly: '#a78bfa',
  HTML: '#fb923c',
  CSS: '#38bdf8'
};

// State
let activeFilter = 'all';
let activeTermKey = 'vodka';
let motionEnabled = true;
let shaderNeedsRedraw = true;
const liveMeta = new Map();
const accentTarget = { r: 56, g: 189, b: 248 };

function isCoarsePointer() {
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(hover: none)').matches
  );
}

function isLowPowerMobile() {
  if (navigator.connection?.saveData) return true;
  if (!isCoarsePointer()) return false;
  const mem = typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : null;
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : null;
  if (mem !== null && mem <= 2) return true;
  if (cores !== null && cores <= 4) return true;
  return false;
}

function syncBodyScrollLock() {
  const modalOpen = !document.getElementById('projectModal')?.hidden;
  const paletteOpen = !document.getElementById('commandPalette')?.hidden;
  document.body.style.overflow = modalOpen || paletteOpen ? 'hidden' : '';
}

function updateThemeColorMeta(theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#f6f8fc' : '#090b10');
  }
}

async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy for mobile webviews / non-HTTPS contexts.
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function hexToRgb(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (clean.length !== 6) return null;
  const num = Number.parseInt(clean, 16);
  if (Number.isNaN(num)) return null;
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function setActiveAccent(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return;
  accentTarget.r = rgb.r;
  accentTarget.g = rgb.g;
  accentTarget.b = rgb.b;
  document.documentElement.style.setProperty('--active-accent', hex);
}

function formatRelativeTime(iso) {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 3600) {
    const mins = Math.max(1, Math.floor(diffSec / 60));
    return `Updated ${mins}m ago`;
  }
  if (diffSec < 86400) {
    return `Updated ${Math.floor(diffSec / 3600)}h ago`;
  }
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return `Updated ${days}d ago`;
  const months = Math.floor(days / 30);
  return `Updated ${months}mo ago`;
}

function renderLangBar(languages) {
  if (!Array.isArray(languages) || languages.length === 0) return '';
  const segments = languages
    .map((lang) => {
      const color = LANG_COLORS[lang.name] || '#64748b';
      return `<span style="width: ${Math.max(2, lang.pct)}%; background: ${color}" title="${escapeHtml(lang.name)} ${lang.pct}%"></span>`;
    })
    .join('');

  const legend = languages
    .slice(0, 3)
    .map((lang) => {
      const color = LANG_COLORS[lang.name] || '#64748b';
      return `<span class="lang-legend-item"><span class="lang-swatch" style="background: ${color}"></span>${escapeHtml(lang.name)} ${lang.pct}%</span>`;
    })
    .join('');

  return `
    <div class="lang-bar-wrap" aria-label="Repository languages">
      <div class="lang-bar">${segments}</div>
      <div class="lang-legend">${legend}</div>
    </div>
  `;
}

function matchesFilter(project, filter) {
  if (filter === 'all') return true;
  if (project.category === filter) return true;
  return project.langs.includes(filter);
}

function renderProjects(animate = false) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const visible = PROJECTS.filter((p) => matchesFilter(p, activeFilter));
  grid.innerHTML = visible
    .map((p, idx) => {
      const meta = liveMeta.get(p.id);
      const releaseLabel = meta?.release || p.release;
      const starText = typeof meta?.stars === 'number' && meta.stars > 0 ? `★ ${meta.stars}` : '';
      const freshness = formatRelativeTime(meta?.pushedAt);
      const featuredClass = activeFilter === 'all' && p.featured ? ' featured' : '';
      const enterClass = animate ? ' card-enter' : '';
      const delayStyle = animate ? ` animation-delay: ${idx * 38}ms;` : '';

      return `
        <article class="project-card${featuredClass}${enterClass}" style="--card-accent: ${p.accent};${delayStyle}" data-id="${p.id}">
          <div class="card-banner">
            <img class="card-watermark" src="${p.icon}" alt="" aria-hidden="true" loading="lazy" />
            <div class="card-identity">
              <img class="card-icon" src="${p.icon}" alt="${escapeHtml(p.name)} logo" width="56" height="56" loading="lazy" />
              <div class="card-title-wrap">
                <h3>${escapeHtml(p.name)}</h3>
                <div class="card-subtitle">${escapeHtml(p.subtitle)}</div>
              </div>
            </div>
            <div class="card-meta-right">
              <span class="release-pill">${escapeHtml(releaseLabel)}${starText ? ` · ${escapeHtml(starText)}` : ''}</span>
              ${freshness ? `<span class="freshness-pill"><span class="freshness-dot" aria-hidden="true"></span>${escapeHtml(freshness)}</span>` : ''}
            </div>
          </div>

          <div class="card-body">
            <p class="card-desc">${escapeHtml(p.description)}</p>

            <ul class="card-highlights">
              ${p.highlights.slice(0, 2).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>

            ${renderLangBar(meta?.languages)}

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
          </div>
        </article>
      `;
    })
    .join('');
}

let decodeRaf = 0;
function decodeTitle(el, targetText) {
  if (!el) return;
  cancelAnimationFrame(decodeRaf);
  if (!motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = targetText;
    return;
  }

  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789/_-~';
  const start = performance.now();
  const duration = 240;

  function step(now) {
    const progress = Math.min(1, (now - start) / duration);
    const revealed = Math.floor(progress * targetText.length);
    let out = '';
    for (let i = 0; i < targetText.length; i++) {
      if (i < revealed || targetText[i] === ' ') {
        out += targetText[i];
      } else {
        out += chars[(i * 7 + Math.floor(now / 28)) % chars.length];
      }
    }
    el.textContent = out;
    if (progress < 1) {
      decodeRaf = requestAnimationFrame(step);
    } else {
      el.textContent = targetText;
    }
  }

  decodeRaf = requestAnimationFrame(step);
}

function renderTerminal(key, customLines = null, customTitle = null) {
  if (key && TERMINAL_SNIPPETS[key]) activeTermKey = key;
  const snip = TERMINAL_SNIPPETS[activeTermKey] || TERMINAL_SNIPPETS.vodka;
  const titleEl = document.getElementById('terminalTitle');
  const outEl = document.getElementById('terminalOutput');
  const lines = customLines || snip.lines;

  decodeTitle(titleEl, customTitle || snip.title);

  if (outEl) {
    outEl.innerHTML = lines
      .map(
        (line, i) =>
          `<span class="terminal-line" style="animation-delay: ${Math.min(i * 34, 240)}ms">${line || '&nbsp;'}</span>`
      )
      .join('');
    outEl.scrollTop = outEl.scrollHeight;
  }

  document.querySelectorAll('.term-tab').forEach((btn) => {
    const active = !customLines && btn.dataset.term === activeTermKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function findProjectByQuery(query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return null;
  return (
    PROJECTS.find((p) => p.id === q || p.name.toLowerCase() === q) ||
    PROJECTS.find(
      (p) =>
        p.id.includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.repo.toLowerCase().includes(q)
    ) ||
    null
  );
}

function applyFilter(filter, scrollToGrid = false) {
  const validBtn = Array.from(document.querySelectorAll('.filter-btn')).find(
    (b) => b.dataset.filter === filter
  );
  if (!validBtn) return false;
  activeFilter = filter;
  document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === validBtn));
  document.querySelectorAll('.lang-logo-btn[data-lang-filter]').forEach((b) => {
    const isMatch = b.dataset.langFilter === filter;
    b.classList.toggle('active', isMatch);
    b.setAttribute('aria-pressed', String(isMatch));
  });
  renderProjects(true);
  if (scrollToGrid) {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  return true;
}

function initHeroLangBar() {
  const buttons = document.querySelectorAll('.lang-logo-btn');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    const accent = btn.dataset.langAccent;
    const filter = btn.dataset.langFilter;
    const termKey = btn.dataset.langTerm;

    if (filter) {
      btn.setAttribute('aria-pressed', String(activeFilter === filter));
    }

    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      if (accent) setActiveAccent(accent);
    });

    btn.addEventListener('focus', () => {
      if (accent) setActiveAccent(accent);
    });

    btn.addEventListener('click', () => {
      if (accent) setActiveAccent(accent);
      if (filter) {
        applyFilter(filter, true);
      } else if (termKey) {
        renderTerminal(termKey);
      }
    });
  });
}

function initInteractiveTerminal() {
  const form = document.getElementById('terminalForm');
  const input = document.getElementById('terminalInput');
  if (!(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement)) return;

  const history = [];
  let histIdx = -1;
  const knownCommands = ['help', 'ls', 'projects', 'info', 'open', 'wiki', 'filter', 'stack', 'theme', 'motion', 'clear'];

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      if (history.length === 0) return;
      e.preventDefault();
      histIdx = histIdx <= 0 ? history.length - 1 : histIdx - 1;
      input.value = history[histIdx];
    } else if (e.key === 'ArrowDown') {
      if (history.length === 0) return;
      e.preventDefault();
      histIdx = histIdx >= history.length - 1 ? -1 : histIdx + 1;
      input.value = histIdx === -1 ? '' : history[histIdx];
    } else if (e.key === 'Tab') {
      const val = input.value.trim().toLowerCase();
      if (!val) return;
      e.preventDefault();
      const parts = val.split(/\s+/);
      if (parts.length === 1) {
        const hit = knownCommands.find((c) => c.startsWith(parts[0]));
        if (hit) input.value = hit + (['info', 'open', 'wiki', 'filter'].includes(hit) ? ' ' : '');
      } else if (parts.length === 2 && ['info', 'open', 'wiki'].includes(parts[0])) {
        const match = PROJECTS.find((p) => p.id.startsWith(parts[1]) || p.name.toLowerCase().startsWith(parts[1]));
        if (match) input.value = `${parts[0]} ${match.id}`;
      }
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    if (!raw) return;

    history.push(raw);
    if (history.length > 25) history.shift();
    histIdx = -1;
    input.value = '';

    const [cmdRaw, ...rest] = raw.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = rest.join(' ').trim();
    const echo = `<span class="t-prompt">$</span> <span class="t-cmd">${escapeHtml(raw)}</span>`;

    if (cmd === 'clear') {
      renderTerminal(activeTermKey);
      return;
    }

    if (cmd === 'help' || cmd === '?') {
      renderTerminal(
        activeTermKey,
        [
          echo,
          '<span class="t-accent">ls</span>                 <span class="t-dim">list all 7 featured projects</span>',
          '<span class="t-accent">info &lt;project&gt;</span>     <span class="t-dim">show stack, release, and build command</span>',
          '<span class="t-accent">open &lt;project&gt;</span>     <span class="t-dim">open project detail sheet (e.g. open tonic)</span>',
          '<span class="t-accent">wiki &lt;project&gt;</span>     <span class="t-dim">launch project GitHub Wiki</span>',
          '<span class="t-accent">filter &lt;tag&gt;</span>       <span class="t-dim">filter showcase (all|runtime|utility|rpc|zig|go|ruby)</span>',
          '<span class="t-accent">stack | theme | motion | clear</span>'
        ],
        'buntatoes@web ~ help'
      );
      return;
    }

    if (cmd === 'ls' || cmd === 'projects') {
      const rows = PROJECTS.map((p) => {
        const meta = liveMeta.get(p.id);
        const rel = meta?.release || p.release;
        const pad = p.id.padEnd(15, ' ');
        return `<span class="t-ok">${escapeHtml(pad)}</span> <span class="t-accent">${escapeHtml(rel.padEnd(13, ' '))}</span> <span class="t-dim">${escapeHtml(p.langs.join('/'))}</span>`;
      });
      renderTerminal(activeTermKey, [echo, ...rows], 'buntatoes@web ~/projects');
      return;
    }

    if (cmd === 'stack') {
      renderTerminal(
        activeTermKey,
        [
          echo,
          '<span class="t-ok">Zig + asm</span>      <span class="t-dim">Vodka (731 PE modules + 116 PE64 tools), Pisco, Bitters (DXGI/D3D11-&gt;Vulkan 1.4), Tonic (SAPI 5 TTS/ASR), EU5 RPC</span>',
          '<span class="t-prompt">Go (stdlib)</span>    <span class="t-dim">Cinderboot (zero-dependency static USB flasher)</span>',
          '<span class="t-cmd">Ruby 3.2+</span>      <span class="t-dim">RubyLock RPC (zero-gem Deadlock Discord RPC)</span>'
        ],
        'buntatoes@web ~ stack'
      );
      return;
    }

    if (cmd === 'theme') {
      const next = toggleTheme();
      renderTerminal(
        activeTermKey,
        [echo, `<span class="t-ok">Switched color theme -&gt; ${escapeHtml(next)}</span>`],
        `buntatoes@web ~ theme:${next}`
      );
      return;
    }

    if (cmd === 'motion') {
      const next = toggleMotion();
      renderTerminal(
        activeTermKey,
        [echo, `<span class="t-ok">Reactive gravity mesh -&gt; ${next ? 'enabled' : 'paused'}</span>`],
        `buntatoes@web ~ motion:${next ? 'on' : 'off'}`
      );
      return;
    }

    if (cmd === 'filter') {
      const target = (arg || 'all').toLowerCase();
      if (applyFilter(target, true)) {
        renderTerminal(
          activeTermKey,
          [echo, `<span class="t-ok">Filtered projects by "${escapeHtml(target)}"</span>`],
          `buntatoes@web ~ filter:${target}`
        );
      } else {
        renderTerminal(
          activeTermKey,
          [
            echo,
            `<span class="t-accent">Unknown filter "${escapeHtml(target)}".</span> <span class="t-dim">Try: all, runtime, utility, rpc, zig, go, ruby</span>`
          ],
          'buntatoes@web ~ filter'
        );
      }
      return;
    }

    if (cmd === 'info' || cmd === 'open' || cmd === 'wiki') {
      const p = findProjectByQuery(arg);
      if (!p) {
        renderTerminal(
          activeTermKey,
          [
            echo,
            `<span class="t-accent">Project not found.</span> <span class="t-dim">Available: ${PROJECTS.map((x) => x.id).join(', ')}</span>`
          ],
          'buntatoes@web ~ error'
        );
        return;
      }

      setActiveAccent(p.accent);

      if (cmd === 'open') {
        openModal(p.id);
        renderTerminal(
          activeTermKey,
          [echo, `<span class="t-ok">Opened details for ${escapeHtml(p.name)}</span>`],
          `buntatoes@web ~ ${p.id}`
        );
        return;
      }

      if (cmd === 'wiki') {
        const wikiLink = p.links.find((l) => l.label.toLowerCase() === 'wiki');
        if (wikiLink) {
          window.open(wikiLink.url, '_blank', 'noopener,noreferrer');
          renderTerminal(
            activeTermKey,
            [echo, `<span class="t-ok">Opening ${escapeHtml(p.name)} Wiki -&gt;</span> <span class="t-dim">${escapeHtml(wikiLink.url)}</span>`],
            `buntatoes@web ~ ${p.id}/wiki`
          );
        } else {
          renderTerminal(
            activeTermKey,
            [echo, `<span class="t-accent">${escapeHtml(p.name)} does not have a separate Wiki yet.</span>`],
            `buntatoes@web ~ ${p.id}`
          );
        }
        return;
      }

      const meta = liveMeta.get(p.id);
      const rel = meta?.release || p.release;
      renderTerminal(
        activeTermKey,
        [
          echo,
          `<span class="t-ok">${escapeHtml(p.name)}</span> <span class="t-accent">(${escapeHtml(rel)} · ${escapeHtml(p.license)})</span>`,
          `<span class="t-dim">${escapeHtml(p.subtitle)}</span>`,
          `<span class="t-dim">platforms: ${escapeHtml(p.platforms)}</span>`,
          `<span class="t-prompt">&gt;</span> <span class="t-cmd">${escapeHtml(p.cmd)}</span>`
        ],
        `buntatoes@web ~ ${p.id}`
      );
      return;
    }

    // Shortcut: typing a project name directly switches to its snippet
    const direct = findProjectByQuery(cmd);
    if (direct) {
      const tabKey = direct.id === 'eu5-rpc' ? 'eu5' : direct.id === 'rubylock-rpc' ? 'rubylock' : direct.id;
      setActiveAccent(direct.accent);
      renderTerminal(tabKey);
      return;
    }

    renderTerminal(
      activeTermKey,
      [
        echo,
        `<span class="t-accent">Unknown command: ${escapeHtml(cmd)}</span> <span class="t-dim">— type "help" for available commands.</span>`
      ],
      'buntatoes@web ~ ?'
    );
  });
}

function openModal(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  const modal = document.getElementById('projectModal');
  const content = document.getElementById('modalContent');
  if (!p || !modal || !content) return;

  const meta = liveMeta.get(p.id);
  const releaseLabel = meta?.release || p.release;
  const freshness = formatRelativeTime(meta?.pushedAt);

  content.innerHTML = `
    <div class="card-identity" style="margin-bottom: 1rem;">
      <img class="card-icon" src="${p.icon}" alt="${escapeHtml(p.name)} logo" width="56" height="56" />
      <div class="card-title-wrap">
        <h2 id="modalTitle" style="font-size: 1.6rem;">${escapeHtml(p.name)}</h2>
        <div class="card-subtitle">${escapeHtml(p.subtitle)} · ${escapeHtml(releaseLabel)} · ${escapeHtml(p.license)}${freshness ? ` · ${escapeHtml(freshness)}` : ''}</div>
      </div>
    </div>
    <p class="card-desc">${escapeHtml(p.description)}</p>
    ${renderLangBar(meta?.languages)}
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
  syncBodyScrollLock();
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.hidden = true;
  syncBodyScrollLock();
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  updateThemeColorMeta(next);
  shaderNeedsRedraw = true;
  try {
    localStorage.setItem('buntatoes_theme', next);
  } catch {
    // Ignore storage errors in private mobile browsing modes.
  }
  return next;
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem('buntatoes_theme');
  } catch {
    saved = null;
  }
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.dataset.theme = saved;
  }
  updateThemeColorMeta(document.documentElement.dataset.theme || 'dark');
  const btn = document.getElementById('themeToggle');
  btn?.addEventListener('click', toggleTheme);
}

function setMotionState(enabled) {
  motionEnabled = enabled;
  shaderNeedsRedraw = true;
  document.documentElement.dataset.motion = enabled ? 'on' : 'off';
  const btn = document.getElementById('motionToggle');
  if (btn) {
    btn.setAttribute('aria-pressed', String(enabled));
    btn.title = enabled ? 'Pause reactive motion' : 'Enable reactive motion';
  }
}

function toggleMotion() {
  const next = !motionEnabled;
  setMotionState(next);
  try {
    localStorage.setItem('buntatoes_motion', next ? 'on' : 'off');
  } catch {
    // Ignore storage errors in private mobile browsing modes.
  }
  return next;
}

function initMotionToggle() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let saved = null;
  try {
    saved = localStorage.getItem('buntatoes_motion');
  } catch {
    saved = null;
  }
  if (saved === 'off' || (saved === null && (prefersReduced || isLowPowerMobile()))) {
    setMotionState(false);
  } else {
    setMotionState(true);
  }
  document.getElementById('motionToggle')?.addEventListener('click', toggleMotion);
}

function initMobileNav() {
  const toggle = document.getElementById('mobileMenuToggle');
  const nav = document.getElementById('mobileNav');
  const header = document.querySelector('.site-header');
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  toggle.addEventListener('click', () => {
    setOpen(nav.hidden);
  });

  document.getElementById('paletteTrigger')?.addEventListener('click', () => {
    if (!nav.hidden) setOpen(false);
  });

  nav.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof Element && target.closest('a')) {
      setOpen(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (nav.hidden) return;
    const target = e.target;
    if (header && target instanceof Node && !header.contains(target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !nav.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth > 768 && !nav.hidden) {
        setOpen(false);
      }
    },
    { passive: true }
  );
}

async function hydrateGitHubMetadata() {
  // Primary path: prebuilt live.json snapshot refreshed every 6h via GitHub Actions (zero rate limits)
  try {
    const snapRes = await fetch('data/live.json', { cache: 'no-cache' });
    if (snapRes.ok) {
      const snap = await snapRes.json();
      if (snap && typeof snap.repos === 'object' && snap.repos) {
        let updated = false;
        for (const p of PROJECTS) {
          const entry = snap.repos[p.id];
          if (entry && typeof entry === 'object') {
            liveMeta.set(p.id, {
              stars: typeof entry.stars === 'number' ? entry.stars : undefined,
              release: entry.release || p.release,
              pushedAt: entry.pushedAt || null,
              languages: Array.isArray(entry.languages) ? entry.languages : []
            });
            updated = true;
          }
        }
        if (updated) {
          renderProjects();
          return;
        }
      }
    }
  } catch {
    // Fall through to direct GitHub public API for local preview.
  }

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
          release: p.release,
          pushedAt: match.pushed_at || null,
          languages: []
        });
      }
    }
    renderProjects();
  } catch {
    // Static defaults already rendered — fail silently when offline or rate-limited.
  }
}

function initCounters() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !motionEnabled) return;

  const nodes = document.querySelectorAll('.metric-value[data-count]');
  const start = performance.now();
  const duration = 880;

  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    nodes.forEach((el) => {
      const target = Number(el.getAttribute('data-count') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const val = Math.round(target * eased);
      el.textContent = `${val}${suffix}`;
    });
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function initFluidShader() {
  const canvas = document.getElementById('fluidShader');
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' }) ||
    canvas.getContext('webgl', { alpha: true, antialias: false });
  if (!gl) return;

  const isWebGL2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;

  const vertSrc = isWebGL2
    ? `#version 300 es
      in vec2 a_pos;
      out vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }`
    : `attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }`;

  const fragSrc = isWebGL2
    ? `#version 300 es
      precision highp float;
      in vec2 v_uv;
      out vec4 fragColor;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform vec2 u_vel;
      uniform vec3 u_accent;
      uniform float u_light;
      uniform float u_pulse;
      uniform vec2 u_pulsePos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
        vec2 p = (v_uv - 0.5) * aspect;
        vec2 m = (u_mouse - 0.5) * aspect;
        float t = u_time * 0.16;

        vec2 d = p - m;
        float dist = length(d);
        float influence = exp(-dist * 3.1);

        // Fluid pointer vortex & velocity wake distortion
        float swirl = influence * 1.15;
        mat2 srot = mat2(cos(swirl), -sin(swirl), sin(swirl), cos(swirl));
        vec2 warped = p + (srot * d - d) * 0.42 - u_vel * influence * 0.45;

        // Click harmonic wave ring
        vec2 dp = p - (u_pulsePos - 0.5) * aspect;
        float rDist = length(dp);
        float ring = exp(-abs(rDist - (1.0 - u_pulse) * 0.95) * 26.0) * u_pulse;
        warped += normalize(dp + 0.0001) * ring * 0.045;

        vec2 q = vec2(fbm(warped * 1.65 + vec2(t, -t * 0.7)), fbm(warped * 1.65 + vec2(-t * 0.6, t * 0.9) + 4.2));
        float f = fbm(warped * 2.1 + q * 1.85 + vec2(t * 0.4, -t * 0.35));

        vec3 baseDark = vec3(0.02, 0.025, 0.045);
        vec3 baseLight = vec3(0.95, 0.97, 0.99);
        vec3 colA = u_accent;
        vec3 colB = vec3(0.51, 0.55, 0.97);
        vec3 colC = vec3(1.0, 0.42, 0.14);

        float ribbon = smoothstep(0.32, 0.78, f);
        float crest = smoothstep(0.58, 0.92, f);
        vec3 liquid = mix(colB, colA, clamp(q.x * 1.25, 0.0, 1.0));
        liquid = mix(liquid, colC, clamp(q.y * 0.65 - 0.15, 0.0, 1.0));

        float cursorGlow = exp(-dist * 2.6) * 0.65 + ring * 0.55;
        float vignette = smoothstep(1.25, 0.2, length(p));

        vec3 darkScene = baseDark + liquid * (ribbon * 0.30 * vignette + crest * 0.24 + cursorGlow * 0.52);
        vec3 lightScene = mix(baseLight, liquid, ribbon * 0.16 + cursorGlow * 0.22);

        vec3 outCol = mix(darkScene, lightScene, u_light);
        fragColor = vec4(outCol, 1.0);
      }`
    : `precision mediump float;
      varying vec2 v_uv;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform vec2 u_vel;
      uniform vec3 u_accent;
      uniform float u_light;
      uniform float u_pulse;
      uniform vec2 u_pulsePos;
      void main() {
        vec2 p = v_uv - u_mouse;
        float g = exp(-length(p) * 3.2) * 0.45;
        vec3 base = mix(vec3(0.02, 0.025, 0.045), vec3(0.95, 0.97, 0.99), u_light);
        gl_FragColor = vec4(base + u_accent * g, 1.0);
      }`;

  function compile(type, src) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, vertSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  if (!prog) return;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(prog, 'a_pos');
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uVel = gl.getUniformLocation(prog, 'u_vel');
  const uAccent = gl.getUniformLocation(prog, 'u_accent');
  const uLight = gl.getUniformLocation(prog, 'u_light');
  const uPulse = gl.getUniformLocation(prog, 'u_pulse');
  const uPulsePos = gl.getUniformLocation(prog, 'u_pulsePos');

  const coarse = isCoarsePointer();
  let w = 0;
  let h = 0;
  let lastInnerW = 0;
  let lastInnerH = 0;
  function resize(force = false) {
    const iw = window.innerWidth;
    const ih = window.innerHeight;
    if (!force && coarse && iw === lastInnerW && Math.abs(ih - lastInnerH) < 160) {
      return;
    }
    lastInnerW = iw;
    lastInnerH = ih;
    const scale = coarse
      ? Math.min(window.devicePixelRatio || 1, 1.2) * 0.42
      : Math.min(window.devicePixelRatio || 1, 1.25) * 0.65;
    w = Math.max(200, Math.floor(iw * scale));
    h = Math.max(160, Math.floor(ih * scale));
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    shaderNeedsRedraw = true;
  }
  window.addEventListener('resize', () => resize(false), { passive: true });
  resize(true);

  const state = {
    tx: 0.5,
    ty: 0.65,
    mx: 0.5,
    my: 0.65,
    vx: 0,
    vy: 0,
    ar: 56 / 255,
    ag: 189 / 255,
    ab: 248 / 255,
    pulse: 0,
    px: 0.5,
    py: 0.5
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      const nx = e.clientX / Math.max(window.innerWidth, 1);
      const ny = 1 - e.clientY / Math.max(window.innerHeight, 1);
      state.vx = (nx - state.tx) * 2.2 + state.vx * 0.6;
      state.vy = (ny - state.ty) * 2.2 + state.vy * 0.6;
      state.tx = nx;
      state.ty = ny;
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (!motionEnabled) return;
      state.px = e.clientX / Math.max(window.innerWidth, 1);
      state.py = 1 - e.clientY / Math.max(window.innerHeight, 1);
      state.pulse = 1.0;
    },
    { passive: true }
  );

  let rafId = 0;
  let drewOnce = false;
  let lastDraw = 0;
  const minFrameMs = coarse ? 33 : 0;
  const start = performance.now();

  function render(now) {
    rafId = requestAnimationFrame(render);
    if (document.hidden) return;
    if (!motionEnabled && drewOnce && !shaderNeedsRedraw) return;
    if (minFrameMs && now - lastDraw < minFrameMs && !shaderNeedsRedraw) return;
    lastDraw = now;
    drewOnce = true;
    shaderNeedsRedraw = false;

    state.mx += (state.tx - state.mx) * 0.085;
    state.my += (state.ty - state.my) * 0.085;
    state.vx *= 0.92;
    state.vy *= 0.92;
    state.pulse *= 0.955;
    if (state.pulse < 0.01) state.pulse = 0;

    state.ar += (accentTarget.r / 255 - state.ar) * 0.05;
    state.ag += (accentTarget.g / 255 - state.ag) * 0.05;
    state.ab += (accentTarget.b / 255 - state.ab) * 0.05;

    const isLight = document.documentElement.dataset.theme === 'light' ? 1.0 : 0.0;

    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uTime, (now - start) * 0.001);
    gl.uniform2f(uMouse, state.mx, state.my);
    gl.uniform2f(uVel, state.vx, state.vy);
    gl.uniform3f(uAccent, state.ar, state.ag, state.ab);
    gl.uniform1f(uLight, isLight);
    gl.uniform1f(uPulse, state.pulse);
    gl.uniform2f(uPulsePos, state.px, state.py);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  rafId = requestAnimationFrame(render);
  window.addEventListener('pagehide', () => cancelAnimationFrame(rafId));
}

function initReactiveField() {
  const canvas = document.getElementById('reactiveField');
  const aura = document.getElementById('cursorAura');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const paletteDark = [
    [56, 189, 248],
    [16, 185, 129],
    [129, 140, 248],
    [251, 146, 60],
    [244, 63, 94]
  ];
  const paletteLight = [
    [2, 132, 199],
    [5, 150, 105],
    [79, 70, 229],
    [217, 119, 6],
    [225, 29, 72]
  ];

  const coarse = isCoarsePointer();
  let width = 0;
  let height = 0;
  let lastInnerW = 0;
  let lastInnerH = 0;
  let dpr = 1;
  let meshNodes = [];
  let filaments = [];
  const ripples = [];

  const accentCurr = { r: 56, g: 189, b: 248 };
  const pointer = {
    x: -9999,
    y: -9999,
    smoothX: window.innerWidth * 0.5,
    smoothY: window.innerHeight * 0.35,
    vx: 0,
    vy: 0,
    active: false
  };

  function buildScene() {
    // Architectural spring-damper gravity dot mesh
    const spacing = coarse ? (width < 720 ? 72 : 64) : width < 720 ? 58 : 54;
    meshNodes = [];
    for (let y = spacing * 0.5; y < height + spacing * 0.5; y += spacing) {
      for (let x = spacing * 0.5; x < width + spacing * 0.5; x += spacing) {
        meshNodes.push({
          ox: x,
          oy: y,
          x,
          y,
          vx: 0,
          vy: 0,
          glow: 0
        });
      }
    }

    // Subtle velocity-advected orbital filaments
    const maxFilaments = coarse ? 28 : 72;
    const minFilaments = coarse ? 16 : 28;
    const count = Math.min(maxFilaments, Math.max(minFilaments, Math.floor((width * height) / 26000)));
    filaments = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      filaments.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * 0.25,
        vy: Math.sin(angle) * 0.25,
        angle,
        size: 1.35 + Math.random() * 1.5,
        len: 4 + Math.random() * 7,
        colorIdx: i % paletteDark.length,
        speed: 0.35 + Math.random() * 0.6,
        energy: 0
      });
    }
  }

  function resize(force = false) {
    const iw = window.innerWidth;
    const ih = window.innerHeight;
    if (!force && coarse && iw === lastInnerW && Math.abs(ih - lastInnerH) < 160) {
      return;
    }
    lastInnerW = iw;
    lastInnerH = ih;
    dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 2);
    width = iw;
    height = ih;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildScene();
  }

  window.addEventListener('resize', () => resize(false), { passive: true });
  resize(true);

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!motionEnabled || coarse || e.pointerType === 'touch') return;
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
      if (!motionEnabled) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 14,
        maxRadius: coarse ? 260 : 340,
        alpha: 0.52
      });
      if (ripples.length > 4) ripples.shift();
    },
    { passive: true }
  );

  let rafId = 0;
  let lastTime = performance.now();
  const minFrameMs = coarse ? 33 : 0;

  function frame(now) {
    rafId = requestAnimationFrame(frame);
    if (document.hidden || !motionEnabled) {
      lastTime = now;
      return;
    }
    if (minFrameMs && now - lastTime < minFrameMs) return;

    const dt = Math.min(48, now - lastTime) / 16.667;
    lastTime = now;
    const t = now * 0.00042;
    const isLight = document.documentElement.dataset.theme === 'light';
    const palette = isLight ? paletteLight : paletteDark;

    // Smoothly morph active ambient RGB toward hovered/focused project accent
    accentCurr.r += (accentTarget.r - accentCurr.r) * 0.06 * dt;
    accentCurr.g += (accentTarget.g - accentCurr.g) * 0.06 * dt;
    accentCurr.b += (accentTarget.b - accentCurr.b) * 0.06 * dt;
    const ar = Math.round(accentCurr.r);
    const ag = Math.round(accentCurr.g);
    const ab = Math.round(accentCurr.b);

    if (pointer.active) {
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.16 * dt;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.16 * dt;
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;
      if (aura) {
        aura.style.transform = `translate3d(${pointer.smoothX}px, ${pointer.smoothY}px, 0)`;
      }
    }

    ctx.clearRect(0, 0, width, height);

    // 1) Update expanding harmonic click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += 8.2 * dt;
      r.alpha *= 0.945;
      if (r.radius >= r.maxRadius || r.alpha < 0.015) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${r.alpha * (isLight ? 0.35 : 0.48)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    // 2) Spring-damper gravity-well dot mesh (taut elastic reaction under cursor & ripples)
    const meshRadius = 195;
    for (let i = 0; i < meshNodes.length; i++) {
      const n = meshNodes[i];
      let targetGlow = 0;

      // Spring restoration toward origin
      n.vx += (n.ox - n.x) * 0.085 * dt;
      n.vy += (n.oy - n.y) * 0.085 * dt;

      if (pointer.active) {
        const dx = n.x - pointer.smoothX;
        const dy = n.y - pointer.smoothY;
        const dist = Math.hypot(dx, dy);
        if (dist < meshRadius && dist > 0.5) {
          const f = 1 - dist / meshRadius;
          const nx = dx / dist;
          const ny = dy / dist;
          // Smooth radial push + slight cursor velocity drag
          const impulse = f * f * 1.45;
          n.vx += (nx * impulse + pointer.vx * f * 0.03) * dt;
          n.vy += (ny * impulse + pointer.vy * f * 0.03) * dt;
          targetGlow = f;
        }
      }

      for (let j = 0; j < ripples.length; j++) {
        const r = ripples[j];
        const dx = n.x - r.x;
        const dy = n.y - r.y;
        const dist = Math.hypot(dx, dy);
        const band = Math.abs(dist - r.radius);
        if (band < 42 && dist > 1) {
          const wave = (1 - band / 42) * r.alpha;
          n.vx += (dx / dist) * wave * 3.1 * dt;
          n.vy += (dy / dist) * wave * 3.1 * dt;
          targetGlow = Math.max(targetGlow, wave * 1.4);
        }
      }

      n.vx *= 0.8;
      n.vy *= 0.8;
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      n.glow += (targetGlow - n.glow) * 0.16 * dt;

      // Render crisp micro-dot (only brighten/scale where energized so idle state stays ultra-clean)
      const baseAlpha = isLight ? 0.09 : 0.11;
      const alpha = Math.min(0.85, baseAlpha + n.glow * (isLight ? 0.45 : 0.62));
      const radius = 1.05 + n.glow * 1.65;

      ctx.beginPath();
      ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
      if (n.glow > 0.05) {
        ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha})`;
      } else {
        ctx.fillStyle = isLight ? `rgba(15, 23, 42, ${alpha})` : `rgba(148, 163, 184, ${alpha})`;
      }
      ctx.fill();
    }

    // 3) Velocity-advected orbital filaments & cursor constellation links
    const interactRadius = 215;
    const linkRadius = 110;
    const energized = [];

    for (let i = 0; i < filaments.length; i++) {
      const p = filaments[i];
      const flowAngle =
        Math.sin(p.x * 0.003 + t) * Math.cos(p.y * 0.003 - t * 0.85) * Math.PI * 2;
      p.vx += Math.cos(flowAngle) * 0.02 * p.speed * dt;
      p.vy += Math.sin(flowAngle) * 0.02 * p.speed * dt;

      let targetEnergy = 0;

      if (pointer.active) {
        const dx = p.x - pointer.smoothX;
        const dy = p.y - pointer.smoothY;
        const dist = Math.hypot(dx, dy);
        if (dist < interactRadius && dist > 1) {
          const force = 1 - dist / interactRadius;
          const nx = dx / dist;
          const ny = dy / dist;
          targetEnergy = force;
          const repel = dist < 64 ? (1 - dist / 64) * 0.8 : -force * 0.05;
          const swirl = force * 0.32;
          p.vx += (nx * repel - ny * swirl + pointer.vx * force * 0.03) * dt;
          p.vy += (ny * repel + nx * swirl + pointer.vy * force * 0.03) * dt;
        }
      }

      for (let j = 0; j < ripples.length; j++) {
        const r = ripples[j];
        const dx = p.x - r.x;
        const dy = p.y - r.y;
        const dist = Math.hypot(dx, dy);
        if (Math.abs(dist - r.radius) < 36 && dist > 1) {
          const push = (1 - Math.abs(dist - r.radius) / 36) * r.alpha * 2.4;
          p.vx += (dx / dist) * push * dt;
          p.vy += (dy / dist) * push * dt;
          targetEnergy = Math.max(targetEnergy, push);
        }
      }

      p.energy += (targetEnergy - p.energy) * 0.12 * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;

      const speed = Math.hypot(p.vx, p.vy);
      if (speed > 4) {
        p.vx = (p.vx / speed) * 4;
        p.vy = (p.vy / speed) * 4;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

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

      if (p.energy > 0.18) energized.push(p);

      const [r, g, b] = palette[p.colorIdx];
      const baseAlpha = isLight ? 0.14 : 0.18;
      const alpha = Math.min(0.88, baseAlpha + p.energy * 0.58);
      const length = p.len + p.energy * 9 + Math.min(speed * 2, 6);
      const half = length * 0.5;
      const cos = Math.cos(p.angle);
      const sin = Math.sin(p.angle);

      ctx.beginPath();
      ctx.moveTo(p.x - cos * half, p.y - sin * half);
      ctx.lineTo(p.x + cos * half, p.y + sin * half);
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
      ctx.lineWidth = p.size + p.energy * 0.7;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    for (let i = 0; i < energized.length; i++) {
      const a = energized[i];
      for (let j = i + 1; j < energized.length; j++) {
        const b = energized[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < linkRadius) {
          const alpha =
            (1 - dist / linkRadius) * Math.min(a.energy, b.energy) * (isLight ? 0.2 : 0.26);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }
  }

  rafId = requestAnimationFrame(frame);
  window.addEventListener('pagehide', () => cancelAnimationFrame(rafId));
}

function initInteractiveSurfaces() {
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!finePointer) return;

  const surfaceSelector =
    '.project-card, .wiki-card, .principle-card, .notice-card, .terminal-card';
  const magneticSelector = '.btn-primary, .btn-secondary, .icon-btn, .cmd-trigger';

  document.addEventListener(
    'pointermove',
    (e) => {
      if (!motionEnabled) return;
      const target = e.target;
      if (!(target instanceof Element)) return;

      const card = target.closest(surfaceSelector);
      if (card instanceof HTMLElement) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        const cardAccent = card.style.getPropertyValue('--card-accent');
        if (cardAccent) setActiveAccent(cardAccent.trim());

        const nx = (x / rect.width - 0.5) * 2;
        const ny = (y / rect.height - 0.5) * 2;
        const maxTilt = card.classList.contains('terminal-card') ? 2.0 : 2.8;
        card.style.transform = `perspective(950px) rotateX(${(-ny * maxTilt).toFixed(2)}deg) rotateY(${(nx * maxTilt).toFixed(2)}deg) translateY(-3px)`;
      }

      const mag = target.closest(magneticSelector);
      if (mag instanceof HTMLElement) {
        const rect = mag.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.12;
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

function initCommandPalette() {
  const backdrop = document.getElementById('commandPalette');
  const input = document.getElementById('paletteInput');
  const list = document.getElementById('paletteList');
  const trigger = document.getElementById('paletteTrigger');
  if (!backdrop || !(input instanceof HTMLInputElement) || !list) return;

  let selectedIndex = 0;
  let visibleItems = [];

  function buildItems() {
    const items = [];

    for (const p of PROJECTS) {
      items.push({
        group: 'Projects',
        title: p.name,
        sub: p.subtitle,
        kind: 'Details',
        accent: p.accent,
        keywords: `${p.id} ${p.name} ${p.langs.join(' ')} ${p.category} ${p.subtitle}`.toLowerCase(),
        run: () => {
          setActiveAccent(p.accent);
          openModal(p.id);
        }
      });

      const wikiLink = p.links.find((l) => l.label.toLowerCase() === 'wiki');
      if (wikiLink) {
        items.push({
          group: 'Wikis',
          title: `${p.name} Wiki`,
          sub: wikiLink.url.replace('https://', ''),
          kind: 'Wiki ↗',
          accent: p.accent,
          keywords: `wiki docs documentation ${p.id} ${p.name}`.toLowerCase(),
          run: () => window.open(wikiLink.url, '_blank', 'noopener,noreferrer')
        });
      }

      items.push({
        group: 'Quick Commands',
        title: `Copy ${p.name} command`,
        sub: p.cmd,
        kind: 'Copy',
        accent: p.accent,
        keywords: `copy cmd command build run ${p.id} ${p.name}`.toLowerCase(),
        run: () => copyToClipboard(p.cmd)
      });
    }

    const filters = [
      ['all', 'Show All Projects'],
      ['runtime', 'Filter by Runtimes & Gaming'],
      ['utility', 'Filter by System Utilities'],
      ['rpc', 'Filter by Discord RPC'],
      ['zig', 'Filter by Zig'],
      ['go', 'Filter by Go'],
      ['ruby', 'Filter by Ruby']
    ];
    for (const [key, label] of filters) {
      items.push({
        group: 'Filters',
        title: label,
        sub: `Showcase filter: ${key}`,
        kind: 'Filter',
        accent: '#38bdf8',
        keywords: `filter ${key} ${label}`.toLowerCase(),
        run: () => applyFilter(key, true)
      });
    }

    items.push(
      {
        group: 'Actions',
        title: 'Toggle Dark / Light Theme',
        sub: 'Switch site color palette',
        kind: 'Action',
        accent: '#818cf8',
        keywords: 'theme dark light mode color'.toLowerCase(),
        run: () => toggleTheme()
      },
      {
        group: 'Actions',
        title: 'Toggle Reactive Gravity Mesh',
        sub: 'Pause or resume live background motion',
        kind: 'Action',
        accent: '#38bdf8',
        keywords: 'motion animation canvas particles calm pause'.toLowerCase(),
        run: () => toggleMotion()
      },
      {
        group: 'Actions',
        title: 'Focus Interactive Terminal',
        sub: 'Type commands like help, ls, info tonic, wiki vodka',
        kind: 'Action',
        accent: '#4ade80',
        keywords: 'terminal cli console shell'.toLowerCase(),
        run: () => {
          const termInput = document.getElementById('terminalInput');
          termInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => termInput?.focus(), 200);
        }
      },
      {
        group: 'Actions',
        title: 'Open GitHub Profile',
        sub: 'github.com/buntatoes',
        kind: 'External ↗',
        accent: '#94a3b8',
        keywords: 'github profile repos source'.toLowerCase(),
        run: () => window.open('https://github.com/buntatoes', '_blank', 'noopener,noreferrer')
      }
    );

    return items;
  }

  const allItems = buildItems();

  function renderList(query = '') {
    const q = query.trim().toLowerCase();
    visibleItems = q
      ? allItems.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.sub.toLowerCase().includes(q) ||
            item.keywords.includes(q)
        )
      : allItems.filter((item) => item.group === 'Projects' || item.group === 'Wikis' || item.group === 'Actions');

    if (selectedIndex >= visibleItems.length) selectedIndex = 0;

    if (visibleItems.length === 0) {
      list.innerHTML = '<div class="palette-empty">No matching projects, wikis, or commands.</div>';
      return;
    }

    let html = '';
    let lastGroup = '';
    visibleItems.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        html += `<div class="palette-group-label">${escapeHtml(item.group)}</div>`;
        lastGroup = item.group;
      }
      html += `
        <button class="palette-item${idx === selectedIndex ? ' selected' : ''}" type="button" role="option" aria-selected="${idx === selectedIndex}" data-pidx="${idx}">
          <span class="palette-item-main">
            <span class="palette-dot" style="background: ${item.accent}"></span>
            <span>
              <span class="palette-item-title">${escapeHtml(item.title)}</span>
              <span class="palette-item-sub"> — ${escapeHtml(item.sub)}</span>
            </span>
          </span>
          <span class="palette-item-kind">${escapeHtml(item.kind)}</span>
        </button>
      `;
    });

    list.innerHTML = html;
  }

  function openPalette() {
    backdrop.hidden = false;
    syncBodyScrollLock();
    input.value = '';
    selectedIndex = 0;
    renderList('');
    setTimeout(() => input.focus(), 10);
  }

  function closePalette() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    syncBodyScrollLock();
  }

  function runSelected() {
    const item = visibleItems[selectedIndex];
    if (!item) return;
    closePalette();
    item.run();
  }

  trigger?.addEventListener('click', openPalette);
  document.getElementById('paletteClose')?.addEventListener('click', closePalette);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closePalette();
      return;
    }
    const target = e.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest('[data-pidx]');
    if (btn instanceof HTMLElement) {
      selectedIndex = Number(btn.dataset.pidx || '0');
      runSelected();
    }
  });

  input.addEventListener('input', () => {
    selectedIndex = 0;
    renderList(input.value);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (visibleItems.length > 0) {
        selectedIndex = (selectedIndex + 1) % visibleItems.length;
        renderList(input.value);
        list.querySelector('.palette-item.selected')?.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (visibleItems.length > 0) {
        selectedIndex = (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
        renderList(input.value);
        list.querySelector('.palette-item.selected')?.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runSelected();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.hidden) openPalette();
      else closePalette();
      return;
    }
    if (e.key === '/' && backdrop.hidden) {
      const active = document.activeElement;
      const inInput =
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        (active instanceof HTMLElement && active.isContentEditable);
      if (!inInput) {
        e.preventDefault();
        openPalette();
      }
    } else if (e.key === 'Escape' && !backdrop.hidden) {
      closePalette();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMotionToggle();
  initMobileNav();
  renderTerminal('vodka');
  renderProjects();
  hydrateGitHubMetadata();
  initCounters();
  initHeroLangBar();
  initInteractiveTerminal();
  initCommandPalette();
  initFluidShader();
  initReactiveField();
  initInteractiveSurfaces();
  initScrollEffects();

  document.querySelectorAll('.term-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.term || 'vodka';
      const match = findProjectByQuery(key);
      if (match) setActiveAccent(match.accent);
      renderTerminal(key);
    });
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all', false);
    });
  });

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;

    const copyBtn = target.closest('[data-copy]');
    if (copyBtn instanceof HTMLElement) {
      const text = copyBtn.dataset.copy || '';
      copyToClipboard(text).then((ok) => {
        if (!ok) return;
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1400);
      });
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
