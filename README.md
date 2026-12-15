# Teju Words Flower

A full-screen React Three Fiber / Three.js typography flower. Petals, leaves, stem and centre are formed from instanced text quads sampled from one CanvasTexture atlas. Placement guides are mathematical data, not visible flower meshes.

## Run

Node.js 18+: `npm install` then `npm run dev`. Production build: `npm run build`.

## Controls

- Let the 30-second sequence play, then drag to orbit and scroll/pinch to zoom.
- Press R or click the scene to replay.
- `?seek=18&pause` seeks to 18 seconds and pauses.
- `?view=radius,azimuth,elevation,targetY` sets the camera view.

## Customize

- Phrase variants: `src/App.jsx`.
- Palette, density and petal count: `CONFIG` in `src/App.jsx`.
- Flower placement: `src/utils/petalCoordinates.js`.
- Atlas typography: `src/utils/textAtlas.js`.
- Animation: `src/animations/growthTimeline.js`.
- GPU appearance: `src/shaders/wordShaders.js`.

The atlas includes Latin, Telugu and Devanagari phrase variants. Telugu and Hindi glyphs use browser/system font fallback; bundle fonts for consistent cross-device rendering.