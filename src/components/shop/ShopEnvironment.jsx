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

function colorAtOpacity(hex, opacity) {
  const { r, g, b } = hexToRgb(hex)
  return `rgb(${r}, ${g}, ${b})`
}

function hexToHexOpacity(hex, opacity) {
  const { r, g, b } = hexToRgb(hex)
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`
}

export function ShopEnvironment({ shopColor }) {
  const floorColor = useMemo(() => hexToHexOpacity(shopColor, 0.3), [shopColor])
  const wallColor = useMemo(() => hexToHexOpacity(shopColor, 0.35), [shopColor])
  const ceiling = useMemo(() => colorAtOpacity(shopColor, 0.2), [shopColor])

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color={floorColor} />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 4, -10]}>
        <boxGeometry args={[20, 8, 0.2]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

      {/* Left wall */}
      <mesh position={[-10, 4, 0]}>
        <boxGeometry args={[0.2, 8, 20]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

      {/* Right wall */}
      <mesh position={[10, 4, 0]}>
        <boxGeometry args={[0.2, 8, 20]} />
        <meshStandardMaterial color={wallColor} />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 8, 0]}>
        <boxGeometry args={[20, 0.2, 20]} />
        <meshStandardMaterial color={ceiling} />
      </mesh>
    </group>
  )
}
