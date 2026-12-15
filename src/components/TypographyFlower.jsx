import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { buildTypographyInstances } from '../utils/typographyPlacement.js'
import { wordVertexShader, wordFragmentShader, glowFragmentShader } from '../shaders/wordShaders.js'
import { PETAL_COUNT } from '../App.jsx'

function makeGeometry(instances) {
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.12, 0, 0.5, -0.12, 0, 0.5, 0.12, 0, -0.5, 0.12, 0], 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2))
  geometry.setIndex([0, 1, 2, 0, 2, 3])
  const attr = (name, size, key) => geometry.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(instances.flatMap(item => item[key])), size))
  attr('aOpen', 3, 'open')
  attr('aClosed', 3, 'closed')
  attr('aTangent', 3, 'tangent')
  attr('aNormal', 3, 'normal')
  attr('aHinge', 3, 'hinge')
  attr('aColor', 3, 'color')
  attr('aUvRect', 4, 'uv')
  geometry.setAttribute('aDelay', new THREE.InstancedBufferAttribute(new Float32Array(instances.map(item => item.delay)), 1))
  geometry.setAttribute('aType', new THREE.InstancedBufferAttribute(new Float32Array(instances.map(item => item.type)), 1))
  geometry.setAttribute('aScale', new THREE.InstancedBufferAttribute(new Float32Array(instances.map(item => item.scale)), 1))
  geometry.instanceCount = instances.length
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 3.2, 0), 12)
  return geometry
}

export default function TypographyFlower({ atlas, density, progressRef }) {
  const solidRef = useRef()
  const glowRef = useRef()
  const materials = useMemo(() => {
    const uniforms = { uAtlas: { value: atlas }, uTime: { value: 0 }, uBreath: { value: 0 } }
    return {
      solid: new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.clone(uniforms), vertexShader: wordVertexShader, fragmentShader: wordFragmentShader, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
      glow: new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.clone(uniforms), vertexShader: wordVertexShader, fragmentShader: glowFragmentShader, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
    }
  }, [atlas])
  const geometry = useMemo(() => makeGeometry(buildTypographyInstances({ petalCount: PETAL_COUNT, density })), [density])
  useFrame(({ clock }) => {
    const time = progressRef.current
    for (const material of [materials.solid, materials.glow]) {
      material.uniforms.uTime.value = time
      material.uniforms.uBreath.value = clock.elapsedTime
    }
    if (solidRef.current) solidRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.16) * 0.025
    if (glowRef.current) glowRef.current.rotation.y = solidRef.current?.rotation.y || 0
  })
  return (
    <group>
      <mesh ref={solidRef} geometry={geometry} material={materials.solid} frustumCulled={false} />
      <mesh ref={glowRef} geometry={geometry} material={materials.glow} frustumCulled={false} />
    </group>
  )
}