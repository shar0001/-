# "I......." climax — abstract mist entity (8 s) — generation design

Source: I_abstract_mist_animation_brief.zip (README + 3 generated base images + 3 FMA frames).
Status: design only, nothing generated yet.

## Inputs and how they are used

| File | Use |
|---|---|
| 01_generated_base_black_red_eye.png (1672x941) | @Image1, style reference (texture and colour only) |
| 02_generated_base_abstract_face_swirl.png (1672x941) | @Image2, style reference |
| 03_generated_base_scream_swirl.png (1672x941) | @Image3, style reference |
| 04–06_fma_ref_frame_A/B/C.webp | NOT uploaded. Phone screenshots with burned-in staff credit and lyrics; v2 showed Seedance pastes reference footage into the output. Their motion logic (rise → centre micro-hold → second surge) is written into the prompt as text. |

No start_image / end_image (both caused held or frozen frames in earlier takes).
The opening is a composition none of the base images has (dark bottom, mostly empty top),
so Seedance cannot open by copying a base image, which happened with REF_01 in the A/B takes.

## Settings

| Parameter | Value |
|---|---|
| model | seedance_2_5 (Higgsfield `auto`) |
| mode | omni_reference |
| duration | 8 |
| aspect_ratio | 16:9 |
| generate_audio | false |
| resolution | 1080p (128 credits) — or draft first (24 credits), then 1080p from the draft |

## Keyframe design (text only, no keyframe images)

| Time | Shape | Speed | Faces |
|---|---|---|---|
| 0.0–2.8 | Tongues of red-black mist tear up from the dark bottom; upper half still empty | already moving at frame 1, accelerating | one eye or mouth-split flickers and dissolves |
| 2.8–3.4 | Squeezed into a dense trembling knot at frame centre | rise nearly stops; surface keeps churning (micro-hold, not a freeze) | one half-face readable for a moment |
| 3.4–6.8 | Knot bursts upward; ink tears into crimson ribbons; abstract ↔ figurative morphing | fastest part, faster than phase 1 | a scream forms and rips apart; a profile smears upward |
| 6.8–8.0 | Force exits through the top; residue and charcoal dust drift up | decelerating, never still | fading red ember of an eye |

## Prompt

```
8-second, 16:9, one continuous hand-drawn 2D animated shot. The subject is a conceptual entity of resentment: a living mass of mist, smoke and torn ink. It is not a monster, not a crowd and not a person. @Image1, @Image2 and @Image3 are style references for texture and colour only: deep black, crimson red, ivory highlights, dry charcoal, matte paper grain, rough torn ink strokes, semi-abstract organic deformation. Do not reproduce their compositions and do not open on them.

Camera: low, looking slightly upward, with a slight upward tilt that follows the rise. No zoom into a still image.

[0.0-2.8] From the first frame the mass is already moving. Red-black mist and ink tear upward from the dark bottom of the frame in staggered tongues and coils, accelerating. The upper half of the frame starts as mostly empty black and ivory paper. Inside the flow, a single glowing red eye, a mouth-like split or the edge of a profile flickers into shape for a few frames and dissolves back into smoke.

[2.8-3.4] Compression: the mass reaches the centre of the frame and is squeezed inward into a dense, trembling knot. Its rise nearly stops, but its surface keeps churning and vibrating: a tense micro-hold, never a freeze. For a moment one half-formed face is readable, a red glowing eye and the edge of a cheek.

[3.4-6.8] Second surge, much faster and stronger than the first: the knot bursts upward. Long ink strokes stretch and tear toward the top edge, smoke whips into sharp crimson ribbons, and the shape morphs continuously between abstract and figurative. A screaming mouth forms and rips apart; a profile streaks upward and smears into brush strokes. Smear frames, hard speed ramps, expressive in-betweens, sakuga-like energy.

[6.8-8.0] The force punches out through the top of the frame. Red-black residue and charcoal dust keep rising slowly and a faint red ember of an eye fades. Still moving at the last frame.

Rules: at most one or two face fragments visible at any moment, never a crowd of faces. No hands, no arms, no full-body figure, no monster. Matte only: no glossy 3D, no plastic sheen, no particle explosion, no lens flare, no digital glow, no fire. No static zoom, no slideshow, no full stop in the middle, no cuts, no text, subtitles or logos.
```

## Draft v1 — result

- Job 1971fa24-7760-4501-a6f2-17bfe91fa627, seedance_2_5, omni_reference, draft, 8 s, 16:9,
  no audio, 24 credits (balance 168 → 144). Output 854x480, 24 fps, 193 frames.
- URL: https://d8j0ntlcm91z4.cloudfront.net/user_3IgjdDWFC5N0haey2u2IvIziMU3/hf_20261218_114243_1971fa24-7760-4501-a6f2-17bfe91fa627.mp4
- References: base 01 (6d64f8f1-dda0-40ed-8c29-08ae480fe581), 02 (5378eb5d-3d48-489b-a19b-cf55de3a28db),
  03 (1a4ca33d-f358-4977-adea-b416938faa30) as image_references.
- Prompt: the design prompt above, plus the user's six points (micro-hold not freeze, stronger
  second surge, traces of emotion, minimal faces, restrained camera, style over composition).

Mean frame difference per half second:
0.0 4.8 · 0.5 6.2 · 1.0 7.9 · 1.5 9.6 · 2.0 11.1 · 2.5 8.5 · 3.0 4.0 · 3.5 4.1 ·
4.0 18.5 · 4.5 16.2 · 5.0 18.3 · 5.5 18.5 · 6.0 8.2 · 6.5 0.7 · 7.0 0.6 · 7.5 0.4

Observed:
- 0.0–2.0 accelerating rise, but it reads as black-red flame tongues on an empty paper ground.
- 2.2–4.1 micro-hold as a spinning red-black knot with one eye and profile: not frozen, but ~1.8 s
  long instead of 0.6 s.
- 4.2–6.0 second surge about twice as fast as the first rise: works.
- 5.2–5.8 base image 03 pasted almost verbatim as full-frame (reference leak), then blurs away.
- 6.5–8.0 nearly frozen small hanging smoke shape with a red eye (near-still frames 33 of 192).
- Background is flat empty ivory throughout: the dense charcoal texture of the base images is lost.
  Cause: the prompt asked for "mostly empty black and ivory paper" in the upper half.
