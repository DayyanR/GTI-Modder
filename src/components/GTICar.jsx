import { useMemo, useRef } from 'react'
import * as THREE from 'three'

// ─── Materials ─────────────────────────────────────────────────────────────

function usePaintMaterial(color) {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.35,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.2,
      }),
    [color],
  )
}

function useGlassMaterial() {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#0d1a2a',
        metalness: 0.0,
        roughness: 0.05,
        transmission: 0.55,
        opacity: 0.75,
        transparent: true,
        envMapIntensity: 0.8,
      }),
    [],
  )
}

function useRimMaterial(color) {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.92,
        roughness: 0.08,
        envMapIntensity: 1.5,
      }),
    [color],
  )
}

// ─── Wheel ──────────────────────────────────────────────────────────────────

function Wheel({ position, rimColor, rimStyle, caliperColor, flip = false }) {
  const rimMat = useRimMaterial(rimColor)

  const spokeCount = { stock: 5, bbs: 10, oz: 5, mesh: 12 }[rimStyle] ?? 5
  const spokeThickness = rimStyle === 'mesh' ? 0.022 : rimStyle === 'bbs' ? 0.026 : 0.038

  // Rim radius slightly larger on 19" styles
  const rimRadius = rimStyle === 'mesh' ? 0.265 : 0.25

  const spokes = useMemo(() => {
    return Array.from({ length: spokeCount }, (_, i) => {
      const angle = (i / spokeCount) * Math.PI * 2
      return { angle, key: i }
    })
  }, [spokeCount])

  return (
    <group position={position}>
      {/* Tyre */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.33, 0.33, 0.22, 48]} />
        <meshStandardMaterial color="#141414" roughness={0.95} metalness={0.0} />
      </mesh>

      {/* Rim barrel */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[rimRadius, rimRadius, 0.21, 48]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Rim face ring */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[flip ? -0.105 : 0.105, 0, 0]}>
        <cylinderGeometry args={[rimRadius + 0.005, rimRadius + 0.005, 0.005, 48]} />
        <primitive object={rimMat} attach="material" />
      </mesh>

      {/* Spokes */}
      {spokes.map(({ angle, key }) => (
        <group key={key} rotation={[angle, 0, 0]}>
          <mesh position={[flip ? -0.105 : 0.105, rimRadius * 0.5, 0]}>
            <boxGeometry args={[spokeThickness, rimRadius * 0.94, spokeThickness]} />
            <primitive object={rimMat} attach="material" />
          </mesh>
        </group>
      ))}

      {/* Centre hub cap */}
      <mesh position={[flip ? -0.11 : 0.11, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.055, 0.055, 0.005, 24]} />
        <primitive object={rimMat} attach="material" />
      </mesh>

      {/* Brake rotor */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[flip ? 0.04 : -0.04, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.018, 32]} />
        <meshStandardMaterial color="#777" metalness={0.5} roughness={0.65} />
      </mesh>

      {/* Brake caliper */}
      <mesh position={[0, -0.1, flip ? 0.08 : -0.08]}>
        <boxGeometry args={[0.11, 0.13, 0.07]} />
        <meshStandardMaterial color={caliperColor} roughness={0.35} metalness={0.1} />
      </mesh>
    </group>
  )
}

// ─── Main Car ────────────────────────────────────────────────────────────────

export default function GTICar({ colors, parts, generation }) {
  const bodyMat = usePaintMaterial(colors.body)
  const roofMat = usePaintMaterial(colors.roof)
  const mirrorMat = usePaintMaterial(colors.mirrors)
  const glassMat = useGlassMaterial()

  const blackPlastic = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#151515', roughness: 0.85, metalness: 0.0 }),
    [],
  )
  const chromeMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: '#d0d0d0', metalness: 0.95, roughness: 0.05 }),
    [],
  )

  const hasKit = parts.bodyKit !== 'stock'
  const hasWing = parts.bodyKit === 'apr'
  const rimData = { stock: { style: 'stock', spokes: 5 }, bbs: { style: 'bbs', spokes: 10 }, oz: { style: 'oz', spokes: 5 }, rotiform: { style: 'mesh', spokes: 12 } }
  const currentRim = rimData[parts.rims] ?? rimData.stock

  // MK8 gets slightly blockier front
  const isMK8 = generation === 'mk8'
  const frontBumpH = isMK8 ? 0.42 : 0.36

  // ── Wheel positions ─────────────────────────────────────────────────────
  const wheelPositions = [
    { pos: [1.18, 0.33, 0.96], flip: false },   // front right
    { pos: [1.18, 0.33, -0.96], flip: true },   // front left
    { pos: [-1.18, 0.33, 0.96], flip: false },  // rear right
    { pos: [-1.18, 0.33, -0.96], flip: true },  // rear left
  ]

  // ── Exhaust tips ────────────────────────────────────────────────────────
  const exhaustTips = useMemo(() => {
    const tipMat = new THREE.MeshPhysicalMaterial({ color: '#cccccc', metalness: 0.92, roughness: 0.06 })
    const innerMat = new THREE.MeshStandardMaterial({ color: '#080808', roughness: 0.9 })

    const configs = {
      stock:    [{ z: 0.38 }],
      milltek:  [{ z: 0.38 }, { z: -0.38 }],
      akrapovic:[{ z: 0.38 }, { z: -0.38 }],
      apr:      [{ z: 0.52 }, { z: 0.3 }, { z: -0.3 }, { z: -0.52 }],
    }
    const tipRadius = { stock: 0.038, milltek: 0.052, akrapovic: 0.058, apr: 0.042 }
    const radius = tipRadius[parts.exhaust] ?? 0.038
    const tips = configs[parts.exhaust] ?? configs.stock
    return { tipMat, innerMat, tips, radius }
  }, [parts.exhaust])

  return (
    <group position={[0, 0, 0]}>

      {/* ── Lower body ───────────────────────────────────────────────── */}
      <mesh material={bodyMat} castShadow receiveShadow position={[0, 0.35, 0]}>
        <boxGeometry args={[3.95, 0.7, 1.88]} />
      </mesh>

      {/* Wheel arch cut-ins (dark insets to suggest arches) */}
      {wheelPositions.map(({ pos }, i) => (
        <mesh key={i} position={[pos[0], 0.33, pos[2] > 0 ? 0.95 : -0.95]}>
          <cylinderGeometry args={[0.37, 0.37, 0.06, 32]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.9} />
        </mesh>
      ))}

      {/* ── Cabin / upper body ──────────────────────────────────────── */}
      <mesh material={roofMat} castShadow position={[-0.18, 1.04, 0]}>
        <boxGeometry args={[2.3, 0.75, 1.7]} />
      </mesh>

      {/* ── Hood ────────────────────────────────────────────────────── */}
      <mesh material={bodyMat} castShadow position={[1.65, 0.695, 0]} rotation={[0, 0, -0.055]}>
        <boxGeometry args={[0.88, 0.11, 1.82]} />
      </mesh>

      {/* ── Windshield ──────────────────────────────────────────────── */}
      <mesh material={glassMat} position={[0.8, 1.02, 0]} rotation={[0, 0, -0.52]}>
        <boxGeometry args={[0.06, 0.88, 1.62]} />
      </mesh>

      {/* ── Rear window / hatchback ─────────────────────────────────── */}
      <mesh material={glassMat} position={[-1.26, 1.02, 0]} rotation={[0, 0, 0.65]}>
        <boxGeometry args={[0.06, 1.0, 1.56]} />
      </mesh>

      {/* ── Side windows (front doors) ──────────────────────────────── */}
      <mesh material={glassMat} position={[0.18, 1.1, 0.862]}>
        <boxGeometry args={[0.95, 0.38, 0.01]} />
      </mesh>
      <mesh material={glassMat} position={[0.18, 1.1, -0.862]}>
        <boxGeometry args={[0.95, 0.38, 0.01]} />
      </mesh>

      {/* ── Side windows (rear doors) ───────────────────────────────── */}
      <mesh material={glassMat} position={[-0.68, 1.1, 0.862]}>
        <boxGeometry args={[0.72, 0.38, 0.01]} />
      </mesh>
      <mesh material={glassMat} position={[-0.68, 1.1, -0.862]}>
        <boxGeometry args={[0.72, 0.38, 0.01]} />
      </mesh>

      {/* ── Door seam lines (subtle dark strips) ────────────────────── */}
      <mesh position={[-0.28, 0.55, 0.945]}>
        <boxGeometry args={[0.01, 0.65, 0.004]} />
        <meshStandardMaterial color="#050505" roughness={1} />
      </mesh>
      <mesh position={[-0.28, 0.55, -0.945]}>
        <boxGeometry args={[0.01, 0.65, 0.004]} />
        <meshStandardMaterial color="#050505" roughness={1} />
      </mesh>

      {/* ── Front fascia / bumper ────────────────────────────────────── */}
      <mesh material={bodyMat} castShadow position={[2.04, 0.19, 0]}>
        <boxGeometry args={[0.14, frontBumpH, 1.86]} />
      </mesh>

      {/* Lower grille opening */}
      <mesh position={[2.055, 0.08, 0]}>
        <boxGeometry args={[0.02, 0.2, 1.4]} />
        <meshStandardMaterial color="#080808" roughness={0.9} />
      </mesh>

      {/* Upper grille (honeycomb area) */}
      <mesh position={[2.055, 0.28, 0]}>
        <boxGeometry args={[0.02, 0.14, 1.55]} />
        <meshStandardMaterial color="#0c0c0c" roughness={0.8} />
      </mesh>

      {/* GTI signature red stripe across grille */}
      <mesh position={[2.06, 0.22, 0]}>
        <boxGeometry args={[0.025, 0.035, 1.55]} />
        <meshStandardMaterial color="#DC143C" emissive="#8B0000" emissiveIntensity={0.3} roughness={0.4} />
      </mesh>

      {/* ── MK8 full-width LED strip (front) ────────────────────────── */}
      {isMK8 && (
        <mesh position={[2.06, 0.41, 0]}>
          <boxGeometry args={[0.02, 0.025, 1.86]} />
          <meshStandardMaterial color="#eeeeff" emissive="#bbccff" emissiveIntensity={0.6} />
        </mesh>
      )}

      {/* ── Headlights ──────────────────────────────────────────────── */}
      {/* Right */}
      <mesh position={[2.065, 0.35, 0.62]}>
        <boxGeometry args={[0.02, 0.18, 0.52]} />
        <meshStandardMaterial color="#e8e8ff" emissive="#c0c8ff" emissiveIntensity={0.25} roughness={0.1} />
      </mesh>
      {/* DRL strip */}
      <mesh position={[2.065, 0.28, 0.62]}>
        <boxGeometry args={[0.02, 0.03, 0.52]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.6} />
      </mesh>

      {/* Left */}
      <mesh position={[2.065, 0.35, -0.62]}>
        <boxGeometry args={[0.02, 0.18, 0.52]} />
        <meshStandardMaterial color="#e8e8ff" emissive="#c0c8ff" emissiveIntensity={0.25} roughness={0.1} />
      </mesh>
      <mesh position={[2.065, 0.28, -0.62]}>
        <boxGeometry args={[0.02, 0.03, 0.52]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.6} />
      </mesh>

      {/* ── Rear fascia / bumper ─────────────────────────────────────── */}
      <mesh material={bodyMat} castShadow position={[-2.04, 0.2, 0]}>
        <boxGeometry args={[0.14, 0.42, 1.86]} />
      </mesh>

      {/* Rear diffuser (black) */}
      <mesh position={[-2.055, 0.07, 0]}>
        <boxGeometry args={[0.02, 0.12, 1.3]} />
        <meshStandardMaterial color="#111" roughness={0.85} />
      </mesh>

      {/* ── Taillights ──────────────────────────────────────────────── */}
      {/* MK7/MK8 wide taillight strip */}
      {isMK8 ? (
        <mesh position={[-2.065, 0.42, 0]}>
          <boxGeometry args={[0.02, 0.04, 1.86]} />
          <meshStandardMaterial color="#ff2200" emissive="#cc1100" emissiveIntensity={0.5} />
        </mesh>
      ) : (
        <>
          <mesh position={[-2.065, 0.36, 0.64]}>
            <boxGeometry args={[0.02, 0.22, 0.48]} />
            <meshStandardMaterial color="#cc1100" emissive="#aa0000" emissiveIntensity={0.45} roughness={0.2} />
          </mesh>
          <mesh position={[-2.065, 0.36, -0.64]}>
            <boxGeometry args={[0.02, 0.22, 0.48]} />
            <meshStandardMaterial color="#cc1100" emissive="#aa0000" emissiveIntensity={0.45} roughness={0.2} />
          </mesh>
        </>
      )}

      {/* High-mount brake light */}
      <mesh position={[-1.33, 1.44, 0]}>
        <boxGeometry args={[0.02, 0.03, 1.3]} />
        <meshStandardMaterial color="#ff2200" emissive="#cc0000" emissiveIntensity={0.4} />
      </mesh>

      {/* ── Roof spoiler ─────────────────────────────────────────────── */}
      <mesh material={roofMat} castShadow position={[-1.28, 1.445, 0]}>
        <boxGeometry args={[0.18, 0.04, 1.55]} />
      </mesh>

      {/* APR wing */}
      {hasWing && (
        <>
          <mesh position={[-1.6, 1.62, 0]}>
            <boxGeometry args={[0.06, 0.08, 1.8]} />
            <meshStandardMaterial color="#111" roughness={0.6} />
          </mesh>
          <mesh position={[-1.58, 1.7, 0.7]}>
            <boxGeometry args={[0.04, 0.22, 0.04]} />
            <meshStandardMaterial color="#111" roughness={0.6} />
          </mesh>
          <mesh position={[-1.58, 1.7, -0.7]}>
            <boxGeometry args={[0.04, 0.22, 0.04]} />
            <meshStandardMaterial color="#111" roughness={0.6} />
          </mesh>
        </>
      )}

      {/* ── Side mirrors ─────────────────────────────────────────────── */}
      <mesh material={mirrorMat} castShadow position={[0.85, 1.18, 0.92]}>
        <boxGeometry args={[0.18, 0.1, 0.1]} />
      </mesh>
      <mesh material={mirrorMat} castShadow position={[0.85, 1.18, -0.92]}>
        <boxGeometry args={[0.18, 0.1, 0.1]} />
      </mesh>

      {/* ── Body kit: side skirts ────────────────────────────────────── */}
      {hasKit && (
        <>
          <mesh position={[0, 0.03, 0.953]}>
            <boxGeometry args={[3.0, 0.06, 0.06]} />
            <meshStandardMaterial color="#111" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.03, -0.953]}>
            <boxGeometry args={[3.0, 0.06, 0.06]} />
            <meshStandardMaterial color="#111" roughness={0.8} />
          </mesh>
        </>
      )}

      {/* Body kit: front lip */}
      {hasKit && (
        <mesh position={[2.06, 0.02, 0]}>
          <boxGeometry args={[0.06, 0.04, 1.8]} />
          <meshStandardMaterial color="#111" roughness={0.8} />
        </mesh>
      )}

      {/* Body kit: rear diffuser fins */}
      {(parts.bodyKit === 'apr' || parts.bodyKit === 'oettinger') && (
        <>
          {[-0.4, -0.13, 0.13, 0.4].map((z, i) => (
            <mesh key={i} position={[-2.07, 0.07, z]}>
              <boxGeometry args={[0.06, 0.1, 0.025]} />
              <meshStandardMaterial color="#0a0a0a" roughness={0.7} />
            </mesh>
          ))}
        </>
      )}

      {/* ── Chrome trim strips ───────────────────────────────────────── */}
      <mesh material={chromeMat} position={[0, 0.007, 0.943]}>
        <boxGeometry args={[3.8, 0.014, 0.005]} />
      </mesh>
      <mesh material={chromeMat} position={[0, 0.007, -0.943]}>
        <boxGeometry args={[3.8, 0.014, 0.005]} />
      </mesh>

      {/* ── Exhaust tips ─────────────────────────────────────────────── */}
      {exhaustTips.tips.map((tip, i) => (
        <group key={i} position={[-2.07, 0.09, tip.z]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[exhaustTips.radius, exhaustTips.radius, 0.06, 20]} />
            <primitive object={exhaustTips.tipMat} attach="material" />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[exhaustTips.radius * 0.7, exhaustTips.radius * 0.7, 0.06, 20]} />
            <primitive object={exhaustTips.innerMat} attach="material" />
          </mesh>
        </group>
      ))}

      {/* ── Wheels ───────────────────────────────────────────────────── */}
      {wheelPositions.map(({ pos, flip }, i) => (
        <Wheel
          key={i}
          position={pos}
          rimColor={colors.rims}
          rimStyle={currentRim.style}
          caliperColor={colors.calipers}
          flip={flip}
        />
      ))}

      {/* ── Ground shadow plane ───────────────────────────────────────── */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]}>
        <planeGeometry args={[12, 8]} />
        <shadowMaterial opacity={0.35} />
      </mesh>
    </group>
  )
}
