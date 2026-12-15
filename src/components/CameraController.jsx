import { useEffect, useMemo, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function readCameraOverride() {
  const params = new URLSearchParams(window.location.search)
  if (!params.has('view') && !params.has('radius')) return null
  const values = params.has('view')
    ? params.get('view').split(',').map(Number)
    : ['radius', 'az', 'el', 'ty'].map(key => Number(params.get(key)))
  if (values.length !== 4 || !values.every(Number.isFinite)) return null
  const [radius, az, el, ty] = values
  return { radius: Math.max(2.5, Math.min(30, radius)), az, el, ty }
}

export default function CameraController({ progressRef, controlsRef, cameraState }) {
  const { camera } = useThree()
  const override = useMemo(() => readCameraOverride(), [])
  const target = useMemo(() => new THREE.Vector3(0, 3.15, 0), [])
  const applied = useRef(false)

  useEffect(() => {
    if (!override || applied.current) return
    const { radius, az, el, ty } = override
    camera.position.set(
      radius * Math.sin(az) * Math.cos(el),
      ty + radius * Math.sin(el),
      radius * Math.cos(az) * Math.cos(el)
    )
    target.set(0, ty, 0)
    camera.lookAt(target)
    applied.current = true
  }, [camera, override, target])

  useFrame(() => {
    if (!controlsRef.current) return
    const finished = progressRef.current >= 30
    controlsRef.current.enabled = finished
    controlsRef.current.autoRotate = finished
    controlsRef.current.autoRotateSpeed = 0.22
    if (!finished) {
      controlsRef.current.target.lerp(target, 0.08)
      controlsRef.current.update()
    }
    cameraState.current = { finished }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      enablePan={false}
      minDistance={2.5}
      maxDistance={30}
      minPolarAngle={0.15}
      maxPolarAngle={Math.PI * 0.88}
      target={[0, 3.15, 0]}
    />
  )
}
