import { useEffect, useMemo, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import TypographyFlower from './TypographyFlower.jsx'
import CameraController from './CameraController.jsx'
import ReflectiveFloor from './ReflectiveFloor.jsx'
import ParticleSystem from './ParticleSystem.jsx'
import { createGrowthTimeline, getInitialTimelineState } from '../animations/growthTimeline.js'

export default function Experience({ atlas, density }) {
  const { camera, gl } = useThree()
  const progressRef = useRef(0)
  const state = useMemo(() => ({ progress: 0 }), [])
  const controlsRef = useRef()
  const cameraState = useRef({ finished: false })
  const timelineRef = useRef()

  useEffect(() => {
    const timeline = createGrowthTimeline({ state, camera, controls: controlsRef })
    timelineRef.current = timeline
    const initial = getInitialTimelineState()
    if (initial.seek > 0) timeline.progress(initial.seek / 30).pause()
    if (!initial.pause) timeline.play()
    progressRef.current = state.progress
    const sync = () => { progressRef.current = state.progress }
    timeline.eventCallback('onUpdate', () => {
      progressRef.current = state.progress
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 3.15, 0)
        camera.lookAt(0, 3.15, 0)
      }
    })
    if (initial.pause) timeline.pause()
    else if (initial.seek > 0) timeline.play()
    const replay = () => {
      timeline.pause(0)
      state.progress = 0
      progressRef.current = 0
      timeline.progress(0).play()
    }
    const onKey = (event) => { if (event.key.toLowerCase() === 'r') replay() }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      timeline.kill()
    }
  }, [camera, state])

  const replay = () => {
    if (!timelineRef.current) return
    timelineRef.current.pause(0)
    state.progress = 0
    progressRef.current = 0
    timelineRef.current.progress(0).play()
  }

  return (
    <>
      <color attach="background" args={['#070306']} />
      <fog attach="fog" args={['#070306', 12, 34]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[-4, 8, 4]} color="#ff8ab9" intensity={34} distance={22} />
      <spotLight position={[5, 11, 4]} color="#ffe0c7" intensity={90} angle={0.58} penumbra={0.8} distance={30} castShadow />
      <pointLight position={[0, 2, -5]} color="#e94d8f" intensity={16} distance={16} />
      <group onClick={replay}>
        <TypographyFlower atlas={atlas} density={density} progressRef={progressRef} />
      </group>
      <ParticleSystem />
      <ReflectiveFloor />
      <CameraController progressRef={progressRef} controlsRef={controlsRef} cameraState={cameraState} />
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.86} intensity={0.35} mipmapBlur />
        <Vignette eskil={false} offset={0.18} darkness={0.62} blendFunction={BlendFunction.NORMAL} />
      </EffectComposer>
    </>
  )
}