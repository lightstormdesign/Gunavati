# Cinematic home: how LightStorm builds it

This is the house pattern from Burnell's site (the original) and Soleil's site
(the refined version), written down so nobody has to re-explain it. Full
detail lives in those repos, which you read and **never edit**:

- `lightstormdesign/Soleil-Website-`: `SCROLL_WORLD_PLAYBOOK.md` (the newest and most complete), `TRANSITION_VIDEO_BRIEF.md`, `frontend/src/components/site/SoleilWorld.jsx`, `frontend/src/data/site.js` (`WORLD_INTRO`, `WORLD_LAYERS`), `frontend/src/utils/stardustDissolve.js`
- `lightstormdesign/burnellwebsite`: `docs/SCROLL_WORLD_PLAYBOOK.md`, `WorldHome.jsx` (phone), `DesktopWorld.jsx`

## The flow

1. **Portal.** The client's portrait, alive. It's built from two separate pieces:
   - **The plate:** the photo with the person painted out. Trevor removes the portrait separately. The plate is animated (Motionleap / Kling: light, birds, sparkle) as an **intro clip** that plays once, then a calm **hold loop**. The plate is also the **transition video's first frame**, so the handoff is exact.
   - **The cutout:** the person as a transparent WebP, layered over the plate **in code** at exact canvas coordinates (`cutout: { src, x, y, w }` in canvas px). Her face never goes through AI video, so it never warps.
   - The hook text and **"Tap to Begin"** are live HTML on top. There's never any text in the video.
2. **Tap.** The cutout **dissolves into stardust** (`stardustDissolve.js`) while the transition plays underneath from the plate. The tap is also what starts any audio, because phones only allow media to start inside a tap.
3. **Transition video.** One continuous move from the plate into the world, a few seconds long. **Its last frame IS the world's first frame.**
4. **Landing.** About 3.8s before the video ends, the headline and buttons fade in while the video blurs and dims. Then the video fades out over the world layers, which form the same picture with the same blur, so nothing appears to change.
5. **World.** Parallax layers **cut from that last frame, in place**, on one canvas (phone 941×1672, desktop 1672×941). Each layer is a transparent WebP with the area behind it repainted. Scrolling lifts the blur and moves each layer at its own depth. Phones use tilt and desktops use the mouse for parallax. Creatures (birds, a deer, a coyote) are sprites animated in code inside their layer.
6. **Story.** Chapters play over the world after the climb.

## Rules that save days (from both playbooks)

- **One canvas size** per world. Layers are numbered back to front, the sky is fully opaque, and every layer is painted behind whatever covers it.
- **Make the transition from the world.** Start keyframe = the plate. End keyframe = the world composite (the layers stacked).
- **Separate phone (9:16) and desktop (16:9) sets.** Never stretch one into the other.
- **AI video prompts:** describe any person as a "frozen photograph", use start and end keyframes, never let the landscape morph, join clips at a shared bridge frame, and keep each prompt to one block of at most 2500 characters.
- **Encode tagged BT.709.** Phones: 720×1280, 30fps, crf ~25, keyint 30. Desktop: 1080p, crf ~22. Posters must be the video's exact first frame. Cache-bust every re-encode.
- **iOS:** load the world images only after the transition ends, never play/pause to "warm" a video, and keep the stall watcher, freeze detector, 9.5s failsafe and the `rgba(0,0,0,0.012)` overlay. Once it works on iPhone, stop touching it.
- **Performance:** no `backdrop-filter`, blend modes or animated filters over moving layers. Bake glows and colour into the files.

## Gunavati's version

- **Portal photo:** the rainbow portrait (`assets/photos/gunavati-rainbow.png`: eyes closed, palm open, rainbow overhead). It's 1040px square, a screenshot, so it needs upscaling and outpainting to 9:16 and 16:9. Her wind-blown hair is the hard part of the cutout.
- **Hook (live text):** "Your Higher Self has been waiting to talk to you." (`world.json` → `enterPrompt`).
- **Concepts** are in the Dec 16 brainstorm. Lead option: the **red bird from her palm** → full-frame **gold triangle** (the bridge frame between two clips) → clouds → the world. This follows her own induction: red bird, protective triangle, beautiful place, a cloud through time and space.
- **World layers** (back to front): cosmic turquoise/violet sky with a faint Flower of Life in the stars · Haleakalā + distant crystal spires (Lemurian) · sea of clouds at gold sunrise · floating Sri Yantra temple of light · turquoise ocean with a breaching humpback (she signs her emails 🐋) · bamboo left / plumeria and monstera right · the red bird perched in front (animated in code).
- **Her look, in her words:** "Natural. Lemurian. Cosmic. Interdimensional and lots of sacred geometry"; "a meeting point between the natural beauty of Maui, other dimensional healing, and the infinite possibilities of consciousness"; turquoise, teal and gold.
- **Until the videos exist**, the code world (`InductionWorld.jsx`) plays the induction drawn in SVG, CSS and canvas, with her portrait on the portal. When the clips arrive, port Soleil's `SoleilWorld.jsx` engine and keep its iOS safeguards exactly.
