import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls } from '@react-three/drei'

function SphereMesh() {
  return (
    <Float speed={1.8} rotationIntensity={1.4} floatIntensity={2.2}>
      <mesh scale={2.1}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#60a5fa"
          emissive="#a855f7"
          emissiveIntensity={1.1}
          roughness={0.12}
          metalness={0.25}
          distort={0.36}
          speed={2.4}
        />
      </mesh>
    </Float>
  )
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 opacity-90">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 42 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={1.3} />
          <directionalLight position={[4, 3, 3]} intensity={2} color="#60a5fa" />
          <pointLight position={[-3, -2, 2]} intensity={2.4} color="#f472b6" />
          <SphereMesh />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} />
        </Suspense>
      </Canvas>
    </div>
  )
}