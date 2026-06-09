import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import { ShopEnvironment } from './ShopEnvironment'
import { ShopDecorations } from './ShopDecorations'
import { ShelfUnit } from './ShelfUnit'
import { ProductOnShelf } from '@/components/product/ProductOnShelf'

function ShopSign({ name, color }) {
  return (
    <group position={[0, 6.5, -8.7]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[5, 1, 0.05]} />
        <meshStandardMaterial color="#18181b" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[4.8, 0.8, 0.02]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.3} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      <Html position={[0, 0, 0.05]} center transform distanceFactor={8}>
        <span className="text-white text-lg font-bold whitespace-nowrap tracking-wider" style={{ textShadow: '0 0 10px rgba(255,255,255,0.3)' }}>
          {name}
        </span>
      </Html>
    </group>
  )
}

function AccentLight({ position, color }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.15, 8, 8]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
    </mesh>
  )
}

function ShopContents({ shopColor, products, shopName }) {
  return (
    <>
      <fog attach="fog" args={['#0a0a0f', 10, 30]} />

      <ambientLight intensity={0.35} />
      <pointLight position={[0, 7, 0]} intensity={1.5} color="#fff5e6" castShadow />
      <pointLight position={[-6, 3, -5]} intensity={0.5} color={shopColor} />
      <pointLight position={[6, 3, -5]} intensity={0.5} color={shopColor} />
      <pointLight position={[0, 3, 6]} intensity={0.4} color="#e8e0ff" />

      <AccentLight position={[-3.2, 5.05, 9]} color={shopColor} />
      <AccentLight position={[3.2, 5.05, 9]} color={shopColor} />

      <ShopEnvironment shopColor={shopColor} />
      <ShopDecorations shopName={shopName} shopColor={shopColor} />
      <ShopSign name={shopName} color={shopColor} />

      <ShelfUnit position={[-5.5, 0, -7]} />
      <ShelfUnit position={[0, 0, -7]} />
      <ShelfUnit position={[5.5, 0, -7]} />
      <ShelfUnit position={[-5.5, 0, 0]} />

      {products.map((product) => (
        <ProductOnShelf key={product.id} product={product} />
      ))}

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        maxPolarAngle={Math.PI / 2.3}
        minDistance={2}
        maxDistance={14}
        target={[0, 2, -3]}
        dampingFactor={0.08}
      />
    </>
  )
}

export function ShopScene({ shopColor, products, shopName }) {
  return (
    <Canvas
      camera={{ position: [0, 3.5, 6], fov: 55 }}
      gl={{ antialias: true }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      shadows
    >
      <color attach="background" args={['#0a0a0f']} />
      <ShopContents shopColor={shopColor} products={products} shopName={shopName} />
    </Canvas>
  )
}
