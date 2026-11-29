// Copyright (c) 2026 buntatoes. All rights reserved.

const PROJECTS = [
  {
    id: 'pisco',
    repo: 'buntatoes/pisco',
    name: 'Pisco',
    subtitle: 'Steam Play Compatibility Tool & Native Zig Toolchain',
    category: 'pisco-stack',
    langs: ['zig'],
    accent: '#818cf8',
    icon: 'assets/pisco-logo.png',
    release: 'Pisco_Stable',
    license: 'Apache-2.0 + Proton',
    platforms: 'Linux · Steam Play · Wayland / X11',
    stackRole: 'Tier 01 · Steam Play Orchestration & Build Tooling',
    abiTargets: 'glibc 2.31 ELF · steam.exe (x86_64/i386/aarch64) · OpenVR / OpenXR generators',
    description:
      'Standalone Steam Play compatibility tool pairing a zero-Python native Zig launcher and toolchain with Vodka, Bitters, Tonic, Coupe, Tumbler, and Potato — featuring native Wayland fractional scaling, PCI sysfs GPU profiles, and royalty-free open media codecs.',
    highlights: [
      'Replaces Python entirely with native Zig binaries targeting glibc 2.31: pisco launcher, default_pfx, steampipe_fixups, font_merge, symstore, make_openxr, and 3-arch steam.exe.',
      'Automatic PCI sysfs GPU vendor detection (AMD verified; experimental NVIDIA RTX 2000+ & Intel Arc/Xe defaults) and opt-in PISCO_ENABLE_WAYLAND=1 mixed-DPI fractional scaling.',
      'Royalty-free open media stack and compartmentalized per-game quirk tables with user_settings.json support.'
    ],
    deepDetails: [
      'Standalone non-fork repository orchestrating the Apache-2.0 Zig compatibility stack (Vodka, Bitters, Tonic, Coupe, Tumbler, and Potato).',
      'Live-verified on AMD Ryzen + AMD Radeon RX 7900 XT (Mesa RADV NAVI31); experimental defaults included for NVIDIA RTX 2000+ and Intel Arc/Xe.',
      'Patented codec bundles and proprietary SDK headers are strictly excluded; Pisco name, wordmark, and logo remain All Rights Reserved.'
    ],
    inlined: [
      {
        name: 'Campari',
        desc: 'Zig OpenVR compatibility bridge and ABI thunk layer integrated directly into Pisco.'
      },
      {
        name: 'Cask',
        desc: 'Zig-native build SDK replacing container and legacy Make build orchestration.'
      },
      {
        name: 'Decant',
        desc: 'Pure-Zig TrueType/SFNT font compiler, subsetter, and merger replacing external font toolchains.'
      }
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe -Dglibc-compat=true',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/pisco', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/pisco/wiki' }
    ]
  },
  {
    id: 'vodka',
    repo: 'buntatoes/vodka',
    name: 'Vodka',
    subtitle: 'Standalone Windows Compatibility Runtime',
    category: 'pisco-stack',
    langs: ['zig', 'asm'],
    accent: '#38bdf8',
    icon: 'assets/vodka.png',
    release: 'Vodka_Stable',
    license: 'Apache-2.0',
    platforms: 'Linux (x86_64 · i386 · aarch64)',
    stackRole: 'Tier 02 · Windows Compatibility Runtime Core',
    abiTargets: 'ELF / Mach-O Preloaders · PE64 & CS=0x23 WoW64 · vodkaserver RPC · Wayland / PipeWire',
    description:
      'Standalone Apache-2.0 Windows compatibility runtime built from scratch in Zig and architecture-specific inline assembly — powering the Pisco stack with freestanding loaders, an epoll/ntsync NT kernel daemon, native Wayland/PipeWire drivers, and multi-arch PE modules.',
    highlights: [
      'Freestanding zero-libc ELF/Mach-O preloaders, epoll-driven vodkaserver RPC with /dev/ntsync, hardware CS=0x23 PE32/WoW64, and real x86_64 SEH/VEH.',
      'Native Wayland display driver (wp_fractional_scale_v1), PipeWire/ALSA WASAPI audio, and dynamic Win64→SysV Vulkan 1.4 WSI bridge.',
      '731 cross-compiled multi-arch Windows PE modules (x86_64, i386, aarch64), 116 PE64 utilities, and 21 pure-Zig developer/compiler tools.'
    ],
    deepDetails: [
      'Standalone non-fork Apache-2.0 repository with zero legacy C or LGPL runtime code.',
      'Live-verified on AMD Ryzen + AMD Radeon RX 7900 XT (RADV NAVI31) running PE64/PE32 executables, WoW64, Vulkan 1.4 WSI, and Bitters DXGI/D3D11 rendering.',
      'Includes experimental Vulkan/Wayland WSI quirk profiles (vk_vendor_quirks.zig) for NVIDIA RTX 2000+ and Intel Arc/Xe.'
    ],
    inlined: [
      {
        name: 'Ouzo',
        desc: 'Gamepad-first launcher UI helper integrated directly into Vodka.'
      },
      {
        name: 'Pumpkin',
        desc: 'Multi-architecture Unicode and ICU localization runtime built into Vodka.'
      }
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe -Dglibc-compat=true',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/vodka', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/vodka/wiki' }
    ]
  },
  {
    id: 'bitters',
    repo: 'buntatoes/bitters',
    name: 'Bitters',
    subtitle: 'DXGI & Direct3D 8–12 to Vulkan 1.4 Graphics Layer',
    category: 'pisco-stack',
    langs: ['zig'],
    accent: '#ef4444',
    icon: 'assets/bitters-logo.png',
    release: 'unstable (Alpha)',
    license: 'Apache-2.0',
    platforms: 'Windows PE (x86_64 · i386 · aarch64)',
    stackRole: 'Tier 03 · Graphics Translation & Shader Compilation',
    abiTargets: 'dxgi.dll · d3d12.dll · d3d12core.dll · d3d11.dll · d3d10core.dll · d3d9.dll · d3d8.dll',
    description:
      'From-scratch Apache-2.0 Direct3D 8/9/10/11/12 & DXGI to Vulkan 1.4 translation layer built in Zig with @Vector SIMD and built-in DXIL, DXBC, and DXSO to SPIR-V 1.6 shader compilers.',
    highlights: [
      'Live-verified DXGI + D3D11 + Vulkan 1.3/1.4 3D rendering under Vodka on AMD RX 7900 XT (RADV) with Sync2 barriers, dynamic rendering, and timeline semaphores.',
      'Built-in DXIL (SM 6.x), DXBC (SM 4–5), and DXSO (SM 1–3) to validated SPIR-V 1.6 shader compilers with zero LLVM or external glslang dependencies.',
      'Cross-compiles multi-arch Windows PE graphics DLLs directly from Linux via zig build with no MinGW container required.'
    ],
    deepDetails: [
      'Active early-alpha bring-up on unstable targeting Vulkan 1.4 fast paths with a Vulkan 1.3 baseline.',
      'Built-in GPU vendor profiles (src/vk/vendor.zig) verified on AMD RADV NAVI31, with experimental NVIDIA RTX 2000+ and Intel Arc/Xe profiles.',
      'Apache-2.0 source code; independent implementation not affiliated with or endorsed by The Khronos Group or Microsoft.'
    ],
    inlined: [
      {
        name: 'Soju',
        desc: 'Native Zig Vulkan 1.4 and SPIR-V 1.6 specification bindings replacing upstream C header bundles.'
      },
      {
        name: 'Schnapps',
        desc: 'Reserved future GLSL shader frontend module housed cleanly inside Bitters.'
      }
    ],
    cmd: 'zig build && zig build test',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/bitters', primary: true },
      { label: 'Architecture', url: 'https://github.com/buntatoes/bitters/blob/unstable/docs/ARCHITECTURE.md' },
      { label: 'Roadmap', url: 'https://github.com/buntatoes/bitters/blob/unstable/docs/ROADMAP.md' }
    ]
  },
  {
    id: 'potato',
    repo: 'buntatoes/potato',
    name: 'Potato',
    subtitle: 'XR 1.1 Runtime Loader & Windows-to-Linux XR Bridge',
    category: 'pisco-stack',
    langs: ['zig', 'asm'],
    accent: '#eab308',
    icon: 'assets/potato-logo.png',
    release: 'Early Alpha',
    license: 'Apache-2.0',
    platforms: 'Linux · Windows PE (vodkaopenxr)',
    stackRole: 'Tier 03 · Native XR 1.1 Loader & Windows XR Bridge',
    abiTargets: 'libopenxr_loader.so · vodkaopenxr · XR_KHR_vulkan_enable* / D3D11 / D3D12 interop',
    description:
      'From-scratch Apache-2.0 Zig XR 1.1 runtime loader (libopenxr_loader.so) and Windows-to-Linux XR bridge (vodkaopenxr) for Pisco, Vodka, and Bitters — eliminating CMake and C++ SDK chains.',
    highlights: [
      'Native Linux XR 1.1 loader parses active_runtime.json, negotiates xrNegotiateLoaderRuntimeInterface, and chains API layers for Monado, WiVRn, and SteamVR.',
      'Windows-to-Linux XR bridge (vodkaopenxr) translates Win64/Win32 XR calls and Win32 QPC timestamps into host XR + Bitters Vulkan swapchain interop.',
      'Zero external C++ dependencies — cross-compiles cleanly with Zig 0.17+ and glibc 2.31 compatibility.'
    ],
    deepDetails: [
      'Unifies native Linux XR runtime loading and Windows-to-Linux XR thunking in one clean Apache-2.0 Zig + inline assembly codebase.',
      'Designed for direct graphics swapchain interop with Bitters (DXGI/D3D11/D3D12/Vulkan) inside Vodka prefixes.',
      'Independent implementation compatible with the OpenXR 1.1 specification; not officially certified or endorsed by The Khronos Group.'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe -Dglibc-compat=true',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/potato', primary: true }
    ]
  },
  {
    id: 'tonic',
    repo: 'buntatoes/tonic',
    name: 'Tonic',
    subtitle: 'SAPI 5 Speech Synthesis & Finite-Grammar Voice-Command Engine',
    category: 'pisco-stack',
    langs: ['zig'],
    accent: '#10b981',
    icon: 'assets/tonic-logo.png',
    release: 'Early Alpha',
    license: 'Apache-2.0',
    platforms: 'Windows PE (x86_64 · i386 · aarch64) · Linux',
    stackRole: 'Tier 04 · SAPI 5 Speech Synthesis & Voice-Command ASR',
    abiTargets: 'sapi.dll (x86_64/i386/aarch64) · libtonic.so · tonic CLI',
    description:
      'From-scratch Apache-2.0 SAPI 5 (sapi.dll) Klatt formant TTS synthesizer and finite-grammar MFCC/DTW voice-command recognizer built in pure Zig for Pisco and Vodka — with zero GPLv3 speech dependencies.',
    highlights: [
      'Pure-Zig 22050 Hz Klatt formant TTS synthesizer (rule-based G2P, SSML/SAPI XML prosody, RIFF WAV) plus optional runtime dlopen host libspeechd bridge.',
      'Finite-grammar MFCC/DTW voice-command ASR (512-pt Radix-2 FFT, 26-band Mel filterbank, adaptive VAD, Sakoe-Chiba DTW) for SRGS and SAPI XML grammars.',
      'Cross-compiles multi-arch Windows PE sapi.dll alongside native Linux tonic CLI and libtonic.so with comptime-verified SAPI 5 COM vtables.'
    ],
    deepDetails: [
      'Ships zero GPLv3 dependencies and zero prebuilt binary blobs — text normalization, G2P, formant synthesis, MFCC/DTW ASR, and COM ABI are all pure Zig.',
      'Engineered for closed-vocabulary game voice commands and HUD/accessibility speech synthesis under Pisco and Vodka.',
      'Source code is Apache-2.0; independent implementation not affiliated with Microsoft Corporation.'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe && zig build test',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/tonic', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/tonic/wiki' }
    ]
  },
  {
    id: 'tumbler',
    repo: 'buntatoes/tumbler',
    name: 'Tumbler',
    subtitle: 'AV1 Video Decoder with libdav1d C-ABI Compatibility',
    category: 'pisco-stack',
    langs: ['zig', 'asm'],
    accent: '#f97316',
    icon: 'assets/tumbler-logo.png',
    release: 'Stage 1 (Alpha)',
    license: 'Apache-2.0',
    platforms: 'Linux (x86_64 · aarch64)',
    stackRole: 'Tier 04 · Royalty-Free AV1 Media Decoding',
    abiTargets: 'libdav1d C ABI · OBU / LEB128 · Planned AVX2 / SSSE3 / NEON ASM kernels',
    description:
      'From-scratch Apache-2.0 Zig + Assembly implementation of the royalty-free AOM AV1 video bitstream specification with drop-in libdav1d C-ABI compatibility for Pisco’s media pipeline.',
    highlights: [
      'Implements only the royalty-free Alliance for Open Media AV1 specification (AOM Patent License 1.0) — patent-encumbered codecs are explicitly out of scope.',
      'Exports a drop-in libdav1d C ABI so GStreamer AV1 plugins link cleanly inside Pisco without modification.',
      'Stage 1 implements OBU/LEB128 framing, sequence header parsing, and C-ABI scaffolding; roadmap progresses to entropy coding, transforms, and AVX2/NEON assembly kernels.'
    ],
    deepDetails: [
      'Designed to provide a from-scratch Apache-2.0 Zig + Assembly AV1 decoder inside Pisco.',
      'Zero external C dependencies; builds cleanly with Zig 0.17+ targeting glibc 2.31.',
      'Independent implementation strictly for C-ABI interoperability; not affiliated with or endorsed by VideoLAN.'
    ],
    cmd: 'zig build test --summary all',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/tumbler', primary: true }
    ]
  },
  {
    id: 'coupe',
    repo: 'buntatoes/coupe',
    name: 'Coupe',
    subtitle: 'Zig SIMD Geometry & Math Library (libgraphene-1.0 ABI)',
    category: 'pisco-stack',
    langs: ['zig'],
    accent: '#06b6d4',
    icon: 'assets/coupe-logo.png',
    release: 'Early Alpha',
    license: 'Apache-2.0',
    platforms: 'Linux (x86_64 · aarch64)',
    stackRole: 'Tier 04 · SIMD Vector, Matrix & Geometry Foundations',
    abiTargets: 'libcoupe.a · libgraphene-1.0.so · C-ABI Compatibility Headers',
    description:
      'From-scratch Apache-2.0 Zig SIMD 2D/3D/4D vector, matrix, quaternion, and geometry library using native @Vector(4, f32) operations with drop-in libgraphene-1.0 C-ABI compatibility for Pisco’s media pipeline.',
    highlights: [
      'Authored completely from scratch in pure Zig with native @Vector(4, f32) SIMD kernels and zero third-party dependencies.',
      'Produces both a native static library (libcoupe.a) and a drop-in libgraphene-1.0.so shared library + C headers for Pisco’s GStreamer OpenGL plugin pipeline.',
      'Cross-compiles deterministically with glibc 2.31 compatibility via zig build.'
    ],
    deepDetails: [
      'Covers 2D/3D/4D vectors, transformation matrices, quaternions, bounding boxes, frustums, and geometric primitives.',
      'Independent from-scratch implementation; C-ABI headers and symbols are provided strictly for interoperability with no affiliation to the upstream Graphene project.'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe -Dglibc-compat=true',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/coupe', primary: true }
    ]
  },
  {
    id: 'anvil-browser',
    repo: 'buntatoes/anvil-browser',
    name: 'Anvil Browser',
    subtitle: 'Experimental Desktop Browser Built on Custom Engines',
    category: 'systems',
    langs: ['rust', 'go', 'cpp', 'ts'],
    accent: '#ea580c',
    icon: 'assets/anvil-mark.png',
    release: 'v.28 (PoC)',
    license: 'Apache-2.0',
    platforms: 'Windows · Linux (x86_64)',
    description:
      'Small experimental desktop web browser for Windows and Linux built mostly from scratch in Rust, Go, C++20, and TypeScript — running its own Forge (HTML/layout), Prism (CSS), and Cinder (JS/Wasm) engines.',
    highlights: [
      'Custom modular engine suite: Forge (HTML tree & block/inline/flex/grid/table layout), Prism (CSS cascade & media queries), and Cinder (JS interpreter, x86-64 JIT, and WebAssembly).',
      'Built-in HTTP/1.1 & HTTP/2 networking, TLS/crypto primitives, TrueType/OpenType rasterizer, from-scratch WebM/PCM media decoding, and ad blocking via adblock-rust.',
      'Supports CPU, OpenGL, and Direct3D 11 compositor passes with process sandboxing for window and tab workers.'
    ],
    deepDetails: [
      'Proof-of-concept browser (`v.28` on stable/testing, `v.29` on unstable) with prebuilt 64-bit Windows and Linux releases.',
      'Custom C++20 native windowing shell and TypeScript built-in UI pages.',
      'Apache-2.0 source code; "Anvil", "Forge", "Prism", "Cinder", and the Anvil emblem remain All Rights Reserved.'
    ],
    cmd: 'cargo run --release -p anvil-browser --bin anvil',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/anvil-browser', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/anvil-browser/wiki' },
      { label: 'Releases', url: 'https://github.com/buntatoes/anvil-browser/releases/latest' }
    ]
  },
  {
    id: 'cinderboot',
    repo: 'buntatoes/cinderboot',
    name: 'Cinderboot',
    subtitle: 'Zero-Dependency Bootable USB Creator',
    category: 'systems',
    langs: ['go'],
    accent: '#fb923c',
    icon: 'assets/cinderboot.svg',
    release: 'v0.0.5',
    license: 'GPL-3.0',
    platforms: 'Linux · Windows (x86_64)',
    description:
      'Cross-platform bootable USB creator built from scratch in pure Go standard library (CGO_ENABLED=0) — shipping both a desktop UI and CLI inside a single ~7 MB static binary.',
    highlights: [
      'Pure Go stdlib with built-in GPT, FAT32, UDF 1.02, ISO9660, and lossless >4 GiB install.wim → .swm splitting for UEFI Secure Boot.',
      'Flashes hybrid Linux ISOs (.iso/.img/.gz/.bz2/.zip) and Windows 10/11 ISOs with optional autounattend.xml customization.',
      'Strictly blocks internal OS disks, recovers from transient USB I/O stalls, and supports SHA-256 read-back verification.'
    ],
    deepDetails: [
      'Zero external tools required — no Electron, no ntfs-3g, no wimlib, no 7z, and no mkfs.* binaries.',
      'Privilege elevation happens strictly during flashing via pkexec on Linux or UAC on Windows.',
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
    category: 'tooling',
    langs: ['zig'],
    accent: '#f59e0b',
    icon: 'assets/eu5-rpc.png',
    release: 'v4.1.0',
    license: 'GPL-3.0',
    platforms: 'Windows (.exe) · Linux & Proton',
    description:
      '100% pure Zig Discord Rich Presence daemon showing your live EU5 country, year, historical Age, campaign mode, and active wars or disasters automatically.',
    highlights: [
      'Zero runtime dependencies: telemetry daemon, Discord IPC client, persistent tray icon, GitHub auto-updater, and Windows GUI installer all in pure Zig.',
      'Strictly external and read-only (VAC-safe, Ironman & Achievement safe) across all 11 official EU5 languages.',
      'Supports native Linux, Proton, Flatpak, Snap, Gamescope, and Vesktop/Canary/PTB Discord clients out of the box.'
    ],
    deepDetails: [
      'Tracks mid-game nation swaps, formables, custom nations, and all six historical Ages starting in 1337.',
      'Native system tray via Win32 Shell_NotifyIconW on Windows and D-Bus StatusNotifierItem on KDE, GNOME, XFCE, and Waybar.',
      'Customizable config.toml templates ({country}, {tag}, {year}, {date}, {age}).'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe && ./zig-out/bin/eu5-rpc --once',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/eu5-rpc', primary: true },
      { label: 'Wiki', url: 'https://github.com/buntatoes/eu5-rpc/wiki' },
      { label: 'Releases', url: 'https://github.com/buntatoes/eu5-rpc/releases/latest' }
    ]
  },
  {
    id: 'eu4-rpc',
    repo: 'buntatoes/eu4-rpc',
    name: 'EU4 RPC',
    subtitle: 'Discord Rich Presence for Europa Universalis IV',
    category: 'tooling',
    langs: ['zig'],
    accent: '#0ea5e9',
    icon: 'assets/eu4-rpc.png',
    release: 'v0.1.2',
    license: 'GPL-3.0',
    platforms: 'Windows (.exe) · Linux & Proton',
    description:
      '100% pure Zig Discord Rich Presence daemon for Europa Universalis IV displaying your live country, ruler title, year, historical Age, active war enemy, and installed EU4 version.',
    highlights: [
      'Zero runtime dependencies: telemetry daemon, local Discord IPC, Windows GUI installer, Linux XDG installer, and release packager written strictly in Zig.',
      'Passively reads live Steam Rich Presence and logs/game.log across English, French, German, and Spanish with dynamic mid-game tag-switch tracking.',
      'Strictly external and read-only — never calls OpenProcess/ReadProcessMemory, injects DLLs, or touches save checksums.'
    ],
    deepDetails: [
      'Tracks all four historical EU4 Ages (Discovery, Reformation, Absolutism, Revolutions) and active war opponents.',
      'Zero-setup Discord linking using Discord’s public detectable-application ID with silent background process watching.',
      'Supports Windows (.exe installer) and Linux native / Steam Proton (including Flatpak and custom Steam library paths).'
    ],
    cmd: 'zig build -Doptimize=ReleaseSafe && ./zig-out/bin/eu4-rpc --once',
    links: [
      { label: 'Source', url: 'https://github.com/buntatoes/eu4-rpc', primary: true },
      { label: 'Releases', url: 'https://github.com/buntatoes/eu4-rpc/releases/latest' }
    ]
  },
  {
    id: 'rubylock-rpc',
    repo: 'buntatoes/rubylock-rpc',
    name: 'RubyLock RPC',
    subtitle: 'Discord Rich Presence for Deadlock',
    category: 'tooling',
    langs: ['ruby'],
    accent: '#f43f5e',
    icon: 'assets/rubylock-rpc.png',
    release: 'v1.3.0',
    license: 'GPL-3.0',
    platforms: 'Windows (.exe) · Linux',
    description:
      'Zero-dependency pure Ruby 3.2+ Discord Rich Presence client for Deadlock displaying your active hero, match mode, elapsed timer, party size, and live game phase.',
    highlights: [
      '100% pure Ruby 3.2+ standard library (zero external gems) with native Windows .exe installer and Linux GUI/CLI setup.',
      'Five hero portrait styles with an offline fallback table and persistent Windows/Linux native system tray.',
      'Strictly read-only -condebug log tailing over local Discord Named Pipes / Unix domain sockets.'
    ],
    deepDetails: [
      'Tracks Standard Match, Ranked Match, Street Brawl, Bot Match, Training Range, Hero Labs, and Hideout party counts.',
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

const PISCO_STACK_IDS = ['pisco', 'vodka', 'bitters', 'potato', 'tonic', 'tumbler', 'coupe'];

const TERMINAL_SNIPPETS = {
  pisco: {
    title: 'buntatoes@dev ~/pisco (Pisco_Stable)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe -Dglibc-compat=true &amp;&amp; zig build test</span>',
      '<span class="t-dim">compiling pisco launcher, default_pfx, font_merge, steam.exe (3-arch)...</span>',
      '<span class="t-accent">inlined modules: Campari (OpenVR) · Cask (Build SDK) · Decant (Fonts)</span>',
      '<span class="t-ok">0 Python dependencies · Vodka + Bitters + Tonic + Potato linked</span>',
      '',
      '<span class="t-prompt">$</span> <span class="t-cmd">PISCO_ENABLE_WAYLAND=1 %command%</span>',
      '<span class="t-ok">PCI sysfs GPU profile active · wp_fractional_scale_v1 OK</span>'
    ]
  },
  vodka: {
    title: 'buntatoes@dev ~/vodka (Vodka_Stable)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe -Dglibc-compat=true</span>',
      '<span class="t-dim">building freestanding preloaders, vodkaserver, 731 multi-arch PE modules...</span>',
      '<span class="t-accent">inlined modules: Ouzo (Gamepad UI) · Pumpkin (Multi-Arch Unicode/ICU)</span>',
      '<span class="t-ok">PE64 · CS=0x23 WoW64 · SEH/VEH · Vulkan 1.4 WSI · PipeWire WASAPI OK</span>'
    ]
  },
  bitters: {
    title: 'buntatoes@dev ~/bitters (unstable)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build &amp;&amp; zig build test</span>',
      '<span class="t-dim">cross-compiling dxgi, d3d12, d3d11, d3d10core, d3d9, d3d8 PE DLLs...</span>',
      '<span class="t-accent">inlined modules: Soju (Vulkan 1.4 / SPIR-V 1.6) · Schnapps (GLSL reserved)</span>',
      '<span class="t-ok">DXIL / DXBC / DXSO -&gt; SPIR-V 1.6 -&gt; Vulkan 1.4 verified under Vodka</span>'
    ]
  },
  tonic: {
    title: 'buntatoes@dev ~/tonic (stable)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe &amp;&amp; zig build test</span>',
      '<span class="t-dim">building tonic CLI, libtonic.so &amp; multi-arch Windows PE sapi.dll...</span>',
      '<span class="t-accent">Klatt formant TTS (22050 Hz) · MFCC/DTW SRGS/SAPI XML command ASR</span>',
      '<span class="t-ok">SAPI 5 COM vtables verified · 0 GPLv3 speech dependencies</span>'
    ]
  },
  coupe: {
    title: 'buntatoes@dev ~/coupe',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build test --summary all &amp;&amp; zig build -Doptimize=ReleaseSafe</span>',
      '<span class="t-dim">compiling @Vector(4, f32) SIMD 2D/3D/4D vectors, matrices &amp; quaternions...</span>',
      '<span class="t-accent">outputs: libcoupe.a · drop-in libgraphene-1.0.so + C-ABI headers</span>',
      '<span class="t-ok">Apache-2.0 · 0 third-party dependencies · Pisco media pipeline ready</span>'
    ]
  },
  tumbler: {
    title: 'buntatoes@dev ~/tumbler',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build test --summary all</span>',
      '<span class="t-dim">verifying OBU/LEB128 framing, OBU_SEQUENCE_HEADER &amp; libdav1d C-ABI...</span>',
      '<span class="t-accent">royalty-free AOM AV1 spec only · AVX2/SSSE3/NEON kernels on roadmap</span>',
      '<span class="t-ok">Apache-2.0 · Zig + Assembly · drop-in libdav1d ABI for Pisco</span>'
    ]
  },
  potato: {
    title: 'buntatoes@dev ~/potato',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">zig build -Doptimize=ReleaseSafe -Dglibc-compat=true</span>',
      '<span class="t-dim">building libopenxr_loader.so (XR 1.1) &amp; vodkaopenxr Windows bridge...</span>',
      '<span class="t-accent">Monado / WiVRn / SteamVR discovery · Bitters Vulkan swapchain interop</span>',
      '<span class="t-ok">Apache-2.0 · 0 CMake or C++ runtime dependencies</span>'
    ]
  },
  'anvil-browser': {
    title: 'buntatoes@dev ~/anvil-browser (v.28)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">cargo run --release -p anvil-browser --bin anvil</span>',
      '<span class="t-dim">initializing custom engines: Forge (HTML) · Prism (CSS) · Cinder (JS/Wasm)</span>',
      '<span class="t-accent">compositor: CPU / OpenGL / D3D11 · from-scratch media · sandboxed tabs</span>',
      '<span class="t-ok">Rust + Go + C++20 + TypeScript · Apache-2.0</span>'
    ]
  },
  cinderboot: {
    title: 'buntatoes@dev ~/cinderboot (v0.0.5)',
    lines: [
      '<span class="t-prompt">$</span> <span class="t-cmd">cinderboot inspect Win11_24H2.iso</span>',
      '<span class="t-dim">format: UDF 1.02 · install.wim: 5.42 GiB (lossless auto-split -&gt; .swm)</span>',
      '<span class="t-prompt">$</span> <span class="t-cmd">cinderboot flash --image Win11_24H2.iso --device /dev/sdX --verify</span>',
      '<span class="t-ok">GPT + FAT32 UEFI Secure Boot ready · SHA-256 verified · CGO_ENABLED=0</span>'
    ]
  }
};

const LANG_COLORS = {
  Zig: '#f7a41d',
  Rust: '#ea580c',
  Go: '#00add8',
  'C++': '#f34b7d',
  C: '#94a3b8',
  TypeScript: '#3178c6',
  JavaScript: '#facc15',
  Ruby: '#f43f5e',
  Shell: '#4ade80',
  Assembly: '#a78bfa'
};

const LANG_LABELS = {
  zig: 'Zig',
  asm: 'Assembly',
  rust: 'Rust',
  go: 'Go',
  cpp: 'C++20',
  ts: 'TypeScript',
  ruby: 'Ruby'
};

// App State
let activeCategory = 'all';
let activeLang = null;
let activeLayerId = 'pisco';
let activeTermKey = 'pisco';
let lastFocusEl = null;
const liveMeta = new Map();

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function formatRelativeTime(iso) {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 3600) return `Updated ${Math.max(1, Math.floor(diffSec / 60))}m ago`;
  if (diffSec < 86400) return `Updated ${Math.floor(diffSec / 3600)}h ago`;
  const days = Math.floor(diffSec / 86400);
  if (days < 30) return `Updated ${days}d ago`;
  return `Updated ${Math.floor(days / 30)}mo ago`;
}

async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back for restricted contexts.
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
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

function updateThemeColorMeta(theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#07090e');
  }
}

function applyTheme(theme, persist = false) {
  document.documentElement.dataset.theme = theme;
  updateThemeColorMeta(theme);
  if (persist) {
    try {
      localStorage.setItem('buntatoes_theme', theme);
    } catch {
      // Ignore private browsing storage restrictions.
    }
  }
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next, true);
  return next;
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem('buntatoes_theme');
  } catch {
    saved = null;
  }
  const mq = window.matchMedia('(prefers-color-scheme: light)');
  const initial = saved === 'light' || saved === 'dark' ? saved : mq.matches ? 'light' : 'dark';
  applyTheme(initial, false);

  mq.addEventListener?.('change', (e) => {
    try {
      if (!localStorage.getItem('buntatoes_theme')) {
        applyTheme(e.matches ? 'light' : 'dark', false);
      }
    } catch {
      applyTheme(e.matches ? 'light' : 'dark', false);
    }
  });

  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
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

// Interactive Pisco Stack Layer Inspector
function renderStackInspector(layerId) {
  const p = PROJECTS.find((item) => item.id === layerId);
  const panel = document.getElementById('stackInspector');
  if (!p || !panel) return;

  activeLayerId = layerId;
  const meta = liveMeta.get(p.id);
  const releaseLabel = meta?.release || p.release;
  const starBadge = typeof meta?.stars === 'number' && meta.stars > 0 ? ` · ★ ${meta.stars}` : '';
  const langString = p.langs.map((l) => LANG_LABELS[l] || l).join(' + ');

  panel.style.setProperty('--inspector-accent', p.accent);

  const inlinedHtml = Array.isArray(p.inlined) && p.inlined.length
    ? `
      <div class="inspector-label">Inlined Subsystems (${p.inlined.length})</div>
      <div class="inspector-modules">
        ${p.inlined
          .map(
            (m) => `
              <div class="inspector-module">
                <strong>${escapeHtml(m.name)}</strong>
                <p>${escapeHtml(m.desc)}</p>
              </div>
            `
          )
          .join('')}
      </div>
    `
    : `
      <div class="inspector-label">Core Capabilities</div>
      <ul class="inspector-bullets">
        ${p.highlights.slice(0, 3).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
      </ul>
    `;

  panel.innerHTML = `
    <div class="inspector-head">
      <img class="inspector-logo" src="${p.icon}" alt="${escapeHtml(p.name)} logo" width="54" height="54" />
      <div>
        <h3>${escapeHtml(p.name)}</h3>
        <div class="inspector-sub">${escapeHtml(p.stackRole || p.subtitle)}</div>
      </div>
    </div>

    <div class="inspector-meta">
      <div class="inspector-kv">
        <span>Language</span>
        <strong>${escapeHtml(langString)}</strong>
      </div>
      <div class="inspector-kv">
        <span>License</span>
        <strong>${escapeHtml(p.license)}</strong>
      </div>
      <div class="inspector-kv">
        <span>Track / Status</span>
        <strong>${escapeHtml(releaseLabel)}${escapeHtml(starBadge)}</strong>
      </div>
      <div class="inspector-kv">
        <span>ABI / Outputs</span>
        <strong>${escapeHtml(p.abiTargets || p.platforms)}</strong>
      </div>
    </div>

    <p class="inspector-desc">${escapeHtml(p.description)}</p>

    ${inlinedHtml}

    <div class="inspector-label">Build / Run</div>
    <div class="card-cmd" style="margin-bottom: 1rem;">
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
      <button class="card-link" type="button" data-details="${p.id}">Full Details</button>
    </div>
  `;

  document.querySelectorAll('.stack-node').forEach((node) => {
    const isActive = node.dataset.layer === layerId;
    node.classList.toggle('active', isActive);
    node.setAttribute('aria-selected', String(isActive));
  });
}

function initStackVisualizer() {
  const nodes = Array.from(document.querySelectorAll('.stack-node'));
  if (!nodes.length) return;

  nodes.forEach((node, idx) => {
    node.addEventListener('click', () => {
      const id = node.dataset.layer;
      if (id) renderStackInspector(id);
    });

    node.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIdx = (idx + 1) % nodes.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIdx = (idx - 1 + nodes.length) % nodes.length;
      }
      if (nextIdx >= 0) {
        e.preventDefault();
        const target = nodes[nextIdx];
        target.focus();
        if (target.dataset.layer) renderStackInspector(target.dataset.layer);
      }
    });
  });

  renderStackInspector(activeLayerId);
}

// Projects Directory
function matchesFilters(project) {
  const catOk = activeCategory === 'all' || project.category === activeCategory;
  const langOk = !activeLang || project.langs.includes(activeLang);
  return catOk && langOk;
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const visible = PROJECTS.filter(matchesFilters);
  if (!visible.length) {
    grid.innerHTML = `
      <div class="empty-state">
        No projects match the current category and language filter.
        <button class="card-link" type="button" id="resetFiltersBtn" style="margin-left: 0.65rem;">Reset filters</button>
      </div>
    `;
    document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
      setCategoryFilter('all');
      setLangFilter(null);
    });
    return;
  }

  grid.innerHTML = visible
    .map((p) => {
      const meta = liveMeta.get(p.id);
      const releaseLabel = meta?.release || p.release;
      const starText = typeof meta?.stars === 'number' && meta.stars > 0 ? ` · ★ ${meta.stars}` : '';
      const freshness = formatRelativeTime(meta?.pushedAt);
      const inlinedTags = Array.isArray(p.inlined)
        ? p.inlined.map((m) => `<span class="tag tag-inlined">+ ${escapeHtml(m.name)}</span>`).join('')
        : '';

      return `
        <article class="project-card" style="--card-accent: ${p.accent}" data-id="${p.id}">
          <div class="card-head">
            <div class="card-identity">
              <img class="card-icon" src="${p.icon}" alt="${escapeHtml(p.name)} logo" width="48" height="48" loading="lazy" />
              <div class="card-title-wrap">
                <h3>${escapeHtml(p.name)}</h3>
                <div class="card-subtitle">${escapeHtml(p.subtitle)}</div>
              </div>
            </div>
            <div class="card-meta-right">
              <span class="release-pill">${escapeHtml(releaseLabel)}${escapeHtml(starText)}</span>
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
              ${p.langs.map((l) => `<span class="tag">${escapeHtml(LANG_LABELS[l] || l.toUpperCase())}</span>`).join('')}
              <span class="tag">${escapeHtml(p.license)}</span>
              <span class="tag">${escapeHtml(p.platforms)}</span>
              ${inlinedTags}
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

function setCategoryFilter(cat, scroll = false) {
  activeCategory = cat;
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === cat);
  });
  renderProjects();
  if (scroll) {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setLangFilter(lang) {
  activeLang = activeLang === lang ? null : lang;
  document.querySelectorAll('.lang-pill').forEach((btn) => {
    const isMatch = btn.dataset.lang === activeLang;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-pressed', String(isMatch));
  });
  renderProjects();
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.filter) setCategoryFilter(btn.dataset.filter);
    });
  });

  document.querySelectorAll('.lang-pill').forEach((btn) => {
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      if (btn.dataset.lang) setLangFilter(btn.dataset.lang);
    });
  });
}

// Interactive Terminal
function renderTerminal(key, customLines = null, customTitle = null) {
  if (key && TERMINAL_SNIPPETS[key]) activeTermKey = key;
  const snip = TERMINAL_SNIPPETS[activeTermKey] || TERMINAL_SNIPPETS.pisco;
  const titleEl = document.getElementById('terminalTitle');
  const outEl = document.getElementById('terminalOutput');
  const lines = customLines || snip.lines;

  if (titleEl) titleEl.textContent = customTitle || snip.title;
  if (outEl) {
    outEl.innerHTML = lines
      .map((line) => `<span class="terminal-line">${line || '&nbsp;'}</span>`)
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

function initTerminal() {
  document.querySelectorAll('.term-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.term) renderTerminal(btn.dataset.term);
    });
  });

  const form = document.getElementById('terminalForm');
  const input = document.getElementById('terminalInput');
  if (!(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement)) return;

  const history = [];
  let histIdx = -1;
  const knownCommands = ['help', 'ls', 'stack', 'info', 'open', 'wiki', 'filter', 'theme', 'clear'];

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      histIdx = histIdx <= 0 ? history.length - 1 : histIdx - 1;
      input.value = history[histIdx];
    } else if (e.key === 'ArrowDown' && history.length) {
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
          '<span class="t-accent">ls</span>                 <span class="t-dim">list all 12 open-source repositories</span>',
          '<span class="t-accent">stack</span>              <span class="t-dim">show the 7 Pisco Stack repos + 7 inlined subsystems</span>',
          '<span class="t-accent">info &lt;project&gt;</span>     <span class="t-dim">inspect release, license, and build command</span>',
          '<span class="t-accent">open &lt;project&gt;</span>     <span class="t-dim">open full project detail modal (e.g. open potato)</span>',
          '<span class="t-accent">wiki &lt;project&gt;</span>     <span class="t-dim">open project GitHub Wiki</span>',
          '<span class="t-accent">filter &lt;category&gt;</span>  <span class="t-dim">all | pisco-stack | systems | tooling</span>',
          '<span class="t-accent">theme | clear</span>'
        ],
        'buntatoes@dev ~ help'
      );
      return;
    }

    if (cmd === 'ls' || cmd === 'projects') {
      const rows = PROJECTS.map((p) => {
        const meta = liveMeta.get(p.id);
        const rel = meta?.release || p.release;
        return `<span class="t-ok">${escapeHtml(p.id.padEnd(15, ' '))}</span> <span class="t-accent">${escapeHtml(rel.padEnd(16, ' '))}</span> <span class="t-dim">${escapeHtml(p.langs.join('/'))}</span>`;
      });
      renderTerminal(activeTermKey, [echo, ...rows], 'buntatoes@dev ~/projects');
      return;
    }

    if (cmd === 'stack') {
      renderTerminal(
        activeTermKey,
        [
          echo,
          '<span class="t-ok">01 Pisco</span>    <span class="t-dim">Steam Play tooling  (+ Campari, Cask, Decant)</span>',
          '<span class="t-ok">02 Vodka</span>    <span class="t-dim">Windows runtime     (+ Ouzo, Pumpkin)</span>',
          '<span class="t-ok">03 Bitters</span>  <span class="t-dim">DXGI/D3D -&gt; Vulkan  (+ Soju, Schnapps)</span>',
          '<span class="t-ok">03 Potato</span>   <span class="t-dim">XR 1.1 loader + vodkaopenxr bridge</span>',
          '<span class="t-ok">04 Tonic</span>    <span class="t-dim">SAPI 5 Klatt TTS + MFCC/DTW command ASR</span>',
          '<span class="t-ok">04 Tumbler</span>  <span class="t-dim">Zig + ASM AV1 decoder (libdav1d ABI)</span>',
          '<span class="t-ok">04 Coupe</span>    <span class="t-dim">Zig SIMD geometry math (libgraphene-1.0 ABI)</span>'
        ],
        'buntatoes@dev ~/pisco-stack'
      );
      return;
    }

    if (cmd === 'theme') {
      const next = toggleTheme();
      renderTerminal(
        activeTermKey,
        [echo, `<span class="t-ok">Switched color theme -&gt; ${escapeHtml(next)}</span>`],
        `buntatoes@dev ~ theme:${next}`
      );
      return;
    }

    if (cmd === 'filter') {
      const target = (arg || 'all').toLowerCase();
      if (['all', 'pisco-stack', 'systems', 'tooling'].includes(target)) {
        setCategoryFilter(target, true);
        renderTerminal(
          activeTermKey,
          [echo, `<span class="t-ok">Filtered portfolio by "${escapeHtml(target)}"</span>`],
          `buntatoes@dev ~ filter:${target}`
        );
      } else {
        renderTerminal(
          activeTermKey,
          [echo, `<span class="t-warn">Unknown category "${escapeHtml(target)}".</span> <span class="t-dim">Use: all, pisco-stack, systems, tooling</span>`],
          'buntatoes@dev ~ filter'
        );
      }
      return;
    }

    if (cmd === 'info' || cmd === 'open' || cmd === 'wiki') {
      const p = findProjectByQuery(arg);
      if (!p) {
        renderTerminal(
          activeTermKey,
          [echo, `<span class="t-warn">Project not found.</span> <span class="t-dim">Available: ${PROJECTS.map((x) => x.id).join(', ')}</span>`],
          'buntatoes@dev ~ error'
        );
        return;
      }

      if (cmd === 'open') {
        openModal(p.id);
        renderTerminal(activeTermKey, [echo, `<span class="t-ok">Opened details for ${escapeHtml(p.name)}</span>`], `buntatoes@dev ~ ${p.id}`);
        return;
      }

      if (cmd === 'wiki') {
        const wikiLink = p.links.find((l) => l.label.toLowerCase() === 'wiki');
        if (wikiLink) {
          window.open(wikiLink.url, '_blank', 'noopener,noreferrer');
          renderTerminal(
            activeTermKey,
            [echo, `<span class="t-ok">Opening ${escapeHtml(p.name)} Wiki -&gt;</span> <span class="t-dim">${escapeHtml(wikiLink.url)}</span>`],
            `buntatoes@dev ~ ${p.id}/wiki`
          );
        } else {
          renderTerminal(
            activeTermKey,
            [echo, `<span class="t-warn">${escapeHtml(p.name)} does not have a standalone Wiki yet.</span>`],
            `buntatoes@dev ~ ${p.id}`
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
        `buntatoes@dev ~ ${p.id}`
      );
      return;
    }

    const direct = findProjectByQuery(cmd);
    if (direct && TERMINAL_SNIPPETS[direct.id]) {
      renderTerminal(direct.id);
      return;
    }

    renderTerminal(
      activeTermKey,
      [echo, `<span class="t-warn">Unknown command: ${escapeHtml(cmd)}</span> <span class="t-dim">— type "help" for available commands.</span>`],
      'buntatoes@dev ~ ?'
    );
  });

  renderTerminal(activeTermKey);
}

// Modal
function syncBodyScrollLock() {
  const modalOpen = !document.getElementById('projectModal')?.hidden;
  const paletteOpen = !document.getElementById('commandPalette')?.hidden;
  document.body.style.overflow = modalOpen || paletteOpen ? 'hidden' : '';
}

function openModal(projectId) {
  const p = PROJECTS.find((item) => item.id === projectId);
  const modal = document.getElementById('projectModal');
  const content = document.getElementById('modalContent');
  if (!p || !modal || !content) return;

  lastFocusEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const meta = liveMeta.get(p.id);
  const releaseLabel = meta?.release || p.release;
  const freshness = formatRelativeTime(meta?.pushedAt);

  const inlinedSection = Array.isArray(p.inlined) && p.inlined.length
    ? `
      <div class="modal-section-title">Inlined Subsystems</div>
      <div class="inspector-modules">
        ${p.inlined
          .map(
            (m) => `
              <div class="inspector-module">
                <strong>${escapeHtml(m.name)}</strong>
                <p>${escapeHtml(m.desc)}</p>
              </div>
            `
          )
          .join('')}
      </div>
    `
    : '';

  content.innerHTML = `
    <div class="card-identity" style="margin-bottom: 1rem; padding-right: 2.2rem;">
      <img class="card-icon" src="${p.icon}" alt="${escapeHtml(p.name)} logo" width="52" height="52" />
      <div class="card-title-wrap">
        <h2 id="modalTitle" style="font-size: 1.5rem;">${escapeHtml(p.name)}</h2>
        <div class="card-subtitle">${escapeHtml(p.subtitle)} · ${escapeHtml(releaseLabel)} · ${escapeHtml(p.license)}${freshness ? ` · ${escapeHtml(freshness)}` : ''}</div>
      </div>
    </div>

    <p class="card-desc">${escapeHtml(p.description)}</p>
    ${renderLangBar(meta?.languages)}

    <div class="modal-section-title">Key Capabilities</div>
    <ul class="modal-list">
      ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
    </ul>

    ${inlinedSection}

    <div class="modal-section-title">Technical Notes</div>
    <ul class="modal-list">
      ${p.deepDetails.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
    </ul>

    <div class="modal-section-title">Build / Quick Command</div>
    <div class="card-cmd" style="margin-top: 0.4rem;">
      <code>${escapeHtml(p.cmd)}</code>
      <button class="copy-btn" type="button" data-copy="${escapeHtml(p.cmd)}">Copy</button>
    </div>

    <div class="card-actions" style="margin-top: 1.25rem;">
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
  document.getElementById('modalClose')?.focus();
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  syncBodyScrollLock();
  lastFocusEl?.focus?.();
}

// Command Palette
function buildPaletteActions() {
  const items = [];

  for (const p of PROJECTS) {
    items.push({
      title: p.name,
      sub: `${p.subtitle} (${p.license})`,
      kind: 'Project',
      keywords: `${p.id} ${p.name} ${p.subtitle} ${p.langs.join(' ')} ${p.category}`,
      run: () => openModal(p.id)
    });
  }

  for (const id of PISCO_STACK_IDS) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) continue;
    items.push({
      title: `Inspect ${p.name} Layer`,
      sub: p.stackRole || p.subtitle,
      kind: 'Stack',
      keywords: `stack layer ${p.id} ${p.name} ${(p.inlined || []).map((m) => m.name).join(' ')}`,
      run: () => {
        renderStackInspector(p.id);
        document.getElementById('pisco-stack')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  for (const p of PROJECTS) {
    const wiki = p.links.find((l) => l.label.toLowerCase() === 'wiki');
    if (wiki) {
      items.push({
        title: `${p.name} Wiki`,
        sub: wiki.url,
        kind: 'Wiki',
        keywords: `wiki docs documentation ${p.id} ${p.name}`,
        run: () => window.open(wiki.url, '_blank', 'noopener,noreferrer')
      });
    }
  }

  items.push({
    title: 'Toggle Light / Dark Theme',
    sub: 'Switch color scheme immediately',
    kind: 'Action',
    keywords: 'theme dark light color mode',
    run: () => toggleTheme()
  });

  return items;
}

function initCommandPalette() {
  const palette = document.getElementById('commandPalette');
  const input = document.getElementById('paletteInput');
  const list = document.getElementById('paletteList');
  if (!palette || !(input instanceof HTMLInputElement) || !list) return;

  const actions = buildPaletteActions();
  let filtered = actions.slice();
  let activeIdx = 0;

  function renderList() {
    if (!filtered.length) {
      list.innerHTML = '<div class="palette-empty">No matching projects, layers, or actions.</div>';
      return;
    }
    list.innerHTML = filtered
      .map(
        (item, idx) => `
          <button class="palette-item${idx === activeIdx ? ' active' : ''}" type="button" role="option" aria-selected="${idx === activeIdx}" data-idx="${idx}">
            <span class="palette-item-left">
              <span class="palette-item-title">${escapeHtml(item.title)}</span>
              <span class="palette-item-sub">${escapeHtml(item.sub)}</span>
            </span>
            <span class="palette-item-kind">${escapeHtml(item.kind)}</span>
          </button>
        `
      )
      .join('');
  }

  function openPalette() {
    lastFocusEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    palette.hidden = false;
    input.value = '';
    filtered = actions.slice();
    activeIdx = 0;
    renderList();
    syncBodyScrollLock();
    input.focus();
  }

  function closePalette() {
    if (palette.hidden) return;
    palette.hidden = true;
    syncBodyScrollLock();
    lastFocusEl?.focus?.();
  }

  function runSelected() {
    const item = filtered[activeIdx];
    if (!item) return;
    closePalette();
    item.run();
  }

  document.getElementById('paletteTrigger')?.addEventListener('click', openPalette);
  document.getElementById('paletteClose')?.addEventListener('click', closePalette);

  palette.addEventListener('click', (e) => {
    if (e.target === palette) closePalette();
  });

  list.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('.palette-item') : null;
    if (!btn) return;
    activeIdx = Number(btn.getAttribute('data-idx') || '0');
    runSelected();
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    filtered = !q
      ? actions.slice()
      : actions.filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.sub.toLowerCase().includes(q) ||
            a.keywords.toLowerCase().includes(q)
        );
    activeIdx = 0;
    renderList();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length) {
        activeIdx = (activeIdx + 1) % filtered.length;
        renderList();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length) {
        activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
        renderList();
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
    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA';

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette.hidden) openPalette();
      else closePalette();
    } else if (!isTyping && e.key === '/' && palette.hidden) {
      e.preventDefault();
      openPalette();
    } else if (e.key === 'Escape') {
      if (!palette.hidden) closePalette();
      else closeModal();
    }
  });
}

// Mobile Drawer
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

  toggle.addEventListener('click', () => setOpen(nav.hidden));

  nav.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!nav.hidden && header && e.target instanceof Node && !header.contains(e.target)) {
      setOpen(false);
    }
  });

  window.addEventListener(
    'resize',
    () => {
      if (window.innerWidth > 820 && !nav.hidden) setOpen(false);
    },
    { passive: true }
  );
}

// Scroll Progress
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  function update() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

// Global Click Delegation (Copy & Modal Triggers)
function initDelegatedActions() {
  document.addEventListener('click', async (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const copyBtn = target.closest('[data-copy]');
    if (copyBtn instanceof HTMLButtonElement) {
      const text = copyBtn.getAttribute('data-copy') || '';
      const ok = await copyToClipboard(text);
      const original = copyBtn.textContent;
      copyBtn.textContent = ok ? 'Copied' : 'Failed';
      setTimeout(() => {
        copyBtn.textContent = original || 'Copy';
      }, 1400);
      return;
    }

    const detailBtn = target.closest('[data-details]');
    if (detailBtn instanceof HTMLButtonElement) {
      const id = detailBtn.getAttribute('data-details');
      if (id) openModal(id);
    }
  });

  const modal = document.getElementById('projectModal');
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

// Live Public GitHub Metadata Hydration (zero rate limits via prebuilt data/live.json)
async function hydrateGitHubMetadata() {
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
          renderStackInspector(activeLayerId);
          return;
        }
      }
    }
  } catch {
    // Fall back to public GitHub API for local previews.
  }

  try {
    const res = await fetch('https://api.github.com/users/buntatoes/repos?per_page=50', {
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
    renderStackInspector(activeLayerId);
  } catch {
    // Static defaults are already rendered.
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initScrollProgress();
  initStackVisualizer();
  initFilters();
  renderProjects();
  initTerminal();
  initDelegatedActions();
  initCommandPalette();
  hydrateGitHubMetadata();
});
