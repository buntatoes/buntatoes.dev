# buntatoes.dev — Pisco Compatibility Database

Source repository for **[https://buntatoes.dev](https://buntatoes.dev)** — currently serving as a temporary ProtonDB-style Windows game compatibility tracker for **[Pisco](https://github.com/buntatoes/pisco)** (powered by **Vodka**, **Bitters**, and **Tonic**) while Pisco is in active alpha development.

Built with pure static HTML5, CSS, and vanilla JavaScript (zero build steps or frontend frameworks).

## Features

- **Status-Coded Compatibility Tracker**:
  - **Playable (Green)** — Verified end-to-end gameplay, rendering, audio, and input.
  - **Launches (White)** — Boots to title screen or menus; gameplay verification or fixes still pending.
  - **In Progress (Yellow)** — Active compatibility bring-up and debugging underway.
  - **Planned (Indigo)** — Queued on the Pisco bring-up roadmap (coming soon).
- **Instant Filtering & Search**: Live search by game title, Steam AppID, engine, or Direct3D API, status filter pills with live counts, sorting, and detail report modals.
- **Data-Driven Entries**: Add or update titles directly in the `GAMES` array at the top of `app.js`.
- **Canonical Repo Links**: Direct links to [Pisco](https://github.com/buntatoes/pisco), [`docs/SUPPORTED_GAMES.md`](https://github.com/buntatoes/pisco/blob/pisco-unstable/docs/SUPPORTED_GAMES.md), and pre-filled GitHub Issue compatibility report templates.

## Local Preview

Serve directly with any static HTTP server:

```sh
python3 -m http.server 8080
```

## Copyright & Licensing

Copyright (c) 2026 buntatoes. All rights reserved.

This repository is public solely to host `buntatoes.dev`; no license is granted to copy, redistribute, or reuse the site design, source code, or branding assets. Individual open-source projects linked on the site are governed by the licenses in their respective repositories (including Apache-2.0 for the Pisco Stack repositories, with each project's name, wordmark, and logo All Rights Reserved).

## Trademarks & Non-Affiliation

All third-party trademarks, product names, and logos referenced on the site — including Steam, Steam Play, Proton, ProtonDB, Windows, DirectX, Direct3D, DXGI, SAPI, Vulkan, Unity, and Unreal Engine — are the property of their respective owners. `buntatoes.dev` and the Pisco Stack are independent open-source works and are not affiliated with, endorsed by, or sponsored by Valve Corporation, Microsoft Corporation, The Khronos Group Inc., Unity Technologies, Epic Games, or any game developer or publisher.
