import { Component, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Sparkles } from "@react-three/drei"
import * as THREE from "three"

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-cyan-400/30 bg-gradient-to-br from-blue-600/20 to-cyan-400/10 shadow-[0_0_60px_rgba(6,182,212,0.2)] animate-pulse" />
        </div>
      )
    }
    return this.props.children
  }
}

function OrbitRing({ radius, tube, tilt, speed, color, nodeCount = 3, nodeColor }) {
  const ringRef = useRef(null)

  const nodeAngles = useMemo(
    () => Array.from({ length: nodeCount }, (_, i) => (i / nodeCount) * Math.PI * 2),
    [nodeCount]
  )

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * speed
    }
  })

  return (
    <group rotation={tilt}>
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[radius, tube, 16, 100]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.85}
            transparent
            opacity={0.55}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {nodeAngles.map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}
          >
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial
              color={nodeColor}
              emissive={nodeColor}
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function TechCoreMesh() {
  const rootRef = useRef(null)
  const coreRef = useRef(null)
  const cageRef = useRef(null)
  const innerRef = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime

    if (rootRef.current) {
      const targetY = state.pointer.x * 0.45
      const targetX = -state.pointer.y * 0.32
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, 0.06)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.06)
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28
      coreRef.current.rotation.x += delta * 0.14
      const pulse = 1 + Math.sin(t * 1.8) * 0.03
      coreRef.current.scale.setScalar(pulse)
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.2
      cageRef.current.rotation.z += delta * 0.12
    }

    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.55
      innerRef.current.rotation.z -= delta * 0.35
    }
  })

  return (
    <group ref={rootRef}>
      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.55}>
        {/* Solid faceted metallic core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshStandardMaterial
            color="#0c2340"
            emissive="#0284c7"
            emissiveIntensity={0.45}
            metalness={0.85}
            roughness={0.18}
            flatShading
          />
        </mesh>

        {/* Inner glowing wireframe */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.68, 0]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.55} />
        </mesh>

        {/* Outer geodesic wireframe shell */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.42, 1]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.32} />
        </mesh>

        {/* Orbital Ring 1 */}
        <OrbitRing
          radius={2.02}
          tube={0.016}
          tilt={[Math.PI / 2.55, 0.32, 0]}
          speed={0.42}
          color="#06b6d4"
          nodeCount={3}
          nodeColor="#67e8f9"
        />

        {/* Orbital Ring 2 */}
        <OrbitRing
          radius={2.36}
          tube={0.012}
          tilt={[-Math.PI / 3.1, -0.48, 0.38]}
          speed={-0.3}
          color="#3b82f6"
          nodeCount={3}
          nodeColor="#93c5fd"
        />
      </Float>

      <Sparkles count={48} scale={5.8} size={2} speed={0.35} opacity={0.65} color="#38bdf8" />
    </group>
  )
}

export default function HeroScene3D() {
  return (
    <WebGLErrorBoundary>
      <div className="relative w-full h-full select-none">
        {/* Ambient radial backdrop glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/15 to-transparent blur-3xl"
        />
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1.35} color="#e0f2fe" />
          <pointLight position={[-4, -3, 3]} intensity={1.1} color="#06b6d4" />
          <pointLight position={[3, -4, -3]} intensity={0.9} color="#3b82f6" />
          <TechCoreMesh />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  )
}
