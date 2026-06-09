import { useMemo } from 'react'

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return { r: 26, g: 26, b: 46 }
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  }
}

function darken(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  return `rgb(${Math.max(0, r - amount)}, ${Math.max(0, g - amount)}, ${Math.max(0, b - amount)})`
}

function lighten(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  return `rgb(${Math.min(255, r + amount)}, ${Math.min(255, g + amount)}, ${Math.min(255, b + amount)})`
}

export function ShopEnvironment({ shopColor }) {
  const wallColor = useMemo(() => darken(shopColor, 50), [shopColor])
  const wallAccent = useMemo(() => darken(shopColor, 90), [shopColor])
  const floorDark = useMemo(() => darken(shopColor, 70), [shopColor])
  const floorLight = useMemo(() => lighten(shopColor, 5), [shopColor])
  const trimColor = useMemo(() => lighten(shopColor, 60), [shopColor])
  const entryColor = useMemo(() => lighten(shopColor, 80), [shopColor])

  const ROOM_W = 16
  const ROOM_D = 18
  const ROOM_H = 8
  const HW = ROOM_W / 2
  const HD = ROOM_D / 2

  const tiles = useMemo(() => {
    const t = []
    for (let x = -7; x < 7; x += 2) {
      for (let z = -8; z < 8; z += 2) {
        t.push({
          position: [x + 1, 0, z + 0.5],
          color: (Math.abs(x) + Math.abs(z)) % 4 === 0 ? floorLight : floorDark,
        })
      }
    }
    return t
  }, [floorDark, floorLight])

  return (
    <group>
      {/* === LARGE FLOOR (extends beyond walls to prevent black edges) === */}
      {tiles.map((tile, i) => (
        <mesh key={`tile-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={tile.position} receiveShadow>
          <planeGeometry args={[2, 2]} />
          <meshStandardMaterial color={tile.color} roughness={0.6} metalness={0.05} />
        </mesh>
      ))}

      {/* === BACK WALL (-z) === */}
      <mesh position={[0, ROOM_H / 2, -HD]} receiveShadow>
        <boxGeometry args={[ROOM_W, ROOM_H, 0.3]} />
        <meshStandardMaterial color={wallColor} roughness={0.5} />
      </mesh>

      {/* Back wall decorative panels */}
      {[-5, -1.5, 2, 5.5].map((x) => (
        <mesh key={`panel-back-${x}`} position={[x, ROOM_H * 0.35, -(HD - 0.16)]}>
          <boxGeometry args={[2.6, ROOM_H * 0.55, 0.02]} />
          <meshStandardMaterial color={wallAccent} roughness={0.4} metalness={0.1} />
        </mesh>
      ))}

      {/* === LEFT WALL (-x) === */}
      <mesh position={[-HW, ROOM_H / 2, 0]} receiveShadow>
        <boxGeometry args={[0.3, ROOM_H, ROOM_D]} />
        <meshStandardMaterial color={wallColor} roughness={0.5} />
      </mesh>

      {[-6, -2, 2, 6].map((z) => (
        <mesh key={`alcove-l-${z}`} position={[-(HW - 0.16), ROOM_H * 0.35, z]}>
          <boxGeometry args={[0.02, ROOM_H * 0.5, 2.8]} />
          <meshStandardMaterial color={wallAccent} roughness={0.4} metalness={0.1} />
        </mesh>
      ))}

      {/* === RIGHT WALL (+x) === */}
      <mesh position={[HW, ROOM_H / 2, 0]} receiveShadow>
        <boxGeometry args={[0.3, ROOM_H, ROOM_D]} />
        <meshStandardMaterial color={wallColor} roughness={0.5} />
      </mesh>

      {[-6, -2, 2, 6].map((z) => (
        <mesh key={`alcove-r-${z}`} position={[HW - 0.16, ROOM_H * 0.35, z]}>
          <boxGeometry args={[0.02, ROOM_H * 0.5, 2.8]} />
          <meshStandardMaterial color={wallAccent} roughness={0.4} metalness={0.1} />
        </mesh>
      ))}

      {/* === FRONT WALL (+z) with entrance === */}
      {/* Front wall left segment */}
      <mesh position={[-4.5, ROOM_H / 2, HD]}>
        <boxGeometry args={[7, ROOM_H, 0.3]} />
        <meshStandardMaterial color={wallColor} roughness={0.5} />
      </mesh>

      {/* Front wall right segment */}
      <mesh position={[4.5, ROOM_H / 2, HD]}>
        <boxGeometry args={[7, ROOM_H, 0.3]} />
        <meshStandardMaterial color={wallColor} roughness={0.5} />
      </mesh>

      {/* Front wall top segment (above entrance) */}
      <mesh position={[0, 7, HD]}>
        <boxGeometry args={[8, 2, 0.3]} />
        <meshStandardMaterial color={wallColor} roughness={0.5} />
      </mesh>

      {/* === ENTRANCE ARCHWAY === */}
      {/* Left pillar */}
      <mesh position={[-3.2, 2.5, HD + 0.2]}>
        <boxGeometry args={[0.3, 5, 0.15]} />
        <meshStandardMaterial color={entryColor} roughness={0.3} metalness={0.4} emissive={entryColor} emissiveIntensity={0.1} />
      </mesh>
      {/* Right pillar */}
      <mesh position={[3.2, 2.5, HD + 0.2]}>
        <boxGeometry args={[0.3, 5, 0.15]} />
        <meshStandardMaterial color={entryColor} roughness={0.3} metalness={0.4} emissive={entryColor} emissiveIntensity={0.1} />
      </mesh>
      {/* Arch top bar */}
      <mesh position={[0, 5.05, HD + 0.2]}>
        <boxGeometry args={[6.7, 0.25, 0.15]} />
        <meshStandardMaterial color={entryColor} roughness={0.3} metalness={0.4} emissive={entryColor} emissiveIntensity={0.1} />
      </mesh>

      {/* === CEILING === */}
      <mesh position={[0, ROOM_H, 0]}>
        <boxGeometry args={[ROOM_W, 0.15, ROOM_D]} />
        <meshStandardMaterial color="#18181b" roughness={0.5} />
      </mesh>

      {/* Ceiling beams */}
      {[-4.5, 0, 4.5].map((x) => (
        <mesh key={`beam-${x}`} position={[x, ROOM_H - 0.15, 0]}>
          <boxGeometry args={[0.8, 0.15, ROOM_D - 0.5]} />
          <meshStandardMaterial color="#27272a" roughness={0.5} metalness={0.1} />
        </mesh>
      ))}

      {/* Ceiling lights */}
      {[-5, -1.5, 2, 5.5].map((x) =>
        [-5, -1.5, 2, 5.5].map((z) => (
          <group key={`clight-${x}-${z}`}>
            <mesh position={[x, ROOM_H - 0.1, z]}>
              <boxGeometry args={[0.7, 0.04, 0.25]} />
              <meshStandardMaterial color="#52525b" roughness={0.2} metalness={0.8} />
            </mesh>
            <mesh position={[x, ROOM_H - 0.15, z]}>
              <boxGeometry args={[0.5, 0.06, 0.15]} />
              <meshStandardMaterial
                color="#fff8e7"
                emissive="#fff8e7"
                emissiveIntensity={0.4}
                roughness={0.1}
              />
            </mesh>
          </group>
        ))
      )}

      {/* === BASEBOARD TRIM === */}
      <mesh position={[0, 0.2, -(HD - 0.05)]}>
        <boxGeometry args={[ROOM_W - 0.5, 0.12, 0.1]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.2, HD - 0.05]}>
        <boxGeometry args={[ROOM_W - 0.5, 0.12, 0.1]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[-(HW - 0.05), 0.2, 0]}>
        <boxGeometry args={[0.1, 0.12, ROOM_D - 0.5]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[HW - 0.05, 0.2, 0]}>
        <boxGeometry args={[0.1, 0.12, ROOM_D - 0.5]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>
    </group>
  )
}
