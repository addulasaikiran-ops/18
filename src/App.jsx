import { Suspense, useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Experience from './components/Experience.jsx'
import { createTextAtlas } from './utils/textAtlas.js'

export const PHRASE = 'TEJU18'
export const DENSITY = 1.0
export const PETAL_COUNT = 72
export const COLORS = {
  background: '#070306',
  petal: '#f276a8',
  petalLight: '#ffd2e2',
  leaf: '#62c88b',
  stem: '#9ce5ad',
  champagne: '#f6d8bd',
  glow: '#ff4d9b'
}

function LoadingScreen() {
  return <div className="loading-screen" role="status"><span className="loading-mark">TEJU18</span><span className="loading-line" /></div>
}
function WebGLFallback() {
  return <main className="fallback"><p>TEJU18</p><span>WebGL is unavailable in this browser. Enable hardware acceleration or try a WebGL-capable browser.</span></main>
}
export default function App() {
  const [atlas, setAtlas] = useState(null)
  const [failed, setFailed] = useState(false)
  const [density, setDensity] = useState(DENSITY)

  useEffect(() => {
    let active = true
    try {
      const texture = createTextAtlas(PHRASE)
      if (active) setAtlas(texture)
    } catch (error) {
      console.error('TEJU18 atlas creation failed', error)
      if (active) setFailed(true)
    }
    return () => { active = false }
  }, [])

  useEffect(() => {
    const update = () => setDensity(Math.min(window.innerWidth, window.innerHeight) < 700 ? 0.6 : DENSITY)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const dpr = useMemo(() => [1, Math.min(2, typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1)], [])
  if (failed) return <WebGLFallback />

  return (
    <main className="stage">
      {!atlas && <LoadingScreen />}
      {atlas && (
        <Suspense fallback={<LoadingScreen />}>
          <Canvas
            fallback={<WebGLFallback />}
            dpr={dpr}
            camera={{ position: [0, 7.3, 15.5], fov: 34, near: 0.1, far: 80 }}
            gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              gl.setClearColor(COLORS.background, 1)
              gl.outputColorSpace = 'srgb'
              gl.domElement.addEventListener('webglcontextlost', event => {
                event.preventDefault()
                setFailed(true)
              }, { once: true })
            }}
          >
            <Experience atlas={atlas} density={density} />
          </Canvas>
        </Suspense>
      )}
      <div className="screen-vignette" />
      <div className="signature">TEJU18</div>
    </main>
  )
}
