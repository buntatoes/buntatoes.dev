# buntatoes.dev — Pisco Compatibility Database

Source repository for **[https://buntatoes.dev](https://buntatoes.dev)** — currently serving as a temporary Windows game compatibility tracker for **[Pisco](https://github.com/buntatoes/pisco)** (powered by **Vodka**, **Bitters**, and **Tonic**) while Pisco is in early alpha.

Built with pure static HTML5, CSS, and vanilla JavaScript (zero build steps or frontend frameworks).

## Features

- **Status-Coded Compatibility Tracker**:
  - **Playable (Green)** — Tested start to finish with working gameplay, visuals, audio, and controls.
  - **Works with Conditions (Orange)** — Playable with caveats, such as offline or single-player only due to anti-cheat, extra launch options, or specific feature limitations.
  - **In Progress (Yellow)** — Active compatibility work and testing underway.
  - **Planned (Indigo)** — On the upcoming Pisco roadmap (coming soon).
  - **Broken (Red)** — Currently blocked (such as by anti-cheat) or not planned for support.
- **Instant Filtering & Search**: Live search by game title, Steam AppID, engine, or graphics API, status filter pills with live counts, sorting, and detail report modals.
- **Data-Driven Entries**: Add or update titles directly in the `GAMES` array at the top of `app.js`.
- **Direct Repo Links**: Links to [Pisco](https://github.com/buntatoes/pisco) ([`Pisco_Stable`](https://github.com/buntatoes/pisco/tree/Pisco_Stable) default · [`Pisco_unstable`](https://github.com/buntatoes/pisco/tree/Pisco_unstable)), [Pisco Wiki](https://github.com/buntatoes/pisco/wiki), [`docs/SUPPORTED_GAMES.md`](https://github.com/buntatoes/pisco/blob/Pisco_Stable/docs/SUPPORTED_GAMES.md), [`docs/COMPATIBILITY_ARCHITECTURE.md`](https://github.com/buntatoes/pisco/blob/Pisco_Stable/docs/COMPATIBILITY_ARCHITECTURE.md), and pre-filled GitHub Issue compatibility report templates.

## Local Preview

Serve directly with any static HTTP server:

```sh
python3 -m http.server 8080
```

## Copyright & Licensing

Copyright (c) 2026 buntatoes. All rights reserved.

This repository is public solely to host `buntatoes.dev`; no license is granted to copy, modify, redistribute, or reuse the site design, source code, or branding assets (see `LICENSE` and `NOTICE`). Individual open-source projects linked on the site are governed solely by the licenses and notices in their respective repositories (including Apache-2.0 for original Pisco Stack code, upstream component licenses where noted in each repository, and All Rights Reserved for each project's name, wordmark, and logo).

## Trademarks & Non-Affiliation

All third-party trademarks, product names, and logos referenced on the site — including Steam, Steam Play, Proton, ProtonDB, Windows, DirectX, Direct3D, DXGI, SAPI, Vulkan, Unity, Unreal Engine, and CRYENGINE — are the property of their respective owners. Pisco, Vodka, Bitters, and Tonic are independent open-source projects, and `buntatoes.dev` is an independent site; none are affiliated with, endorsed by, or sponsored by Valve Corporation, Microsoft Corporation, The Khronos Group Inc., Unity Technologies, Epic Games, Crytek, or any game developer or publisher.
