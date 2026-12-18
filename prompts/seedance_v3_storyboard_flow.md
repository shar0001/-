# "I......." climax — Seedance v3 prompt (storyboard flow, no video reference)

## What v2 taught us

Seedance 2.5 does not use a `video_references` clip as a motion guide. It pastes the clip's
footage into the output: 2.3–6.2 s of v2 were the reference anime itself. v3 therefore uses
no reference video. The motion qualities observed in the reference are written out as text instead.

## Settings (all confirmed in the Seedance 2.5 schema)

| Parameter | Value |
|---|---|
| model | seedance_2_5 (Higgsfield `auto`) |
| mode | omni_reference |
| duration | 8 |
| aspect_ratio | 16:9 |
| resolution | 1080p |
| generate_audio | false |

## References

| Tag | Role | File | Purpose |
|---|---|---|---|
| @Image1 | image_references | 6646.png | Protagonist, pedestal, spotlight |
| @Image2 | image_references | 6647.png | Crowd dragging him down, ink brushwork |
| @Image3 | image_references | 6648.png | Protagonist, cracked pedestal, shadow crowd |
| @Image4 | image_references | 6649.png | Fracture geometry |
| @Image5 | image_references | 6643.png (whole 5-panel storyboard sheet, one image) | Order of beats and compositions |
| end_image | end_image | end_frame_crt.png | Final CRT frame |

## Prompt

```
One continuous 8-second hand-drawn 2D animation, 16:9, smooth 24fps. TOP PRIORITY: CONTINUOUS MOTION AND MOMENTUM. One unbroken chain of movement in which every motion causes the next.

REFERENCES
@Image5 is the storyboard: five panels read top to bottom, giving the ORDER of beats and the rough compositions: 1 superiority on the pedestal, 2 the crowd surges up and pulls him down, 3 consumption in a turbulent mass, 4 fracture into shards, 5 CRT television. Follow this order, but the panels are only signposts the camera rushes past. Never show a panel as a held or slowly moving still image.
@Image1, @Image2, @Image3, @Image4 define character design and rendering only; never reproduce them as still frames.
The video ends exactly on the supplied end image: an old CRT television in black space.

DESIGN (never change): tall faceless young man, completely blank featureless face, windswept dark hair, black turtleneck, long black overcoat with a sharp jagged hem. Rivals: many faceless silhouettes in dark coats.
LOOK (keep): stark monochrome, charcoal black, graphite grey, warm ivory paper, dry brush ink, fine risograph grain, brutalist geometry, cold editorial illustration. Not photorealistic, not clean cel anime, not 3D.

MOTION LANGUAGE
Black ink masses that never stop reshaping; figures that dissolve into liquid ink and re-form a few frames later as other figures; white eye-slits opening and closing inside the black; long sweeps of hair, coat and ink ribbon wiping across the frame and turning into the next shot; a camera that is always travelling, never parked. A new readable shape every 3 to 6 frames, always flowing in one dominant direction.

ACTION CHAIN (storyboard order)
0.0-0.6s (panel 1): The camera is already moving on the first frame, rising fast past the pedestal edge in an extreme 24mm low angle. The protagonist stands on top under hard white backlight; coat and hair whip in the wind; the black shadow at his feet spills over the pedestal edge and runs downward like ink.
0.6-1.8s (panel 2): The spilled ink hits the crowd and they erupt upward in one surge. The camera rides the surge upward with them. Clawing hands reach for his coat; their bodies stretch and their outlines smear into rising rivers of black ink that pull him down.
1.8-3.5s (panel 3): Inside the ink current, rival faces form and melt without stopping: face A pushes out of the ink, collapses into liquid, and that same ink pulls into face B, then an eye, an open mouth, a shoulder, reaching arms. Each shape is born from the last and flows the same way. Many different faces, never one monster. Extreme perspective and fast smears. The protagonist tumbles through it with his face blank.
3.5-4.8s: The outline of the last face stretches into a long ink ribbon that wraps the protagonist's coat. Coat and body are dragged by the same force and the coat fuses into the current, while the camera keeps pushing in.
4.8-6.0s (panel 4): Carried by that momentum, his silhouette stretches and compresses, then splits into flat black planes and sharp ivory geometric shards that keep flying in the same direction. Impact comes from shape change, not flashing.
6.0-7.2s: All shards swirl inward in one vortex and morph continuously into the outline of a giant eye drawn in charcoal and ink. Extreme macro, 100mm feel; the camera is sucked into the black pupil.
7.2-8.0s (panel 5): The black pupil opens out into the glowing screen of an old CRT television showing the distorted protagonist and rivals, landing on the end image. Only here does all motion stop: absolute stillness.

ANIMATION
Continuous kinetic flow, seamless action continuity, sustained directional momentum, fluid hand-drawn animation with rich in-betweens, expressive smear frames, overlapping action and follow-through, continuous character deformation, fast organic shape transformation, motion-driven transitions, fluid acceleration and deceleration, rapid but readable. Coat flutter, ink flow and camera speed carry across every transition.

AVOID
slideshow, animated still illustrations, slow push into a still picture, opening on a static frame, stop-and-go motion, holding on any storyboard panel, pose-to-pose snapping, repeated hard cuts, strobing or flashing instead of motion, disconnected poses, generic camera shake, slow cinematic drift, photorealistic eye, one giant monster face, any character other than the faceless protagonist and faceless rivals, color, Chinese gates, magic circles, transmutation circles, fantasy costumes, subtitles, text, logos. No dialogue.
```

## Result (job 1b91af04)

- No reference footage was copied; every frame is in the user's own style.
- 0.0–2.4 s: the pedestal shot only drifts slowly with ink dripping (frame-difference about 3, too slow and too long).
- 2.5 s: hard cut to a panel-2-like crowd composition; it moves slowly until 3.8 s.
- 4.0–5.8 s: the crowd-consumption beat moves continuously; this works.
- 6.2–7.2 s: shatter, then vortex, then pupil, then CRT. Strong.
- The "face A → ink → face B" chain did not appear clearly.
- No near-still frames before 7.2 s (v1 had 62).
