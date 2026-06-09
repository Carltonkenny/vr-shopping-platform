import { useRef, useState } from 'react'
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useUiStore } from '@/store/uiStore'
import { SHELF_POSITIONS, BOTTOM_SHELF_POSITIONS } from '@/utils/constants'
import { formatCurrency } from '@/utils/formatCurrency'

const THEME_COLORS = {
  'Electronics & Gadgets': '#4488ff',
  'Fashion & Clothing': '#ff4488',
  'Books & Stationery': '#e8a838',
  'Home & Furniture': '#8B4513',
  'Sports & Fitness': '#44bb66',
}

function HoverGlow({ position, color, isHovered }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.material.opacity = isHovered ? 0.25 + Math.sin(state.clock.elapsedTime * 2) * 0.08 : 0.06
    }
  })
  return (
    <mesh ref={ref} position={[position[0], position[1], position[2]]}>
      <boxGeometry args={[1.05, 0.01, 0.75]} />
      <meshBasicMaterial color={color} transparent opacity={0.06} depthWrite={false} />
    </mesh>
  )
}

function FloatingModel({ children }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.004
      ref.current.position.y = 0.16 + Math.sin(state.clock.elapsedTime * 1.2) * 0.025
    }
  })
  return <group ref={ref}>{children}</group>
}

function m(color, roughness, metalness) {
  return <meshStandardMaterial color={color} roughness={roughness ?? 0.3} metalness={metalness ?? 0} />
}

function BoxMesh({ position, size, color, roughness, metalness }) {
  return <mesh position={position}><boxGeometry args={size} /><meshStandardMaterial color={color} roughness={roughness ?? 0.3} metalness={metalness ?? 0} /></mesh>
}

function CylMesh({ position, size, color }) {
  return <mesh position={position}><cylinderGeometry args={size} /><meshStandardMaterial color={color} roughness={0.3} /></mesh>
}

function SphereMesh({ position, radius, color }) {
  return <mesh position={position}><sphereGeometry args={[radius, 16, 16]} /><meshStandardMaterial color={color} roughness={0.2} /></mesh>
}

// ==========================================
// PRODUCT-SPECIFIC 3D MODELS
// ==========================================

function EarbudsModel() {
  return (
    <FloatingModel>
      {/* Case */}
      <BoxMesh position={[0, 0.06, 0]} size={[0.3, 0.08, 0.2]} color="#222" roughness={0.2} metalness={0.6} />
      <BoxMesh position={[0, 0.1, 0]} size={[0.28, 0.02, 0.18]} color="#444" roughness={0.1} metalness={0.8} />
      {/* LED indicator */}
      <SphereMesh position={[0, 0.1, 0.12]} radius={0.015} color="#00ff88" />
      {/* Two earbud spheres */}
      <SphereMesh position={[-0.08, 0.12, -0.03]} radius={0.04} color="#1a1a1a" />
      <SphereMesh position={[0.08, 0.12, -0.03]} radius={0.04} color="#1a1a1a" />
    </FloatingModel>
  )
}

function SmartWatchModel() {
  return (
    <FloatingModel>
      {/* Watch face */}
      <CylMesh position={[0, 0.12, 0]} size={[0.18, 0.04, 32]} color="#222" />
      <CylMesh position={[0, 0.14, 0]} size={[0.16, 0.01, 32]} color="#111" />
      {/* Display */}
      <BoxMesh position={[0, 0.15, 0]} size={[0.2, 0.01, 0.16]} color="#3a7acc" roughness={0.1} />
      {/* Band top */}
      <BoxMesh position={[0, 0.17, 0]} size={[0.12, 0.01, 0.12]} color="#666" roughness={0.4} />
      {/* Band bottom */}
      <BoxMesh position={[0, 0.07, 0]} size={[0.12, 0.01, 0.12]} color="#666" roughness={0.4} />
      {/* Band strap loops */}
      <BoxMesh position={[0.08, 0.19, 0]} size={[0.02, 0.04, 0.08]} color="#555" />
      <BoxMesh position={[-0.08, 0.19, 0]} size={[0.02, 0.04, 0.08]} color="#555" />
    </FloatingModel>
  )
}

function KeyboardModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.06, 0]} size={[0.5, 0.05, 0.22]} color="#1a1a1a" roughness={0.2} metalness={0.5} />
      <BoxMesh position={[0, 0.07, 0]} size={[0.48, 0.02, 0.2]} color="#333" roughness={0.3} />
      {/* Key rows */}
      {[0, 1, 2, 3].map((row) => (
        <BoxMesh key={`krow-${row}`} position={[0, 0.09, -0.06 + row * 0.04]} size={[0.44, 0.015, 0.03]} color={`#${[3,4,5,6][row]}${[3,4,5,6][row]}${[3,4,5,6][row]}`} roughness={0.2} />
      ))}
      {/* RGB strip */}
      <BoxMesh position={[0, 0.06, 0.1]} size={[0.46, 0.008, 0.02]} color="#ff4488" roughness={0.1} />
    </FloatingModel>
  )
}

function HeadphonesModel() {
  return (
    <FloatingModel>
      {/* Headband */}
      <BoxMesh position={[0, 0.18, 0]} size={[0.3, 0.02, 0.04]} color="#333" roughness={0.2} metalness={0.6} />
      {/* Left cup */}
      <CylMesh position={[-0.14, 0.1, 0]} size={[0.09, 0.06, 16]} color="#444" />
      <CylMesh position={[-0.14, 0.1, 0.04]} size={[0.07, 0.02, 16]} color="#222" />
      {/* Right cup */}
      <CylMesh position={[0.14, 0.1, 0]} size={[0.09, 0.06, 16]} color="#444" />
      <CylMesh position={[0.14, 0.1, 0.04]} size={[0.07, 0.02, 16]} color="#222" />
    </FloatingModel>
  )
}

function TabletModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.16, 0]} size={[0.2, 0.3, 0.02]} color="#222" roughness={0.1} metalness={0.7} />
      <BoxMesh position={[0, 0.16, 0.015]} size={[0.17, 0.27, 0.01]} color="#4488ff" roughness={0.05} />
      <BoxMesh position={[0, 0.16, 0.025]} size={[0.14, 0.24, 0.005]} color="#88bbff" roughness={0.05} />
      <SphereMesh position={[0, 0.02, 0.012]} radius={0.015} color="#444" />
    </FloatingModel>
  )
}

function GamingMouseModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.05, -0.02]} size={[0.12, 0.06, 0.2]} color="#1a1a1a" roughness={0.2} metalness={0.5} />
      <BoxMesh position={[0, 0.07, -0.04]} size={[0.1, 0.03, 0.18]} color="#333" roughness={0.2} />
      <BoxMesh position={[0, 0.04, 0.08]} size={[0.06, 0.015, 0.03]} color="#ff4444" roughness={0.1} />
      <SphereMesh position={[0, 0.04, -0.06]} radius={0.025} color="#555" roughness={0.1} metalness={0.6} />
    </FloatingModel>
  )
}

// ==========================================
// FASHION MODELS
// ==========================================

function JacketModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.02, 0]} size={[0.05, 0.25, 8]} color="#555" />
      <BoxMesh position={[0, 0.15, 0]} size={[0.01, 0.28, 0.2]} color="#c0392b" roughness={0.6} />
      <BoxMesh position={[0, 0.15, 0.06]} size={[0.01, 0.24, 0.04]} color="#a93226" roughness={0.6} />
      <BoxMesh position={[0.05, 0.22, 0]} size={[0.08, 0.01, 0.08]} color="#e74c3c" roughness={0.5} />
      <BoxMesh position={[-0.05, 0.22, 0]} size={[0.08, 0.01, 0.08]} color="#e74c3c" roughness={0.5} />
    </FloatingModel>
  )
}

function SneakersModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.05, 0]} size={[0.08, 0.06, 0.25]} color="#222" roughness={0.5} />
      <BoxMesh position={[0, 0.08, 0.04]} size={[0.06, 0.04, 0.2]} color="#fff" roughness={0.6} />
      <BoxMesh position={[0, 0.03, 0]} size={[0.04, 0.02, 0.28]} color="#e74c3c" roughness={0.4} />
      <BoxMesh position={[0, 0.01, 0]} size={[0.08, 0.01, 0.2]} color="#eee" roughness={0.5} />
    </FloatingModel>
  )
}

function ShirtModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.08, 0]} size={[0.2, 0.16, 0.01]} color="#f5f5dc" roughness={0.7} />
      <BoxMesh position={[0, 0.15, 0]} size={[0.12, 0.02, 0.01]} color="#e8dcc8" roughness={0.7} />
      <BoxMesh position={[0, 0.13, 0]} size={[0.06, 0.02, 0.01]} color="#f0e6cc" roughness={0.7} />
    </FloatingModel>
  )
}

function LeatherJacketModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.02, 0]} size={[0.05, 0.25, 8]} color="#444" />
      <BoxMesh position={[0, 0.16, 0]} size={[0.01, 0.3, 0.22]} color="#1a1a1a" roughness={0.3} metalness={0.3} />
      <BoxMesh position={[0, 0.24, 0]} size={[0.01, 0.06, 0.1]} color="#222" roughness={0.3} metalness={0.4} />
      <BoxMesh position={[0, 0.04, 0]} size={[0.01, 0.02, 0.16]} color="#d4af37" roughness={0.2} metalness={0.7} />
    </FloatingModel>
  )
}

function ShoesModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[-0.06, 0.04, 0]} size={[0.06, 0.05, 0.22]} color="#2c1810" roughness={0.4} />
      <BoxMesh position={[0.06, 0.04, 0.01]} size={[0.06, 0.05, 0.22]} color="#2c1810" roughness={0.4} />
      <BoxMesh position={[0, 0.03, 0]} size={[0.14, 0.015, 0.26]} color="#1a0f08" roughness={0.3} />
      <BoxMesh position={[-0.06, 0.07, 0]} size={[0.04, 0.02, 0.15]} color="#3d2314" roughness={0.3} />
    </FloatingModel>
  )
}

function SunglassesModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.08, 0]} size={[0.2, 0.02, 0.01]} color="#d4af37" roughness={0.1} metalness={0.9} />
      <BoxMesh position={[-0.06, 0.07, 0]} size={[0.06, 0.03, 0.01]} color="#1a1a1a" roughness={0.1} />
      <BoxMesh position={[0.06, 0.07, 0]} size={[0.06, 0.03, 0.01]} color="#1a1a1a" roughness={0.1} />
      <BoxMesh position={[0, 0.06, 0]} size={[0.06, 0.01, 0.01]} color="#d4af37" roughness={0.1} metalness={0.9} />
    </FloatingModel>
  )
}

// ==========================================
// BOOKS & STATIONERY MODELS
// ==========================================

function BookModel({ colors }) {
  return (
    <FloatingModel>
      {colors.map((c, i) => (
        <BoxMesh key={`b-${i}`} position={[0, 0.03 + i * 0.07, 0]} size={[0.35 - i * 0.04, 0.06, 0.25 - i * 0.02]} color={c} roughness={0.5} />
      ))}
    </FloatingModel>
  )
}

function JournalModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.1, 0]} size={[0.25, 0.18, 0.04]} color="#5c3a21" roughness={0.5} />
      <BoxMesh position={[0, 0.1, 0.025]} size={[0.22, 0.15, 0.01]} color="#8B4513" roughness={0.3} metalness={0.2} />
      <BoxMesh position={[0, 0.1, -0.02]} size={[0.05, 0.04, 0.005]} color="#d4af37" roughness={0.2} metalness={0.6} />
    </FloatingModel>
  )
}

function PenModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.08, 0]} size={[0.02, 0.2, 8]} color="#1a1a2e" roughness={0.2} metalness={0.5} />
      <CylMesh position={[0, 0.19, 0]} size={[0.015, 0.04, 8]} color="#d4af37" roughness={0.1} metalness={0.8} />
      <BoxMesh position={[0, 0.22, 0]} size={[0.01, 0.02, 0.01]} color="#333" roughness={0.1} metalness={0.9} />
    </FloatingModel>
  )
}

function SciFiBookModel() {
  return (
    <FloatingModel>
      <BookModel colors={['#1a3a5c', '#1e4d7b']} />
      <SphereMesh position={[0, 0.18, 0.13]} radius={0.035} color="#ff6600" />
      <SphereMesh position={[-0.08, 0.22, -0.1]} radius={0.015} color="#fff" />
    </FloatingModel>
  )
}

function SketchbookModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.12, 0]} size={[0.28, 0.2, 0.03]} color="#fafaf0" roughness={0.6} />
      <BoxMesh position={[0, 0.12, -0.02]} size={[0.25, 0.17, 0.02]} color="#ddd" roughness={0.5} />
      <BoxMesh position={[0, 0.02, 0]} size={[0.04, 0.02, 0.03]} color="#555" roughness={0.3} metalness={0.5} />
    </FloatingModel>
  )
}

function BookLightModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.05, 0]} size={[0.03, 0.08, 8]} color="#444" roughness={0.2} metalness={0.5} />
      <BoxMesh position={[0, 0.1, 0.03]} size={[0.08, 0.02, 0.04]} color="#555" roughness={0.2} metalness={0.5} />
      <BoxMesh position={[0, 0.12, 0.05]} size={[0.05, 0.03, 0.02]} color="#fff8e0" roughness={0.1} />
      <SphereMesh position={[0, 0.12, 0.07]} radius={0.02} color="#ffdd88" />
    </FloatingModel>
  )
}

// ==========================================
// HOME & FURNITURE MODELS
// ==========================================

function ChairModel() {
  return (
    <FloatingModel>
      <CylMesh position={[-0.08, 0.05, -0.08]} size={[0.02, 0.22, 8]} color="#444" roughness={0.2} metalness={0.7} />
      <CylMesh position={[0.08, 0.05, -0.08]} size={[0.02, 0.22, 8]} color="#444" roughness={0.2} metalness={0.7} />
      <CylMesh position={[-0.08, 0.05, 0.08]} size={[0.02, 0.22, 8]} color="#444" roughness={0.2} metalness={0.7} />
      <CylMesh position={[0.08, 0.05, 0.08]} size={[0.02, 0.22, 8]} color="#444" roughness={0.2} metalness={0.7} />
      <BoxMesh position={[0, 0.17, 0]} size={[0.25, 0.02, 0.25]} color="#2c1810" roughness={0.5} />
      <BoxMesh position={[0, 0.24, 0.08]} size={[0.25, 0.15, 0.02]} color="#3d2314" roughness={0.5} />
      <BoxMesh position={[0, 0.18, -0.12]} size={[0.2, 0.03, 0.04]} color="#4d2b1a" roughness={0.5} />
    </FloatingModel>
  )
}

function OrganiserModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.06, 0]} size={[0.25, 0.1, 0.15]} color="#deb887" roughness={0.5} />
      <BoxMesh position={[-0.06, 0.1, 0.03]} size={[0.1, 0.02, 0.08]} color="#c9a96e" roughness={0.4} />
      <BoxMesh position={[0.06, 0.1, 0.03]} size={[0.1, 0.02, 0.08]} color="#c9a96e" roughness={0.4} />
      <BoxMesh position={[-0.06, 0.1, -0.04]} size={[0.1, 0.02, 0.08]} color="#c9a96e" roughness={0.4} />
      <BoxMesh position={[0.06, 0.1, -0.04]} size={[0.1, 0.02, 0.08]} color="#c9a96e" roughness={0.4} />
    </FloatingModel>
  )
}

function LampModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.03, 0]} size={[0.06, 0.04, 16]} color="#333" />
      <CylMesh position={[0, 0.08, 0]} size={[0.02, 0.08, 8]} color="#555" roughness={0.2} metalness={0.6} />
      <BoxMesh position={[-0.04, 0.16, 0]} size={[0.02, 0.08, 0.04]} color="#555" roughness={0.2} metalness={0.6} />
      <CylMesh position={[0, 0.21, 0]} size={[0.1, 0.01, 16]} color="#444" />
      <CylMesh position={[0, 0.2, -0.02]} size={[0.07, 0.06, 8]} color="#fff8e0" roughness={0.1} />
      <SphereMesh position={[0, 0.18, -0.05]} radius={0.02} color="#ffdd88" />
    </FloatingModel>
  )
}

function ClockModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.1, 0]} size={[0.15, 0.02, 32]} color="#fff" roughness={0.2} />
      <CylMesh position={[0, 0.1, 0.015]} size={[0.13, 0.005, 32]} color="#f0f0f0" roughness={0.1} />
      <BoxMesh position={[0, 0.11, 0]} size={[0.02, 0.08, 0.01]} color="#333" roughness={0.2} />
      <BoxMesh position={[0, 0.09, 0.06]} size={[0.01, 0.07, 0.01]} color="#333" roughness={0.2} />
    </FloatingModel>
  )
}

function PlantHangerModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.02, 0]} size={[0.06, 0.1, 8]} color="#8B4513" roughness={0.6} />
      <SphereMesh position={[0, 0.1, 0]} radius={0.08} color="#2d5a27" roughness={0.7} />
      <SphereMesh position={[0.03, 0.12, 0.02]} radius={0.05} color="#3a7a33" roughness={0.7} />
      <SphereMesh position={[-0.04, 0.13, -0.01]} radius={0.06} color="#4a8a43" roughness={0.7} />
    </FloatingModel>
  )
}

function MugSetModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[0, 0.02, 0]} size={[0.2, 0.02, 0.15]} color="#8B4513" roughness={0.4} />
      <CylMesh position={[-0.06, 0.1, -0.04]} size={[0.04, 0.08, 12]} color="#fff" roughness={0.2} />
      <CylMesh position={[0.06, 0.1, -0.04]} size={[0.04, 0.08, 12]} color="#e8e0d0" roughness={0.2} />
      <CylMesh position={[-0.06, 0.1, 0.04]} size={[0.04, 0.08, 12]} color="#f0e8d8" roughness={0.2} />
      <CylMesh position={[0.06, 0.1, 0.04]} size={[0.04, 0.08, 12]} color="#d8c8b0" roughness={0.2} />
    </FloatingModel>
  )
}

// ==========================================
// SPORTS & FITNESS MODELS
// ==========================================

function YogaMatModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.08, 0]} size={[0.08, 0.2, 8]} color="#2a7a4a" roughness={0.5} />
      <CylMesh position={[0, 0.02, 0]} size={[0.06, 0.03, 8]} color="#1a5a3a" roughness={0.5} />
      <BoxMesh position={[0, 0.18, 0.02]} size={[0.02, 0.02, 0.12]} color="#444" roughness={0.4} />
    </FloatingModel>
  )
}

function ResistanceBandModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.06, 0]} size={[0.08, 0.15, 8]} color="#ff4444" roughness={0.4} />
      <CylMesh position={[0, 0.06, 0.08]} size={[0.05, 0.03, 8]} color="#444" roughness={0.2} metalness={0.6} />
      <CylMesh position={[0, 0.06, -0.08]} size={[0.05, 0.03, 8]} color="#444" roughness={0.2} metalness={0.6} />
    </FloatingModel>
  )
}

function ShakerModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.08, 0]} size={[0.06, 0.15, 16]} color="#4488cc" roughness={0.2} />
      <CylMesh position={[0, 0.17, 0]} size={[0.04, 0.04, 16]} color="#fff" roughness={0.2} />
      <CylMesh position={[0, 0.2, 0]} size={[0.02, 0.03, 8]} color="#336699" roughness={0.2} />
      <BoxMesh position={[0, 0.01, 0]} size={[0.06, 0.01, 0.06]} color="#4488cc" roughness={0.2} />
    </FloatingModel>
  )
}

function JumpRopeModel() {
  return (
    <FloatingModel>
      <CylMesh position={[-0.06, 0.08, 0]} size={[0.02, 0.12, 8]} color="#222" roughness={0.2} metalness={0.6} />
      <CylMesh position={[0.06, 0.08, 0]} size={[0.02, 0.12, 8]} color="#222" roughness={0.2} metalness={0.6} />
      <CylMesh position={[0, 0.08, 0]} size={[0.015, 0.16, 8]} color="#e74c3c" roughness={0.5} />
    </FloatingModel>
  )
}

function GlovesModel() {
  return (
    <FloatingModel>
      <BoxMesh position={[-0.06, 0.06, 0]} size={[0.05, 0.1, 0.08]} color="#222" roughness={0.4} />
      <BoxMesh position={[0.06, 0.06, 0]} size={[0.05, 0.1, 0.08]} color="#222" roughness={0.4} />
      <BoxMesh position={[0, 0.04, 0]} size={[0.12, 0.015, 0.1]} color="#444" roughness={0.4} />
      <CylMesh position={[-0.06, 0.07, 0]} size={[0.02, 0.04, 8]} color="#ff4444" roughness={0.3} />
    </FloatingModel>
  )
}

function FoamRollerModel() {
  return (
    <FloatingModel>
      <CylMesh position={[0, 0.08, 0]} size={[0.07, 0.22, 16]} color="#2a2a3a" roughness={0.4} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <CylMesh key={`fr-${i}`} position={[0, 0.03 + i * 0.03, 0]} size={[0.065, 0.01, 16]} color="#3a3a4a" roughness={0.3} />
      ))}
    </FloatingModel>
  )
}

// ==========================================
// MODEL SELECTOR
// ==========================================
function getProductModel(name) {
  const models = {
    'Wireless Earbuds Pro': EarbudsModel,
    'Smart Watch Series 5': SmartWatchModel,
    'Mechanical Keyboard': KeyboardModel,
    'Noise Cancelling Headphones': HeadphonesModel,
    'Ultra Tablet Pro': TabletModel,
    'Gaming Mouse X1': GamingMouseModel,
    'Classic Denim Jacket': JacketModel,
    'Running Sneakers': SneakersModel,
    'Linen Shirt': ShirtModel,
    'Leather Biker Jacket': LeatherJacketModel,
    'Formal Oxford Shoes': ShoesModel,
    'Aviator Sunglasses': SunglassesModel,
    'Atomic Habits': () => <BookModel colors={['#c0392b', '#e74c3c', '#8B4513']} />,
    'Leather Journal A5': JournalModel,
    'Fountain Pen Set': PenModel,
    'Project Hail Mary': SciFiBookModel,
    'Premium Sketchbook A4': SketchbookModel,
    'LED Book Light': BookLightModel,
    'Ergonomic Desk Chair': ChairModel,
    'Bamboo Desk Organiser': OrganiserModel,
    'LED Desk Lamp': LampModel,
    'Minimalist Wall Clock': ClockModel,
    'Macrame Plant Hanger': PlantHangerModel,
    'Ceramic Coffee Mug Set': MugSetModel,
    'Yoga Mat Premium': YogaMatModel,
    'Resistance Band Set': ResistanceBandModel,
    'Protein Shaker 750ml': ShakerModel,
    'Speed Jump Rope': JumpRopeModel,
    'Training Gloves Pro': GlovesModel,
    'Foam Roller Elite': FoamRollerModel,
  }
  return models[name] || (() => <BoxMesh position={[0, 0.1, 0]} size={[0.3, 0.2, 0.2]} color="#555" roughness={0.4} />)
}

export function ProductOnShelf({ product, shopTheme }) {
  const setSelectedProduct = useUiStore((state) => state.setSelectedProduct)
  const [isHovered, setIsHovered] = useState(false)
  const accentColor = THEME_COLORS[shopTheme] ?? '#44bb66'
  const position = SHELF_POSITIONS[product.shelf_position] ?? BOTTOM_SHELF_POSITIONS[product.shelf_position] ?? SHELF_POSITIONS[1]
  const ProductModel = getProductModel(product.name)

  return (
    <group>
      <HoverGlow position={position} color={accentColor} isHovered={isHovered} />
      <group position={[position[0], position[1] + 0.04, position[2]]}>
        <BoxMesh position={[0, 0.005, 0]} size={[1, 0.01, 0.7]} color="#18181b" roughness={0.3} metalness={0.4} />
        {isHovered && (
          <BoxMesh position={[0, 0.008, 0]} size={[0.96, 0.007, 0.66]} color={accentColor} roughness={0.1} />
        )}
        <ProductModel />
      </group>
      <Html position={[position[0], position[1] + 0.45, position[2]]} center transform distanceFactor={4}>
        <div
          onClick={() => setSelectedProduct(product)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{ cursor: 'pointer' }}
          className="bg-gray-900/90 backdrop-blur border border-gray-700 hover:border-white/50 rounded-xl p-2.5 w-40 shadow-lg shadow-black/40 hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-200"
        >
          <div className="bg-gray-800/50 rounded-lg h-16 flex items-center justify-center mb-2 overflow-hidden">
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
            ) : (
              <div className="text-gray-600 text-2xl select-none">&#9632;</div>
            )}
          </div>
          <p className="text-xs font-semibold text-white truncate mb-0.5">{product.name}</p>
          <p className="text-xs font-bold text-indigo-400">{formatCurrency(product.price)}</p>
        </div>
      </Html>
    </group>
  )
}
