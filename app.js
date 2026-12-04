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
    platforms: ['windows', 'macos'],
    nativeLinux: false,
    summary:
      'Verified end-to-end gameplay, rendering, input, audio, late-game performance, and clean exit.',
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
    graphicsApi: 'Direct3D 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'Full 3D Space Rig and UI rendering live-verified on Bitters D3D11 → Vulkan. Recent SPIR-V Invariant SV_Position, PS interpolation qualifiers, Vulkan Sync2 RAW CB/VB/IB barriers, in-flight buffer staging, and multi-mip/DSV tracking fixes were deployed to resolve texture flickering; full gameplay and audio verification remain in progress.',
    knownIssues: [
      'Full mission gameplay and audio verification remain in progress following recent texture-flickering fixes.'
    ],
    checks: [
      { label: '3D Space Rig & UI', state: 'ok' },
      { label: 'Menu Input', state: 'ok' },
      { label: 'Flicker Fixes Deployed', state: 'ok' },
      { label: 'Gameplay & Audio WIP', state: 'wip' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/548430/header.jpg'
  },
  {
    appId: '739630',
    title: 'Phasmophobia',
    status: 'in-progress',
    engine: 'Unity 6',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'Boots to Main Menu and renders GPU frames via Bitters D3D11 → Vulkan. Recent Vodka fixes (concurrent WASAPI IAudioClient isolation, IAudioCaptureClient, WinMM waveOut caps + CALLBACK_FUNCTION, atomic Winsock2 WSASendTo/WSARecvFrom, WM_CREATE CREATESTRUCT, and USER32!SetClassLongPtrW/A) were deployed for Vivox and singleplayer bring-up; entering singleplayer, gameplay, and SAPI 5 voice remain under active testing.',
    knownIssues: [
      'Entering singleplayer, full gameplay flow, and SAPI 5 voice recognition (via Tonic) remain under active testing.'
    ],
    checks: [
      { label: 'Main Menu & GPU Frames', state: 'ok' },
      { label: 'Vivox / Audio Fixes Deployed', state: 'ok' },
      { label: 'Singleplayer & Gameplay WIP', state: 'wip' },
      { label: 'SAPI 5 Voice WIP', state: 'wip' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)', 'Tonic (SAPI 5 Voice)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/739630/header.jpg'
  },
  {
    appId: '1699480',
    title: 'Kletka',
    status: 'in-progress',
    engine: 'Unreal Engine 5',
    graphicsApi: 'Direct3D 11 & 12',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'Under active bring-up and testing on Pisco, Vodka, and Bitters (Unreal Engine 5 / Direct3D 11 & 12).',
    knownIssues: [
      'Initial bring-up, rendering, input, audio, and gameplay verification are currently in progress.'
    ],
    checks: [
      { label: 'Active Bring-Up', state: 'wip' },
      { label: 'UE5 (D3D11 / D3D12) WIP', state: 'wip' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11/12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1699480/header.jpg'
  },
  {
    appId: '594650',
    title: 'Hunt: Showdown',
    status: 'in-progress',
    engine: 'CryEngine',
    graphicsApi: 'Direct3D 12',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'Under active bring-up and testing on Pisco, Vodka, and Bitters (CryEngine / Direct3D 12). Online multiplayer uses anti-cheat and is not supported on experimental Pisco builds.',
    knownIssues: [
      'Online multiplayer is protected by anti-cheat and is not supported on experimental Pisco builds; testing focuses on core CryEngine Direct3D 12 bring-up.',
      'Rendering, input, audio, and stability verification remain under active testing.'
    ],
    checks: [
      { label: 'Active Bring-Up', state: 'wip' },
      { label: 'CryEngine (D3D12) WIP', state: 'wip' },
      { label: 'Anti-Cheat Online Caveat', state: 'conditions' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/594650/header.jpg'
  },
  {
    appId: '1966720',
    title: 'Lethal Company',
    status: 'in-progress',
    engine: 'Unity',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'Under active bring-up and testing on Pisco, Vodka, and Bitters (Unity / Direct3D 11).',
    knownIssues: [
      'Initial bring-up, rendering, input, audio, and gameplay verification are currently in progress.'
    ],
    checks: [
      { label: 'Active Bring-Up', state: 'wip' },
      { label: 'Unity (D3D11) WIP', state: 'wip' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1966720/header.jpg'
  },
  {
    appId: '374320',
    title: 'Dark Souls III',
    status: 'in-progress',
    engine: 'FromSoftware Engine',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'Under active bring-up and testing on Pisco, Vodka, and Bitters (FromSoftware Engine / Direct3D 11).',
    knownIssues: [
      'Initial bring-up, rendering, input, audio, and gameplay verification are currently in progress.'
    ],
    checks: [
      { label: 'Active Bring-Up', state: 'wip' },
      { label: 'FromSoftware Engine (D3D11) WIP', state: 'wip' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg'
  },
  {
    appId: '2379780',
    title: 'Balatro',
    status: 'playable',
    engine: 'LÖVE (Love2D)',
    graphicsApi: 'OpenGL',
    platforms: ['windows', 'macos'],
    nativeLinux: false,
    summary:
      'Verified end-to-end gameplay, multi-monitor 1080p/4K OpenGL rendering via Vodka’s WGL → GLX bridge, OpenAL WASAPI audio, Steam Auto-Cloud save sync, and clean exit.',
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
    stack: ['Pisco', 'Vodka (OpenGL WGL → GLX)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2379780/header.jpg'
  },
  {
    appId: '2124490',
    title: 'Silent Hill 2',
    status: 'planned',
    engine: 'Unreal Engine 5',
    graphicsApi: 'Direct3D 12 & 11',
    platforms: ['windows'],
    nativeLinux: false,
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
    platforms: ['windows'],
    nativeLinux: false,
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
    platforms: ['windows'],
    nativeLinux: false,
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
    platforms: ['windows'],
    nativeLinux: false,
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
    platforms: ['windows', 'macos', 'linux'],
    nativeLinux: true,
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
    platforms: ['windows'],
    nativeLinux: false,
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
    platforms: ['windows', 'macos', 'linux'],
    nativeLinux: true,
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
    platforms: ['windows'],
    nativeLinux: false,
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
    platforms: ['windows'],
    nativeLinux: false,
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
    appId: '1245620',
    title: 'Elden Ring',
    status: 'planned',
    engine: 'FromSoftware Engine',
    graphicsApi: 'Direct3D 12',
    platforms: ['windows'],
    nativeLinux: false,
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
  },
  {
    appId: '204360',
    title: 'Castle Crashers',
    status: 'planned',
    engine: 'Custom Engine (The Behemoth)',
    graphicsApi: 'Direct3D 9',
    platforms: ['windows', 'macos'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Direct3D 9 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D9 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/204360/header.jpg'
  },
  {
    appId: '268910',
    title: 'Cuphead',
    status: 'planned',
    engine: 'Unity',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows', 'macos'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Unity and Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/268910/header.jpg'
  },
  {
    appId: '524220',
    title: 'NieR:Automata',
    status: 'planned',
    engine: 'PlatinumEngine',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for PlatinumEngine and Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/524220/header.jpg'
  },
  {
    appId: '1113560',
    title: 'NieR Replicant ver.1.22474487139...',
    status: 'planned',
    engine: 'Proprietary Engine (Toylogic)',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1113560/header.jpg'
  },
  {
    appId: '2357570',
    title: 'Overwatch',
    status: 'planned',
    engine: 'Blizzard Proprietary Engine',
    graphicsApi: 'Direct3D 11 & 12',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Direct3D 11/12 bring-up through Vodka and Bitters (formerly Overwatch 2). Online multiplayer uses anti-cheat and is subject to online compatibility caveats.',
    knownIssues: [
      'Online multiplayer uses anti-cheat; online play on unofficial compatibility tools carries inherent risks and caveats.'
    ],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' },
      { label: 'Anti-Cheat Online Caveat', state: 'conditions' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11/12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2357570/header.jpg'
  },
  {
    appId: '774861',
    title: 'Project Winter',
    status: 'planned',
    engine: 'Unity',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Unity and Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/774861/header.jpg'
  },
  {
    appId: '230410',
    title: 'Warframe',
    status: 'planned',
    engine: 'Evolution Engine',
    graphicsApi: 'Direct3D 11 & 12',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Evolution Engine and Direct3D 11/12 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11/12 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/230410/header.jpg'
  },
  {
    appId: '2093410',
    title: 'Supreme Ruler 2030',
    status: 'planned',
    engine: 'Supreme Ruler Engine',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Supreme Ruler Engine and Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2093410/header.jpg'
  },
  {
    appId: '264710',
    title: 'Subnautica',
    status: 'planned',
    engine: 'Unity',
    graphicsApi: 'Direct3D 11',
    platforms: ['windows', 'macos'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Unity and Direct3D 11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/264710/header.jpg'
  },
  {
    appId: '1962700',
    title: 'Subnautica 2',
    status: 'planned',
    engine: 'Unreal Engine 5',
    graphicsApi: 'Direct3D 12 & 11',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'On the roadmap — testing has not started yet. Planned for Unreal Engine 5 and Direct3D 12/11 support through Vodka and Bitters.',
    knownIssues: [],
    checks: [
      { label: 'Coming Soon', state: 'planned' },
      { label: 'On Roadmap', state: 'planned' }
    ],
    stack: ['Pisco', 'Vodka', 'Bitters (D3D12/11 → Vulkan)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1962700/header.jpg'
  },
  {
    appId: '1203220',
    title: 'NARAKA: BLADEPOINT',
    status: 'broken',
    engine: 'Unity',
    graphicsApi: 'Direct3D 11 & 12',
    platforms: ['windows'],
    nativeLinux: false,
    summary:
      'Blocked and not planned for support — requires strict kernel-level anti-cheat that is incompatible with Pisco.',
    knownIssues: [
      'Blocked by strict kernel-level anti-cheat; support is not planned.'
    ],
    checks: [
      { label: 'Strict Anti-Cheat', state: 'broken' },
      { label: 'Not Planned', state: 'broken' }
    ],
    stack: ['Blocked (Strict Anti-Cheat)'],
    headerImage:
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1203220/header.jpg'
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
  wiki: 'https://github.com/buntatoes/pisco/wiki',
  supportedGames: 'https://github.com/buntatoes/pisco/blob/Pisco_Stable/docs/SUPPORTED_GAMES.md',
  compatArch: 'https://github.com/buntatoes/pisco/blob/Pisco_Stable/docs/COMPATIBILITY_ARCHITECTURE.md',
  newIssue: 'https://github.com/buntatoes/pisco/issues/new'
};

const PLATFORM_META = {
  windows: {
    label: 'Windows',
    svg: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M3 3h8.3v8.3H3V3zm9.7 0H21v8.3h-8.3V3zM3 12.7h8.3V21H3v-8.3zm9.7 0H21V21h-8.3v-8.3z"/></svg>`
  },
  macos: {
    label: 'macOS',
    svg: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3Z"/></svg>`
  },
  linux: {
    label: 'Linux (Native)',
    svg: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M12 1.8c-2.5 0-4.1 1.8-4.1 4.4 0 .9.1 1.6-.2 2.3-1.4 1.5-3.2 4.1-3.5 6.4-.2 1.1.5 1.8 1.4 1.5.5-.2 1-.6 1.4-1.1.1 1 .5 1.9 1.1 2.6-.9.5-1.6 1.2-1.5 2 .1 1 1.3 1.7 2.8 1.7 1.1 0 2-.4 2.6-1 .6.6 1.5 1 2.6 1 1.5 0 2.7-.7 2.8-1.7.1-.8-.6-1.5-1.5-2 .6-.7 1-1.6 1.1-2.6.4.5.9.9 1.4 1.1.9.3 1.6-.4 1.4-1.5-.3-2.3-2.1-4.9-3.5-6.4-.3-.7-.2-1.4-.2-2.3 0-2.6-1.6-4.4-4.1-4.4Zm-1.4 3.1a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4Zm2.8 0a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4ZM12 6.8c1 0 1.8.4 1.8.9s-.8.9-1.8.9-1.8-.4-1.8-.9.8-.9 1.8-.9Zm0 3.2c2 0 3.3 1.9 3.3 4.3 0 2.1-1.3 3.6-3.3 3.6s-3.3-1.5-3.3-3.6c0-2.4 1.3-4.3 3.3-4.3Z"/></svg>`
  },
  pisco: {
    label: 'Pisco',
    svg: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path fill-opacity="0.58" d="M12 2 17.89 10.35A7.2 7.2 0 0 1 18.75 12L4.8 14.55A7.2 7.2 0 0 1 6.11 10.35Z"/><path d="M19.19 14.1A7.2 7.2 0 0 1 5.13 16.65Z"/></svg>`
  }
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

function getGamePlatformEntries(game) {
  const entries = [];
  const raw = Array.isArray(game.platforms) ? game.platforms : ['windows'];
  const order = ['windows', 'macos', 'linux'];

  for (const key of order) {
    if (raw.includes(key)) {
      const meta = PLATFORM_META[key];
      entries.push({
        id: key,
        label: meta.label,
        title:
          key === 'linux'
            ? 'Native Linux support on Steam'
            : `Available on ${meta.label}`,
        state: 'supported'
      });
    }
  }

  if (game.status === 'playable') {
    entries.push({
      id: 'pisco',
      label: 'Pisco',
      title: 'Playable on Linux via Pisco',
      state: 'supported'
    });
  } else if (game.status === 'conditions') {
    entries.push({
      id: 'pisco',
      label: 'Pisco',
      title: 'Playable on Linux via Pisco (with conditions)',
      state: 'supported'
    });
  } else if (game.status === 'in-progress') {
    entries.push({
      id: 'pisco',
      label: 'Pisco (In Progress)',
      title: 'Pisco compatibility in progress',
      state: 'wip'
    });
  }

  return entries;
}

function isNativeLinux(game) {
  return Boolean(game.nativeLinux || (Array.isArray(game.platforms) && game.platforms.includes('linux')));
}

function renderNativeBadge(game) {
  if (!isNativeLinux(game)) return '';
  return `
    <span class="native-badge" title="Official native Linux build available on Steam">
      ${PLATFORM_META.linux.svg}
      <span>Native</span>
    </span>
  `;
}

function renderPlatformEmblems(game) {
  const entries = getGamePlatformEntries(game);
  if (!entries.length) return '';

  const itemsHtml = entries
    .map((entry) => {
      const meta = PLATFORM_META[entry.id];
      const stateCls = entry.state === 'wip' ? ' is-wip' : '';
      return `
        <span
          class="platform-emblem platform-${escapeHtml(entry.id)}${stateCls}"
          title="${escapeHtml(entry.title)}"
          aria-label="${escapeHtml(entry.title)}"
        >
          ${meta.svg}
        </span>
      `;
    })
    .join('');

  return `<div class="platform-emblems" role="group" aria-label="Supported platforms">${itemsHtml}</div>`;
}

function matchesSearch(game, query) {
  if (!query) return true;
  const platformTerms = getGamePlatformEntries(game).flatMap((entry) => [entry.id, entry.label]);
  const haystack = [
    game.title,
    game.appId,
    game.engine,
    game.graphicsApi,
    game.summary,
    STATUS_META[game.status]?.label || game.status,
    isNativeLinux(game) ? 'native native linux' : '',
    ...platformTerms,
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
          <div class="banner-badges">
            ${renderStatusBadge(game.status)}
            ${renderNativeBadge(game)}
          </div>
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
          ${renderPlatformEmblems(game)}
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
        <div class="modal-badges">
          ${renderStatusBadge(game.status)}
          ${renderNativeBadge(game)}
        </div>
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
        <h4>Platforms</h4>
        <div class="modal-platforms">
          ${getGamePlatformEntries(game)
            .map(
              (entry) => `
                <span class="modal-platform-chip platform-${escapeHtml(entry.id)}${entry.state === 'wip' ? ' is-wip' : ''}" title="${escapeHtml(entry.title)}">
                  ${PLATFORM_META[entry.id].svg}
                  <span>${escapeHtml(entry.label)}</span>
                </span>
              `
            )
            .join('')}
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
