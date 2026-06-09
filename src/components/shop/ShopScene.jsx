import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import { ShopEnvironment } from './ShopEnvironment'
import { ShelfUnit } from './ShelfUnit'
import { ProductOnShelf } from '@/components/product/ProductOnShelf'

function ShopSign({ name, color }) {
  return (
    <group position={[0, 6, -9.7]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[5, 1, 0.05]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[4.8, 0.8, 0.02]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.3} emissive={color} emissiveIntensity={0.2} />
      </mesh>
      <Html position={[0, 0, 0.05]} center transform distanceFactor={8}>
        <span className="text-white text-lg font-bold whitespace-nowrap tracking-wider" style={{ textShadow: '0 0 10px rgba(255,255,255,0.3)' }}>
          {name}
        </span>
      </Html>
    </group>
  )
}

function ShopContents({ shopColor, products, shopName }) {
  return (
    <>
      <fog attach="fog" args={['#0a0a14', 5, 25]} />

      <ambientLight intensity={0.3} />

      <pointLight position={[0, 7, 0]} intensity={1.5} color="#fff5e6" />
      <pointLight position={[-7, 3, -3]} intensity={0.4} color={shopColor} />
      <pointLight position={[7, 3, -3]} intensity={0.4} color={shopColor} />
      <pointLight position={[0, 3, 6]} intensity={0.5} color="#e8e0ff" />

      <ShopEnvironment shopColor={shopColor} />

      <ShopSign name={shopName} color={shopColor} />

      <ShelfUnit position={[-5, 0, -6]} />
      <ShelfUnit position={[0, 0, -6]} />
      <ShelfUnit position={[5, 0, -6]} />
      <ShelfUnit position={[-5, 0, 0]} />

      {products.map((product) => (
        <ProductOnShelf key={product.id} product={product} />
      ))}

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={3}
        maxDistance={15}
        target={[0, 2, -3]}
        dampingFactor={0.1}
      />
    </>
  )
}

export function ShopScene({ shopColor, products, shopName }) {
  return (
    <Canvas
      camera={{ position: [0, 4.5, 9], fov: 55 }}
      gl={{ antialias: true }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      shadows
    >
      <color attach="background" args={['#0a0a14']} />
      <ShopContents shopColor={shopColor} products={products} shopName={shopName} />
    </Canvas>
  )
}
