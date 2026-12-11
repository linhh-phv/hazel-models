# hazel-models

Data files that the Hazel iPhone app downloads on first use of a tool, and the **central license registry** for all of
them. Photos never leave the device — the app only downloads these files, checks their size and SHA-256, and runs them
on-device.

- **Files** are attached to the [`models` release](https://github.com/linhh-phv/hazel-models/releases/tag/models), named
  `<id>-<version>.aar` (Apple Archive of a compiled Core ML model). A published file is never replaced or deleted —
  older app versions keep downloading it; a new model gets a new version.
- **Licenses**: [NOTICE.md](NOTICE.md) has one section per file — source, version, SHA-256, code / weights / training
  data licenses, whether commercial use is allowed, what Hazel changed, required attribution. Full texts in
  [`licenses/`](licenses/). Packages published from 2026-12-08 on also carry `LICENSE.txt` inside the archive.
- **Registry**: [`models.json`](models.json) is the machine-readable source of truth; `NOTICE.md` is generated from it
  (`node tools/notice.mjs`, `--check` to verify). The Hazel app keeps an identical copy and its tests fail when a
  downloadable file is missing here or uses a license that is not accepted (GPL / AGPL / research-only on code or weights;
  non-commercial terms only for free features).

| File | Model | Bytes | SHA-256 |
| --- | --- | --- | --- |
| `deblur-1.aar` | NAFNet-REDS-width64, converted to Core ML (`HazelDeblur.mlmodelc`) | 64046429 | `c543bbc151d3a50d831a1046b152f058ab5ae0c81c735e3320b8c1b293af8d74` |
| `inpaint-1.aar` | LaMa big-lama (object removal / inpainting), converted to Core ML (`HazelInpaint.mlmodelc`, 512×512 fp16) | 96503275 | `4390e6858a664fb1bb48a503f4ba9bc62f316bac3e580795b4f4f5bf9739acc5` |
| `faceRestore-1.aar` | GFPGAN v1.4 (face restoration), converted to Core ML (`HazelFaceRestore.mlmodelc`, 512×512, fp16 with int8 weights) | 79112525 | `161d2776176a506d6c369f5704b0338de802f8281ebb2f0b1034f3bc851ead75` |
| `matting-1.aar` | ViTMatte-S Composition-1k (background removal edge refinement — hair, fur, clothing edges), converted to Core ML (`HazelMatting.mlmodelc`, 512×512 tile, fp16) | 48810689 | `3e0ae209d4124b74406fa89d0c5b27be6003cf620e4faeed5effe011b5ad87bf` |

**Background scenes** (`scene-<id>-<version>.jpg`, CC0): product-photo backgrounds rendered by Hazel in Blender from CC0
textures (ambientCG) and CC0 HDRIs (Poly Haven). Plain JPEG files — the app checks size + SHA-256 and copies the scene into
the project when the user picks it. Listed under `assets` in [`models.json`](models.json) and in [NOTICE.md](NOTICE.md).

**Music library** (`music-<id>-<version>.m4a`, CC0): 60-second excerpts of CC0 tracks from the Free Music Archive, cut and
loudness-normalized by Hazel. Plain AAC files — the app downloads a track the first time it is needed, checks size +
SHA-256 and keeps it on the device. Listed under `music` in [`models.json`](models.json) and in [NOTICE.md](NOTICE.md).
