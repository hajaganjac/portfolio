'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment } from '@react-three/drei'
import { useRef, useMemo, useEffect, useState } from 'react'
import * as THREE from 'three'

function FloatingShape({ position, color, speed, scale, shape }: {
  position: [number, number, number]
  color: string
  speed: number
  scale: number
  shape: 'torus' | 'icosahedron' | 'octahedron' | 'dodecahedron' | 'torusKnot'
}) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * -2
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    meshRef.current.rotation.x = t * speed * 0.3
    meshRef.current.rotation.y = t * speed * 0.2
    meshRef.current.position.y = position[1] + Math.sin(t * speed) * 0.4
    meshRef.current.position.x = position[0] + mouseRef.current.x * 0.3
    meshRef.current.position.z = position[2] + mouseRef.current.y * 0.2
  })

  const geometry = useMemo(() => {
    switch (shape) {
      case 'torus': return <torusGeometry args={[1, 0.4, 32, 64]} />
      case 'icosahedron': return <icosahedronGeometry args={[1, 1]} />
      case 'octahedron': return <octahedronGeometry args={[1, 0]} />
      case 'dodecahedron': return <dodecahedronGeometry args={[1, 0]} />
      case 'torusKnot': return <torusKnotGeometry args={[0.8, 0.3, 128, 32]} />
    }
  }, [shape])

  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry}
        <MeshDistortMaterial
          color={color}
          roughness={0.15}
          metalness={0.9}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  )
}

function Particles() {
  const count = 150
  const meshRef = useRef<THREE.InstancedMesh>(null!)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 25,
          (Math.random() - 0.5) * 25,
          (Math.random() - 0.5) * 20,
        ],
        speed: Math.random() * 0.4 + 0.1,
        scale: Math.random() * 0.06 + 0.02,
      })
    }
    return temp
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    particles.forEach((p, i) => {
      dummy.position.set(
        p.position[0] + Math.sin(t * p.speed + i) * 0.5,
        p.position[1] + Math.cos(t * p.speed + i) * 0.5,
        p.position[2] + Math.sin(t * p.speed * 0.5 + i) * 0.3,
      )
      dummy.scale.setScalar(p.scale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#6c63ff" transparent opacity={0.5} />
    </instancedMesh>
  )
}

function SceneContent() {
  const { gl } = useThree()
  const [contextLost, setContextLost] = useState(false)

  useEffect(() => {
    const canvas = gl.domElement
    const onLost = () => setContextLost(true)
    const onRestored = () => setContextLost(false)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)
    return () => {
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
    }
  }, [gl])

  if (contextLost) return null

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} intensity={0.6} color="#00f0ff" />
      <pointLight position={[5, -3, 2]} intensity={0.5} color="#ff6b6b" />
      <pointLight position={[0, 5, -3]} intensity={0.3} color="#6c63ff" />

      <FloatingShape position={[-5, 3, -2]} color="#6c63ff" speed={0.8} scale={0.8} shape="torus" />
      <FloatingShape position={[5, -2, -3]} color="#00f0ff" speed={0.6} scale={0.6} shape="icosahedron" />
      <FloatingShape position={[-3, -3, -1]} color="#ff6b6b" speed={0.9} scale={0.5} shape="octahedron" />
      <FloatingShape position={[4, 3, -4]} color="#6c63ff" speed={0.5} scale={0.7} shape="dodecahedron" />
      <FloatingShape position={[0, -4, -3]} color="#00f0ff" speed={0.7} scale={0.4} shape="torusKnot" />
      <FloatingShape position={[-6, 0, -5]} color="#ff6b6b" speed={0.4} scale={0.9} shape="torus" />
      <FloatingShape position={[6, 1, -6]} color="#6c63ff" speed={0.3} scale={0.5} shape="icosahedron" />

      <Particles />
      <Environment preset="night" />
    </>
  )
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 65 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
      >
        <SceneContent />
      </Canvas>
    </div>
  )
}
