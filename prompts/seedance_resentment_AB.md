# I_RESENTMENT A/B — Seedance takes (camera-direction brief)

Generated 2026-12-18. One take each, no retries.

## Settings (A and B identical)

| Parameter | Value |
|---|---|
| model | seedance_2_5 (Higgsfield `auto`) |
| mode | omni_reference |
| duration | 5 s (output 5.04 s, 121 frames, 24 fps) |
| aspect_ratio / resolution | 16:9 / 1080p (1920x1080) |
| generate_audio | false |
| seed | not available (Seedance 2.5 has no seed parameter) |
| start_image / end_image | not used (end_image caused end freezes in earlier takes) |
| video reference | not used |
| cost | 80 credits each, 160 total (balance 408 → 248) |

## References

| Tag | A | B |
|---|---|---|
| @Image1 | REF_01_COMMON_END (final composition guide) | same |
| @Image2 | REF_02_FOREGROUND_HANDS | same |
| @Image3 | REF_03_DIAGONAL_FLOW | REF_04_SPIRAL_FLOW |

## Jobs

| Plan | Job | File |
|---|---|---|
| A EVASIVE CRASH PULLBACK | 446e8a04-4dff-40c2-8609-3f54f2a39782 | I_RESENTMENT_A_EVASIVE.mp4 — https://d8j0ntlcm91z4.cloudfront.net/user_3IgjdDWFC5N0haey2u2IvIziMU3/hf_20261218_043426_446e8a04-4dff-40c2-8609-3f54f2a39782.mp4 |
| B SPIRAL ESCAPE | a7a050f1-444b-4b7b-8350-d3d1dd9c5ebb | I_RESENTMENT_B_SPIRAL.mp4 — https://d8j0ntlcm91z4.cloudfront.net/user_3IgjdDWFC5N0haey2u2IvIziMU3/hf_20261218_043428_a7a050f1-444b-4b7b-8350-d3d1dd9c5ebb.mp4 |

## Prompts

The brief's "Seedance input prompt A/B", with "the supplied common wide low-angle crowd
reference" replaced by @Image1 and this paragraph appended:

A:
```
References: @Image1 = the common final wide low-angle crowd composition (composition guide for the last second, not a held frame). @Image2 = foreground hands and depth reference. @Image3 = diagonal flow reference toward the light (direction guide only). Every hand and arm is drawn in the same dark, rough charcoal and dry ink as the references, never pale or clean.
```
B: the same, with "@Image3 = spiral flow reference (direction of ink strokes and depth only)",
and "Use the spiral reference @Image3 only for ...".

## Measurements (frame difference, YAVG per frame)

| | A | B |
|---|---|---|
| near-still frames (<0.8) | 0 | 0 |
| mean | 42.2 | 46.3 |
| 0–1.0 s | 9.6 / 8.4 (almost held) | 22.9 / 43.4 |
| peak | 3.0–3.5 s: 70.9 | 3.5–4.0 s: 77.1 |
| hard cuts | none | none (3.6–3.9 s black ink sweep acts like a wipe) |

## Findings

- Both takes OPEN on REF_01 almost exactly. Seedance used @Image1 as the first frame,
  not as the final composition, so the intended "close → pull back → wide" is inverted.
- A: 0–1.5 s nearly held on REF_01. 1.6–3.8 s a huge foreground arm enters from the right,
  occludes and passes; the camera moves down into the crowd rather than pulling back.
  Ends on a low wide angle with the light at top centre (closest to REF_01).
- B: motion from 0.5 s. Two real near misses / occlusions (arm 0.8–2.0 s; black ink + face
  sweep 3.6–3.9 s). Ends on a swirl of light at the upper right (REF_04 influence), not the
  common end. Little actual helical/roll camera.
- Both: hands and arms still paler and smoother than the charcoal around them.
  No protagonist, pedestal, CRT, eye, monster, gate, text or colour (only the ivory paper tint).

## Scores

| Criterion | Points | A | B |
|---|---:|---:|---:|
| 運動の連続性 | 25 | 14 | 19 |
| カメラの空間性 | 25 | 14 | 18 |
| 作画・手の運動 | 20 | 12 | 12 |
| 怨念の圧・スピード感 | 15 | 9 | 11 |
| 画風・構図の維持 | 15 | 12 | 9 |
| Total | 100 | 61 | 69 |

## Take C — "more violent" (user feedback after A/B)

User asked for speed ramps, aggressive foreground near misses, reactive dodges, violent
upward thrusting, stronger parallax, and said the result need not stay faithful to the source
images. Changes: REF_01 dropped (it became the held first frame in A and B); only REF_02 and REF_03
as style-only references; end composition described in text; explicit speed-ramp beats.

- Job dba3cbb1-be79-4378-b92e-3d9d3f06a924, seedance_2_5, omni_reference, 5 s, 16:9, 1080p,
  no audio, 80 credits (balance 248 → 168).
- URL: https://d8j0ntlcm91z4.cloudfront.net/user_3IgjdDWFC5N0haey2u2IvIziMU3/hf_20261218_044420_dba3cbb1-be79-4378-b92e-3d9d3f06a924.mp4
- Prompt: in the job record above (Higgsfield); starts "Violent, high-speed hand-drawn 2D animation".

Measured: mean frame difference 74.3 (A 42.2, B 46.3); drawn on twos (alternating high/low
frame differences).

Observed:
- 0.0–0.3 s a hand shoots up from the crowd at the lens; 0.3–0.9 s the palm fills the frame
  in a slow push. This hand is clean cel-shaded with segmented fingers, not charcoal.
- 1.0–3.8 s black arm silhouettes slash across the lens, full blackout at 1.83 s and 3.8 s,
  hard speed ramps. Strongest part. The crowd shrinks to a dark horizon mass and the light
  becomes a horizon starburst. 3.0 s one hand looks multi-fingered.
- 3.96 → 4.0 s blackout / starburst then an effective cut to the ending.
- 4.0–5.0 s wide low angle with light at top centre and the crowd still reaching: closest to
  REF_01 of all takes.

Scores: continuity 17, camera space 18, drawing and hands 11, pressure and speed 14,
style and composition 9 — total 69.
