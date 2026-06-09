import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, BrightnessContrast } from '@react-three/postprocessing'
import { ShopEnvironment } from './ShopEnvironment'
import { ShopDecorations } from './ShopDecorations'
import { ShelfUnit } from './ShelfUnit'
import { ProductOnShelf } from '@/components/product/ProductOnShelf'
import * as THREE from 'three'

const LIGHTING_PROFILES = {
  'Electronics & Gadgets': { ambient: 0.4, spotIntensity: 4, spotColor: '#e8f0ff', accentColor: '#4488ff' },
  'Fashion & Clothing':    { ambient: 0.5, spotIntensity: 3, spotColor: '#fff5ee', accentColor: '#ff6699' },
  'Books & Stationery':    { ambient: 0.45, spotIntensity: 2.5, spotColor: '#fff3e0', accentColor: '#ffaa33' },
  'Home & Furniture':      { ambient: 0.5, spotIntensity: 3.5, spotColor: '#fffdf5', accentColor: '#c89460' },
  'Sports & Fitness':      { ambient: 0.5, spotIntensity: 5, spotColor: '#f5fff5', accentColor: '#44bb66' },
}
const DEFAULT_LIGHTING = { ambient: 0.45, spotIntensity: 3, spotColor: '#fff8ee', accentColor: '#ff66aa' }

function ShopSign({ name, color }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1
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
        <meshStandardMaterial color={color} roughness={0.15} metalness={0.4} emissive={color} emissiveIntensity={0.3} />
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
  const count = 120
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
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.0002
      const pos = ref.current.geometry.attributes.position.array
      for (let i = 0; i < count; i++) {
        pos[i * 3 + 1] += 0.0015
        if (pos[i * 3 + 1] > 8) pos[i * 3 + 1] = 0
      }
      ref.current.geometry.attributes.position.needsUpdate = true
    }
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#ffffff" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function ShopContents({ shopColor, products, shopName, shopTheme }) {
  const profile = LIGHTING_PROFILES[shopTheme] || DEFAULT_LIGHTING

  return (
    <>
      <fog attach="fog" args={['#060610', 15, 40]} />
      <ambientLight intensity={profile.ambient} />
      <spotLight position={[0, 8.5, -4]} angle={0.7} penumbra={0.3} intensity={profile.spotIntensity} color={profile.spotColor} distance={22} />
      <pointLight position={[-8, 4, -5]} intensity={1} color={profile.accentColor} distance={16} />
      <pointLight position={[8, 4, -5]} intensity={1} color={profile.accentColor} distance={16} />
      <pointLight position={[0, 2.5, 8]} intensity={0.6} color="#f0e8ff" distance={12} />

      <ShopEnvironment shopColor={shopColor} />
      <ShopDecorations shopName={shopName} shopColor={shopColor} />
      <ShopSign name={shopName} color={shopColor} />
      <FloatingParticles />
      <Sparkles count={20} scale={[16, 6, 16]} size={3} speed={0.15} opacity={0.12} color={profile.accentColor} />

      <ShelfUnit position={[-6, 0, -8]} />
      <ShelfUnit position={[0, 0, -8]} />
      <ShelfUnit position={[6, 0, -8]} />
      <ShelfUnit position={[-6, 0, 0]} />

      {products.map((product) => (
        <ProductOnShelf key={product.id} product={product} shopTheme={shopTheme} />
      ))}

      <OrbitControls enablePan={true} enableZoom={true} maxPolarAngle={Math.PI / 2.3} minDistance={3} maxDistance={15} target={[0, 2.5, -4]} dampingFactor={0.06} minPolarAngle={0.3} />
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.35} luminanceSmoothing={0.85} intensity={0.5} radius={0.5} mipmapBlur />
        <BrightnessContrast brightness={0.08} contrast={0.12} />
        <Vignette darkness={0.35} offset={0.35} />
      </EffectComposer>
    </>
  )
}

export function ShopScene({ shopColor, products, shopName, shopTheme }) {
  return (
    <Canvas
      camera={{ position: [0, 4, 8], fov: 50 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.4 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#060610']} />
      <ShopContents shopColor={shopColor} products={products} shopName={shopName} shopTheme={shopTheme} />
    </Canvas>
  )
}
