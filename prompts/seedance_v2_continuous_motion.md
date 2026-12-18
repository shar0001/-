# "I......." climax — Seedance v2 prompt (continuous motion)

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
| @Image1 | image_references | 6646.png (on the pedestal) | Protagonist design, spotlight, pedestal |
| @Image2 | image_references | 6647.png (dragged by the crowd) | Crowd, swept-hair and ink-stroke brushwork |
| @Image3 | image_references | 6648.png (cracked pedestal, shadow crowd) | Protagonist design, shadow crowd |
| @Image4 | image_references | 6649.png (shattering) | Fracture geometry, crowd |
| @Video1 | video_references | motion_ref.mp4 (6652.mp4 cut to 0.9–5.5 s, grayscale, subtitles blurred, no audio) | Motion only |
| end_image | end_image | end_frame_crt.png (storyboard panel 5 padded to 16:9 with charcoal black) | Last frame (CRT) |

Storyboard panels 1–4 are deliberately left out. In v1 they were passed in as "keyframes",
and the model reproduced them nearly as-is and held on each one.

## Prompt

```
One continuous 8-second hand-drawn 2D animation, 16:9, smooth 24fps. TOP PRIORITY: CONTINUOUS MOTION AND MOMENTUM. One unbroken chain of movement in which every motion causes the next. Not a slideshow of finished illustrations.

REFERENCES
@Image1, @Image2, @Image3, @Image4 are character design and art direction references only. They are NOT frames to display, reach or hold. Never reproduce them as still compositions; the animation moves freely through and past these looks.
@Video1 is a motion reference only: copy its continuous kinetic flow, speed, timing, smear frames, black ink masses that keep morphing, figures dissolving into ink and re-forming, glowing eyes opening inside the black, hair and cloth sweeps used as transitions, and the final push into an eye. Do NOT copy its characters, faces, costumes, colors, text or world.
The video ends exactly on the supplied end image: an old CRT television in black space.

DESIGN (never change): protagonist as in @Image1 and @Image3: tall faceless young man, completely blank featureless face, windswept dark hair, black turtleneck, long black overcoat with a sharp jagged hem. Rivals: faceless silhouettes in dark coats, as in @Image2 and @Image4.
LOOK (keep): stark monochrome, charcoal black, graphite grey, warm ivory paper, dry brush ink, fine risograph grain, brutalist geometry, cold editorial illustration. Not photorealistic, not clean cel anime, not 3D.

ACTION CHAIN
0.0-0.6s: Extreme low angle, 24mm. The protagonist stands on top of a brutalist pedestal under hard white backlight. Already alive: coat and hair streaming, and the black shadow at his feet starts to crawl and bleed down the pedestal.
0.6-1.8s: That bleeding shadow triggers the crowd. Faceless silhouettes erupt upward from below in one surge; the camera rides the surge and accelerates upward with it. Their bodies stretch and their outlines smear into rising rivers of black ink.
1.8-3.5s: Inside the ink river, faces form and dissolve without ever stopping. Face A pushes out of the ink, collapses back into liquid ink, and that same ink instantly pulls into face B, then an eye, an open mouth, a shoulder, reaching arms. Each shape is born from the previous one and flows in the same direction. Many different rival faces, never one single monster. Extreme perspective, fast smears, white eye-like slits flicking open and shut in the black mass.
3.5-4.8s: The outline of the last face stretches into a long ink ribbon that whips upward and catches the protagonist's coat hem. Coat and body are dragged by the same force; the coat fuses into the ink current. The camera keeps pushing in without slowing. His face stays blank.
4.8-6.0s: Carried by that momentum, his silhouette stretches and compresses, then splits into flat black planes and sharp ivory geometric shards that keep flying in the same direction. Show impact through shape change, not flashing; at most one or two brief impact frames.
6.0-7.2s: All shards swirl inward in one vortex and continuously morph into the outline of a giant eye drawn in charcoal and ink (not a photographic eye). Extreme macro, 100mm feel; the camera is sucked into the black pupil.
7.2-8.0s: The black pupil opens out into the glowing screen of an old CRT television showing the distorted protagonist and rivals, landing on the end image. Only here does all motion stop: absolute stillness.

ANIMATION
Continuous kinetic flow. Seamless action continuity across shots. Sustained directional momentum. Fluid hand-drawn animation with rich in-betweens. Expressive smear frames. Overlapping action and follow-through. Continuous character deformation. Fast organic shape transformation. Motion-driven transitions. Fluid acceleration and deceleration. Rapid but readable. Coat flutter direction, ink flow direction and camera speed carry across every transition. Smooth 24fps; do not lower the frame rate or animate on stepped holds.

AVOID
slideshow, animated still illustrations, stop-and-go motion, freezing on any reference image, pose-to-pose snapping without in-betweens, static holds during action, repeated hard cuts, strobing or flashing as a substitute for motion, simple zoom into a still picture, disconnected poses, excessive stepped timing, generic camera shake, slow cinematic drift, photorealistic eye, one giant monster face, color, Chinese gates, magic circles, transmutation circles, fantasy costumes, subtitles, text, logos. No dialogue.
```
