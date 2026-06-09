import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, BrightnessContrast } from '@react-three/postprocessing'
import { ShopEnvironment } from './ShopEnvironment'
import { ShopDecorations } from './ShopDecorations'
import { ShelfUnit } from './ShelfUnit'
import { ProductOnShelf } from '@/components/product/ProductOnShelf'
import * as THREE from 'three'

function ShopSign({ name, color }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.material.emissiveIntensity = 0.25 + Math.sin(state.clock.elapsedTime * 1.5) * 0.08
    }
  })

  return (
    <group position={[0, 7.2, -10.7]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[5.5, 1.1, 0.06]} />
        <meshStandardMaterial color="#0f0f15" roughness={0.2} metalness={0.6} />
      </mesh>
      <mesh ref={ref} position={[0, 0, 0.04]}>
        <boxGeometry args={[5.2, 0.85, 0.02]} />
        <meshStandardMaterial color={color} roughness={0.15} metalness={0.4} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      <Html position={[0, 0, 0.06]} center transform distanceFactor={10}>
        <span className="text-white text-xl font-bold whitespace-nowrap tracking-widest select-none" style={{ textShadow: '0 0 20px rgba(255,255,255,0.4), 0 0 40px rgba(255,255,255,0.2)' }}>
          {name}
        </span>
      </Html>
    </group>
  )
}

function FloatingParticles() {
  const count = 200
  const ref = useRef()
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = Math.random() * 7
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18
    }
    return pos
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.0003
      const pos = ref.current.geometry.attributes.position.array
      for (let i = 0; i < count; i++) {
        pos[i * 3 + 1] += 0.002
        if (pos[i * 3 + 1] > 8) pos[i * 3 + 1] = 0
      }
      ref.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#ffffff" transparent opacity={0.4} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function AccentLight({ position, color }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 3 + position[0]) * 0.1
      ref.current.scale.setScalar(s)
    }
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.12, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} roughness={0.1} />
    </mesh>
  )
}

function ShopContents({ shopColor, products, shopName, shopTheme }) {
  return (
    <>
      <fog attach="fog" args={['#05050a', 12, 35]} />

      {/* Ambient base */}
      <ambientLight intensity={0.25} />

      {/* Main overhead */}
      <spotLight position={[0, 8.5, -4]} angle={0.6} penumbra={0.4} intensity={3} color="#fff8ee" castShadow distance={20} />

      {/* Rim lights */}
      <pointLight position={[-8, 5, -4]} intensity={0.8} color={shopColor} distance={15} />
      <pointLight position={[8, 5, -4]} intensity={0.8} color={shopColor} distance={15} />
      <pointLight position={[0, 3, 8]} intensity={0.5} color="#e8e0ff" distance={10} />

      {/* Entrance accent */}
      <AccentLight position={[-3.3, 5.2, 10.8]} color={shopColor} />
      <AccentLight position={[3.3, 5.2, 10.8]} color={shopColor} />

      {/* Environment */}
      <ShopEnvironment shopColor={shopColor} />
      <ShopDecorations shopName={shopName} shopColor={shopColor} />
      <ShopSign name={shopName} color={shopColor} />

      {/* Floating dust particles */}
      <FloatingParticles />

      {/* Subtle sparkle accents */}
      <Sparkles count={30} scale={[16, 6, 16]} size={3} speed={0.2} opacity={0.15} color={shopColor} />

      {/* Shelves */}
      <ShelfUnit position={[-6, 0, -8]} />
      <ShelfUnit position={[0, 0, -8]} />
      <ShelfUnit position={[6, 0, -8]} />
      <ShelfUnit position={[-6, 0, 0]} />

      {/* Products */}
      {products.map((product) => (
        <ProductOnShelf key={product.id} product={product} shopTheme={shopTheme} />
      ))}

      {/* Camera controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        maxPolarAngle={Math.PI / 2.3}
        minDistance={3}
        maxDistance={15}
        target={[0, 2.5, -4]}
        dampingFactor={0.06}
        minPolarAngle={0.3}
      />

      {/* Post-processing for cinematic glow */}
      <EffectComposer multisampling={8}>
        <Bloom
          luminanceThreshold={0.4}
          luminanceSmoothing={0.9}
          intensity={0.6}
          radius={0.5}
          mipmapBlur
        />
        <BrightnessContrast brightness={0.05} contrast={0.1} />
        <Vignette darkness={0.4} offset={0.3} />
      </EffectComposer>
    </>
  )
}

export function ShopScene({ shopColor, products, shopName, shopTheme }) {
  return (
    <Canvas
      camera={{ position: [0, 4, 8], fov: 50 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      shadows
    >
      <color attach="background" args={['#05050a']} />
      <ShopContents shopColor={shopColor} products={products} shopName={shopName} shopTheme={shopTheme} />
    </Canvas>
  )
}
