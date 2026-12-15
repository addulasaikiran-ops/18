import { MeshReflectorMaterial } from '@react-three/drei'

export default function ReflectiveFloor() {
  return (
    <group position={[0, -0.035, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[42, 42]} />
        <MeshReflectorMaterial
          blur={[420, 110]}
          resolution={512}
          mixBlur={1}
          mixStrength={1.05}
          roughness={0.24}
          depthScale={0.65}
          minDepthThreshold={0.35}
          maxDepthThreshold={1.25}
          color="#100910"
          metalness={0.72}
          mirror={0.48}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <planeGeometry args={[42, 42]} />
        <meshBasicMaterial color="#100810" transparent opacity={0.14} />
      </mesh>
    </group>
  )
}