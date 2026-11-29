# buntatoes.dev

Source repository for **[https://buntatoes.dev](https://buntatoes.dev)** — showcasing open-source systems runtimes, graphics & speech engines, Linux gaming tools, and zero-dependency utilities by **buntatoes**.

## Featured Projects

- **[Vodka](https://github.com/buntatoes/vodka)** — Standalone Apache-2.0 Windows compatibility runtime built from scratch in Zig and inline assembly with 731 multi-arch PE modules, 116 PE64 utilities, and 21 Zig tools ([Wiki](https://github.com/buntatoes/vodka/wiki))
- **[Pisco](https://github.com/buntatoes/pisco)** — Standalone Steam Play compatibility tool powered by Vodka, zero-Python native Zig tooling, PCI sysfs GPU profiles, and royalty-free open media codecs ([Wiki](https://github.com/buntatoes/pisco/wiki))
- **[Bitters](https://github.com/buntatoes/bitters)** — Standalone Apache-2.0 Direct3D 8/9/10/11 & DXGI to Vulkan 1.4 translation layer built from scratch in Zig with `@Vector` SIMD and a DXBC→SPIR-V 1.6 shader compiler (live-verified D3D11 3D rendering under Vodka; inline D3D12 planned)
- **[Tonic](https://github.com/buntatoes/tonic)** — Standalone Apache-2.0 SAPI 5 (`sapi.dll`) speech synthesis & finite-grammar voice-command engine built from scratch in Zig for Pisco and Vodka (pure-Zig Klatt formant TTS + optional runtime host `libspeechd` bridge, MFCC/DTW ASR for SRGS/SAPI XML grammars, multi-arch Windows PE `sapi.dll` + native Linux CLI/`libtonic.so`, zero GPLv3 speech dependencies)
- **[Cinderboot](https://github.com/buntatoes/cinderboot)** — Zero-dependency bootable USB creator for Linux & Windows (pure Go stdlib) ([Wiki](https://github.com/buntatoes/cinderboot/wiki))
- **[EU5 RPC](https://github.com/buntatoes/eu5-rpc)** — 100% pure Zig Discord Rich Presence for Europa Universalis V ([Wiki](https://github.com/buntatoes/eu5-rpc/wiki))
- **[RubyLock RPC](https://github.com/buntatoes/rubylock-rpc)** — Zero-dependency pure Ruby Discord Rich Presence for Deadlock ([Wiki](https://github.com/buntatoes/rubylock-rpc/wiki))

## Local Preview

Zero build steps or external packages required — serve directly with any static HTTP server:

```sh
python3 -m http.server 8080
```

## Copyright

Copyright (c) 2026 buntatoes. All rights reserved.

This repository is public solely to host `buntatoes.dev`; no license is granted to copy, redistribute, or reuse the site design, source code, or branding assets. Individual projects linked on the site are governed by the licenses in their respective repositories.
