import { useRef, useState, useMemo } from 'react'

const THEME_COLORS = {
  'Electronics & Gadgets': '#4488ff',
  'Fashion & Clothing': '#ff4488',
  'Books & Stationery': '#e8a838',
  'Home & Furniture': '#8B4513',
  'Sports & Fitness': '#44bb66',
}
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useUiStore } from '@/store/uiStore'
import { SHELF_POSITIONS } from '@/utils/constants'
import { formatCurrency } from '@/utils/formatCurrency'

function ProductPedestal({ position, color, isHovered }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current && isHovered) {
      ref.current.material.emissiveIntensity = 0.15 + Math.sin(state.clock.elapsedTime * 3) * 0.08
    }
  })

  return (
    <group position={position}>
      {/* Base platform */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 0.04, 0.7]} />
        <meshStandardMaterial color="#18181b" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Glowing edge */}
      <mesh ref={ref} position={[0, 0.03, 0]}>
        <boxGeometry args={[0.95, 0.01, 0.65]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered ? 0.2 : 0.06}
          roughness={0.1}
        />
      </mesh>
    </group>
  )
}

function ProductModel({ productType, isHovered }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.003
      ref.current.position.y = 0.15 + Math.sin(state.clock.elapsedTime * 1.3) * 0.03
      ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2 + 1) * 0.02)
    }
  })

  // Product type determines 3D shape
  switch (productType) {
    case 'Electronics & Gadgets':
      return (
        <group ref={ref}>
          {/* Laptop/device shape */}
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.5, 0.04, 0.35]} />
            <meshStandardMaterial color="#333" roughness={0.2} metalness={0.7} />
          </mesh>
          {/* Screen glow */}
          <mesh position={[0, 0.22, -0.1]}>
            <boxGeometry args={[0.4, 0.12, 0.25]} />
            <meshStandardMaterial color={isHovered ? '#4488ff' : '#2244aa'} emissive="#4466cc" emissiveIntensity={0.3} roughness={0.1} />
          </mesh>
        </group>
      )
    case 'Fashion & Clothing':
      return (
        <group ref={ref}>
          {/* Clothing display */}
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[0.3, 0.5, 0.1]} />
            <meshStandardMaterial color="#e04040" roughness={0.4} />
          </mesh>
          <mesh position={[0.05, 0.2, 0]}>
            <boxGeometry args={[0.15, 0.3, 0.08]} />
            <meshStandardMaterial color="#cc3333" roughness={0.5} />
          </mesh>
        </group>
      )
    case 'Books & Stationery':
      return (
        <group ref={ref}>
          {/* Stack of books */}
          <mesh position={[0, 0.12, 0]}>
            <boxGeometry args={[0.4, 0.06, 0.3]} />
            <meshStandardMaterial color="#8B4513" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.19, 0.05]}>
            <boxGeometry args={[0.35, 0.05, 0.28]} />
            <meshStandardMaterial color="#A0522D" roughness={0.5} />
          </mesh>
          <mesh position={[-0.03, 0.25, -0.03]}>
            <boxGeometry args={[0.3, 0.04, 0.25]} />
            <meshStandardMaterial color="#6B3410" roughness={0.5} />
          </mesh>
        </group>
      )
    case 'Home & Furniture':
      return (
        <group ref={ref}>
          {/* Mini furniture */}
          <mesh position={[0, 0.15, 0]}>
            <boxGeometry args={[0.35, 0.25, 0.3]} />
            <meshStandardMaterial color="#5c3a21" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.06, -0.05]}>
            <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
            <meshStandardMaterial color="#444" roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[0.1, 0.06, 0.1]}>
            <cylinderGeometry args={[0.03, 0.03, 0.3, 8]} />
            <meshStandardMaterial color="#444" roughness={0.3} metalness={0.6} />
          </mesh>
        </group>
      )
    case 'Sports & Fitness':
      return (
        <group ref={ref}>
          {/* Dumbbell/gear shape */}
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.4, 8]} />
            <meshStandardMaterial color="#666" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[0.22, 0.15, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.1, 16]} />
            <meshStandardMaterial color="#555" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[-0.22, 0.15, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.1, 16]} />
            <meshStandardMaterial color="#555" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      )
    default:
      return (
        <group ref={ref}>
          <mesh>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshStandardMaterial color="#555" roughness={0.4} />
          </mesh>
        </group>
      )
  }
}

export function ProductOnShelf({ product, shopTheme }) {
  const setSelectedProduct = useUiStore((state) => state.setSelectedProduct)
  const [isHovered, setIsHovered] = useState(false)
  const position = SHELF_POSITIONS[product.shelf_position] ?? SHELF_POSITIONS[1]

  return (
    <group>
      {/* 3D display pedestal with glow */}
      <ProductPedestal position={position} color={THEME_COLORS[shopTheme] ?? '#44bb66'} isHovered={isHovered} />

      {/* Product 3D model */}
      <group position={[position[0], position[1] + 0.04, position[2]]}>
        <ProductModel productType={shopTheme} isHovered={isHovered} />
      </group>

      {/* Large interactive product card */}
      <Html position={[position[0], position[1] + 0.55, position[2]]} center transform distanceFactor={4}>
        <div
          onClick={() => setSelectedProduct(product)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{ cursor: 'pointer' }}
          className="bg-gray-900/90 backdrop-blur border border-gray-700 hover:border-white/50 rounded-xl p-3 w-44 shadow-lg shadow-black/40 hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-200"
        >
          {/* Product image area */}
          <div className="bg-gray-800/50 rounded-lg h-20 flex items-center justify-center mb-2 overflow-hidden">
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
            ) : (
              <div className="text-gray-600 text-3xl select-none">&#9632;</div>
            )}
          </div>
          <p className="text-sm font-semibold text-white truncate mb-1">{product.name}</p>
          <p className="text-sm font-bold text-indigo-400">{formatCurrency(product.price)}</p>
        </div>
      </Html>
    </group>
  )
}
