# buntatoes.dev

Source repository for **[https://buntatoes.dev](https://buntatoes.dev)** — the open-source systems portfolio of **buntatoes**, built with pure static HTML5, modern CSS, and vanilla JavaScript (zero build steps or frontend frameworks).

## Highlights

- **Interactive Pisco Stack Layer Architecture**: Inspect all 7 Pisco Stack repositories (`Pisco`, `Vodka`, `Bitters`, `Potato`, `Tonic`, `Tumbler`, `Coupe`) and their 7 inlined subsystems (`Campari`, `Cask`, `Decant`, `Ouzo`, `Pumpkin`, `Soju`, `Schnapps`).
- **Modular Project Directory**: Category filters (`All`, `Pisco Stack`, `Systems & Browsers`, `Game Tooling`), combinable language filters, project detail modals, `Ctrl+K` / `/` command palette, and interactive portfolio console.
- **Adaptive Light & Dark Theme**: Respects `prefers-color-scheme` automatically with manual toggle persistence.
- **Live Public Metadata**: Hydrates release tags, star counts, push recency, and language breakdowns from a scheduled GitHub Actions `data/live.json` snapshot.

## Showcased Public Projects

### Pisco Compatibility Stack
- **[Pisco](https://github.com/buntatoes/pisco)** — Steam Play compatibility tool and native Zig launcher/toolchain; houses inlined **Campari** (OpenVR bridge), **Cask** (Zig build SDK), and **Decant** (Zig font compiler) ([Wiki](https://github.com/buntatoes/pisco/wiki))
- **[Vodka](https://github.com/buntatoes/vodka)** — Standalone Apache-2.0 Windows compatibility runtime in Zig & inline assembly; houses inlined **Ouzo** (gamepad launcher UI) and **Pumpkin** (multi-arch Unicode/ICU) ([Wiki](https://github.com/buntatoes/vodka/wiki))
- **[Bitters](https://github.com/buntatoes/bitters)** — From-scratch Apache-2.0 DXGI & Direct3D 8–12 to Vulkan 1.4 graphics layer in Zig; houses inlined **Soju** (Vulkan/SPIR-V bindings) and **Schnapps** (reserved GLSL frontend)
- **[Potato](https://github.com/buntatoes/potato)** — From-scratch Apache-2.0 Zig XR 1.1 runtime loader (`libopenxr_loader.so`) and Windows-to-Linux XR bridge (`vodkaopenxr`)
- **[Tonic](https://github.com/buntatoes/tonic)** — From-scratch Apache-2.0 SAPI 5 (`sapi.dll`) Klatt formant TTS and finite-grammar MFCC/DTW voice-command engine in pure Zig ([Wiki](https://github.com/buntatoes/tonic/wiki))
- **[Tumbler](https://github.com/buntatoes/tumbler)** — From-scratch Apache-2.0 Zig + Assembly AV1 video decoder (royalty-free AOM AV1 spec) with `libdav1d` C-ABI compatibility
- **[Coupe](https://github.com/buntatoes/coupe)** — From-scratch Apache-2.0 Zig SIMD 2D/3D/4D vector, matrix, quaternion, and geometry library with drop-in `libgraphene-1.0` C-ABI compatibility

### Systems & Browsers
- **[Anvil Browser](https://github.com/buntatoes/anvil-browser)** — Experimental desktop web browser in Rust, Go, C++20, and TypeScript powered by custom **Forge**, **Prism**, and **Cinder** engines ([Wiki](https://github.com/buntatoes/anvil-browser/wiki))
- **[Cinderboot](https://github.com/buntatoes/cinderboot)** — Zero-dependency pure-Go (`CGO_ENABLED=0`) bootable USB creator for Linux & Windows ([Wiki](https://github.com/buntatoes/cinderboot/wiki))

### Game Tooling
- **[EU5 RPC](https://github.com/buntatoes/eu5-rpc)** — 100% pure Zig read-only Discord Rich Presence daemon for Europa Universalis V ([Wiki](https://github.com/buntatoes/eu5-rpc/wiki))
- **[EU4 RPC](https://github.com/buntatoes/eu4-rpc)** — 100% pure Zig read-only Discord Rich Presence daemon for Europa Universalis IV
- **[RubyLock RPC](https://github.com/buntatoes/rubylock-rpc)** — Zero-gem pure Ruby 3.2+ read-only Discord Rich Presence client for Deadlock ([Wiki](https://github.com/buntatoes/rubylock-rpc/wiki))

## Local Preview

Serve directly with any static HTTP server:

```sh
python3 -m http.server 8080
```

## Copyright & Licensing

Copyright (c) 2026 buntatoes. All rights reserved.

This repository is public solely to host `buntatoes.dev`; no license is granted to copy, redistribute, or reuse the site design, source code, or branding assets. Individual open-source projects linked on the site are governed by the licenses in their respective repositories (including Apache-2.0 for the Pisco Stack repositories, with each project's name, wordmark, and logo All Rights Reserved).

## Trademarks & Non-Affiliation

All third-party trademarks, product names, and logos referenced across the portfolio — including Steam, Steam Play, Proton, Windows, DirectX, Direct3D, DXGI, SAPI, Vulkan, SPIR-V, OpenXR, AV1, `dav1d`, GStreamer, Discord, Europa Universalis, and Deadlock — are the property of their respective owners. `buntatoes.dev` and the projects showcased here are independent open-source works and are not affiliated with, endorsed by, or sponsored by Valve Corporation, Microsoft Corporation, The Khronos Group Inc., the Alliance for Open Media, VideoLAN, Paradox Interactive, or Discord Inc.
