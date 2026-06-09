export function ShelfUnit({ position }) {
  const shelfColor = '#8B7355'
  const [x, y, z] = position

  return (
    <group position={[x, y, z]}>
      {/* Left upright */}
      <mesh position={[-0.9, 1, 0]}>
        <boxGeometry args={[0.1, 2, 0.4]} />
        <meshStandardMaterial color={shelfColor} />
      </mesh>

      {/* Right upright */}
      <mesh position={[0.9, 1, 0]}>
        <boxGeometry args={[0.1, 2, 0.4]} />
        <meshStandardMaterial color={shelfColor} />
      </mesh>

      {/* Top shelf board */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[1.8, 0.08, 0.4]} />
        <meshStandardMaterial color={shelfColor} />
      </mesh>

      {/* Lower shelf board */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[1.8, 0.08, 0.4]} />
        <meshStandardMaterial color={shelfColor} />
      </mesh>
    </group>
  )
}
