import { useMemo } from 'react'

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return { r: 26, g: 26, b: 46 }
  return {
    r: parseInt(result[1], 16),
    b: parseInt(result[2], 16),
    g: parseInt(result[3], 16),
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
  const wallColor = useMemo(() => darken(shopColor, 40), [shopColor])
  const wallAccent = useMemo(() => darken(shopColor, 80), [shopColor])
  const floorDark = useMemo(() => darken(shopColor, 60), [shopColor])
  const floorLight = useMemo(() => lighten(shopColor, 15), [shopColor])
  const trimColor = useMemo(() => lighten(shopColor, 50), [shopColor])
  const ceilingColor = '#1a1a24'

  const tiles = useMemo(() => {
    const t = []
    for (let x = -9; x < 9; x += 2) {
      for (let z = -9; z < 9; z += 2) {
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
      {/* === TILED FLOOR === */}
      {tiles.map((tile, i) => (
        <mesh key={`tile-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={tile.position} receiveShadow>
          <planeGeometry args={[2, 2]} />
          <meshStandardMaterial color={tile.color} roughness={0.7} metalness={0.05} />
        </mesh>
      ))}

      {/* Floor border */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 9.5]} receiveShadow>
        <planeGeometry args={[20, 1]} />
        <meshStandardMaterial color={wallAccent} roughness={0.4} />
      </mesh>

      {/* === BACK WALL === */}
      <mesh position={[0, 4, -10]} receiveShadow>
        <boxGeometry args={[20, 8, 0.3]} />
        <meshStandardMaterial color={wallColor} roughness={0.6} />
      </mesh>

      {/* Back wall decorative panels */}
      {[-6, -2, 2, 6].map((x) => (
        <mesh key={`panel-${x}`} position={[x, 2.5, -9.84]}>
          <boxGeometry args={[3, 4, 0.02]} />
          <meshStandardMaterial color={wallAccent} roughness={0.4} metalness={0.1} />
        </mesh>
      ))}

      {/* Back wall trim lines */}
      <mesh position={[0, 0.5, -9.84]}>
        <boxGeometry args={[19, 0.08, 0.02]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[0, 7, -9.84]}>
        <boxGeometry args={[19, 0.08, 0.02]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>

      {/* === LEFT WALL === */}
      <mesh position={[-10, 4, 0]} receiveShadow>
        <boxGeometry args={[0.3, 8, 20]} />
        <meshStandardMaterial color={wallColor} roughness={0.6} />
      </mesh>

      {/* Left wall display alcoves */}
      {[-6, -2, 2, 6].map((z) => (
        <mesh key={`alcove-l-${z}`} position={[-9.85, 2.5, z]}>
          <boxGeometry args={[0.02, 3.5, 3]} />
          <meshStandardMaterial color={wallAccent} roughness={0.4} metalness={0.1} />
        </mesh>
      ))}

      {/* === RIGHT WALL === */}
      <mesh position={[10, 4, 0]} receiveShadow>
        <boxGeometry args={[0.3, 8, 20]} />
        <meshStandardMaterial color={wallColor} roughness={0.6} />
      </mesh>

      {/* Right wall display alcoves */}
      {[-6, -2, 2, 6].map((z) => (
        <mesh key={`alcove-r-${z}`} position={[9.85, 2.5, z]}>
          <boxGeometry args={[0.02, 3.5, 3]} />
          <meshStandardMaterial color={wallAccent} roughness={0.4} metalness={0.1} />
        </mesh>
      ))}

      {/* === CEILING === */}
      <mesh position={[0, 8, 0]}>
        <boxGeometry args={[20, 0.15, 20]} />
        <meshStandardMaterial color={ceilingColor} roughness={0.5} />
      </mesh>

      {/* Ceiling beams */}
      {[-6, 0, 6].map((x) => (
        <mesh key={`beam-${x}`} position={[x, 7.85, 0]}>
          <boxGeometry args={[1, 0.15, 19]} />
          <meshStandardMaterial color="#2a2a35" roughness={0.5} metalness={0.1} />
        </mesh>
      ))}

      {/* Ceiling lights - hanging panel lights */}
      {[-6, -2, 2, 6].map((x) =>
        [-6, -2, 2, 6].map((z) => (
          <group key={`light-${x}-${z}`}>
            <mesh position={[x, 7.7, z]}>
              <boxGeometry args={[0.8, 0.05, 0.3]} />
              <meshStandardMaterial color="#444" roughness={0.2} metalness={0.8} />
            </mesh>
            <mesh position={[x, 7.6, z]}>
              <boxGeometry args={[0.6, 0.08, 0.2]} />
              <meshStandardMaterial
                color="#ffeedd"
                emissive="#ffeedd"
                emissiveIntensity={0.3}
                roughness={0.1}
              />
            </mesh>
          </group>
        ))
      )}

      {/* Baseboard trim on all walls */}
      <mesh position={[0, 0.25, -5]}>
        <boxGeometry args={[20, 0.15, 0.15]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[-5, 0.25, 0]}>
        <boxGeometry args={[0.15, 0.15, 20]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[5, 0.25, 0]}>
        <boxGeometry args={[0.15, 0.15, 20]} />
        <meshStandardMaterial color={trimColor} roughness={0.3} metalness={0.3} />
      </mesh>
    </group>
  )
}
