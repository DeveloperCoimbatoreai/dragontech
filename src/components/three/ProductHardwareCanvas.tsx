import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { ProductItem } from '../../data/content'

function ServerBladeModule() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.06
    }
  })

  return (
    <group ref={groupRef}>
      {[-0.65, 0, 0.65].map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          <mesh>
            <boxGeometry args={[2.55, 0.44, 1.65]} />
            <meshPhysicalMaterial
              color="#0b111e"
              metalness={0.92}
              roughness={0.18}
              clearcoat={0.85}
              clearcoatRoughness={0.18}
            />
          </mesh>
          <mesh position={[0, 0, 0.84]}>
            <boxGeometry args={[2.46, 0.36, 0.04]} />
            <meshPhysicalMaterial color="#1e293b" metalness={0.95} roughness={0.15} clearcoat={0.6} />
          </mesh>
          {[-0.85, -0.42, 0, 0.42].map((x, bIdx) => (
            <mesh key={bIdx} position={[x, 0, 0.87]}>
              <boxGeometry args={[0.34, 0.24, 0.02]} />
              <meshStandardMaterial color="#05070a" metalness={0.8} roughness={0.3} />
            </mesh>
          ))}
          <mesh position={[0.92, 0.06, 0.87]}>
            <boxGeometry args={[0.18, 0.04, 0.02]} />
            <meshBasicMaterial color="#10b981" toneMapped={false} />
          </mesh>
          <mesh position={[0.92, -0.06, 0.87]}>
            <boxGeometry args={[0.12, 0.04, 0.02]} />
            <meshBasicMaterial color="#06b6d4" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function NetworkFirewallModule() {
  const groupRef = useRef<THREE.Group>(null)
  const shieldRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.24
    if (shieldRef.current) shieldRef.current.rotation.z -= delta * 0.45
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[2.45, 0.52, 1.42]} />
        <meshPhysicalMaterial
          color="#0a1220"
          metalness={0.94}
          roughness={0.16}
          clearcoat={0.9}
          clearcoatRoughness={0.15}
        />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[-0.88 + i * 0.25, 0, 0.72]}>
          <boxGeometry args={[0.14, 0.14, 0.04]} />
          <meshStandardMaterial
            color="#020617"
            emissive={i % 2 === 0 ? '#06b6d4' : '#10b981'}
            emissiveIntensity={1.1}
          />
        </mesh>
      ))}
      <mesh ref={shieldRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[1.65, 0.024, 16, 80]} />
        <meshBasicMaterial color="#06b6d4" toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.9, 0.014, 14, 80]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.65} toneMapped={false} />
      </mesh>
    </group>
  )
}

function EmailVaultModule() {
  const outerRef = useRef<THREE.Mesh>(null)
  const midRef = useRef<THREE.Mesh>(null)
  const coreRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.x += delta * 0.28
      outerRef.current.rotation.y += delta * 0.18
    }
    if (midRef.current) {
      midRef.current.rotation.y -= delta * 0.36
      midRef.current.rotation.z += delta * 0.22
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45
    }
  })

  return (
    <group>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.78, 0]} />
        <meshPhysicalMaterial
          color="#081426"
          metalness={0.94}
          roughness={0.12}
          clearcoat={1}
          emissive="#10b981"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh ref={midRef}>
        <torusGeometry args={[1.22, 0.055, 20, 64]} />
        <meshPhysicalMaterial color="#1e293b" metalness={0.96} roughness={0.14} clearcoat={0.8} />
      </mesh>
      <mesh ref={outerRef}>
        <torusGeometry args={[1.55, 0.026, 16, 80]} />
        <meshBasicMaterial color="#06b6d4" toneMapped={false} />
      </mesh>
    </group>
  )
}

function EndpointShieldModule() {
  const groupRef = useRef<THREE.Group>(null)
  const scanRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.26
    if (scanRef.current) {
      scanRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.8) * 1.15
    }
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <cylinderGeometry args={[1.15, 1.15, 0.32, 6]} />
        <meshPhysicalMaterial
          color="#0d1524"
          metalness={0.94}
          roughness={0.16}
          clearcoat={0.9}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.45}
          wireframe
        />
      </mesh>
      <mesh ref={scanRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.35, 1.48, 6]} />
        <meshBasicMaterial color="#06b6d4" side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  )
}

export function ProductHardwareCanvas({ activeId }: { activeId: ProductItem['id'] }) {
  return (
    <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[440px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#070a10]">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(16,185,129,0.14) 0%, rgba(6,182,212,0.06) 38%, transparent 72%)',
        }}
      />
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.55, 4.5], fov: 39 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.18,
        }}
      >
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.6}
            position={[0, 6, 3]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 4, 1]}
            color="#f1f5f9"
          />
          <Lightformer
            form="rect"
            intensity={3.0}
            position={[-6, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[5, 8, 1]}
            color="#10b981"
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[6, -1, 2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[5, 8, 1]}
            color="#06b6d4"
          />
        </Environment>

        <ambientLight intensity={0.28} />
        <directionalLight position={[5, 6, 5]} intensity={2.0} color="#f1f5f9" />
        <pointLight position={[-4, 2, 3]} intensity={2.4} color="#10b981" />
        <pointLight position={[4, -2, -2]} intensity={2.0} color="#06b6d4" />

        <Float speed={1.4} rotationIntensity={0.16} floatIntensity={0.18}>
          {activeId === 'servers' && <ServerBladeModule />}
          {activeId === 'network' && <NetworkFirewallModule />}
          {activeId === 'email' && <EmailVaultModule />}
          {activeId === 'endpoint' && <EndpointShieldModule />}
        </Float>

        <ContactShadows
          position={[0, -1.65, 0]}
          opacity={0.45}
          scale={8}
          blur={2.4}
          far={4}
          color="#020617"
        />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>

      <div className="absolute bottom-3.5 right-4 font-mono-tech text-[11px] uppercase tracking-widest text-slate-400/80 pointer-events-none">
        DRAG TO INSPECT 3D MODULE
      </div>
    </div>
  )
}
