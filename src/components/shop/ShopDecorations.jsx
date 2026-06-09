import { useMemo } from 'react'
import { Html } from '@react-three/drei'

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return { r: 26, g: 26, b: 46 }
  return { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
}

function darken(hex, pct) {
  const { r, g, b } = hexToRgb(hex)
  return `rgb(${Math.max(8, Math.round(r * (1 - pct)))}, ${Math.max(8, Math.round(g * (1 - pct)))}, ${Math.max(8, Math.round(b * (1 - pct)))})`
}

function Box({ position, size, color, emissive, emissiveIntensity }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={emissive || color}
        emissiveIntensity={emissiveIntensity || 0}
        roughness={0.4}
        metalness={0.2}
      />
    </mesh>
  )
}

function Cylinder({ position, size, color, emissive, emissiveIntensity }) {
  return (
    <mesh position={position}>
      <cylinderGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={emissive || color}
        emissiveIntensity={emissiveIntensity || 0}
        roughness={0.3}
      />
    </mesh>
  )
}

function Sphere({ position, radius, color, emissive, emissiveIntensity }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive || color}
        emissiveIntensity={emissiveIntensity || 0}
        roughness={0.2}
      />
    </mesh>
  )
}

// ==========================================
// TECHVAULT — Electronics & Gadgets
// ==========================================
function TechVaultDecorations({ color }) {
  return (
    <group>
      {/* Giant wall screen */}
      <Box position={[-6, 4, -8.7]} size={[5, 3, 0.05]} color="#0a0a0f" />
      <Box position={[-6, 4, -8.68]} size={[4.6, 2.6, 0.02]} color="#1a3a5c" emissive="#2a5a9c" emissiveIntensity={0.3} />
      <Box position={[-6, 3.9, -8.66]} size={[4.4, 2.2, 0.01]} color="#3a7acc" emissive="#3a7acc" emissiveIntensity={0.15} />
      {/* Screen content - product display */}
      <Html position={[-6, 4, -8.64]} center distanceFactor={10}>
        <div className="bg-gradient-to-br from-blue-900/90 to-indigo-900/90 rounded p-2 text-center w-40">
          <p className="text-blue-400 text-xs font-mono mb-1">LIVE DEMO</p>
          <p className="text-white text-xs font-bold">4K Quantum Display</p>
          <p className="text-blue-300 text-[10px]">₹24,999</p>
        </div>
      </Html>

      {/* LED strip along back wall */}
      {[-7, -5, -3, -1, 1, 3, 5, 7].map((x, i) => (
        <Box
          key={`led-${i}`}
          position={[x, 0.3, -8.6]}
          size={[0.12, 0.06, 0.12]}
          color={i % 2 === 0 ? '#00ff88' : '#0088ff'}
          emissive={i % 2 === 0 ? '#00ff88' : '#0088ff'}
          emissiveIntensity={0.8}
        />
      ))}

      {/* Tech bench / display table */}
      <Box position={[6, 0.8, -6]} size={[3, 0.08, 2]} color="#1a1a1a" />
      {/* Bench legs */}
      <Cylinder position={[5, 0.4, -5.3]} size={[0.08, 0.8, 8]} color="#333" />
      <Cylinder position={[7, 0.4, -5.3]} size={[0.08, 0.8, 8]} color="#333" />
      <Cylinder position={[5, 0.4, -6.7]} size={[0.08, 0.8, 8]} color="#333" />
      <Cylinder position={[7, 0.4, -6.7]} size={[0.08, 0.8, 8]} color="#333" />

      {/* Gadgets on the bench */}
      <Box position={[5.5, 1, -5.8]} size={[0.4, 0.15, 0.3]} color="#222" />
      <Cylinder position={[6.3, 1.1, -5.8]} size={[0.15, 0.25, 16]} color="#444" emissive="#44ff88" emissiveIntensity={0.3} />
      <Box position={[7, 1.05, -6.2]} size={[0.5, 0.1, 0.35]} color="#333" />
      <Sphere position={[6.5, 1.15, -6.5]} radius={0.08} color="#ff4444" emissive="#ff4444" emissiveIntensity={0.5} />

      {/* Display pedestals with glowing tops */}
      {[-3, 0, 3].map((x, i) => (
        <group key={`pedestal-${i}`}>
          <Cylinder position={[x, 0.5, -4]} size={[0.25, 1, 16]} color="#1a1a1a" />
          <Box position={[x, 1.02, -4]} size={[0.6, 0.04, 0.6]} color="#222" />
          <Box position={[x, 1.04, -4]} size={[0.52, 0.02, 0.52]} color={color} emissive={color} emissiveIntensity={0.3} />
          <Sphere position={[x, 1.3, -4]} radius={0.1} color="#fff" emissive="#fff" emissiveIntensity={0.2} />
        </group>
      ))}

      {/* Tech-themed wall panels */}
      {[-4, 4].map((x) => (
        <Box key={`panel-${x}`} position={[x, 5.5, -8.6]} size={[1.5, 1.2, 0.02]} color="#111" emissive={color} emissiveIntensity={0.05} />
      ))}

      {/* Floor LED accent lines */}
      <Box position={[-6, 0.01, -5]} size={[0.08, 0.01, 8]} color={color} emissive={color} emissiveIntensity={0.3} />
      <Box position={[6, 0.01, -5]} size={[0.08, 0.01, 8]} color={color} emissive={color} emissiveIntensity={0.3} />
    </group>
  )
}

// ==========================================
// STYLEHAVEN — Fashion & Clothing
// ==========================================
function StyleHavenDecorations({ color }) {
  return (
    <group>
      {/* Mannequin forms */}
      {[-5, 0, 5].map((x, i) => (
        <group key={`mann-${i}`} position={[x, 0, -4]}>
          <Cylinder position={[0, 1.6, 0]} size={[0.15, 2.2, 16]} color="#e8d5c4" />
          <Sphere position={[0, 2.8, 0]} radius={0.22} color="#e8d5c4" />
          <Cylinder position={[0, 0.4, 0]} size={[0.22, 0.4, 16]} color="#333" />
        </group>
      ))}

      {/* Clothing rack */}
      <Cylinder position={[6, 1.2, -5]} size={[0.06, 2.4, 16]} color="#555" />
      <Cylinder position={[6, 2.3, -5]} size={[0.06, 2.4, 16]} color="#555" />
      <Box position={[6, 2.5, -5]} size={[0.06, 0.06, 3]} color="#666" />
      {/* Hanging clothes */}
      <Box position={[5.7, 2, -6]} size={[0.02, 0.8, 0.5]} color="#ff6b6b" />
      <Box position={[6.3, 2, -5.5]} size={[0.02, 0.7, 0.5]} color="#4ecdc4" />
      <Box position={[5.7, 2, -4.5]} size={[0.02, 0.9, 0.5]} color="#ffe66d" />

      {/* Wall mirror */}
      <Box position={[-7, 3, -7]} size={[0.02, 2.5, 1.2]} color="#8899aa" emissive="#8899aa" emissiveIntensity={0.05} />
      <Box position={[-7, 3, -7]} size={[0.04, 2.3, 1]} color="#aabbcc" emissive="#aabbcc" emissiveIntensity={0.02} />

      {/* Runway marks on floor */}
      {[-6, -4, -2, 0, 2, 4, 6].map((z, i) => (
        <Box key={`runway-${i}`} position={[0, 0.01, z]} size={[4, 0.005, 0.3]} color={i % 2 ? '#444' : '#555'} />
      ))}

      {/* Spotlights hanging */}
      {[-4, 0, 4].map((x) => (
        <group key={`spot-${x}`}>
          <Cylinder position={[x, 7.3, -3]} size={[0.05, 0.4, 8]} color="#333" />
          <Cylinder position={[x, 7.05, -3]} size={[0.12, 0.08, 8]} color="#555" />
          <Sphere position={[x, 7.01, -3]} radius={0.06} color="#fff8e0" emissive="#fff8e0" emissiveIntensity={0.7} />
        </group>
      ))}
    </group>
  )
}

// ==========================================
// PAGETURNER — Books & Stationery
// ==========================================
function PageTurnerDecorations({ color }) {
  const bookColors = useMemo(() => ['#c0392b', '#2980b9', '#27ae60', '#f39c12', '#8e44ad', '#e74c3c', '#1abc9c', '#d35400', '#2c3e50', '#e67e22'], [])
  const books = useMemo(() => {
    const b = []
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 12; col++) {
        b.push({
          position: [-5.5 + col * 1, 1.8 - row * 0.6, -8.5],
          size: [0.15, 0.5 + (Math.sin(row * 7 + col * 3) * 0.15 + 0.15), 0.35],
          color: bookColors[(row * 12 + col) % bookColors.length],
        })
      }
    }
    return b
  }, [bookColors])

  return (
    <group>
      {/* Bookshelf on back wall */}
      <Box position={[0, 1.8, -8]} size={[13, 4, 0.4]} color="#3d2817" />
      {/* Shelf dividers */}
      {[0.5, 1.2, 1.9, 2.6].map((y, i) => (
        <Box key={`sdiv-${i}`} position={[0, y, -8]} size={[12.8, 0.04, 0.38]} color="#5c3a21" />
      ))}
      {/* Books */}
      {books.map((b, i) => (
        <Box key={`book-${i}`} position={b.position} size={b.size} color={b.color} />
      ))}

      {/* Reading lamp on side table */}
      <Box position={[6.5, 0.6, -2]} size={[0.6, 1, 0.6]} color="#5c3a21" />
      <Cylinder position={[6.5, 1.2, -2]} size={[0.06, 0.3, 16]} color="#d4a574" />
      <Cylinder position={[6.5, 1.4, -2]} size={[0.15, 0.12, 8]} color="#e8c885" emissive="#ffdd99" emissiveIntensity={0.6} />

      {/* Cozy armchair */}
      <Box position={[-3, 0.5, 5]} size={[1.2, 0.6, 1]} color="#8B4513" />
      <Box position={[-3, 0.9, 5.4]} size={[1.2, 0.5, 0.3]} color="#A0522D" />
      <Box position={[-2.4, 0.9, 5.5]} size={[0.3, 0.5, 0.3]} color="#A0522D" />
      <Box position={[-3.6, 0.9, 5.5]} size={[0.3, 0.5, 0.3]} color="#A0522D" />

      {/* Wall clock */}
      <Box position={[3, 5, -8.6]} size={[0.03, 0.8, 0.6]} color="#e8d5c4" />
      <Cylinder position={[3, 5, -8.58]} size={[0.25, 0.02, 32]} color="#333" />

      {/* Reading rug */}
      <Box position={[-3, 0.005, 3.5]} size={[3, 0.005, 2.5]} color={color} />
    </group>
  )
}

// ==========================================
// NESTCRAFT — Home & Furniture
// ==========================================
function NestCraftDecorations({ color }) {
  return (
    <group>
      {/* Wall art / frames */}
      {[-5, 0, 5].map((x, i) => (
        <group key={`art-${i}`}>
          <Box position={[x, 5, -8.62]} size={[1.2, 1, 0.02]} color="#333" />
          <Box position={[x, 5, -8.6]} size={[1, 0.8, 0.01]} color={i === 0 ? '#ff6b6b' : i === 1 ? '#4ecdc4' : '#ffe66d'} />
        </group>
      ))}

      {/* Potted plants */}
      <Cylinder position={[-7, 0.3, -4]} size={[0.25, 0.4, 8]} color="#8B4513" />
      <Sphere position={[-7, 0.8, -4]} radius={0.35} color="#2d5a27" />
      <Cylinder position={[7, 0.3, 4]} size={[0.2, 0.35, 8]} color="#8B4513" />
      <Sphere position={[7, 0.75, 4]} radius={0.3} color="#1e4d1e" />

      {/* Area rug */}
      <Box position={[0, 0.003, 3]} size={[8, 0.003, 5]} color={'#8B4513'} />
      <Box position={[0, 0.004, 3]} size={[7.2, 0.003, 4.2]} color={'#A0522D'} />
      <Box position={[0, 0.005, 3]} size={[6.4, 0.003, 3.4]} color={'#D2691E'} />

      {/* Display centerpiece table */}
      <Box position={[0, 0.6, 1]} size={[1.5, 0.06, 1]} color="#3d2817" />
      <Cylinder position={[-0.6, 0.3, 0.6]} size={[0.06, 0.6, 8]} color="#3d2817" />
      <Cylinder position={[0.6, 0.3, 0.6]} size={[0.06, 0.6, 8]} color="#3d2817" />
      <Cylinder position={[-0.6, 0.3, 1.4]} size={[0.06, 0.6, 8]} color="#3d2817" />
      <Cylinder position={[0.6, 0.3, 1.4]} size={[0.06, 0.6, 8]} color="#3d2817" />
      {/* Vase */}
      <Cylinder position={[0, 0.85, 1]} size={[0.1, 0.25, 12]} color="#e8d5c4" />
      <Sphere position={[0, 1.1, 1]} radius={0.06} color={color} />

      {/* Showroom pedestal */}
      <Box position={[-4, 0.3, 3]} size={[1.2, 0.5, 1.2]} color="#1a1a1a" />
      <Box position={[-4, 0.56, 3]} size={[1, 0.03, 1]} color="#333" />
    </group>
  )
}

// ==========================================
// ACTIVEEDGE — Sports & Fitness
// ==========================================
function ActiveEdgeDecorations({ color }) {
  return (
    <group>
      {/* Dumbbell rack */}
      <Box position={[6, 0.4, -5]} size={[2.5, 0.8, 0.4]} color="#333" />
      {[-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((dx, i) => (
        <group key={`db-${i}`}>
          <Cylinder position={[6 + dx * 0.3, 0.9, -5]} size={[0.08 + i * 0.01, 0.15 + i * 0.02, 8]} color="#555" />
          <Box position={[6 + dx * 0.3 - 0.12, 0.9, -5]} size={[0.1, 0.12, 0.1]} color="#777" />
          <Box position={[6 + dx * 0.3 + 0.12, 0.9, -5]} size={[0.1, 0.12, 0.1]} color="#777" />
        </group>
      ))}

      {/* Gym bench */}
      <Box position={[-5, 0.3, 3]} size={[1.8, 0.1, 0.6]} color="#333" />
      <Box position={[-5, 0.55, 3]} size={[1.8, 0.05, 0.5]} color="#e53935" />
      <Cylinder position={[-5.8, 0.15, 3]} size={[0.05, 0.3, 8]} color="#555" />
      <Cylinder position={[-4.2, 0.15, 3]} size={[0.05, 0.3, 8]} color="#555" />
      <Cylinder position={[-5.8, 0.15, 3.25]} size={[0.05, 0.3, 8]} color="#555" />
      <Cylinder position={[-4.2, 0.15, 3.25]} size={[0.05, 0.3, 8]} color="#555" />

      {/* Wall-mounted exercise chart */}
      <Box position={[3, 3.5, -8.62]} size={[1.5, 2, 0.02]} color="#1a1a1a" />
      <Box position={[3, 3.5, -8.6]} size={[1.3, 1.8, 0.01]} color={color} emissive={color} emissiveIntensity={0.05} />

      {/* Water station */}
      <Box position={[-6, 0.6, -3]} size={[0.6, 1, 0.4]} color="#4488cc" />
      <Cylinder position={[-6, 1.2, -3]} size={[0.05, 0.15, 8]} color="#aaa" />
      <Box position={[-6, 1.3, -3]} size={[0.08, 0.05, 0.08]} color="#88ccff" />

      {/* Storage lockers */}
      {[0, 1].map((row) =>
        [-2, -1, 0, 1, 2].map((col) => (
          <Box
            key={`locker-${row}-${col}`}
            position={[col * 1.2, 0.5 + row * 1.5, -8.5]}
            size={[0.9, 1.2, 0.25]}
            color={(row + col) % 2 ? '#444' : '#3a3a3a'}
          />
        ))
      )}

      {/* Floor sports markings */}
      <Box position={[0, 0.006, 4]} size={[8, 0.003, 6]} color="#333" />
      <Box position={[0, 0.006, 4]} size={[7.5, 0.003, 0.15]} color={color} />
      <Box position={[0, 0.006, 4]} size={[0.15, 0.003, 5.5]} color={color} />

      {/* Ceiling pull-up bar */}
      <Cylinder position={[4, 7.3, -2]} size={[0.06, 1.5, 16]} color="#666" />
    </group>
  )
}

// ==========================================
// CHECKOUT COUNTER (Rendered in every shop)
// ==========================================
function CheckoutCounter({ color }) {
  return (
    <group position={[-7, 0, 8]}>
      {/* Counter body */}
      <Box position={[0, 0.6, 0]} size={[2, 1.2, 0.8]} color={darken(color, 0.7)} roughness={0.4} metalness={0.2} />
      {/* Counter top */}
      <Box position={[0, 1.2, 0]} size={[2.2, 0.04, 1]} color={color} roughness={0.2} metalness={0.3} emissive={color} emissiveIntensity={0.05} />
      {/* Cash register */}
      <Box position={[-0.5, 1.35, -0.15]} size={[0.4, 0.25, 0.3]} color="#222" roughness={0.2} metalness={0.5} />
      <Box position={[-0.5, 1.5, -0.15]} size={[0.25, 0.04, 0.2]} color="#111" roughness={0.1} metalness={0.6} />
      {/* Card terminal */}
      <Box position={[0.4, 1.3, -0.2]} size={[0.15, 0.1, 0.06]} color="#333" roughness={0.2} metalness={0.4} />
      <Box position={[0.4, 1.33, -0.23]} size={[0.1, 0.06, 0.01]} color="#4488ff" roughness={0.1} />
    </group>
  )
}

// ==========================================
// DECORATIONS SELECTOR
// ==========================================
export function ShopDecorations({ shopName, shopColor }) {
  const decor = (() => {
    switch (shopName) {
      case 'TechVault': return <TechVaultDecorations color={shopColor} />
      case 'StyleHaven': return <StyleHavenDecorations color={shopColor} />
      case 'PageTurner': return <PageTurnerDecorations color={shopColor} />
      case 'NestCraft': return <NestCraftDecorations color={shopColor} />
      case 'ActiveEdge': return <ActiveEdgeDecorations color={shopColor} />
      default: return null
    }
  })()
  return (
    <group>
      {decor}
      <CheckoutCounter color={shopColor} />
    </group>
  )
}
