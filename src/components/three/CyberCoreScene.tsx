import { useMemo, useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { CORE_SERVICES } from '../../data/content'

export interface ScrollSceneState {
  progress: number
  chapter2Progress: number
  chapter3Active: boolean
  chapter4Active: boolean
  hoveredServiceId: string | null
  mouseX: number
  mouseY: number
}

interface CyberCoreProps {
  scrollState: React.MutableRefObject<ScrollSceneState>
  isMobile: boolean
  onReady?: () => void
}

function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      {/* Overhead cool architectural softbox */}
      <Lightformer
        form="rect"
        intensity={2.4}
        position={[0, 8, 2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[12, 4, 1]}
        color="#e2f1ff"
      />
      {/* Left emerald key rim */}
      <Lightformer
        form="rect"
        intensity={3.2}
        position={[-8, 1, 3]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[6, 10, 1]}
        color="#10b981"
      />
      {/* Right cyan specular strip */}
      <Lightformer
        form="rect"
        intensity={2.8}
        position={[8, -1, 2]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[6, 10, 1]}
        color="#06b6d4"
      />
      {/* Rear warm-titanium edge highlight */}
      <Lightformer
        form="ring"
        intensity={1.6}
        position={[0, 0, -8]}
        scale={6}
        color="#94a3b8"
      />
    </Environment>
  )
}

function CyberCoreMesh({
  scrollState,
  isMobile,
}: {
  scrollState: React.MutableRefObject<ScrollSceneState>
  isMobile: boolean
}) {
  const rootRef = useRef<THREE.Group>(null)
  const coreInnerRef = useRef<THREE.Mesh>(null)
  const coreMatRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const cageRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Group>(null)
  const ring2Ref = useRef<THREE.Group>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const scanRingRef = useRef<THREE.Mesh>(null)
  const shieldRef = useRef<THREE.Mesh>(null)
  const bladesGroupRef = useRef<THREE.Group>(null)
  const chaosRef = useRef<THREE.InstancedMesh>(null)
  const fiberRef = useRef<THREE.InstancedMesh>(null)
  const focusReticleRef = useRef<THREE.Mesh>(null)

  const { camera } = useThree()

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const tempColor = useMemo(() => new THREE.Color(), [])
  const targetCamPos = useMemo(() => new THREE.Vector3(0, 0, 7.0), [])
  const targetLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), [])
  const currentLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), [])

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
      [0.25, 0.7, -0.7],
      [-0.25, -0.7, 0.7],
    ]
    return dirs.map((d) => {
      const vec = new THREE.Vector3(...d).normalize()
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vec)
      return { vec, quat }
    })
  }, [])

  const chaosCount = isMobile ? 32 : 76
  const chaosSeeds = useMemo(() => {
    return Array.from({ length: chaosCount }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / chaosCount)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      return {
        phi,
        theta,
        speed: 0.35 + (i % 7) * 0.11,
        radiusOffset: 2.75 + (i % 5) * 0.48,
        phase: (i * 1.37) % (Math.PI * 2),
      }
    })
  }, [chaosCount])

  const fiberCount = isMobile ? 48 : 110
  const fiberSeeds = useMemo(() => {
    return Array.from({ length: fiberCount }, (_, i) => ({
      ring: i % 3,
      angle: (i / fiberCount) * Math.PI * 2,
      speed: 0.32 + (i % 5) * 0.14,
      radius: 2.08 + (i % 3) * 0.42,
      isEmerald: i % 2 === 0,
    }))
  }, [fiberCount])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    const s = scrollState.current

    // 1. Cinematic damped camera choreography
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
      const camZ = 6.9 - Math.sin(p * Math.PI) * 1.15 + (p > 0.78 ? 0.85 : 0)
      const camX = Math.sin(p * Math.PI * 2) * 1.35 + s.mouseX * 0.55
      const camY = Math.cos(p * Math.PI * 1.5) * 0.5 + s.mouseY * 0.35
      targetCamPos.set(camX, camY, camZ)
      targetLookAt.set(0, 0, 0)
    }

    camera.position.lerp(targetCamPos, 1 - Math.exp(-2.8 * dt))
    currentLookAt.lerp(targetLookAt, 1 - Math.exp(-3.6 * dt))
    camera.lookAt(currentLookAt)

    // 2. Smooth inertial multi-axis core rotation + breathing emissive core
    if (rootRef.current) {
      rootRef.current.rotation.y += dt * (0.12 + s.chapter2Progress * 0.16)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        s.mouseY * 0.2 + s.progress * 0.55,
        1 - Math.exp(-2.6 * dt)
      )
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        -s.mouseX * 0.12,
        1 - Math.exp(-2.6 * dt)
      )
    }

    if (coreInnerRef.current) {
      coreInnerRef.current.rotation.y -= dt * 0.22
      coreInnerRef.current.rotation.x = Math.sin(t * 0.45) * 0.2
      const breathe = 1 + Math.sin(t * 1.8) * 0.025
      coreInnerRef.current.scale.setScalar(breathe)
    }

    if (coreMatRef.current) {
      coreMatRef.current.emissiveIntensity = 0.55 + Math.sin(t * 2.2) * 0.22 + s.chapter2Progress * 0.35
    }

    if (cageRef.current) {
      const expandScale = 1 + s.chapter2Progress * 0.3
      cageRef.current.scale.setScalar(
        THREE.MathUtils.lerp(cageRef.current.scale.x, expandScale, 1 - Math.exp(-3.5 * dt))
      )
      cageRef.current.rotation.y += dt * 0.09
    }

    // 3. Gimbal orbital rings with realistic counter-rotation
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.2
      ring1Ref.current.rotation.x = Math.PI * 0.35 + s.progress * 0.85 + Math.sin(t * 0.4) * 0.08
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.16
      ring2Ref.current.rotation.y = Math.PI * 0.25 + s.chapter2Progress * 0.95
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -Math.PI * 0.2 + t * 0.12
      ring3Ref.current.rotation.y = Math.cos(t * 0.3) * 0.2
    }

    // Vertical telemetry sweep ring
    if (scanRingRef.current) {
      scanRingRef.current.position.y = Math.sin(t * 0.95) * 1.85
      const rScale = 0.85 + Math.cos(t * 0.95) * 0.22
      scanRingRef.current.scale.setScalar(rScale)
    }

    // 4. Server blades expand with staggered mechanical micro-motion
    if (bladesGroupRef.current) {
      const baseExpansion = 1.46 + s.chapter2Progress * 0.78
      bladesGroupRef.current.children.forEach((child, idx) => {
        const cfg = bladeConfigs[idx]
        if (!cfg) return
        const wave = Math.sin(t * 1.8 + idx * 0.65) * 0.055
        child.position.copy(cfg.vec).multiplyScalar(baseExpansion + wave)
      })
    }

    // 5. Armored Hexagonal Security Shield (Chapter 2 lock-in)
    if (shieldRef.current) {
      const shieldVisibility = THREE.MathUtils.smoothstep(s.chapter2Progress, 0.25, 0.85)
      const targetScale = 2.6 + (1 - shieldVisibility) * 0.65
      shieldRef.current.scale.setScalar(
        THREE.MathUtils.lerp(shieldRef.current.scale.x, targetScale, 1 - Math.exp(-3.8 * dt))
      )
      const mat = shieldRef.current.material as THREE.MeshPhysicalMaterial
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0.03 + shieldVisibility * 0.26, 1 - Math.exp(-3.8 * dt))
      shieldRef.current.rotation.y -= dt * 0.07
    }

    // 6. Chaotic red packets -> intercepted & locked into emerald/cyan lattice
    if (chaosRef.current) {
      const c2 = s.chapter2Progress
      const activeFactor = c2 > 0.02 ? 1 : 0.18
      for (let i = 0; i < chaosCount; i++) {
        const seed = chaosSeeds[i]
        const lockFactor = THREE.MathUtils.smoothstep(c2, 0.45, 0.9)
        const chaoticR =
          seed.radiusOffset + Math.sin(t * seed.speed * 3.2 + seed.phase) * 0.78 * (1 - lockFactor)
        const r = THREE.MathUtils.lerp(chaoticR, 2.64, lockFactor)

        const theta = seed.theta + t * seed.speed * (1 - lockFactor * 0.65)
        const phi = seed.phi + Math.sin(t * 0.85 + seed.phase) * 0.24 * (1 - lockFactor)

        dummy.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        )
        const scale = activeFactor * (0.042 + (1 - lockFactor) * 0.032)
        dummy.scale.setScalar(scale)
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

    // 7. Fiber-optic data streams with elongated light-streak scaling
    if (fiberRef.current) {
      for (let i = 0; i < fiberCount; i++) {
        const seed = fiberSeeds[i]
        const a = seed.angle + t * seed.speed
        const r = seed.radius
        let x = Math.cos(a) * r
        let y = Math.sin(a) * r
        let z = 0

        if (seed.ring === 0) {
          const tilt = 0.6
          z = y * Math.sin(tilt)
          y = y * Math.cos(tilt)
        } else if (seed.ring === 1) {
          const oldX = x
          x = oldX * Math.cos(0.9)
          z = oldX * Math.sin(0.9)
        } else {
          z = Math.sin(a) * r
          y = Math.sin(a * 2 + t) * 0.16
        }

        dummy.position.set(x, y, z)
        dummy.scale.set(0.026, 0.026, 0.026)
        dummy.updateMatrix()
        fiberRef.current.setMatrixAt(i, dummy.matrix)
      }
      fiberRef.current.instanceMatrix.needsUpdate = true
    }

    // 8. Chapter 3 quadrant focus reticle
    if (focusReticleRef.current) {
      const showReticle = Boolean(s.chapter3Active && s.hoveredServiceId)
      const targetOpacity = showReticle ? 0.9 : 0
      const mat = focusReticleRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 1 - Math.exp(-6 * dt))
      if (showReticle) {
        focusReticleRef.current.position.lerp(targetLookAt, 1 - Math.exp(-6 * dt))
        focusReticleRef.current.rotation.z = t * 1.4
      }
    }
  })

  return (
    <>
      <StudioEnvironment />
      <ambientLight intensity={0.22} color="#b8d4e8" />
      <directionalLight position={[6, 9, 6]} intensity={1.9} color="#e2f1ff" />
      <pointLight position={[-4.5, -3, 4]} intensity={2.6} color="#10b981" distance={16} />
      <pointLight position={[4.5, 3, -3]} intensity={2.2} color="#06b6d4" distance={16} />

      <Sparkles
        count={isMobile ? 40 : 95}
        scale={[15, 10, 10]}
        size={1.3}
        speed={0.22}
        opacity={0.38}
        color="#38bdf8"
      />

      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.22}>
        <group ref={rootRef}>
          {/* Obsidian Clearcoat Inner Core */}
          <mesh ref={coreInnerRef}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshPhysicalMaterial
              ref={coreMatRef}
              color="#070b12"
              metalness={0.94}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.12}
              emissive="#042f2e"
              emissiveIntensity={0.65}
              flatShading
            />
          </mesh>

          {/* Precision Brushed Titanium Wireframe Lattice */}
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

          {/* Architectural Server Blade Array */}
          <group ref={bladesGroupRef}>
            {bladeConfigs.map((cfg, idx) => (
              <group key={idx} quaternion={cfg.quat}>
                <mesh>
                  <boxGeometry args={[0.26, 0.58, 0.13]} />
                  <meshPhysicalMaterial
                    color="#0d131f"
                    metalness={0.92}
                    roughness={0.2}
                    clearcoat={0.7}
                    clearcoatRoughness={0.2}
                  />
                </mesh>
                {/* Brushed titanium edge trim */}
                <mesh position={[0, 0, 0.068]}>
                  <boxGeometry args={[0.038, 0.44, 0.015]} />
                  <meshBasicMaterial color={idx % 2 === 0 ? '#10b981' : '#06b6d4'} toneMapped={false} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Gimbal Orbital Telemetry Rings */}
          <group ref={ring1Ref}>
            <mesh>
              <torusGeometry args={[2.08, 0.016, 16, isMobile ? 64 : 128]} />
              <meshPhysicalMaterial
                color="#475569"
                metalness={0.95}
                roughness={0.15}
                clearcoat={0.8}
                emissive="#10b981"
                emissiveIntensity={0.45}
              />
            </mesh>
          </group>

          <group ref={ring2Ref}>
            <mesh>
              <torusGeometry args={[2.48, 0.013, 16, isMobile ? 64 : 128]} />
              <meshPhysicalMaterial
                color="#475569"
                metalness={0.95}
                roughness={0.15}
                clearcoat={0.8}
                emissive="#06b6d4"
                emissiveIntensity={0.42}
              />
            </mesh>
          </group>

          <mesh ref={ring3Ref}>
            <torusGeometry args={[2.88, 0.009, 12, isMobile ? 64 : 128]} />
            <meshStandardMaterial
              color="#64748b"
              metalness={0.9}
              roughness={0.25}
              transparent
              opacity={0.45}
            />
          </mesh>

          {/* Vertical Telemetry Scan Ring */}
          <mesh ref={scanRingRef} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.95, 1.98, 64]} />
            <meshBasicMaterial color="#06b6d4" transparent opacity={0.22} side={THREE.DoubleSide} />
          </mesh>

          {/* Armored Hexagonal Security Shield */}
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

          {/* Chaotic -> Harmonized Data Packets */}
          <instancedMesh ref={chaosRef} args={[undefined, undefined, chaosCount]}>
            <octahedronGeometry args={[1, 0]} />
            <meshBasicMaterial toneMapped={false} />
          </instancedMesh>

          {/* Fiber-Optic Data Streams */}
          <instancedMesh ref={fiberRef} args={[undefined, undefined, fiberCount]}>
            <sphereGeometry args={[1, 10, 10]} />
            <meshBasicMaterial color="#34d399" toneMapped={false} />
          </instancedMesh>
        </group>
      </Float>

      {/* Quadrant Focus Reticle */}
      <mesh ref={focusReticleRef}>
        <ringGeometry args={[0.32, 0.36, 6]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>
    </>
  )
}

export function CyberCoreScene({ scrollState, isMobile, onReady }: CyberCoreProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      onReady?.()
    }, 320)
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
        <CyberCoreMesh scrollState={scrollState} isMobile={isMobile} />
      </Canvas>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, transparent 20%, rgba(5,7,10,0.62) 78%, rgba(5,7,10,0.94) 100%)',
        }}
      />
    </div>
  )
}
