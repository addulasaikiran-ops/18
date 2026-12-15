# For Teju — A Flower Made of Words

A romantic, full-screen animated flower made from thousands of repetitions of **TEJUUUUUUUUU**. The word particles gather from darkness into a bud, rise along a curved stem, unfold into layered rose petals, and shimmer above a dark reflective surface.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Interaction

- The 30-second growth sequence plays automatically.
- Press **R** or click/tap the scene to replay.
- Resize the browser; the canvas adapts to desktop and mobile.
- The phrase, particle density, petal count, colors, and timeline are configurable near the top of `src/App.jsx`.

## Visual approach

The flower is typography rather than a conventional flower model. This lightweight version draws the word particles on an animated 2D canvas (rather than reproducing the reference's full 3D WebGL shader pipeline). Repeated word instances are distributed along parametric petal, leaf, and stem guides. Their positions animate from scattered starting points to their final positions, with curved orientation, bloom timing, soft glow, floating dust, and a subtle floor reflection.

Inspired by the supplied *Love Words Flower* reference concept. This version uses the requested repeated word **TEJUUUUUUUUU** rather than multilingual “I love you” sentences.