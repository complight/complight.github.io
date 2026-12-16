# Double-Phase Hologram Steganography using Keyed Gabor Splatting Representations

## People

<table style="margin: 10px auto; text-align: center;">
  <tbody>
    <tr>
      <td><img src="../../people/jin_hyeong_park.png" width="120" alt="" class="off-glb skip-lightbox"></td>
      <td><img src="../../people/yicheng_zhan.png" width="120" alt="" class="off-glb skip-lightbox"></td>
      <td><img src="../../people/kaan_aksit.png" width="120" alt="" class="off-glb skip-lightbox"></td>
    </tr>
    <tr>
      <td><a href="https://jinpark.art/">Jin-Hyeong Park</a><sup>1</sup></td>
      <td><a href="https://albertgary.github.io/">Yicheng Zhan</a><sup>2</sup></td>
      <td><a href="https://kaanaksit.com">Kaan Akşit</a><sup>2</sup></td>
    </tr>
  </tbody>
</table>
<p style="text-align:center"><sup>1</sup>Independent Researcher, Seoul, South Korea &nbsp; <sup>2</sup>University College London, United Kingdom</p>
<p style="text-align:center"><strong>Optics Letters, 2026</strong></p>

## Resources

<span style="white-space:nowrap">:material-newspaper-variant: [Manuscript](https://jinpark.art/files/holographic-steganography-manuscript.pdf)</span>
<span style="white-space:nowrap">:material-newspaper-variant: [Supplementary material](https://jinpark.art/files/holographic-steganography-supplement.pdf)</span>
<span style="white-space:nowrap">:material-open-in-new: [DOI](https://doi.org/10.1364/OL.619733)</span>

??? info ":material-tag-text: BibTeX"

    <pre><code>&#64;article{park2026hologram,
      author    = {Park, Jin-Hyeong and Zhan, Yicheng and Ak{\c{s}}it, Kaan},
      title     = {{Double-Phase Hologram Steganography using Keyed Gabor Splatting Representations}},
      journal   = {Optics Letters},
      year      = {2026},
      publisher = {Optica Publishing Group},
      doi       = {10.1364/OL.619733}
    }</code></pre>

## Overview

A double-phase hologram encodes an image in two interleaved phase maps. We fit these maps once with Gabor primitives. The sender can then change the hidden message without refitting the hologram. The receiver reads the bits from the saved parameters using a shared key.

<figure markdown>
  ![Reference and reconstructions from INRSteg, GaussianImage, RoSteALS and Gabor Splatting](media/holographic_steganography/comparison.png){ width="100%" }
  <figcaption>Each panel shows the reconstruction above the diagonal and the stored phase below. The insets magnify the decimal point in a 100-bit example.</figcaption>
</figure>

## Method

<div class="grid" markdown="1">

![Unpack the double-phase hologram, fit two Gabor representations, select the carrier and encode or decode a message](media/holographic_steganography/method.png)

1. **Fit the hologram.** Separate the high and low phase values in the checkerboard pattern and fit each map with Gabor Splatting.
2. **Choose the carrier.** Test how changes to each parameter affect the optical reconstruction. Small changes to wave amplitude disturb the image less than comparable changes to anisotropy.
3. **Embed the bits.** Use the key to select primitives in the high-value map. Quantize each selected log amplitude to an even or odd index to encode one bit.
4. **Recover the message.** Use the same key to locate the primitives and read the parity of each index.

</div>

## Why Gabor primitives?

Cosine modulation lets a Gabor primitive represent oriented fringes. Compare the crossing bands in the Fourier spectrum and the vertical grooves between the windows.

<style>
.dph-panels { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .7em; text-align: center; }
.dph-panel { display: grid; grid-template-columns: minmax(0, 1fr); gap: .5em; }
.dph-reference, .dph-slider { position: relative; aspect-ratio: 1; overflow: hidden; cursor: ew-resize; }
.dph-panel img, .dph-slider input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; }
/* The 48-pixel detail starts at (152, 148) in the 400-pixel crop. */
.dph-scene::after { content: ""; position: absolute; left: 38%; top: 37%; width: 12%; height: 12%; outline: 2px solid #d55e00; }
.dph-gaussian { clip-path: inset(0 calc(100% - var(--split, 50%)) 0 0); }
.dph-panel span {
  position: absolute; top: .45em; left: .45em; padding: .15em .45em;
  font-size: .78em; background: rgb(15 24 32 / 80%); border-radius: 3px; color: white;
}
.dph-panel .dph-right { left: auto; right: .45em; }
.dph-panels[data-hide-left] .dph-left, .dph-panels[data-hide-right] .dph-right { display: none; }
.dph-divider {
  position: absolute; inset: 0 auto 0 var(--split, 50%); width: 2px;
  transform: translateX(-50%); background: white; box-shadow: 0 0 3px #0006;
}
.dph-divider::after {
  content: "↔"; position: absolute; top: 77%; left: 50%; transform: translate(-50%, -50%);
  width: 1.8em; line-height: 1.8; color: #25394a; background: white; border-radius: 50%;
}
.dph-slider input { cursor: ew-resize; opacity: 0; touch-action: pan-y; }
.dph-slider:focus-within { outline: 3px solid var(--md-accent-fg-color); outline-offset: 2px; }
</style>
<style media="(max-width: 760px)">
  .dph-panels { grid-template-columns: 1fr; }
  .dph-panel { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dph-panel strong { grid-column: 1 / -1; }
  .dph-panel span { font-size: .65em; }
</style>

<div class="dph-comparison">
  <p id="dph-instructions" style="text-align:center">Move across an image, swipe a divider or use the arrow keys to compare all three views.</p>
  <div class="dph-panels">
    <div class="dph-panel">
      <strong>Fourier spectrum</strong>
      <div class="dph-reference">
        <img class="off-glb skip-lightbox" loading="lazy" src="../media/holographic_steganography/fit-original-spectrum.png" alt="Crossing bands in the original hologram’s power spectrum">
        <span>Original</span>
      </div>
      <div class="dph-slider">
        <img class="off-glb skip-lightbox" loading="lazy" src="../media/holographic_steganography/fit-gabor-spectrum.png" alt="Gabor fit, fourier spectrum">
        <img class="off-glb skip-lightbox dph-gaussian" loading="lazy" src="../media/holographic_steganography/fit-gaussian-spectrum.png" alt="Gaussian fit, fourier spectrum">
        <span class="dph-left">Gaussian</span><span class="dph-right">Gabor</span>
        <div class="dph-divider" aria-hidden="true"></div>
        <input type="range" min="0" max="100" value="50" aria-label="Gaussian share of fourier spectrum" aria-describedby="dph-instructions">
      </div>
    </div>
    <div class="dph-panel">
      <strong>Reconstruction</strong>
      <div class="dph-reference dph-scene">
        <img class="off-glb skip-lightbox" loading="lazy" src="../media/holographic_steganography/fit-original.png" alt="Reconstruction at +2.5 mm with the detail region outlined in orange">
        <span>Original</span>
      </div>
      <div class="dph-slider">
        <img class="off-glb skip-lightbox" loading="lazy" src="../media/holographic_steganography/fit-gabor.png" alt="Gabor fit, reconstruction">
        <img class="off-glb skip-lightbox dph-gaussian" loading="lazy" src="../media/holographic_steganography/fit-gaussian.png" alt="Gaussian fit, reconstruction">
        <span class="dph-left">Gaussian</span><span class="dph-right">Gabor</span>
        <div class="dph-divider" aria-hidden="true"></div>
        <input type="range" min="0" max="100" value="50" aria-label="Gaussian share of reconstruction" aria-describedby="dph-instructions">
      </div>
    </div>
    <div class="dph-panel">
      <strong>Pilaster detail</strong>
      <div class="dph-reference">
        <img class="off-glb skip-lightbox" loading="lazy" src="../media/holographic_steganography/fit-original-detail.png" alt="Grooves in the 48 × 48 region between the windows">
        <span>Original</span>
      </div>
      <div class="dph-slider">
        <img class="off-glb skip-lightbox" loading="lazy" src="../media/holographic_steganography/fit-gabor-detail.png" alt="Gabor fit, pilaster detail">
        <img class="off-glb skip-lightbox dph-gaussian" loading="lazy" src="../media/holographic_steganography/fit-gaussian-detail.png" alt="Gaussian fit, pilaster detail">
        <span class="dph-left">Gaussian</span><span class="dph-right">Gabor</span>
        <div class="dph-divider" aria-hidden="true"></div>
        <input type="range" min="0" max="100" value="50" aria-label="Gaussian share of pilaster detail" aria-describedby="dph-instructions">
      </div>
    </div>
  </div>
</div>

<script>
(() => {
  const panels = document.querySelector('.dph-panels')
  const sliders = panels.querySelectorAll('input[type="range"]')

  function update(value) {
    panels.style.setProperty('--split', value + '%')
    panels.toggleAttribute('data-hide-left', value < 42)
    panels.toggleAttribute('data-hide-right', value > 68)
    for (const slider of sliders) {
      slider.value = value
      slider.setAttribute('aria-valuetext', value + '% Gaussian, ' + (100 - value) + '% Gabor')
    }
  }

  panels.addEventListener('input', event => update(event.target.valueAsNumber))
  panels.addEventListener('pointermove', event => {
    // Leave touch, drag and keyboard input to the native sliders.
    if (event.buttons || event.pointerType === 'touch') return
    const image = event.target.closest('.dph-reference, .dph-slider')
    if (!image) return
    const { left, width } = image.getBoundingClientRect()
    const value = Math.round(100 * (event.clientX - left) / width)
    update(value < 2 ? 0 : value > 98 ? 100 : value)
  })
  update(50)
})()
</script>

The orange box marks the 48 × 48 detail at +2.5 mm. Both fits use 384,000 parameters per patch. [View spectra with axes and a shared dB scale](media/holographic_steganography/fit-spectra.png).

Before embedding, Gabor reduced mean absolute log-power error at high frequencies (⅓–½ cycles/pixel) on all 30 holograms. The median reduction was **5.39 dB**.

## Results

We embedded 100 bits in a central 512 × 512 patch and simulated reconstruction at +2.5 mm. The table reports means over 200 holograms, including 50 used to select the carrier and 150 for validation.

| Method | PDA-PSNR ↑ | PSNR ↑ | SSIM ↑ | LPIPS ↓ |
| :--- | ---: | ---: | ---: | ---: |
| INRSteg | 24.44 | 20.17 | 0.325 | 0.759 |
| GaussianImage-16k | 40.17 | 37.89 | 0.917 | 0.138 |
| GaussianImage-24k | 39.78 | 37.57 | 0.910 | 0.143 |
| RoSteALS | 40.80 | 40.78 | 0.973 | 0.048 |
| **Gabor Splatting** | **45.64** | **43.01** | **0.974** | **0.029** |

PDA-PSNR measures phase fidelity. The other metrics compare reconstructions. Gabor Splatting improved mean reconstruction PSNR over RoSteALS by **2.23 dB** overall and **2.07 dB** on the validation set.

### Message recovery and optical captures

We recovered **4,500 of 4,500 messages** after saving and reloading the fitted parameters across payloads of 25–1,000 bits and three keys.

<div class="grid" markdown="1">

<figure markdown>
  ![Embedding and end-to-end reconstruction error across payloads](media/holographic_steganography/payload-distortion.png)
  <figcaption>Most error came from fitting. Across payloads, mean end-to-end PSNR varied by less than 0.001 dB on 100 CLIC images.</figcaption>
</figure>

<figure markdown>
  ![Optical captures of a shop sign before and after embedding 100 bits](media/holographic_steganography/hardware.png)
  <figcaption>Compare the price digits and texture below the sign before and after embedding 100 bits. Both captures used a 67 ms exposure.</figcaption>
</figure>

</div>

### Fitting time

With 30 seconds per hologram, optimized Gabor Splatting achieved higher reconstruction PSNR than GaussianImage on 19 of 20 holograms. The mean gain was **4.97 dB**. Both methods recovered all 2,000 bits after reload. [Supplementary results, Tables S17–S19](https://jinpark.art/files/holographic-steganography-supplement.pdf#page=12).
