export function ShelfUnit({ position }) {
  const woodColor = '#5C4033'
  const woodLight = '#7B5B3A'
  const metalColor = '#3a3a3a'
  const [x, y, z] = position

  return (
    <group position={[x, y, z]}>
      {/* Back panel */}
      <mesh position={[0, 1.25, 0.2]}>
        <boxGeometry args={[2, 2.5, 0.05]} />
        <meshStandardMaterial color={woodLight} roughness={0.6} />
      </mesh>

      {/* Left upright */}
      <mesh position={[-1, 1.25, 0]}>
        <boxGeometry args={[0.12, 2.5, 0.5]} />
        <meshStandardMaterial color={woodColor} roughness={0.5} />
      </mesh>

      {/* Right upright */}
      <mesh position={[1, 1.25, 0]}>
        <boxGeometry args={[0.12, 2.5, 0.5]} />
        <meshStandardMaterial color={woodColor} roughness={0.5} />
      </mesh>

      {/* Metal foot caps */}
      <mesh position={[-1, 0.08, 0]}>
        <boxGeometry args={[0.14, 0.08, 0.52]} />
        <meshStandardMaterial color={metalColor} roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[1, 0.08, 0]}>
        <boxGeometry args={[0.14, 0.08, 0.52]} />
        <meshStandardMaterial color={metalColor} roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Top shelf */}
      <mesh position={[0, 2.3, 0]}>
        <boxGeometry args={[2, 0.06, 0.5]} />
        <meshStandardMaterial color={woodLight} roughness={0.4} />
      </mesh>

      {/* Middle shelf */}
      <mesh position={[0, 1.3, 0]}>
        <boxGeometry args={[2, 0.06, 0.5]} />
        <meshStandardMaterial color={woodLight} roughness={0.4} />
      </mesh>

      {/* Bottom shelf */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[2, 0.06, 0.5]} />
        <meshStandardMaterial color={woodLight} roughness={0.4} />
      </mesh>

      {/* Metal shelf brackets */}
      {[2.3, 1.3, 0.45].map((bracketY, i) => (
        <group key={`bracket-${i}`}>
          <mesh position={[-0.8, bracketY, 0.2]}>
            <boxGeometry args={[0.03, 0.08, 0.1]} />
            <meshStandardMaterial color={metalColor} roughness={0.2} metalness={0.9} />
          </mesh>
          <mesh position={[0.8, bracketY, 0.2]}>
            <boxGeometry args={[0.03, 0.08, 0.1]} />
            <meshStandardMaterial color={metalColor} roughness={0.2} metalness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
