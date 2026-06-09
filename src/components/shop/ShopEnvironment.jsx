import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return { r: 26, g: 26, b: 46 }
  return { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
}

function darken(hex, pct) {
  const { r, g, b } = hexToRgb(hex)
  const f = 1 - pct
  return `rgb(${Math.max(8, Math.round(r * f))}, ${Math.max(8, Math.round(g * f))}, ${Math.max(8, Math.round(b * f))})`
}

function lighten(hex, pct) {
  const { r, g, b } = hexToRgb(hex)
  return `rgb(${Math.min(255, Math.round(r + (255 - r) * pct))}, ${Math.min(255, Math.round(g + (255 - g) * pct))}, ${Math.min(255, Math.round(b + (255 - b) * pct))})`
}

function WallPanel({ position, size, color }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} />
    </mesh>
  )
}

function FloorTile({ position, color }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position} receiveShadow>
      <planeGeometry args={[2.2, 2.2]} />
      <meshStandardMaterial color={color} roughness={0.55} metalness={0.08} />
    </mesh>
  )
}

function NeonStrip({ position, rotation, length, color }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.material.emissiveIntensity = 1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.4
    }
  })
  return (
    <mesh ref={ref} position={position} rotation={rotation}>
      <boxGeometry args={length} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} roughness={0.1} metalness={0.1} />
    </mesh>
  )
}

export function ShopEnvironment({ shopColor }) {
  const W = 20; const D = 22; const H = 10
  const HW = W / 2; const HD = D / 2

  const wallBase = useMemo(() => darken(shopColor, 0.7), [shopColor])
  const wallPanel = useMemo(() => darken(shopColor, 0.85), [shopColor])
  const trimGlow = useMemo(() => lighten(shopColor, 0.6), [shopColor])
  const floorA = useMemo(() => darken(shopColor, 0.75), [shopColor])
  const floorB = useMemo(() => darken(shopColor, 0.55), [shopColor])

  const tiles = useMemo(() => {
    const t = []
    for (let x = -9; x < 9; x += 2) {
      for (let z = -10; z < 10; z += 2) {
        t.push({
          pos: [x + 1, 0, z + 1],
          color: (Math.abs(Math.floor(x / 2)) + Math.abs(Math.floor(z / 2))) % 3 === 0 ? floorB : floorA,
        })
      }
    }
    return t
  }, [floorA, floorB])

  return (
    <group>
      {/* ============= FLOOR ============= */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color="#0a0a0f" roughness={0.8} />
      </mesh>
      {tiles.map((t, i) => (
        <FloorTile key={`tile-${i}`} position={t.pos} color={t.color} />
      ))}

      {/* Floor border glow line */}
      <NeonStrip position={[0, 0.0, -(HD - 0.3)]} rotation={[0, 0, 0]} length={[W - 1, 0.03, 0.06]} color={trimGlow} />
      <NeonStrip position={[0, 0.0, HD - 0.3]} rotation={[0, 0, 0]} length={[W - 1, 0.03, 0.06]} color={trimGlow} />

      {/* ============= BACK WALL (z=-11) ============= */}
      <WallPanel position={[0, H / 2, -HD]} size={[W, H, 0.3]} color={wallBase} />

      {/* Back wall feature panels */}
      {[-6.5, -2.5, 2, 6].map((x) => (
        <WallPanel key={`bp-${x}`} position={[x, H * 0.38, -(HD - 0.17)]} size={[3.2, H * 0.52, 0.03]} color={wallPanel} />
      ))}

      {/* Horizontal trim on back wall */}
      <NeonStrip position={[0, 0.3, -(HD - 0.17)]} rotation={[0, 0, 0]} length={[W - 2, 0.04, 0.04]} color={trimGlow} />
      <NeonStrip position={[0, H - 0.3, -(HD - 0.17)]} rotation={[0, 0, 0]} length={[W - 2, 0.04, 0.04]} color={trimGlow} />

      {/* ============= LEFT WALL (x=-10) ============= */}
      <WallPanel position={[-HW, H / 2, 0]} size={[0.3, H, D]} color={wallBase} />

      {[-8, -4, 0, 4, 8].map((z) => (
        <WallPanel
          key={`lw-${z}`}
          position={[-(HW - 0.17), H * 0.38, z]}
          size={[0.03, H * 0.45, 3.2]}
          color={wallPanel}
        />
      ))}

      <NeonStrip position={[-(HW - 0.17), 0.3, 0]} rotation={[0, 0, 0]} length={[0.04, 0.04, D - 2]} color={trimGlow} />

      {/* ============= RIGHT WALL (x=10) ============= */}
      <WallPanel position={[HW, H / 2, 0]} size={[0.3, H, D]} color={wallBase} />

      {[-8, -4, 0, 4, 8].map((z) => (
        <WallPanel
          key={`rw-${z}`}
          position={[HW - 0.17, H * 0.38, z]}
          size={[0.03, H * 0.45, 3.2]}
          color={wallPanel}
        />
      ))}

      <NeonStrip position={[HW - 0.17, 0.3, 0]} rotation={[0, 0, 0]} length={[0.04, 0.04, D - 2]} color={trimGlow} />

      {/* ============= FRONT WALL (z=11) with entrance ============= */}
      <WallPanel position={[-4.5, H / 2, HD]} size={[7, H, 0.3]} color={wallBase} />
      <WallPanel position={[4.5, H / 2, HD]} size={[7, H, 0.3]} color={wallBase} />
      <WallPanel position={[0, H - 1, HD]} size={[6, 2, 0.3]} color={wallBase} />

      {/* ============= ENTRANCE ARCHWAY ============= */}
      {/* Left pillar */}
      <mesh position={[-3.5, 2.8, HD + 0.15]}>
        <boxGeometry args={[0.35, 5.6, 0.2]} />
        <meshStandardMaterial color={trimGlow} roughness={0.2} metalness={0.5} emissive={trimGlow} emissiveIntensity={0.15} />
      </mesh>
      {/* Right pillar */}
      <mesh position={[3.5, 2.8, HD + 0.15]}>
        <boxGeometry args={[0.35, 5.6, 0.2]} />
        <meshStandardMaterial color={trimGlow} roughness={0.2} metalness={0.5} emissive={trimGlow} emissiveIntensity={0.15} />
      </mesh>
      {/* Arch top */}
      <mesh position={[0, 5.65, HD + 0.15]}>
        <boxGeometry args={[7.35, 0.3, 0.2]} />
        <meshStandardMaterial color={trimGlow} roughness={0.2} metalness={0.5} emissive={trimGlow} emissiveIntensity={0.15} />
      </mesh>

      {/* Entrance glow lights */}
      <NeonStrip position={[-3.3, 5.5, HD + 0.1]} rotation={[0, 0, Math.PI / 2]} length={[0.04, 0.8, 0.04]} color="#ffffff" />

      {/* ============= CEILING ============= */}
      <mesh position={[0, H, 0]} receiveShadow>
        <boxGeometry args={[W, 0.15, D]} />
        <meshStandardMaterial color="#111115" roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Ceiling coffered beams */}
      {[-6, -2, 2, 6].map((x) => (
        <mesh key={`cbeam-${x}`} position={[x, H - 0.1, 0]}>
          <boxGeometry args={[0.8, 0.2, D - 1]} />
          <meshStandardMaterial color="#1a1a22" roughness={0.6} metalness={0.1} />
        </mesh>
      ))}

      {/* Ceiling light panels */}
      {[-6, 0, 6].map((x) =>
        [-7, -3, 1, 5].map((z) => (
          <group key={`ceil-${x}-${z}`}>
            <mesh position={[x, H - 0.08, z]}>
              <boxGeometry args={[0.6, 0.04, 0.2]} />
              <meshStandardMaterial color="#444" roughness={0.2} metalness={0.8} />
            </mesh>
            <mesh position={[x, H - 0.12, z]}>
              <boxGeometry args={[0.4, 0.05, 0.12]} />
              <meshStandardMaterial color="#fffaf0" emissive="#fffaf0" emissiveIntensity={0.5} roughness={0.08} />
            </mesh>
          </group>
        ))
      )}

      {/* ============= BASEBOARD ============= */}
      {[
        [0, 0.15, -(HD - 0.05), W - 0.5, 0.1, 0.1],
        [0, 0.15, HD - 0.05, W - 0.5, 0.1, 0.1],
        [-(HW - 0.05), 0.15, 0, 0.1, 0.1, D - 0.5],
        [HW - 0.05, 0.15, 0, 0.1, 0.1, D - 0.5],
      ].map(([x, y, z, w, h, d], i) => (
        <mesh key={`baseboard-${i}`} position={[x, y, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color={trimGlow} roughness={0.25} metalness={0.4} />
        </mesh>
      ))}
    </group>
  )
}
