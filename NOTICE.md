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

## ViTMatte-S (Composition-1k) — `matting-1.aar`

| | |
| --- | --- |
| id / version | `matting` / 1 |
| File | `matting-1.aar` — 48810689 bytes |
| SHA-256 | `3e0ae209d4124b74406fa89d0c5b27be6003cf620e4faeed5effe011b5ad87bf` |
| Used for | Background removal — edge refinement (hair, fur, clothing edges) |
| Source | <https://github.com/hustvl/ViTMatte> |
| Weights | pytorch_model.bin (Hugging Face hustvl/vitmatte-small-composition-1k, revision 6a58ad76 — official conversion of the repository's release), sha256 6ec6aed44bc8d8ab7f4d0ff46da3520a534cf5a97a8262404ff6efa9ae33b1e5 |
| Paper | J. Yao, X. Wang, S. Yang, B. Wang, "ViTMatte: Boosting Image Matting with Pretrained Plain Vision Transformers", Information Fusion 2024 |
| Code license | `MIT` |
| Weights license | `MIT` |
| Training data | Adobe Deep Image Matting dataset (Composition-1k) — `LicenseRef-research-only` (<https://sites.google.com/view/deepimagematting>); ImageNet-1k (DINO ViT-S/16 backbone initialization) — `LicenseRef-research-only` (<https://www.image-net.org/download.php>) |
| Commercial? | **gray** — MIT code and weights (the Hugging Face card tags the converted weights Apache-2.0), but Composition-1k is distributed for non-commercial research use and the backbone was initialized from ImageNet-pretrained weights; whether those terms bind trained weights is unsettled. |
| Free feature only | yes |
| Modified by Hazel | Converted to Core ML (512x512 tile, fp16); absolute position embeddings interpolated once (bicubic) for the fixed tile size; network unchanged. |
| Required attribution | Copyright (c) 2023 Hust Vision Lab. Licensed under the MIT License. Trained on the Adobe Deep Image Matting dataset (Composition-1k; Xu et al., CVPR 2017). |
| License files | [`licenses/matting.txt`](licenses/matting.txt) (reviewed 2026-12-11) |

## Background scenes (CC0) — `scene-<id>-<version>.jpg`

Product-photo backgrounds rendered by Hazel in Blender from CC0 textures (ambientCG) and CC0 HDRIs (Poly Haven) or
Blender's procedural sky. The rendered images are released under **CC0 1.0** — no attribution required; sources are
listed anyway. Commercial use: **yes**. Notice: [`licenses/scenes.txt`](licenses/scenes.txt).

| File | Bytes | SHA-256 | Sources |
| --- | --- | --- | --- |
| `scene-go-soi-1.jpg` | 167248 | `c4b44c53864c22c41b8444895c3d9605b1345487e33d62e51b5f925283cba120` | [Wood048](https://ambientcg.com/a/Wood048), [Plaster001](https://ambientcg.com/a/Plaster001), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-go-oc-cho-1.jpg` | 211397 | `8831ea1ed6f65fbbab9dda56167da4734df78e6cc6537ebf7a95771898c7a0be` | [Wood051](https://ambientcg.com/a/Wood051), [Plaster001](https://ambientcg.com/a/Plaster001), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-travertine-1.jpg` | 124314 | `8290b9798b5f3c9ac3d45701538ab163df811b14409d0a1a2d0677a92da7c4e4` | [Travertine009](https://ambientcg.com/a/Travertine009), [Plaster007](https://ambientcg.com/a/Plaster007), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-cam-thach-1.jpg` | 110712 | `e3364ed5d7dae361a380635f328cff13b068c303a0a58d18a459e412deac9d51` | [Marble012](https://ambientcg.com/a/Marble012), [Plaster001](https://ambientcg.com/a/Plaster001), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-cat-bien-1.jpg` | 83445 | `7cd37ccc68f7fefb3b8852297e8475b47fb8e16b50788463b544bc83d43fa5e1` | [Ground097](https://ambientcg.com/a/Ground097), [Blender Sky Texture](https://docs.blender.org/manual/en/latest/render/shader_nodes/textures/sky.html) |
| `scene-tuong-dat-1.jpg` | 140870 | `901ef87903d1f05b6f91cf03af4ae817614eacb6af6a0541b3cb5ac42c2b2f9e` | [Plaster001](https://ambientcg.com/a/Plaster001), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-vai-linen-1.jpg` | 242422 | `424ce2749ac4660e427b2ebc7a1994ce3856c419d1b3283fc433dae24b6d434c` | [Fabric061](https://ambientcg.com/a/Fabric061), [Plaster001](https://ambientcg.com/a/Plaster001), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-gach-men-1.jpg` | 78562 | `fce9388c8359a2aafeb2ebac2ccdf2b0a5bd16f5e26cc634634554b1ed358843` | [Tiles107](https://ambientcg.com/a/Tiles107), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-giay-kraft-1.jpg` | 62344 | `749937b39c07ad299c744fe67f0b7c5e7b90ca379624db6226f9a0e37e14e81a` | [Paper005](https://ambientcg.com/a/Paper005), [Plaster001](https://ambientcg.com/a/Plaster001), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-be-tong-1.jpg` | 145847 | `9306bdb1af93c8bd237f175f1bdd00c15441c577616091357d2e6cf9d10579c8` | [Concrete034](https://ambientcg.com/a/Concrete034), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-terrazzo-1.jpg` | 117948 | `0b0b997714148e729cc0fa4071c5c00fc420d4a68c659af92a1ffb64cacfe310` | [Terrazzo013](https://ambientcg.com/a/Terrazzo013), [Plaster001](https://ambientcg.com/a/Plaster001), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |
| `scene-nang-qua-rem-1.jpg` | 148467 | `ea256c3dda64407fd9a0b12cc7b0e7b8b19919139fd70cc1def65009378a2862` | [PaintedPlaster017](https://ambientcg.com/a/PaintedPlaster017), [photo_studio_loft_hall](https://polyhaven.com/a/photo_studio_loft_hall) |

## Music library (CC0) — `music-<id>-<version>.m4a`

60-second excerpts of tracks whose own Free Music Archive page states CC0 1.0 Universal (the exact sentence and an
Internet Archive copy of each page are in `models.json`). Hazel cut, faded, loudness-normalized (−16 LUFS) and encoded
them (AAC-LC 128 kbps). No attribution required; listed anyway. Commercial use: **yes**. Notice:
[`licenses/music.txt`](licenses/music.txt).

| File | Track | Bytes | SHA-256 | Source |
| --- | --- | --- | --- | --- |
| `music-cant-stop-my-feet-1.m4a` | Can't Stop My Feet ! — Loyalty Freak Music | 977387 | `0b5466ce3c933746432e224c05886f9a25d23f9e6dfe51e69316a8062a5a8756` | [page](https://freemusicarchive.org/music/Loyalty_Freak_Music/ROLLER_DISCO_DANCE_DANCE/Loyalty_Freak_Music_-_ROLLER_DISCO_DANCE_DANCE_-_04_Cant_Stop_My_Feet_/), [archive](https://web.archive.org/web/20261026190639/https://freemusicarchive.org/music/Loyalty_Freak_Music/ROLLER_DISCO_DANCE_DANCE/Loyalty_Freak_Music_-_ROLLER_DISCO_DANCE_DANCE_-_04_Cant_Stop_My_Feet_/) |
| `music-high-technologic-beat-explosion-1.m4a` | High Technologic Beat Explosion — Loyalty Freak Music | 977484 | `cb820c06336b19dd67dd161f772df4d65ca0aa222a42bbae6a7e6211cc591984` | [page](https://freemusicarchive.org/music/Loyalty_Freak_Music/ROBOT_DANCE_/Loyalty_Freak_Music_-_ROBOT_DANCE__-_02_High_Technologic_Beat_Explosion/), [archive](https://web.archive.org/web/20261011215306/https://freemusicarchive.org/music/Loyalty_Freak_Music/ROBOT_DANCE_/Loyalty_Freak_Music_-_ROBOT_DANCE__-_02_High_Technologic_Beat_Explosion/) |
| `music-go-to-the-picnic-1.m4a` | Go to the Picnic — Loyalty Freak Music | 977387 | `9e87b6ff688ba9766fbd370abd0468f41e983fa49ac7458395e3cfb3216aa037` | [page](https://freemusicarchive.org/music/Loyalty_Freak_Music/POSITIVE_ATTITUDE_/Loyalty_Freak_Music_-_POSITIVE_ATTITUDE__-_01_Go_to_the_Picnic/), [archive](https://web.archive.org/web/20261026191142/https://freemusicarchive.org/music/Loyalty_Freak_Music/POSITIVE_ATTITUDE_/Loyalty_Freak_Music_-_POSITIVE_ATTITUDE__-_01_Go_to_the_Picnic/) |
| `music-yippee-1.m4a` | Yippee ! — Loyalty Freak Music | 977414 | `7717da0d4f43cb7540393f5cb2dcc97cfbd5a0a9e5ac91601eade3ebc7522f0c` | [page](https://freemusicarchive.org/music/Loyalty_Freak_Music/POSITIVE_ATTITUDE_/Loyalty_Freak_Music_-_POSITIVE_ATTITUDE__-_08_Yippee_/), [archive](https://web.archive.org/web/20261026194748/https://freemusicarchive.org/music/Loyalty_Freak_Music/POSITIVE_ATTITUDE_/Loyalty_Freak_Music_-_POSITIVE_ATTITUDE__-_08_Yippee_/) |
| `music-everything-is-groovy-1.m4a` | Everything is groovy (How to move your body) — Komiku | 977387 | `8cabe9733df7e1cddd36b63df4fe9e16533571e81d77bf6082704db215535629` | [page](https://freemusicarchive.org/music/Komiku/Helice_Awesome_Dance_Adventure_/everything-is-groovy-how-to-move-your-body/), [archive](https://web.archive.org/web/20261004142807/https://freemusicarchive.org/music/Komiku/Helice_Awesome_Dance_Adventure_/everything-is-groovy-how-to-move-your-body/) |
| `music-pop-city-1.m4a` | Pop City — Komiku | 977514 | `e21d5ecd24acad7d177ca24fbd697bf60e68e4ce6b43f11a7377b79640ee6af9` | [page](https://freemusicarchive.org/music/Komiku/Helice_Awesome_Dance_Adventure_/pop-city/), [archive](https://web.archive.org/web/20230203032124/https://freemusicarchive.org/music/Komiku/Helice_Awesome_Dance_Adventure_/pop-city/) |
| `music-ice-cream-with-you-1.m4a` | Ice Cream with you — Loyalty Freak Music | 977598 | `1f3c857e2e9df782933c978d15632676d8ac08a51af92aa08c84d8de865f0820` | [page](https://freemusicarchive.org/music/Loyalty_Freak_Music/POSITIVE_ATTITUDE_/Loyalty_Freak_Music_-_POSITIVE_ATTITUDE__-_05_Ice_Cream_with_you/), [archive](https://web.archive.org/web/20261026194854/https://freemusicarchive.org/music/Loyalty_Freak_Music/POSITIVE_ATTITUDE_/Loyalty_Freak_Music_-_POSITIVE_ATTITUDE__-_05_Ice_Cream_with_you/) |
| `music-projector-screen-1.m4a` | Projector Screen — HoliznaCC0 | 977436 | `7efa341047aba335ae2ab5090bd5826a70eb9887f6b2f9e958658df5ba477700` | [page](https://freemusicarchive.org/music/holiznacc0/public-domain-lofi/projector-screen-lofi-happy-mp3/), [archive](https://web.archive.org/web/20261025142424/https://freemusicarchive.org/music/holiznacc0/public-domain-lofi/projector-screen-lofi-happy-mp3/) |
| `music-chillin-with-a-drink-1.m4a` | Chillin with a drink at the club — Loyalty Freak Music | 977555 | `3fb32a44e5650d1863e6960a91b7d06b3bbf062397bc60098c2ef24ee306dc0f` | [page](https://freemusicarchive.org/music/Loyalty_Freak_Music/TO_CHILL_AND_STAY_AWAKE/Loyalty_Freak_Music_-_TO_CHILL_AND_STAY_AWAKE_-_03_Chillin_with_a_drink_at_the_club/), [archive](https://web.archive.org/web/20261121092305/https://freemusicarchive.org/music/Loyalty_Freak_Music/TO_CHILL_AND_STAY_AWAKE/Loyalty_Freak_Music_-_TO_CHILL_AND_STAY_AWAKE_-_03_Chillin_with_a_drink_at_the_club/) |
| `music-ocean-breeze-1.m4a` | Ocean Breeze — HoliznaCC0 | 977624 | `2c1e689ca7962aa154848306adea45523d2d157f0813be8a602ba1be5f7df057` | [page](https://freemusicarchive.org/music/holiznacc0/public-domain-lofi/ocean-breeze-lofi-ukulele-peaceful-mp3/), [archive](https://web.archive.org/web/20261013164422/https://freemusicarchive.org/music/holiznacc0/public-domain-lofi/ocean-breeze-lofi-ukulele-peaceful-mp3/) |
| `music-roof-tops-1.m4a` | Roof Tops — HoliznaCC0 | 977419 | `5467ea7d5b1f2bd5ce5c538b29a2b4df5e4f991d5a8d57faeb373fd2c971e281` | [page](https://freemusicarchive.org/music/holiznacc0/summer-air-lo-fi/roof-tops/), [archive](https://web.archive.org/web/20261114164135/https://freemusicarchive.org/music/holiznacc0/summer-air-lo-fi/roof-tops/) |
| `music-toy-box-1.m4a` | Toy Box — HoliznaCC0 | 977526 | `757c6f071b00c5b996c0753f0a7e130f5f64adcd1ba3b9f57a555389980e77fb` | [page](https://freemusicarchive.org/music/holiznacc0/spring-woke-me-up/toy-box/), [archive](https://web.archive.org/web/20260910091647/https://freemusicarchive.org/music/holiznacc0/spring-woke-me-up/toy-box/) |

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
