import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { ShopEnvironment } from './ShopEnvironment'
import { ShelfUnit } from './ShelfUnit'
import { ProductOnShelf } from '@/components/product/ProductOnShelf'

function ShopContents({ shopColor, products }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 5, 0]} intensity={1} />
      <pointLight position={[3, 3, -3]} intensity={0.6} />

      <ShopEnvironment shopColor={shopColor} />

      <ShelfUnit position={[-4, 0, -6]} />
      <ShelfUnit position={[0, 0, -6]} />
      <ShelfUnit position={[4, 0, -6]} />
      <ShelfUnit position={[-4, 0, 0]} />

      {products.map((product) => (
        <ProductOnShelf key={product.id} product={product} />
      ))}

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        maxPolarAngle={Math.PI / 2}
        target={[0, 2, -3]}
      />
    </>
  )
}

export function ShopScene({ shopColor, products }) {
  return (
    <Canvas
      camera={{ position: [0, 4, 8], fov: 60 }}
      gl={{ antialias: true }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    >
      <ShopContents shopColor={shopColor} products={products} />
    </Canvas>
  )
}
