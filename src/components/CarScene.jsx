import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, Grid } from '@react-three/drei'
import GTICar from './GTICar'

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[8, 10, 5]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={40}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />
      <directionalLight position={[-6, 4, -4]} intensity={0.5} />
      <pointLight position={[0, 6, 0]} intensity={0.3} color="#fff5e0" />
    </>
  )
}

function FloorGrid() {
  return (
    <>
      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.55}
        scale={14}
        blur={2.5}
        far={2}
        color="#000000"
      />
      <Grid
        position={[0, -0.01, 0]}
        args={[30, 30]}
        cellSize={0.5}
        cellThickness={0.4}
        cellColor="#222"
        sectionSize={2}
        sectionThickness={0.8}
        sectionColor="#333"
        fadeDistance={18}
        fadeStrength={1.5}
        infiniteGrid
      />
    </>
  )
}

export default function CarScene({ colors, parts, generation }) {
  return (
    <Canvas
      shadows
      camera={{ position: [4.5, 2.2, 4.5], fov: 42, near: 0.1, far: 100 }}
      gl={{ antialias: true, toneMapping: 4, toneMappingExposure: 1.1 }}
      style={{ background: 'transparent' }}
    >
      <SceneLights />

      <Suspense fallback={null}>
        <Environment preset="city" />

        <GTICar colors={colors} parts={parts} generation={generation} />

        <FloorGrid />
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={3}
        maxDistance={12}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI / 2 - 0.05}
        autoRotate
        autoRotateSpeed={0.6}
        target={[0, 0.5, 0]}
      />
    </Canvas>
  )
}
