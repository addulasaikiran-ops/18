# For Teju — TRUE 3D TEJU18 Flower

A full-screen, real-time 3D typography flower. Every visible petal, leaf, sepal, stem segment, and spiral-centre detail is made from repeated **TEJU18** glyph instances. There are no conventional flower meshes.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Interaction and URL controls

- The 30-second GSAP growth sequence starts automatically.
- Drag to orbit and scroll / pinch to zoom after the reveal.
- Press **R** or click / tap the flower to replay.
- `?seek=18&pause` opens at 18 seconds and freezes there.
- `?view=radius,az,el,ty` camera overrides are available as separate query values: `?radius=16&az=0.2&el=0.25&ty=3.1`.

## Configuration

The primary settings are at the top of `src/App.jsx`:

- `PHRASE`: keep as `TEJU18` to preserve the exact artwork lettering.
- `DENSITY`: global instance density (1.0 desktop; phones are scaled to 0.6).
- `PETAL_COUNT`: number of spiral petals (default 72).
- `COLORS`: background, petal, leaf, stem, rim, and glow palette.

## Architecture

- `src/components/Experience.jsx`: lights, fog, scene composition, post-processing, and replay.
- `src/components/TypographyFlower.jsx`: GPU-instanced text geometry and shader materials.
- `src/components/CameraController.jsx`: scripted reveal and damped free orbit controls.
- `src/components/ReflectiveFloor.jsx`: glossy real-time reflector floor.
- `src/components/ParticleSystem.jsx`: 700 non-text ambient dust motes.
- `src/animations/growthTimeline.js`: 30-second GSAP growth timeline and URL seek state.
- `src/shaders/wordShaders.js`: custom GLSL typography and electric-flight glow shaders.
- `src/utils/petalCoordinates.js`: parametric 3D stem, leaves, sepals, petals, and double spiral guides.
- `src/utils/typographyPlacement.js`: guide sampling and per-instance GPU attributes.
- `src/utils/textAtlas.js`: one CanvasTexture atlas containing the single phrase, reused by every instance.

This is a true WebGL scene using React Three Fiber, Three.js, custom GLSL, GPU instancing, a reflective material, and Bloom/Vignette post-processing. It is not a 2D canvas illustration.

## Performance notes

The renderer caps device pixel ratio at 2. Typography is instanced into shared geometry and a single atlas texture; mobile density is reduced. The reflector uses a 512px target and 700 lightweight dust points. Actual frame rate depends on device GPU, browser, and thermal state.
