# Licenses of every file Hazel downloads

<!-- Generated from models.json by `node tools/notice.mjs` — edit models.json, not this file. -->

Central license registry for the [`models` release](https://github.com/linhh-phv/hazel-models/releases/tag/models).
One section per file. Machine-readable source of truth: [`models.json`](models.json); full license texts:
[`licenses/`](licenses/). Every package published from 2026-12-08 on also carries its notice inside the archive, as
`<Name>.mlmodelc/LICENSE.txt` (files published earlier keep their original bytes and SHA-256 — their notice is here).

**Commercial?** `yes` = code, weights and training data all allow commercial use. `gray` = code and weights are
permissive but the training data is research-only / non-commercial and it is unsettled whether that binds trained
weights — Hazel keeps any feature using such a file **free of charge**. `no` = non-commercial license — free features
only. GPL / AGPL / LGPL and research-only licenses on code or weights are not accepted.

## NAFNet-REDS-width64 — `deblur-1.aar`

| | |
| --- | --- |
| id / version | `deblur` / 1 |
| File | `deblur-1.aar` — 64046429 bytes |
| SHA-256 | `c543bbc151d3a50d831a1046b152f058ab5ae0c81c735e3320b8c1b293af8d74` |
| Used for | Sharpen AI (motion deblur) |
| Source | <https://github.com/megvii-research/NAFNet> |
| Weights | NAFNet-REDS-width64.pth (Google Drive link in the repository README), sha256 175fe8b3cdf3abedfbc87769779c3d9f491e05bb2e73ea9d627883f90a4b2df3 |
| Paper | L. Chen et al., "Simple Baselines for Image Restoration", ECCV 2022 |
| Code license | `MIT` |
| Weights license | `MIT` |
| Training data | REDS — `CC-BY-4.0` (<https://seungjunnah.github.io/Datasets/reds.html>) |
| Commercial? | **yes** — MIT code and weights; REDS is CC BY 4.0, commercial use allowed with attribution. |
| Free feature only | no |
| Modified by Hazel | Converted to Core ML (fp16, 8-bit palettized weights); network unchanged. |
| Required attribution | Copyright (c) 2022 megvii-model. Trained on the REDS dataset (Nah et al., CVPR Workshops 2019), licensed under CC BY 4.0. |
| License files | [`licenses/deblur.txt`](licenses/deblur.txt) (reviewed 2026-11-29) |

## LaMa big-lama — `inpaint-1.aar`

| | |
| --- | --- |
| id / version | `inpaint` / 1 |
| File | `inpaint-1.aar` — 96503275 bytes |
| SHA-256 | `4390e6858a664fb1bb48a503f4ba9bc62f316bac3e580795b4f4f5bf9739acc5` |
| Used for | Object / people removal (large areas) |
| Source | <https://github.com/advimman/lama>, commit `786f5936` |
| Weights | big-lama.zip (Hugging Face smartywu/big-lama, revision 05cb2be7), best.ckpt sha256 fccb7adf…d423 |
| Paper | R. Suvorov et al., "Resolution-robust Large Mask Inpainting with Fourier Convolutions", WACV 2022 |
| Code license | `Apache-2.0` |
| Weights license | `Apache-2.0` |
| Training data | Places2 (Places365-Challenge) — `LicenseRef-research-only` (<http://places2.csail.mit.edu/>) |
| Commercial? | **gray** — Apache-2.0 code and weights, but Places2 is distributed for research / non-commercial use; whether those terms bind trained weights is unsettled. |
| Free feature only | yes |
| Modified by Hazel | Converted to Core ML (512x512, fp16); the Fourier-convolution FFT re-expressed as an equivalent matrix DFT; network unchanged. |
| Required attribution | Copyright [2021] Samsung Research. Licensed under the Apache License, Version 2.0. |
| License files | [`licenses/inpaint.txt`](licenses/inpaint.txt), [`licenses/Apache-2.0.txt`](licenses/Apache-2.0.txt) (reviewed 2026-11-30) |

## GFPGAN v1.4 — `faceRestore-1.aar`

| | |
| --- | --- |
| id / version | `faceRestore` / 1 |
| File | `faceRestore-1.aar` — 79112525 bytes |
| SHA-256 | `161d2776176a506d6c369f5704b0338de802f8281ebb2f0b1034f3bc851ead75` |
| Used for | Sharpen > Face (face restoration) |
| Source | <https://github.com/TencentARC/GFPGAN>, release `v1.3.0` |
| Weights | GFPGANv1.4.pth, sha256 e2cd4703ab14f4d01fd1383a8a8b266f9a5833dacee8e6a79d3bf21a1b6be5ad |
| Paper | X. Wang et al., "Towards Real-World Blind Face Restoration with Generative Facial Prior", CVPR 2021 |
| Code license | `Apache-2.0` |
| Weights license | `Apache-2.0` |
| Training data | FFHQ (Flickr-Faces-HQ) — `CC-BY-NC-SA-4.0` (<https://github.com/NVlabs/ffhq-dataset>) |
| Commercial? | **gray** — Apache-2.0 code (clean architecture, no NVIDIA CUDA code) and weights; FFHQ is CC BY-NC-SA 4.0 and whether that binds trained weights is unsettled. |
| Free feature only | yes |
| Modified by Hazel | Converted to Core ML (512x512, fp16, 8-bit weights); modulated convolution re-expressed in its equivalent non-fused form; network unchanged. |
| Required attribution | Copyright (C) 2021 THL A29 Limited, a Tencent company. Trained on the FFHQ dataset (NVIDIA), licensed under CC BY-NC-SA 4.0. |
| License files | [`licenses/faceRestore.txt`](licenses/faceRestore.txt), [`licenses/Apache-2.0.txt`](licenses/Apache-2.0.txt) (reviewed 2026-12-02) |

## Template for the next file

Copy this section into `models.json` as a new entry (fields as above), put the notice in `licenses/<id>.txt` (plus the
full license text in `licenses/` if it is not there yet), then run `node tools/notice.mjs`. Never replace or delete an
asset already in the release — older app versions still download it; a new model file gets a new `<id>-<version>.aar`.

```markdown
## <Model name> — `<id>-<version>.aar`

| | |
| --- | --- |
| id / version | `<id>` / <version> |
| File | `<id>-<version>.aar` — <bytes> bytes |
| SHA-256 | `<sha256>` |
| Used for | <feature> |
| Source | <repository URL>, commit `<sha>` |
| Weights | <file name, sha256> |
| Paper | <authors, title, venue year> |
| Code license | `<SPDX>` |
| Weights license | `<SPDX>` |
| Training data | <dataset> — `<SPDX or LicenseRef-research-only>` (<URL>) |
| Commercial? | **yes / gray / no** — <reason> |
| Free feature only | yes / no |
| Modified by Hazel | <conversion, quantization, other changes> |
| Required attribution | <copyright line, dataset credit> |
| License files | [`licenses/<id>.txt`](licenses/<id>.txt) (reviewed <YYYY-MM-DD>) |
```
