import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 700
export default function ParticleSystem() {
  const points = useRef()
  const data = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const sizes = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 17
      positions[i * 3 + 1] = Math.random() * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12
      sizes[i] = 0.8 + Math.random() * 2.2
    }
    return { positions, sizes }
  }, [])
  const geometry = useMemo(() => {
    const value = new THREE.BufferGeometry()
    value.setAttribute('position', new THREE.BufferAttribute(data.positions, 3))
    value.setAttribute('aSize', new THREE.BufferAttribute(data.sizes, 1))
    return value
  }, [data])
  useFrame(({ clock }) => {
    if (points.current) points.current.rotation.y = Math.sin(clock.elapsedTime * 0.08) * 0.04
  })
  return (
    <points ref={points} geometry={geometry}>
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={`attribute float aSize; uniform float uTime; varying float vAlpha; void main(){ vec3 p=position; p.y=mod(p.y+uTime*0.11,10.0); vec4 mv=modelViewMatrix*vec4(p,1.0); gl_PointSize=aSize*(90.0/-mv.z); gl_Position=projectionMatrix*mv; vAlpha=0.25+0.35*sin(uTime+p.x*2.0); }`}
        fragmentShader={`varying float vAlpha; void main(){ float d=length(gl_PointCoord-0.5); float a=1.0-smoothstep(0.12,0.5,d); gl_FragColor=vec4(1.0,0.72,0.57,a*vAlpha); }`}
      />
    </points>
  )
}