window.BUNTATOES_DATA = {
  profile: {
    handle: "buntatoes",
    displayName: "Buntos",
    domain: "buntatoes.dev",
    githubUrl: "https://github.com/buntatoes",
    hLangSite: "https://h-lang.dev",
    tagline: "Hybrid compiled language, graphics libraries, and clean-room Windows compatibility tooling."
  },

  categories: [
    { id: "all", label: "ALL" },
    { id: "h-core", label: "H ECOSYSTEM" },
    { id: "graphics-apps", label: "GRAPHICS & APPS" },
    { id: "pisco-stack", label: "PISCO STACK" },
    { id: "tools-rpc", label: "TOOLS & RPC" },
    { id: "forks", label: "FORKS" }
  ],

  accents: {
    "h-lang": ["#ff2e54", "#c81038"],
    "vodka": ["#38bdf8", "#0284c7"],
    "pisco": ["#f59e0b", "#b45309"],
    "bitters": ["#fb7185", "#be123c"],
    "tonic": ["#2dd4bf", "#0f766e"],
    "coupe": ["#34d399", "#047857"],
    "tumbler": ["#818cf8", "#4338ca"],
    "potato": ["#facc15", "#a16207"],
    "hltensor": ["#c084fc", "#7e22ce"],
    "hlev": ["#fb923c", "#c2410c"],
    "hl-zip": ["#22d3ee", "#0e7490"],
    "hl-zbench": ["#60a5fa", "#1d4ed8"],
    "hlwin": ["#38bdf8", "#0369a1"],
    "hlgraphics": ["#a78bfa", "#6d28d9"],
    "hlgui": ["#f472b6", "#be185d"],
    "hlshaders": ["#4ade80", "#15803d"],
    "YTHC": ["#ff3b5c", "#c81e3d"],
    "cinderboot": ["#ff6b35", "#c2410c"],
    "hbench": ["#eab308", "#a16207"],
    "eu5-rpc": ["#f43f5e", "#be123c"],
    "eu4-rpc": ["#60a5fa", "#1d4ed8"],
    "homebrew-tap": ["#fbbf24", "#b45309"],
    "libuv": ["#22c55e", "#15803d"],
    "jq": ["#38bdf8", "#0369a1"],
    "winget-pkgs": ["#60a5fa", "#1d4ed8"],
    "goalert": ["#a78bfa", "#6d28d9"],
    "_playable": ["#10b981", "#047857"],
    "_progress": ["#f59e0b", "#b45309"],
    "_ui": ["#38bdf8", "#0284c7"],
    "_default": ["#ff2e54", "#c81038"]
  },

  projects: [
    {
      name: "h-lang",
      category: "h-core",
      language: "H",
      stack: ["H", "LLVM-C", "C11"],
      license: "Apache-2.0",
      release: "v0.3.3",
      homepage: "https://h-lang.dev",
      url: "https://github.com/buntatoes/h-lang",
      pushedAt: "2026-12-09T02:05:24Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Compiler & Language",
      summary: "Hybrid compiled language with Ruby-inspired syntax, compile-time nil safety, an H-written mark-and-sweep GC, and zero-GC modes.",
      architecture: [
        "Self-hosted compiler (hlc), stdlib, formatter (hlfmt), package manager (hlpkg), and LSP (hl-lsp) written in H and bootstrapped via C11 snapshots.",
        "Compiles ahead of time through LLVM-C (-O0..-O3) plus an optional C11 bootstrap subset backend (--backend c).",
        "Supports per-function @[nogc] checking, collector-free --no-gc builds, --freestanding output, C/C++/V interop, and Linux/Windows cross-compilation."
      ],
      related: ["hlev", "hl-zip", "hltensor", "hbench", "homebrew-tap"],
      snippetPath: "compiler/lexer.hln",
      snippet: `@[nogc]
def is_upper(c: U8) -> Bool
  c >= 'A' and c <= 'Z'
end

@[nogc]
def is_digit(c: U8) -> Bool
  c >= '0' and c <= '9'
end

@[nogc]
def is_hex(c: U8) -> Bool
  is_digit(c) or (c >= 'a' and c <= 'f') or (c >= 'A' and c <= 'F')
end`
    },
    {
      name: "vodka",
      category: "pisco-stack",
      language: "H / Zig",
      stack: ["H", "Zig", "Asm"],
      license: "BSD-3-Clause",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/vodka",
      pushedAt: "2026-12-09T17:28:16Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Windows Compatibility Runtime",
      summary: "Standalone Windows compatibility runtime built from scratch for Linux and Pisco with PE64/WoW64 loading and Vulkan WSI.",
      architecture: [
        "Includes freestanding ELF preloaders, the vodkaserver NT daemon, prefix bootstrapper, PE64 and hardware CS=0x23 PE32 (WoW64) loader, and SEH/VEH recovery.",
        "Provides X11/XWayland and opt-in native Wayland backends, Vulkan 1.4 WSI vendor quirks, PipeWire/ALSA WASAPI audio, evdev rumble, and WinSock2.",
        "Organizes Windows DLL thunks strictly by DLL boundary with 3-tier Core -> Engine -> Game compatibility routing."
      ],
      related: ["pisco", "bitters", "tonic", "coupe", "potato"],
      snippetPath: "vodka/src/vk_vendor_quirks.hln",
      snippet: `# Host Vulkan ICD detection and Wayland WSI quirk selection
const pci_vendor_amd: U32 = 0x1002
const pci_vendor_nvidia: U32 = 0x10DE
const pci_vendor_intel: U32 = 0x8086

const vk_driver_amd_proprietary: U32 = 1
const vk_driver_amd_open_source: U32 = 2
const vk_driver_mesa_radv: U32 = 3
const vk_driver_nvidia_proprietary: U32 = 4
const vk_driver_intel_open_source_mesa: U32 = 6`
    },
    {
      name: "pisco",
      category: "pisco-stack",
      language: "H / Zig",
      stack: ["H", "Zig", "Asm"],
      license: "BSD-3-Clause",
      release: "",
      homepage: "https://buntatoes.dev/#pisco-games",
      url: "https://github.com/buntatoes/pisco",
      pushedAt: "2026-12-09T17:19:02Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Steam Play Compatibility Tool",
      summary: "Early-alpha Linux / Steam Play compatibility tool combining Vodka, Bitters, Tonic, Coupe, Potato, and Tumbler.",
      architecture: [
        "Ships a native H launcher (pisco), cross-repo regression gate (pisco-regress), prefix cleanup CLI, and container/prefix setup tooling.",
        "Enforces 3-tier compatibility routing (Game -> Engine -> Core) across Pisco, Vodka, Bitters, and Tonic.",
        "Targets Linux x86_64 (glibc 2.31 / x86_64_v2) with AMD RADV as primary test target and experimental NVIDIA/Intel paths."
      ],
      related: ["vodka", "bitters", "tonic", "coupe", "potato", "tumbler"],
      snippetPath: "zig/src/steampipe_fixups.zig",
      snippet: `const std = @import("std");
const common = @import("common");
const steampipe = common.steampipe;

pub fn usageLine(prog: []const u8) void {
    _ = prog;
    // Processes SteamPipe manifests for prefix restore and verification
    _ = steampipe.DEFAULT_MANIFEST_NAME;
}`
    },
    {
      name: "bitters",
      category: "pisco-stack",
      language: "Zig / H",
      stack: ["Zig", "H", "Vulkan 1.4"],
      license: "BSD-3-Clause",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/bitters",
      pushedAt: "2026-12-08T14:43:27Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Direct3D to Vulkan Layer",
      summary: "Clean-room DXGI and Direct3D 8/9/10/11/12 to Vulkan 1.3/1.4 translation layer with built-in shader compilers.",
      architecture: [
        "Cross-compiles dxgi.dll, d3d12.dll, d3d12core.dll, d3d11.dll, d3d10core.dll, d3d9.dll, and d3d8.dll for x86_64, i386, and aarch64 Windows targets.",
        "Translates DXIL (SM 6.x), DXBC (SM 4.0-5.1), and DXSO (SM 1.1-3.0) directly to SPIR-V 1.6 without external LLVM or shader-compiler runtime dependencies.",
        "Uses dynamic rendering, synchronization2 barriers, timeline semaphores, persistent VkPipelineCache, ReBAR sub-allocation, and GameHooks overrides."
      ],
      related: ["pisco", "vodka", "hlshaders"],
      snippetPath: "src/d3d10/d3d10_core.hln",
      snippet: `@[repr(C)]
struct D3d10BlendScalarDesc
  alpha_to_coverage: I32
  src_blend: U32
  dest_blend: U32
  blend_op: U32
  src_blend_alpha: U32
  dest_blend_alpha: U32
  blend_op_alpha: U32
end`
    },
    {
      name: "tonic",
      category: "pisco-stack",
      language: "H",
      stack: ["H", "SAPI 5", "Audio"],
      license: "BSD-3-Clause",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/tonic",
      pushedAt: "2026-12-08T09:41:27Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Speech Synthesis & ASR",
      summary: "Speech synthesis (TTS), finite-grammar MFCC/DTW recognition (ASR), and Windows SAPI 5 (sapi.dll) written in --no-gc H.",
      architecture: [
        "Implements English G2P, 22050 Hz Klatt 3-formant synthesis, SSML prosody tags, and RIFF WAV output.",
        "Runs a 512-point Radix-2 FFT, 26-band Mel / 13-dim MFCC front-end, SRGS XML grammar parser, and banded DTW matcher.",
        "Builds multi-arch PE sapi.dll (x86_64, i386, aarch64) and libtonic.so with optional libspeechd host bridge."
      ],
      related: ["pisco", "vodka"],
      snippetPath: "src/tonic/root.hln",
      snippet: `const tonic_version_str: String = "0.1.0-dev"

@[nogc]
@[visibility("default")]
@[export("tonic_version")]
def tonic_version() -> Ptr[U8]
  tonic_version_str.cstr
end`
    },
    {
      name: "coupe",
      category: "pisco-stack",
      language: "H",
      stack: ["H", "SIMD", "C ABI"],
      license: "BSD-3-Clause",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/coupe",
      pushedAt: "2026-12-08T09:41:25Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Geometry & Math Library",
      summary: "2D/3D/4D vector, matrix, quaternion, and geometry math library in --no-gc H with drop-in libgraphene-1.0 C ABI exports.",
      architecture: [
        "Exports graphene_* C ABI symbols and pkg-config metadata for gst-plugins-base across x86_64, i386, and aarch64.",
        "Compiled with hidden ELF visibility, linking only libc and libm with zero GC runtime dependency."
      ],
      related: ["pisco", "tumbler", "hlgraphics"],
      snippetPath: "src/vec.hln",
      snippet: `@[repr(C)]
@[align(16)]
struct Vec2
  value: StaticArray[F32, 4]

  @[nogc]
  def get_x() -> F32
    @value[0]
  end
end`
    },
    {
      name: "tumbler",
      category: "pisco-stack",
      language: "Zig / Asm",
      stack: ["Zig", "Asm", "AV1"],
      license: "BSD-3-Clause",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/tumbler",
      pushedAt: "2026-12-08T14:43:21Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "AV1 Video Decoder",
      summary: "From-scratch Zig and Assembly AV1 video decoder with drop-in libdav1d v7 C ABI compatibility for Pisco.",
      architecture: [
        "Implements OBU/LEB128 framing, sequence and frame header parsing, and a 15-bit CDF Daala range decoder.",
        "Includes SIMD inverse transforms (IDCT, IADST, FLIPADST, IDENTITY) targeting portable Linux x86_64.",
        "Covers the royalty-free AV1 specification under the AOM Patent License 1.0 so gst-plugins-rs links without modification."
      ],
      related: ["pisco", "coupe"],
      snippetPath: "src/obu.zig",
      snippet: `pub const ObuType = enum(u4) {
    sequence_header = 1,
    temporal_delimiter = 2,
    frame_header = 3,
    tile_group = 4,
    metadata = 5,
    frame = 6,
    padding = 15,
    _,
};`
    },
    {
      name: "potato",
      category: "pisco-stack",
      language: "Zig / Asm",
      stack: ["Zig", "Asm", "OpenXR"],
      license: "BSD-3-Clause",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/potato",
      pushedAt: "2026-12-08T14:43:20Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "OpenXR 1.1 Loader & Bridge",
      summary: "From-scratch OpenXR 1.1 runtime loader and Windows-to-Linux XR bridge (vodkaopenxr) for Pisco, Vodka, and Bitters.",
      architecture: [
        "Discovers active_runtime.json manifests, loads the active Linux XR runtime, and negotiates xrNegotiateLoaderRuntimeInterface.",
        "Bridges Win64/Win32 XR calls including XR_KHR_D3D11_enable, XR_KHR_D3D12_enable, XR_KHR_vulkan_enable*, and QPC time conversion."
      ],
      related: ["pisco", "vodka", "bitters"],
      snippetPath: "src/loader.zig",
      snippet: `pub const RuntimeManifest = struct {
    file_format_version: []u8,
    library_path: []u8,

    pub fn deinit(self: *RuntimeManifest, allocator: std.mem.Allocator) void {
        allocator.free(self.file_format_version);
        allocator.free(self.library_path);
        self.* = undefined;
    }
};`
    },
    {
      name: "hltensor",
      category: "h-core",
      language: "H",
      stack: ["H", "SIMD", "Quant"],
      license: "MIT",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hltensor",
      pushedAt: "2026-12-09T02:23:47Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Tensor Compression & Quant",
      summary: "Tensor byte-plane compression, block quantization (Q8_0/Q4_0/Q8_K/Q4_K), packed GEMV/GEMM kernels, and streaming .safetensors I/O in H.",
      architecture: [
        "Implements BF16/FP16/FP32 byte-plane splitting and HLT1 lossless BF16 packing with sparse zero-block bitmaps.",
        "Provides QuantPool multi-threaded quantization, 4-row tiled GEMV, 4-token tiled GEMM, and RMSE/cosine error tracking.",
        "Supports streaming inspection, CRC32-verified HLTS archiving, and bounded-memory safetensors evaluation."
      ],
      related: ["h-lang", "hl-zip", "hl-zbench"],
      snippetPath: "src/quant.hln",
      snippet: `const quant_block_size: Usize = 32
const q8_block_bytes: Usize = 36
const q4_block_bytes: Usize = 20
const super_block_size: Usize = 256
const q8k_block_bytes: Usize = 292
const q4k_block_bytes: Usize = 144`
    },
    {
      name: "hlev",
      category: "h-core",
      language: "H",
      stack: ["H", "epoll", "IOCP"],
      license: "BSD-3-Clause-Open-MPI",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hlev",
      pushedAt: "2026-12-09T01:56:46Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Async Event Loop",
      summary: "Cross-platform @[nogc] event loop and async I/O library for H with standalone C11 ABI exports.",
      architecture: [
        "Uses epoll + eventfd + CLOCK_MONOTONIC on Linux and IOCP + WSAPoll + QueryPerformanceCounter on Windows.",
        "Exposes idiomatic H wrappers (EventLoop, Timer, AsyncHandle, PollHandle, TcpListener, TcpStream, UdpSocket) alongside @[export(\"hlev_*\")] C ABI entry points."
      ],
      related: ["h-lang", "libuv"],
      snippetPath: "src/core.hln",
      snippet: `@[nogc]
def hdr_init(hdr: Ptr[HlevHandleHdr], lp: Ptr[HlevLoop], kind: I32, owned: Bool) -> Void
  hdr.kind = kind
  flags: U32 = 0
  if owned
    flags = types.hlev_flag_owned
  end
  hdr.flags = flags
  hdr.loop_ptr = lp
end`
    },
    {
      name: "hl-zip",
      category: "h-core",
      language: "H",
      stack: ["H", "LZ77", "tANS"],
      license: "MIT",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hl-zip",
      pushedAt: "2026-12-08T09:35:04Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Parallel Compression",
      summary: "Lossless parallel compression library and hlz CLI in H using reversible filters, multi-level LZ77, and 4-way interleaved tANS.",
      architecture: [
        "Splits inputs into independent worker blocks (1 MiB at -1..-6, 2 MiB at -7..-9) with per-block CRC-32 checks inside an HLZ1 container.",
        "Applies automatic or manual x86 E8/E9 BCJ, byte-wise delta1, and 4-byte stride delta4 pre-filters before LZ77 + 11-bit tANS coding."
      ],
      related: ["h-lang", "hl-zbench", "hltensor"],
      snippetPath: "src/codec.hln",
      snippet: `# Parallel block-framed .hlz container (HLZ1)
#   [0..3]   : "HLZ1"
#   [4]      : version = 1
#   [5]      : flags (bit 0 = per-block CRC32)
#   [8..11]  : block_size (U32 LE)
#   [12..15] : num_blocks (U32 LE)
#   [16..23] : orig_total_size (U64 LE)`
    },
    {
      name: "hl-zbench",
      category: "h-core",
      language: "H",
      stack: ["H", "Benchmarks"],
      license: "CMU",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hl-zbench",
      pushedAt: "2026-12-08T18:32:30Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Compression & Tensor Bench",
      summary: "Benchmark library and CLI in H for hl-zip and hltensor with round-trip verification and external CLI comparisons.",
      architecture: [
        "Generates deterministic text, ELF, telemetry, and BF16/FP16/FP32 tensor corpora with memcmp round-trip checks.",
        "Measures L3-cached and cold-DRAM quantization/matmul sweeps, thread scaling, .safetensors checks, and --vs runs against zstd, lz4, gzip, bzip2, and xz."
      ],
      related: ["hl-zip", "hltensor", "h-lang"],
      snippetPath: "src/tensor_bench.hln",
      snippet: `struct TensorCompStats
  raw_len: Usize
  comp_len: Usize
  comp_ns: I64
  dec_ns: I64
  comp_iters: I32
  dec_iters: I32
end`
    },
    {
      name: "hlwin",
      category: "graphics-apps",
      language: "H",
      stack: ["H", "Wayland", "X11"],
      license: "MIT",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hlwin",
      pushedAt: "2026-12-08T06:05:24Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Windowing & Input",
      summary: "Lightweight Linux windowing library in H speaking native binary Wayland over AF_UNIX alongside dynamic X11/XWayland.",
      architecture: [
        "Implements a @[nogc] Wayland wire client with double-buffered memfd wl_shm swapchains, xdg-shell, cursor shapes, fractional scale, and syncobj detection.",
        "Falls back automatically to dynamic libX11.so.6 X11/XWayland under a unified Window interface."
      ],
      related: ["hlgraphics", "hlgui", "YTHC"],
      snippetPath: "src/wayland.hln",
      snippet: `const af_unix: I32 = 1
const sock_stream: I32 = 1
const sock_cloexec: I32 = 0x80000
const sol_socket: I32 = 1
const scm_rights: I32 = 1
const msg_nosignal: I32 = 0x4000`
    },
    {
      name: "hlgraphics",
      category: "graphics-apps",
      language: "H",
      stack: ["H", "2D SDF", "Vulkan"],
      license: "MIT",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hlgraphics",
      pushedAt: "2026-12-08T06:05:31Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "2D Canvas & GPU Probe",
      summary: "ARGB8888 @[nogc] 2D SDF canvas, FreeType typography, and Vulkan hardware/WSI capability library written in H.",
      architecture: [
        "Renders clip-stacked gradients, SDF rounded rectangles, multi-layer shadows, and headless PPM exports without GC allocations.",
        "Rasterizes glyphs dynamically via libfreetype.so.6 with an embedded 8x8 fallback font and probes libvulkan.so.1 vendor quirks."
      ],
      related: ["hlwin", "hlgui", "hlshaders"],
      snippetPath: "src/canvas.hln",
      snippet: `const max_clip_depth: Usize = 16

struct Rect
  x: I32
  y: I32
  w: I32
  h: I32
end`
    },
    {
      name: "hlgui",
      category: "graphics-apps",
      language: "H",
      stack: ["H", "GUI", "Wayland"],
      license: "MIT",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hlgui",
      pushedAt: "2026-12-08T06:10:31Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Immediate-Mode GUI",
      summary: "Immediate-mode GUI prototype written from scratch in H on top of hlwin and hlgraphics.",
      architecture: [
        "Combines a low-level @[nogc] Wayland + wl_shm SDF framebuffer pipeline with an ergonomic high-level H widget layer.",
        "Supports vstack/hstack layout frames, labels, buttons, checkboxes, sliders, progress bars, and text inputs."
      ],
      related: ["hlwin", "hlgraphics", "h-lang"],
      snippetPath: "src/ui.hln",
      snippet: `@[repr(U32)]
enum LayoutDir
  vertical = 0
  horizontal = 1
end

class LayoutFrame
  bounds: Rect
  cursor_x: I32
  cursor_y: I32
  gap: I32
end`
    },
    {
      name: "hlshaders",
      category: "graphics-apps",
      language: "H",
      stack: ["H", "SPIR-V", "Physics"],
      license: "BSL-1.0",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hlshaders",
      pushedAt: "2026-12-08T14:40:13Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "SPIR-V Shaders & Physics",
      summary: "Validated SPIR-V 1.0 shader packs, PBR material presets, Gerstner ocean geometry, and @[nogc] Verlet cloth physics in H.",
      architecture: [
        "Ships spirv-val-verified shaders for Cook-Torrance GGX PBR + IBL, raymarched SDF metaballs, and 4-octave Gerstner ocean waves.",
        "Generates 48x48 3D ocean vertex grids and simulates 3D Verlet spring-mass cloth in @[nogc] H."
      ],
      related: ["hlgraphics", "bitters", "h-lang"],
      snippetPath: "src/ocean.hln",
      snippet: `@[nogc]
def ocean_put_v(buf: Ptr[F32], idx: U32, x: F32, y: F32, z: F32, r: F32, g: F32, b: F32) -> Void
  o = (idx.to_usize) * 9
  buf[o] = x
  buf[o + 1] = y
  buf[o + 2] = z
  buf[o + 3] = 0.0.to_f32
  buf[o + 4] = 1.0.to_f32
  buf[o + 5] = 0.0.to_f32
end`
    },
    {
      name: "YTHC",
      category: "graphics-apps",
      language: "H",
      stack: ["H", "Wayland", "mpv"],
      license: "BSL-1.0",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/YTHC",
      pushedAt: "2026-12-08T15:34:04Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Desktop Music Client",
      summary: "Native desktop YouTube Music client written in H with a zero-GTK Wayland/X11 UI, mpv JSON IPC playback, and audio visualizer.",
      architecture: [
        "Integrates mpv over JSON IPC, yt-dlp stream resolution, D-Bus MPRIS2 media keys, and PipeWire/PulseAudio monitor capture.",
        "Decodes JPEG/PNG/WebP artwork, renders FreeType text (with 8x8 fallback), and supports OAuth2 device-code sign-in."
      ],
      related: ["hlwin", "hlgraphics", "h-lang"],
      snippetPath: "src/main.hln",
      snippet: `def main() -> I32
  args = env.args()
  if args.len == 2 and (args[1] == "--version" or args[1] == "-V")
    puts("#{platform.binary_name} #{platform.app_version}")
    return 0
  end
  backend = DisplayBackend.auto`
    },
    {
      name: "cinderboot",
      category: "graphics-apps",
      language: "H",
      stack: ["H", "FAT32/UDF", "USB"],
      license: "OSL-2.1",
      release: "v0.1.1",
      homepage: "",
      url: "https://github.com/buntatoes/cinderboot",
      pushedAt: "2026-12-08T14:11:46Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Bootable USB Creator",
      summary: "Cross-platform bootable USB creator for Linux and Windows written in H with GPT, FAT32, UDF 1.02, and WIM splitting.",
      architecture: [
        "Implements GPT partitioning, FAT32 formatting, ISO9660/Rock Ridge/Joliet and UDF 1.02 reading, DEFLATE/gzip/bzip2/ZIP, and >4 GiB install.wim .swm splitting in H.",
        "Supports multi-distro Linux UEFI GRUB2 multiboot, Windows 10/11 autounattend.xml options, removable-drive safety checks, and SHA-256 read-back verification."
      ],
      related: ["h-lang"],
      snippetPath: "src/main.hln",
      snippet: `import "src/device/device" as device
import "src/image/detect" as detect
import "src/unattend/unattend" as unattend
import "src/flash/job" as job
import "src/flash/execute" as flash_exec
import "src/elevate/elevate" as elevate`
    },
    {
      name: "hbench",
      category: "h-core",
      language: "Multi-Lang",
      stack: ["H", "C", "Rust", "C3", "D", "V", "Go", "C#"],
      license: "CMU",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/hbench",
      pushedAt: "2026-12-08T18:32:27Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Cross-Language Benchmark Suite",
      summary: "15 single-threaded microbenchmarks comparing H against C, C3, Rust, D, V, Go, and C# on identical algorithms and outputs.",
      architecture: [
        "Covers bit-packed sieve, N-body, dense matmul, Mandelbrot, quicksort, SHA-256, hashmap, binary trees, JSON parse, Dijkstra, FFT, raytrace, LZ77, BLAKE3, and Thompson NFA.",
        "Validates exact RESULT= checksum parity across all eight languages before recording timings."
      ],
      related: ["h-lang", "hl-zbench"],
      snippetPath: "benchmarks/01_sieve/bench.hln",
      snippet: `@[nogc]
def run_sieve(limit: Usize) -> SieveResult
  max_k = (limit - 1) >> 1
  nbytes = (max_k >> 3) + 1
  sl = Heap.alloc_slice[U8](nbytes)
  defer Heap.free_slice(sl)
  bits = sl.ptr`
    },
    {
      name: "eu5-rpc",
      category: "tools-rpc",
      language: "Zig",
      stack: ["Zig", "Discord IPC"],
      license: "ZPL-2.1",
      release: "v4.1.0",
      homepage: "",
      url: "https://github.com/buntatoes/eu5-rpc",
      pushedAt: "2026-12-08T14:11:50Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Discord Rich Presence",
      summary: "Native Discord Rich Presence tool for Europa Universalis V on Windows and Linux (native & compatibility layers).",
      architecture: [
        "Tracks country, current year, historical Age, Singleplayer/Multiplayer/Observer mode, game version, live wars/disasters, and mid-game nation swaps.",
        "Ships standalone Linux binaries and a native Windows .exe installer."
      ],
      related: ["eu4-rpc"],
      snippetPath: "src/game_state.zig",
      snippet: `pub const GamePhase = enum {
    not_running,
    loading,
    main_menu,
    lobby,
    in_game,
};`
    },
    {
      name: "eu4-rpc",
      category: "tools-rpc",
      language: "Zig",
      stack: ["Zig", "Discord IPC"],
      license: "ZPL-2.1",
      release: "v0.1.2",
      homepage: "",
      url: "https://github.com/buntatoes/eu4-rpc",
      pushedAt: "2026-12-08T14:11:48Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Discord Rich Presence",
      summary: "Pure Zig Discord Rich Presence daemon for Europa Universalis IV on Windows (.exe installer) and Linux.",
      architecture: [
        "Reads live campaign state to publish country, ruler title, historical Age, year, active wars, formables, and custom nations to Discord IPC."
      ],
      related: ["eu5-rpc"],
      snippetPath: "src/game_state.zig",
      snippet: `pub fn historicalAgeForYear(year: u32) ?[]const u8 {
    if (year < 1444) return null;
    if (year < 1510) return "Age of Discovery";
    if (year < 1610) return "Age of Reformation";
    if (year < 1710) return "Age of Absolutism";
    return "Age of Revolutions";
}`
    },
    {
      name: "homebrew-tap",
      category: "tools-rpc",
      language: "Ruby",
      stack: ["Homebrew", "Formula"],
      license: "Apache-2.0",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/homebrew-tap",
      pushedAt: "2026-12-07T02:50:18Z",
      fork: false,
      stars: 0,
      forksCount: 0,
      role: "Linux Homebrew Tap",
      summary: "Homebrew tap distributing H (h-lang) and companion tools on Linux via brew tap buntatoes/tap.",
      architecture: [
        "Builds H from release source tarballs or --HEAD using LLVM and GCC toolchains and installs hlc plus companion binaries."
      ],
      related: ["h-lang"],
      snippetPath: "Formula/h-lang.rb",
      snippet: `class HLang < Formula
  desc "H programming language compiler, runtime, and toolchain"
  homepage "https://github.com/buntatoes/h-lang"
  license "Apache-2.0"

  def install
    system "./scripts/bootstrap.sh"
    system "./scripts/install.sh", "--prefix=#{prefix}", "--no-build"
  end
end`
    },
    {
      name: "libuv",
      category: "forks",
      language: "C",
      stack: ["C", "Fork"],
      license: "MIT",
      release: "",
      homepage: "https://libuv.org/",
      url: "https://github.com/buntatoes/libuv",
      pushedAt: "2026-12-09T01:25:51Z",
      fork: true,
      stars: 0,
      forksCount: 0,
      role: "Upstream Fork",
      summary: "Fork of libuv (cross-platform asynchronous I/O) used for reference alongside hlev.",
      architecture: [
        "Upstream C event loop library mirrored on GitHub."
      ],
      related: ["hlev"],
      snippetPath: "upstream",
      snippet: `/* Forked reference repository: https://github.com/buntatoes/libuv */`
    },
    {
      name: "jq",
      category: "forks",
      language: "C",
      stack: ["C", "Fork"],
      license: "MIT",
      release: "",
      homepage: "https://jqlang.org",
      url: "https://github.com/buntatoes/jq",
      pushedAt: "2026-12-09T01:09:01Z",
      fork: true,
      stars: 0,
      forksCount: 0,
      role: "Upstream Fork",
      summary: "Fork of jq, the command-line JSON processor.",
      architecture: [
        "Upstream C CLI utility fork."
      ],
      related: [],
      snippetPath: "upstream",
      snippet: `/* Forked reference repository: https://github.com/buntatoes/jq */`
    },
    {
      name: "winget-pkgs",
      category: "forks",
      language: "Manifests",
      stack: ["YAML", "Fork"],
      license: "MIT",
      release: "",
      homepage: "",
      url: "https://github.com/buntatoes/winget-pkgs",
      pushedAt: "2026-12-08T15:42:17Z",
      fork: true,
      stars: 0,
      forksCount: 0,
      role: "Upstream Fork",
      summary: "Fork of Microsoft's Windows Package Manager community manifest repository.",
      architecture: [
        "Package manifest staging fork for Windows package submissions."
      ],
      related: ["cinderboot", "eu5-rpc", "eu4-rpc"],
      snippetPath: "manifests",
      snippet: `# Forked manifest repository: https://github.com/buntatoes/winget-pkgs`
    },
    {
      name: "goalert",
      category: "forks",
      language: "Go",
      stack: ["Go", "Fork"],
      license: "Apache-2.0",
      release: "",
      homepage: "https://goalert.me",
      url: "https://github.com/buntatoes/goalert",
      pushedAt: "2026-11-27T07:51:05Z",
      fork: true,
      stars: 0,
      forksCount: 0,
      role: "Upstream Fork",
      summary: "Fork of GoAlert, open-source on-call scheduling and alert escalation tooling.",
      architecture: [
        "Upstream Go project fork."
      ],
      related: [],
      snippetPath: "upstream",
      snippet: `// Forked repository: https://github.com/buntatoes/goalert`
    }
  ],

  piscoGames: [
    {
      title: "9 Kings",
      appid: "2784470",
      engine: "Unity (D3D11)",
      api: "D3D11",
      status: "Playable",
      notes: "Verified gameplay, input, audio, performance, and clean exit."
    },
    {
      title: "Balatro",
      appid: "2379780",
      engine: "LOVE2D (OpenGL)",
      api: "OpenGL",
      status: "Playable",
      notes: "Verified WGL->GLX rendering, LuaJIT low-2GB allocator, WASAPI audio, Steam Cloud, clean exit."
    },
    {
      title: "Deep Rock Galactic",
      appid: "548430",
      engine: "UE4 (D3D11)",
      api: "D3D11",
      status: "In Progress",
      notes: "Space Rig & UI render on Bitters Vulkan with working mouse input; texture/gameplay/audio polish in progress."
    },
    {
      title: "Phasmophobia",
      appid: "739630",
      engine: "Unity 6 (D3D11)",
      api: "D3D11",
      status: "In Progress",
      notes: "Boots to Main Menu via Bitters; WASAPI capture, WinMM, Winsock2, and SAPI 5 voice bring-up in progress."
    },
    {
      title: "DARK SOULS III",
      appid: "374320",
      engine: "FromSoftware (D3D11)",
      api: "D3D11",
      status: "In Progress",
      notes: "Early bring-up profile registered across all 4 compatibility repos."
    },
    {
      title: "Kletka",
      appid: "1699480",
      engine: "UE5 (D3D11/12)",
      api: "D3D12",
      status: "In Progress",
      notes: "Active bring-up."
    },
    {
      title: "Hunt: Showdown",
      appid: "594650",
      engine: "CryEngine (D3D12)",
      api: "D3D12",
      status: "In Progress",
      notes: "Active bring-up (online anti-cheat unsupported)."
    },
    {
      title: "Lethal Company",
      appid: "1966720",
      engine: "Unity (D3D11)",
      api: "D3D11",
      status: "In Progress",
      notes: "Active bring-up."
    }
  ],

  piscoRoadmap: [
    { title: "Silent Hill 2", appid: "2124490" },
    { title: "Silent Hill: Townfall", appid: "1636440" },
    { title: "Sons of the Forest", appid: "1326470" },
    { title: "Europa Universalis V", appid: "3450310" },
    { title: "Victoria 3", appid: "529340" },
    { title: "The Outlast Trials", appid: "1304930" },
    { title: "Stardew Valley", appid: "413150" },
    { title: "How to Fish", appid: "4001890" },
    { title: "Sekiro", appid: "814380" },
    { title: "Elden Ring", appid: "1245620" }
  ],

  cascadeTokens: [
    "@[nogc]", "def main() -> I32", "import \"std/net\"", "struct Vec2",
    "match result", "when .ok(v)", "defer Heap.free", "Ptr[U8]", "Slice[F32]",
    "HLZ1", "Q4_K", "SPIR-V 1.6", "Vulkan 1.4", "wl_shm", "xdg_wm_base",
    "DXGI", "d3d11.dll", "sapi.dll", "libdav1d", "libgraphene-1.0", "OpenXR 1.1",
    "CS=0x23", "0x1002", "0x10DE", "0x8086", "epoll", "IOCP", "tANS",
    "OBU", "UDF 1.02", "hlc -O3", "hlpkg", "pisco-regress", "CorePolicy",
    "GameHooks", "BF16", "Q8_K", "0xdeadbeef", "bitcast", "comptime",
    "@[repr(C)]", "@[align(16)]", "end", "pub fn", "pub const", "std.mem"
  ]
};
