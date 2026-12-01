# hazel-models

Model files downloaded on first use by the Hazel iPhone app. Photos never leave the device — the app only downloads these
files, verifies their SHA-256, and runs them on-device.

Files are attached to the [`models` release](https://github.com/linhh-phv/hazel-models/releases/tag/models).

| File | Model | Bytes | SHA-256 |
| --- | --- | --- | --- |
| `deblur-1.aar` | NAFNet-REDS-width64, converted to Core ML (`HazelDeblur.mlmodelc`, Apple Archive) | 64046429 | `c543bbc151d3a50d831a1046b152f058ab5ae0c81c735e3320b8c1b293af8d74` |
| `inpaint-1.aar` | LaMa big-lama (object removal / inpainting), converted to Core ML (`HazelInpaint.mlmodelc`, Apple Archive, 512×512 fp16) | 96503275 | `4390e6858a664fb1bb48a503f4ba9bc62f316bac3e580795b4f4f5bf9739acc5` |
| `faceRestore-1.aar` | GFPGAN v1.4 (face restoration), converted to Core ML (`HazelFaceRestore.mlmodelc`, Apple Archive, 512×512, fp16 with int8 weights) | 79112525 | `161d2776176a506d6c369f5704b0338de802f8281ebb2f0b1034f3bc851ead75` |

Third-party licenses and attributions: [NOTICE.md](NOTICE.md).
