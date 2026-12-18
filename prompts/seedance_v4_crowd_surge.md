# "I......." — Seedance v4: crowd-surge climax shot

## Settings (all confirmed in the Seedance 2.5 schema)

| Parameter | Value |
|---|---|
| model | seedance_2_5 (Higgsfield `auto`) |
| mode | omni_reference |
| duration | 8 |
| aspect_ratio | 16:9 |
| resolution | 1080p |
| generate_audio | false |

## References (image_references only; no video reference, no storyboard, no end frame)

| Tag | File |
|---|---|
| @Image1 | 6646.png (on the summit) |
| @Image2 | 6647.png (crowd dragging him down) |
| @Image3 | 6648.png (cracked summit, shadow crowd) |
| @Image4 | 6649.png (shattering, crowd below) |

## Prompt

```
Intense 2D hand-drawn animated climax shot, one continuous shot, 16:9, 8 seconds. Sakuga-level energy: the main force comes from animated bodies, shapes and deformation, not from camera movement.

REFERENCES
@Image1, @Image2, @Image3, @Image4 define the protagonist design and the rendering only. They are not frames to show or hold; never open on a still copy of them.

PROTAGONIST (never change): faceless slim young man with a completely blank featureless face, swept black hair, long black coat, black turtleneck, elongated proportions, sharp editorial silhouette.
STYLE (keep everywhere): high-contrast black and warm ivory, dry charcoal texture, rough ink strokes, matte paper grain, brutalist graphic composition. The crowd's bodies, arms and hands are drawn in the same dark, rough charcoal and dry-brush strokes as everything else: never clean, pale or smoothly rendered. Not 3D, not photographic, not clean cel anime.

ACTION
0.0-0.5s: Extreme low angle. The protagonist stands at the summit under a hard vertical white spotlight; his coat is already snapping in the wind. Below, the black mass shudders.
0.5-2.5s: The dark mass rises. Countless faceless figures surge upward in waves: they climb over each other, stack, overlap and pour upward like a heavy current of bodies and black ink. Each wave pushes the next one higher. Sharp acceleration, smear frames on the fastest bodies, brief one-beat holds at the top of each push before the next wave slams in.
2.5-5.0s: The surge reaches the summit. Hands and arms claw up the protagonist's coat; the coat is caught in the same force, whipping, stretching and tearing upward in long angular shapes until coat and crowd read as one moving black system. Aggressive perspective distortion: bodies nearest the lens stretch huge, the summit tilts, the spotlight is squeezed into a narrowing white shaft.
5.0-7.0s: Violent peak. The rising mass wraps around him from every side; he is nearly consumed, only his pale blank face, a hand and a strip of spotlight still breaking through the churning black bodies and ink strokes. Fast readable action, maximum pressure, heavy and unstoppable.
7.0-8.0s: Hard stop on a powerful final image: the protagonist's blank face tilted up into the last sliver of white light, the mass of faceless bodies frozen mid-climb around him, held as a strong graphic composition.

ANIMATION
Dynamic in-between motion, smear-like transitions, sharp acceleration and brief holds, overlapping action and follow-through, continuous body deformation, rhythmic but continuous movement. The camera supports the upward pressure with dynamic low angles but never replaces the animated motion.

AVOID
slideshow transitions, opening on a static image, long static holds, animated illustration reel, slow zoom into a still picture, generic motion graphics particles, soft smooth morphing, random shaking, cuts to unrelated shots, CRT television, any added faces or new characters, color, text, logos, fantasy symbols, magic circles. No dialogue.
```

## Result (job 97b9660c)

- One continuous shot: no cuts, no CRT, tone held throughout.
- 0.0–4.3 s: the crowd builds slowly into a mound beneath the summit (frame-difference 0.5–3.8). Far too gentle; 52 near-still frames, all in this part.
- 4.3–6.5 s: the real action. The coat whips wide, huge clawing hands come from the foreground, the camera swoops low, and coat and crowd merge. This works.
- 6.5–8.0 s: settles into the final image (motion stops at 7.0 s). He is surrounded but not nearly consumed.
- The large foreground hands at 4.7–5.2 s are again paler and cleaner than the charcoal around them.
- Pattern across v3 and v4: Seedance spends the first half building slowly. The next attempt should open mid-surge, or use a shorter duration.
