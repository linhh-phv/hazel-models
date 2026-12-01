# Third-party notices

## NAFNet — `deblur-1.aar`

Converted from the `NAFNet-REDS-width64` weights of <https://github.com/megvii-research/NAFNet>, under the repository's MIT
license:

    MIT License

    Copyright (c) 2022 megvii-model

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.

Trained on the **REDS** dataset (S. Nah et al., "NTIRE 2019 Challenge on Video Deblurring and Super-Resolution: Dataset
and Study", CVPR Workshops 2019, <https://seungjunnah.github.io/Datasets/reds.html>), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## LaMa — `inpaint-1.aar`

Converted from the `big-lama` weights of <https://github.com/advimman/lama> (R. Suvorov et al., "Resolution-robust Large Mask
Inpainting with Fourier Convolutions", WACV 2022), under the repository's Apache License 2.0. The Fourier-convolution FFT is
re-expressed as an equivalent matrix DFT for Core ML; no other change to the network.

    Copyright [2021] Samsung Research

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.

Trained on **Places2** (Places365-Challenge — B. Zhou et al., "Places: A 10 Million Image Database for Scene Recognition",
TPAMI 2017, <http://places2.csail.mit.edu/>).

## GFPGAN — `faceRestore-1.aar`

Converted from the `GFPGANv1.4.pth` weights (release `v1.3.0`) of <https://github.com/TencentARC/GFPGAN> (X. Wang et al.,
"Towards Real-World Blind Face Restoration with Generative Facial Prior", CVPR 2021), using the repository's "clean"
architecture, under the repository's license (Apache License 2.0, except for the third-party components listed in it; the
clean v1.4 model does not use NVIDIA's StyleGAN2 CUDA code). The modulated convolution is re-expressed in its equivalent
non-fused form and the weights are quantized to 8 bits for Core ML; no other change to the network.

    Tencent is pleased to support the open source community by making GFPGAN available.

    Copyright (C) 2021 THL A29 Limited, a Tencent company.  All rights reserved.

    GFPGAN is licensed under the Apache License Version 2.0 except for the third-party components listed below.

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.

Trained on **FFHQ** (Flickr-Faces-HQ — T. Karras et al., NVIDIA, <https://github.com/NVlabs/ffhq-dataset>), whose dataset
compilation is licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Hazel offers the
feature using this model free of charge.
