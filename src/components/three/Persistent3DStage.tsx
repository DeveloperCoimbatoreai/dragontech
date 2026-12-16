import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { CORE_SERVICES, type ProductItem } from '../../data/companyData'

export type RouteMode = '/' | '/about' | '/services' | '/products' | '/contact'

export interface PersistentSceneState {
  route: RouteMode
  progress: number
  chapter2Progress: number
  chapter3Active: boolean
  chapter4Active: boolean
  hoveredServiceId: string | null
  activeServiceLayer: string
  activeProductId: ProductItem['id']
  mouseX: number
  mouseY: number
}

function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer
        form="rect"
        intensity={2.4}
        position={[0, 8, 2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[12, 4, 1]}
        color="#e2f1ff"
      />
      <Lightformer
        form="rect"
        intensity={3.2}
        position={[-8, 1, 3]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[6, 10, 1]}
        color="#10b981"
      />
      <Lightformer
        form="rect"
        intensity={2.8}
        position={[8, -1, 2]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[6, 10, 1]}
        color="#06b6d4"
      />
      <Lightformer
        form="ring"
        intensity={1.5}
        position={[0, 0, -8]}
        scale={6}
        color="#94a3b8"
      />
    </Environment>
  )
}

/* 1. HOME: Cyber-Infrastructure Lattice */
function HomeCyberCore({
  sceneState,
  isMobile,
}: {
  sceneState: React.MutableRefObject<PersistentSceneState>
  isMobile: boolean
}) {
  const rootRef = useRef<THREE.Group>(null)
  const coreInnerRef = useRef<THREE.Mesh>(null)
  const coreMatRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const cageRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const shieldRef = useRef<THREE.Mesh>(null)
  const bladesGroupRef = useRef<THREE.Group>(null)
  const chaosRef = useRef<THREE.InstancedMesh>(null)
  const fiberRef = useRef<THREE.InstancedMesh>(null)

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const tempColor = useMemo(() => new THREE.Color(), [])

  const bladeConfigs = useMemo(() => {
    const dirs: [number, number, number][] = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0.7, 0.7, 0.25],
      [-0.7, 0.7, -0.25],
      [0.7, -0.7, -0.25],
      [-0.7, -0.7, 0.25],
    ]
    return dirs.map((d) => {
      const vec = new THREE.Vector3(...d).normalize()
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vec)
      return { vec, quat }
    })
  }, [])

  const chaosCount = isMobile ? 28 : 68
  const chaosSeeds = useMemo(
    () =>
      Array.from({ length: chaosCount }, (_, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / chaosCount)
        const theta = Math.PI * (1 + Math.sqrt(5)) * i
        return {
          phi,
          theta,
          speed: 0.35 + (i % 7) * 0.11,
          radiusOffset: 2.75 + (i % 5) * 0.45,
          phase: (i * 1.37) % (Math.PI * 2),
        }
      }),
    [chaosCount]
  )

  const fiberCount = isMobile ? 42 : 96
  const fiberSeeds = useMemo(
    () =>
      Array.from({ length: fiberCount }, (_, i) => ({
        ring: i % 3,
        angle: (i / fiberCount) * Math.PI * 2,
        speed: 0.32 + (i % 5) * 0.14,
        radius: 2.08 + (i % 3) * 0.42,
      })),
    [fiberCount]
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const s = sceneState.current
    const visible = s.route === '/'

    if (rootRef.current) {
      const targetScale = visible ? 1 : 0.001
      rootRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        1 - Math.exp(-5 * dt)
      )
      rootRef.current.visible = rootRef.current.scale.x > 0.01
      if (!rootRef.current.visible) return

      rootRef.current.rotation.y += dt * (0.12 + s.chapter2Progress * 0.16)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        s.mouseY * 0.2 + s.progress * 0.55,
        1 - Math.exp(-2.8 * dt)
      )
    }

    if (coreInnerRef.current) {
      coreInnerRef.current.rotation.y -= dt * 0.22
      coreInnerRef.current.scale.setScalar(1 + Math.sin(t * 1.8) * 0.025)
    }
    if (coreMatRef.current) {
      coreMatRef.current.emissiveIntensity = 0.55 + Math.sin(t * 2.2) * 0.2 + s.chapter2Progress * 0.35
    }
    if (cageRef.current) {
      cageRef.current.scale.setScalar(
        THREE.MathUtils.lerp(cageRef.current.scale.x, 1 + s.chapter2Progress * 0.3, 1 - Math.exp(-3.5 * dt))
      )
      cageRef.current.rotation.y += dt * 0.09
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.2
      ring1Ref.current.rotation.x = Math.PI * 0.35 + s.progress * 0.85
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.16
      ring2Ref.current.rotation.y = Math.PI * 0.25 + s.chapter2Progress * 0.95
    }
    if (bladesGroupRef.current) {
      const baseExpansion = 1.46 + s.chapter2Progress * 0.78
      bladesGroupRef.current.children.forEach((child, idx) => {
        const cfg = bladeConfigs[idx]
        if (!cfg) return
        child.position.copy(cfg.vec).multiplyScalar(baseExpansion + Math.sin(t * 1.8 + idx * 0.65) * 0.05)
      })
    }
    if (shieldRef.current) {
      const vis = THREE.MathUtils.smoothstep(s.chapter2Progress, 0.25, 0.85)
      shieldRef.current.scale.setScalar(
        THREE.MathUtils.lerp(shieldRef.current.scale.x, 2.6 + (1 - vis) * 0.65, 1 - Math.exp(-3.8 * dt))
      )
      const mat = shieldRef.current.material as THREE.MeshPhysicalMaterial
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0.03 + vis * 0.26, 1 - Math.exp(-3.8 * dt))
      shieldRef.current.rotation.y -= dt * 0.07
    }
    if (chaosRef.current) {
      const c2 = s.chapter2Progress
      const activeFactor = c2 > 0.02 ? 1 : 0.16
      for (let i = 0; i < chaosCount; i++) {
        const seed = chaosSeeds[i]
        const lockFactor = THREE.MathUtils.smoothstep(c2, 0.45, 0.9)
        const chaoticR =
          seed.radiusOffset + Math.sin(t * seed.speed * 3.2 + seed.phase) * 0.75 * (1 - lockFactor)
        const r = THREE.MathUtils.lerp(chaoticR, 2.64, lockFactor)
        const theta = seed.theta + t * seed.speed * (1 - lockFactor * 0.65)
        const phi = seed.phi + Math.sin(t * 0.85 + seed.phase) * 0.22 * (1 - lockFactor)
        dummy.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        )
        dummy.scale.setScalar(activeFactor * (0.042 + (1 - lockFactor) * 0.03))
        dummy.rotation.set(t + i, t * 0.7, 0)
        dummy.updateMatrix()
        chaosRef.current.setMatrixAt(i, dummy.matrix)
        if (lockFactor < 0.5 && c2 > 0.05) {
          tempColor.set('#ef4444').lerp(new THREE.Color('#10b981'), lockFactor * 2)
        } else {
          tempColor.set(i % 2 === 0 ? '#10b981' : '#06b6d4')
        }
        chaosRef.current.setColorAt(i, tempColor)
      }
      chaosRef.current.instanceMatrix.needsUpdate = true
      if (chaosRef.current.instanceColor) chaosRef.current.instanceColor.needsUpdate = true
    }
    if (fiberRef.current) {
      for (let i = 0; i < fiberCount; i++) {
        const seed = fiberSeeds[i]
        const a = seed.angle + t * seed.speed
        const r = seed.radius
        let x = Math.cos(a) * r
        let y = Math.sin(a) * r
        let z = 0
        if (seed.ring === 0) {
          z = y * Math.sin(0.6)
          y = y * Math.cos(0.6)
        } else if (seed.ring === 1) {
          const oldX = x
          x = oldX * Math.cos(0.9)
          z = oldX * Math.sin(0.9)
        } else {
          z = Math.sin(a) * r
          y = Math.sin(a * 2 + t) * 0.16
        }
        dummy.position.set(x, y, z)
        dummy.scale.setScalar(0.026)
        dummy.updateMatrix()
        fiberRef.current.setMatrixAt(i, dummy.matrix)
      }
      fiberRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group ref={rootRef}>
      <mesh ref={coreInnerRef}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshPhysicalMaterial
          ref={coreMatRef}
          color="#070b12"
          metalness={0.94}
          roughness={0.14}
          clearcoat={1}
          emissive="#042f2e"
          emissiveIntensity={0.65}
          flatShading
        />
      </mesh>
      <mesh ref={cageRef}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshStandardMaterial
          color="#94a3b8"
          metalness={0.92}
          roughness={0.18}
          wireframe
          emissive="#06b6d4"
          emissiveIntensity={0.35}
        />
      </mesh>
      <group ref={bladesGroupRef}>
        {bladeConfigs.map((cfg, idx) => (
          <group key={idx} quaternion={cfg.quat}>
            <mesh>
              <boxGeometry args={[0.26, 0.56, 0.13]} />
              <meshPhysicalMaterial color="#0d131f" metalness={0.92} roughness={0.2} clearcoat={0.7} />
            </mesh>
            <mesh position={[0, 0, 0.068]}>
              <boxGeometry args={[0.038, 0.42, 0.015]} />
              <meshBasicMaterial color={idx % 2 === 0 ? '#10b981' : '#06b6d4'} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.08, 0.016, 16, 96]} />
        <meshPhysicalMaterial
          color="#475569"
          metalness={0.95}
          roughness={0.15}
          emissive="#10b981"
          emissiveIntensity={0.45}
        />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.48, 0.013, 16, 96]} />
        <meshPhysicalMaterial
          color="#475569"
          metalness={0.95}
          roughness={0.15}
          emissive="#06b6d4"
          emissiveIntensity={0.42}
        />
      </mesh>
      <mesh ref={shieldRef}>
        <icosahedronGeometry args={[1, 2]} />
        <meshPhysicalMaterial
          color="#10b981"
          emissive="#06b6d4"
          emissiveIntensity={0.55}
          wireframe
          transparent
          opacity={0.04}
        />
      </mesh>
      <instancedMesh ref={chaosRef} args={[undefined, undefined, chaosCount]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={fiberRef} args={[undefined, undefined, fiberCount]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color="#34d399" toneMapped={false} />
      </instancedMesh>
    </group>
  )
}

/* 2. ABOUT: Wireframe Globe + India Metro Hub Arcs */
function AboutGlobeMonument({
  sceneState,
}: {
  sceneState: React.MutableRefObject<PersistentSceneState>
}) {
  const groupRef = useRef<THREE.Group>(null)

  const hubPositions = useMemo(
    () => [
      new THREE.Vector3(0.55, 0.22, 1.92), // Chennai
      new THREE.Vector3(0.38, 0.58, 1.88), // Hyderabad
      new THREE.Vector3(0.22, 0.16, 1.98), // Bangalore
    ],
    []
  )

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const visible = sceneState.current.route === '/about'
    if (!groupRef.current) return
    const targetScale = visible ? 1 : 0.001
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      1 - Math.exp(-5 * dt)
    )
    groupRef.current.visible = groupRef.current.scale.x > 0.01
    if (!groupRef.current.visible) return

    groupRef.current.rotation.y += dt * 0.18
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      sceneState.current.mouseY * 0.18,
      1 - Math.exp(-3 * dt)
    )
  })

  return (
    <group ref={groupRef} position={[1.4, 0.1, 0]}>
      {/* Obsidian Core Sphere */}
      <mesh>
        <sphereGeometry args={[1.95, 32, 32]} />
        <meshPhysicalMaterial
          color="#060a12"
          metalness={0.9}
          roughness={0.22}
          clearcoat={0.8}
          transparent
          opacity={0.92}
        />
      </mesh>
      {/* Titanium Latitude/Longitude Wireframe */}
      <mesh>
        <sphereGeometry args={[2.0, 24, 18]} />
        <meshStandardMaterial color="#334155" wireframe transparent opacity={0.4} />
      </mesh>
      {/* Orbital Metro Connection Rings */}
      <mesh rotation={[0.4, 0.2, 0.3]}>
        <torusGeometry args={[2.35, 0.012, 12, 96]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[-0.6, 0.8, 0.2]}>
        <torusGeometry args={[2.55, 0.01, 12, 96]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.5} />
      </mesh>
      {/* Glowing India Hub Nodes (Chennai, Hyderabad, Bangalore) */}
      {hubPositions.map((pos, i) => (
        <group key={i} position={pos}>
          <mesh>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshBasicMaterial color={i === 0 ? '#10b981' : '#06b6d4'} toneMapped={false} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.11, 0.15, 24]} />
            <meshBasicMaterial color="#34d399" transparent opacity={0.75} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* 3. SERVICES: Modular 5-Layer Network Topology */
function ServicesTopology({
  sceneState,
}: {
  sceneState: React.MutableRefObject<PersistentSceneState>
}) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const visible = sceneState.current.route === '/services'
    if (!groupRef.current) return
    const targetScale = visible ? 1 : 0.001
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      1 - Math.exp(-5 * dt)
    )
    groupRef.current.visible = groupRef.current.scale.x > 0.01
    if (!groupRef.current.visible) return

    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2 + sceneState.current.mouseX * 0.25
  })

  return (
    <group ref={groupRef} position={[1.5, 0, 0]}>
      {CORE_SERVICES.map((srv, idx) => {
        const y = (idx - 2) * 0.68
        const isSelected = sceneState.current.activeServiceLayer === srv.id
        return (
          <group key={srv.id} position={[0, y, 0]}>
            <mesh>
              <cylinderGeometry args={[1.65 - idx * 0.08, 1.65 - idx * 0.08, 0.09, 6]} />
              <meshPhysicalMaterial
                color={isSelected ? '#0b2520' : '#0b111c'}
                metalness={0.92}
                roughness={0.18}
                clearcoat={0.85}
                emissive={isSelected ? '#10b981' : '#06b6d4'}
                emissiveIntensity={isSelected ? 0.65 : 0.12}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.72 - idx * 0.08, 1.76 - idx * 0.08, 6]} />
              <meshBasicMaterial
                color={isSelected ? '#10b981' : '#38bdf8'}
                transparent
                opacity={isSelected ? 0.9 : 0.3}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

/* 4. PRODUCTS: Persistent Studio-Lit Hardware Stage */
function ProductsHardwareStage({
  sceneState,
}: {
  sceneState: React.MutableRefObject<PersistentSceneState>
}) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const visible = sceneState.current.route === '/products'
    if (!groupRef.current) return
    const targetScale = visible ? 1 : 0.001
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      1 - Math.exp(-5 * dt)
    )
    groupRef.current.visible = groupRef.current.scale.x > 0.01
    if (!groupRef.current.visible) return

    groupRef.current.rotation.y += dt * 0.26
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      sceneState.current.mouseY * 0.15,
      1 - Math.exp(-3 * dt)
    )
  })

  const activeId = sceneState.current.activeProductId

  return (
    <group ref={groupRef} position={[1.8, 0.2, 0]}>
      {activeId === 'servers' && (
        <group>
          {[-0.65, 0, 0.65].map((y, i) => (
            <group key={i} position={[0, y, 0]}>
              <mesh>
                <boxGeometry args={[2.3, 0.4, 1.5]} />
                <meshPhysicalMaterial color="#0b111e" metalness={0.94} roughness={0.18} clearcoat={0.9} />
              </mesh>
              <mesh position={[0.8, 0, 0.77]}>
                <boxGeometry args={[0.25, 0.05, 0.02]} />
                <meshBasicMaterial color="#10b981" toneMapped={false} />
              </mesh>
            </group>
          ))}
        </group>
      )}
      {activeId === 'network' && (
        <group>
          <mesh>
            <boxGeometry args={[2.3, 0.48, 1.35]} />
            <meshPhysicalMaterial color="#0a1220" metalness={0.94} roughness={0.16} clearcoat={0.9} />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0, 0]}>
            <torusGeometry args={[1.65, 0.024, 16, 80]} />
            <meshBasicMaterial color="#06b6d4" toneMapped={false} />
          </mesh>
        </group>
      )}
      {activeId === 'email' && (
        <group>
          <mesh>
            <octahedronGeometry args={[0.85, 0]} />
            <meshPhysicalMaterial color="#081426" metalness={0.94} roughness={0.12} emissive="#10b981" emissiveIntensity={0.5} />
          </mesh>
          <mesh rotation={[0.6, 0.4, 0]}>
            <torusGeometry args={[1.45, 0.035, 16, 64]} />
            <meshBasicMaterial color="#06b6d4" toneMapped={false} />
          </mesh>
        </group>
      )}
      {activeId === 'endpoint' && (
        <group>
          <mesh>
            <cylinderGeometry args={[1.2, 1.2, 0.3, 6]} />
            <meshPhysicalMaterial color="#0d1524" metalness={0.94} roughness={0.16} clearcoat={0.9} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[1.45, 1]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.45} wireframe />
          </mesh>
        </group>
      )}
    </group>
  )
}

/* 5. CONTACT: Ambient Radar / Signal Wave Mesh */
function ContactRadarMesh({
  sceneState,
}: {
  sceneState: React.MutableRefObject<PersistentSceneState>
}) {
  const groupRef = useRef<THREE.Group>(null)
  const ringsRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const visible = sceneState.current.route === '/contact'
    if (!groupRef.current) return
    const targetScale = visible ? 1 : 0.001
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      1 - Math.exp(-5 * dt)
    )
    groupRef.current.visible = groupRef.current.scale.x > 0.01
    if (!groupRef.current.visible) return

    groupRef.current.rotation.x = -0.9 + sceneState.current.mouseY * 0.16
    groupRef.current.rotation.z = state.clock.elapsedTime * 0.1 + sceneState.current.mouseX * 0.2
    if (ringsRef.current) {
      ringsRef.current.children.forEach((child, idx) => {
        const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.6 - idx * 0.7) * 0.08
        child.scale.setScalar(pulse)
      })
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.4, 0]}>
      <group ref={ringsRef}>
        {[1.1, 1.8, 2.5, 3.2, 3.9].map((r, idx) => (
          <mesh key={idx}>
            <ringGeometry args={[r, r + 0.022, 72]} />
            <meshBasicMaterial
              color={idx % 2 === 0 ? '#10b981' : '#06b6d4'}
              transparent
              opacity={0.42 - idx * 0.06}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* Unified Camera Rig across all 5 routes */
function CameraController({
  sceneState,
}: {
  sceneState: React.MutableRefObject<PersistentSceneState>
}) {
  const { camera } = useThree()
  const targetCamPos = useMemo(() => new THREE.Vector3(0, 0, 7.0), [])
  const targetLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), [])
  const currentLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    const s = sceneState.current

    if (s.route === '/') {
      if (s.chapter3Active && s.hoveredServiceId) {
        const srv = CORE_SERVICES.find((item) => item.id === s.hoveredServiceId)
        if (srv) {
          targetCamPos.set(
            srv.cameraOffset[0] + s.mouseX * 0.22,
            srv.cameraOffset[1] + s.mouseY * 0.18,
            srv.cameraOffset[2]
          )
          targetLookAt.set(...srv.quadrantTarget)
        }
      } else if (s.chapter4Active) {
        targetCamPos.set(s.mouseX * 0.35, -0.45 + s.mouseY * 0.25, 9.4)
        targetLookAt.set(0, 0, 0)
      } else {
        const p = s.progress
        targetCamPos.set(
          Math.sin(p * Math.PI * 2) * 1.35 + s.mouseX * 0.55,
          Math.cos(p * Math.PI * 1.5) * 0.5 + s.mouseY * 0.35,
          6.9 - Math.sin(p * Math.PI) * 1.15 + (p > 0.78 ? 0.85 : 0)
        )
        targetLookAt.set(0, 0, 0)
      }
    } else if (s.route === '/about') {
      targetCamPos.set(s.mouseX * 0.4, 0.3 + s.mouseY * 0.25, 6.6)
      targetLookAt.set(0.6, 0, 0)
    } else if (s.route === '/services') {
      targetCamPos.set(s.mouseX * 0.45, 0.2 + s.mouseY * 0.3, 6.8)
      targetLookAt.set(0.7, 0, 0)
    } else if (s.route === '/products') {
      targetCamPos.set(s.mouseX * 0.35, 0.4 + s.mouseY * 0.2, 6.5)
      targetLookAt.set(0.8, 0.1, 0)
    } else {
      targetCamPos.set(s.mouseX * 0.5, 1.2 + s.mouseY * 0.3, 6.8)
      targetLookAt.set(0, -0.2, 0)
    }

    camera.position.lerp(targetCamPos, 1 - Math.exp(-3.0 * dt))
    currentLookAt.lerp(targetLookAt, 1 - Math.exp(-3.6 * dt))
    camera.lookAt(currentLookAt)
  })

  return null
}

export function Persistent3DStage({
  sceneState,
  isMobile,
  isLight = false,
  onReady,
}: {
  sceneState: React.MutableRefObject<PersistentSceneState>
  isMobile: boolean
  isLight?: boolean
  onReady?: () => void
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => onReady?.(), 300)
    return () => clearTimeout(timer)
  }, [onReady])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 2]}
        camera={{ position: [0, 0, 7.0], fov: isMobile ? 54 : 43 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <StudioEnvironment />
        <ambientLight intensity={0.22} color="#b8d4e8" />
        <directionalLight position={[6, 9, 6]} intensity={1.9} color="#e2f1ff" />
        <pointLight position={[-4.5, -3, 4]} intensity={2.6} color="#10b981" distance={16} />
        <pointLight position={[4.5, 3, -3]} intensity={2.2} color="#06b6d4" distance={16} />

        <Sparkles
          count={isMobile ? 35 : 85}
          scale={[15, 10, 10]}
          size={1.25}
          speed={0.2}
          opacity={0.35}
          color="#38bdf8"
        />

        <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.18}>
          <HomeCyberCore sceneState={sceneState} isMobile={isMobile} />
          <AboutGlobeMonument sceneState={sceneState} />
          <ServicesTopology sceneState={sceneState} />
          <ProductsHardwareStage sceneState={sceneState} />
          <ContactRadarMesh sceneState={sceneState} />
        </Float>

        <CameraController sceneState={sceneState} />
      </Canvas>

      <div
        className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{
          background: isLight
            ? 'radial-gradient(circle at 50% 42%, transparent 18%, rgba(244,247,251,0.58) 76%, rgba(244,247,251,0.92) 100%)'
            : 'radial-gradient(circle at 50% 42%, transparent 20%, rgba(5,7,10,0.62) 78%, rgba(5,7,10,0.95) 100%)',
        }}
      />
    </div>
  )
}
