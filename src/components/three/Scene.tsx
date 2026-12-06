import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

const mouse = { x: 0, y: 0 }

function Rig() {
  useEffect(() => {
    const f = (e: MouseEvent) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = -((e.clientY / innerHeight) * 2 - 1) }
    addEventListener('mousemove', f); return () => removeEventListener('mousemove', f)
  }, [])
  useFrame(({ camera }) => {
    camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04
    camera.position.y += (mouse.y * 0.4 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

function Network() {
  const ref = useRef<THREE.Group>(null)
  const { pts, lines } = useMemo(() => {
    const n = 36, p: THREE.Vector3[] = []
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n), th = Math.PI * (1 + Math.sqrt(5)) * i
      p.push(new THREE.Vector3(Math.cos(th) * Math.sin(phi), Math.sin(th) * Math.sin(phi), Math.cos(phi)).multiplyScalar(1.7))
    }
    const l: number[] = []
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (p[i].distanceTo(p[j]) < 1.35) l.push(...p[i].toArray(), ...p[j].toArray())
    return { pts: p, lines: new Float32Array(l) }
  }, [])
  useFrame((_, d) => { if (ref.current) { ref.current.rotation.y += d * 0.08; ref.current.rotation.x += d * 0.02 } })
  return (
    <group ref={ref}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" array={lines} count={lines.length / 3} itemSize={3} /></bufferGeometry>
        <lineBasicMaterial color="#B8A6A9" transparent opacity={0.35} />
      </lineSegments>
      {pts.map((p, i) => (
        <mesh key={i} position={p}><sphereGeometry args={[0.035, 8, 8]} /><meshStandardMaterial color="#D8B88C" emissive="#D8B88C" emissiveIntensity={0.4} /></mesh>
      ))}
    </group>
  )
}

function Panel({ position, rotation, size }: { position: [number, number, number]; rotation: [number, number, number]; size: [number, number] }) {
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(size[0], size[1], 0.03)), [size])
  return (
    <Float speed={1.2} floatIntensity={0.6} rotationIntensity={0.3}>
      <group position={position} rotation={rotation}>
        <mesh><boxGeometry args={[size[0], size[1], 0.03]} /><meshStandardMaterial color="#d9c9cd" transparent opacity={0.14} metalness={0.9} roughness={0.1} /></mesh>
        <lineSegments geometry={edges}><lineBasicMaterial color="#B8A6A9" transparent opacity={0.6} /></lineSegments>
      </group>
    </Float>
  )
}

function Dust() {
  const pos = useMemo(() => { const a = new Float32Array(150 * 3); for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * 9; return a }, [])
  return (
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" array={pos} count={150} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.025} color="#B8A6A9" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function World() {
  const { size, camera } = useThree()
  const fov = (camera as THREE.PerspectiveCamera).fov
  const unit = size.height / (2 * 6 * Math.tan((fov * Math.PI) / 360))
  const ring = useRef<THREE.Mesh>(null)
  useFrame((_, d) => { if (ring.current) ring.current.rotation.z += d * 0.15 })
  return (
    <group position={[(size.width * 0.27) / unit, 0, 0]}>
      <Network />
      <Float speed={1.5} floatIntensity={0.8}>
        <mesh position={[-2.7, -1.3, 0.8]}><icosahedronGeometry args={[0.7, 1]} /><meshStandardMaterial color="#c9b7bb" metalness={1} roughness={0.18} flatShading /></mesh>
      </Float>
      <Float speed={1.1} floatIntensity={0.5}>
        <mesh position={[2.4, 1.6, 0.3]}><octahedronGeometry args={[0.4]} /><meshStandardMaterial color="#541D35" metalness={0.8} roughness={0.25} /></mesh>
      </Float>
      <mesh ref={ring} rotation={[1.2, 0.3, 0]}><torusGeometry args={[2.3, 0.012, 8, 120]} /><meshStandardMaterial color="#D8B88C" metalness={1} roughness={0.3} /></mesh>
      <Panel position={[-2.4, 1.5, -0.5]} rotation={[0, 0.5, 0.08]} size={[1.6, 1]} />
      <Panel position={[2.6, -1.4, -0.3]} rotation={[0, -0.5, -0.06]} size={[1.3, 0.85]} />
    </group>
  )
}

export default function Scene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} className="!pointer-events-none">
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 2, 4]} intensity={30} color="#D8B88C" />
      <pointLight position={[-4, -2, 2]} intensity={40} color="#8a2a52" />
      <Environment resolution={64} frames={1}>
        <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 5, 1]} color="#ffffff" />
        <Lightformer intensity={1.5} position={[-5, 0, 2]} scale={[5, 5, 1]} color="#B8335E" />
        <Lightformer intensity={1} position={[5, -2, 3]} scale={[4, 4, 1]} color="#D8B88C" />
      </Environment>
      <Rig /><World /><Dust />
    </Canvas>
  )
}
