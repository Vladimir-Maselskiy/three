import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useTexture, useCubeTexture } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Raycaster, SRGBColorSpace, ShaderMaterial, Vector2, Vector3 } from 'three'

const RotatingCube = ({
  cubeColor,
  cubeMaterial,
  rotationSpeed,
  isHovered,
  isSelected,
  onHoverChange,
  onSelect,
  onCubeColorCycle,
}) => {
  const meshRef = useRef()
  const speed = Math.max(rotationSpeed, 0)
  const emissiveIntensity = isSelected ? 0.65 : isHovered ? 0.35 : 0.15

  useFrame((_, delta) => {
    if (!meshRef.current) return
    const factor = speed
    meshRef.current.rotation.y += delta * 0.8 * factor
    meshRef.current.rotation.x += delta * 0.2 * factor
    const targetScale = isHovered ? 1.15 : 1
    const current = meshRef.current.scale.x
    const next = current + (targetScale - current) * 0.12
    meshRef.current.scale.setScalar(next)
  })

  const handlePointerOver = (event) => {
    event.stopPropagation()
    onHoverChange?.(true)
  }

  const handlePointerOut = (event) => {
    event.stopPropagation()
    onHoverChange?.(false)
  }

  const handleClick = (event) => {
    event.stopPropagation()
    onCubeColorCycle?.()
    onSelect?.('cube')
  }

  const material = useMemo(() => {
    const common = {
      color: cubeColor,
      emissive: cubeColor,
      emissiveIntensity,
    }

    switch (cubeMaterial) {
      case 'phong':
        return <meshPhongMaterial {...common} shininess={75} specular={'#ffffff'} />
      case 'toon':
        return <meshToonMaterial {...common} gradientMap={null} />
      default:
        return <meshStandardMaterial {...common} roughness={0.4} metalness={0.2} />
    }
  }, [cubeColor, cubeMaterial, emissiveIntensity])

  return (
    <mesh
      ref={meshRef}
      name="cube"
      position={[0, 1.1, 0]}
      castShadow
      receiveShadow
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <boxGeometry args={[1, 1, 1]} />
      {material}
    </mesh>
  )
}

const TexturedSphere = ({ isHovered, isSelected, onHoverChange, onSelect }) => {
  const meshRef = useRef()
  const texture = useTexture('/textures/metal.png')
  texture.colorSpace = SRGBColorSpace

  useFrame(() => {
    if (!meshRef.current) return
    const target = isHovered ? 1.1 : 1
    const current = meshRef.current.scale.x
    const next = current + (target - current) * 0.08
    meshRef.current.scale.setScalar(next)
  })

  const handlePointerOver = (event) => {
    event.stopPropagation()
    onHoverChange?.(true)
  }

  const handlePointerOut = (event) => {
    event.stopPropagation()
    onHoverChange?.(false)
  }

  const handleClick = (event) => {
    event.stopPropagation()
    onSelect?.('sphere')
  }

  return (
    <mesh
      ref={meshRef}
      name="sphere"
      position={[-2.5, 1.35, -0.5]}
      castShadow
      receiveShadow
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <sphereGeometry args={[0.75, 64, 32]} />
      <meshStandardMaterial
        map={texture}
        color={isHovered || isSelected ? '#93c5fd' : '#60a5fa'}
        emissive="#1d4ed8"
        emissiveIntensity={isSelected ? 0.45 : isHovered ? 0.35 : 0.25}
        metalness={0.55}
        roughness={0.22}
      />
    </mesh>
  )
}

const TexturedTorus = ({ isHovered, isSelected, onHoverChange, onSelect }) => {
  const meshRef = useRef()
  const texture = useTexture('/textures/fabric.png')
  texture.colorSpace = SRGBColorSpace

  useFrame(() => {
    if (!meshRef.current) return
    const target = isHovered ? 1.08 : 1
    const current = meshRef.current.scale.x
    const next = current + (target - current) * 0.08
    meshRef.current.scale.setScalar(next)
  })

  const handlePointerOver = (event) => {
    event.stopPropagation()
    onHoverChange?.(true)
  }

  const handlePointerOut = (event) => {
    event.stopPropagation()
    onHoverChange?.(false)
  }

  const handleClick = (event) => {
    event.stopPropagation()
    onSelect?.('torus')
  }

  return (
    <mesh
      ref={meshRef}
      name="torus"
      position={[2.5, 1.2, 0.5]}
      castShadow
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <torusKnotGeometry args={[0.45, 0.18, 128, 32]} />
      <meshPhongMaterial
        map={texture}
        color={isHovered || isSelected ? '#fde68a' : '#facc15'}
        emissive={isSelected ? '#fbbf24' : '#f59e0b'}
        shininess={65}
        specular="#fde68a"
      />
    </mesh>
  )
}

const LogoBillboard = ({ isHovered, isSelected, onHoverChange, onSelect }) => {
  const meshRef = useRef()
  const texture = useTexture('/textures/react-logo.png')
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8

  useFrame(() => {
    if (!meshRef.current) return
    const target = isHovered ? 1.04 : 1
    const current = meshRef.current.scale.x
    const next = current + (target - current) * 0.1
    meshRef.current.scale.setScalar(next)
  })

  const handlePointerOver = (event) => {
    event.stopPropagation()
    onHoverChange?.(true)
  }

  const handlePointerOut = (event) => {
    event.stopPropagation()
    onHoverChange?.(false)
  }

  const handleClick = (event) => {
    event.stopPropagation()
    onSelect?.('logo')
  }

  return (
    <mesh
      ref={meshRef}
      name="logo"
      position={[0, 1.6, -2.8]}
      rotation={[-0.1, 0, 0]}
      castShadow
      receiveShadow
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <planeGeometry args={[2.3, 2.3]} />
      <meshStandardMaterial
        map={texture}
        transparent
        emissive="#5eead4"
        emissiveIntensity={isSelected ? 0.6 : isHovered ? 0.4 : 0.2}
        roughness={0.4}
        metalness={0.1}
      />
    </mesh>
  )
}

const Skybox = () => {
  const texture = useCubeTexture(
    ['skybox-px.png', 'skybox-nx.png', 'skybox-py.png', 'skybox-ny.png', 'skybox-pz.png', 'skybox-nz.png'],
    { path: '/textures/' },
  )
  texture.colorSpace = SRGBColorSpace

  const { scene } = useThree()
  useEffect(() => {
    scene.background = texture
    scene.environment = texture
    return () => {
      scene.background = null
      scene.environment = null
    }
  }, [scene, texture])

  return null
}

class WaveShaderMaterial extends ShaderMaterial {
  constructor() {
    super({
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: 0.2 },
        uFrequency: { value: 2.5 },
        uColor: { value: new Vector3(0.37, 0.85, 0.95) },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uAmplitude;
        uniform float uFrequency;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float wave = sin(pos.x * uFrequency + uTime) * uAmplitude;
          wave += cos(pos.y * uFrequency * 0.7 + uTime * 1.4) * uAmplitude * 0.6;
          pos.z += wave;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          float fresnel = pow(1.0 - vUv.y, 2.0);
          vec3 color = mix(uColor, vec3(0.02, 0.07, 0.15), fresnel);
          gl_FragColor = vec4(color, 0.9);
        }
      `,
      transparent: true,
    })
  }
}

const WavePlane = () => {
  const material = useMemo(() => new WaveShaderMaterial(), [])

  useFrame((_, delta) => {
    material.uniforms.uTime.value += delta
  })

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.6, -1.2]}>
      <planeGeometry args={[6, 6, 128, 128]} />
      <primitive object={material} />
    </mesh>
  )
}

const Ground = () => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
    <planeGeometry args={[30, 30]} />
    <meshStandardMaterial color="#0b1120" roughness={0.9} metalness={0.05} />
  </mesh>
)

const CameraRig = () => {
  const { camera } = useThree()
  const [targetIndex, setTargetIndex] = useState(0)
  const lookAtRef = useRef(new Vector3(0, 1.2, -0.5))

  const cameraTargets = useMemo(
    () => [
      {
        position: new Vector3(4, 3.8, 6.2),
        lookAt: new Vector3(0, 1.2, -1.5),
      },
      {
        position: new Vector3(-4.2, 4.2, 5.5),
        lookAt: new Vector3(0, 1.4, -2.6),
      },
    ],
    [],
  )

  useFrame((_, delta) => {
    const target = cameraTargets[targetIndex]
    camera.position.lerp(target.position, Math.min(delta * 1.5, 0.05))
    lookAtRef.current.lerp(target.lookAt, Math.min(delta * 2, 0.08))
    camera.lookAt(lookAtRef.current)
  })

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()
    const nextIndex = Math.floor(time / 8) % cameraTargets.length
    if (nextIndex !== targetIndex) {
      setTargetIndex(nextIndex)
    }
  })

  return null
}

const SelectionManager = ({ onSelect }) => {
  const { camera, scene, gl } = useThree()
  const raycaster = useMemo(() => new Raycaster(), [])
  const pointer = useMemo(() => new Vector2(), [])
  const selectableNames = useMemo(() => ['cube', 'sphere', 'torus', 'logo'], [])

  useEffect(() => {
    const handlePointerDown = (event) => {
      const rect = gl.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(pointer, camera)

      const candidates = selectableNames
        .map((name) => scene.getObjectByName(name))
        .filter(Boolean)

      const intersections = raycaster.intersectObjects(candidates, true)
      if (intersections.length > 0) {
        const hit = intersections[0]
        const topLevel = selectableNames.includes(hit.object.name)
          ? hit.object.name
          : hit.object.parent?.name
        onSelect?.(topLevel ?? null)
      } else {
        onSelect?.(null)
      }
    }

    gl.domElement.addEventListener('pointerdown', handlePointerDown)
    return () => {
      gl.domElement.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [camera, gl, onSelect, pointer, raycaster, scene, selectableNames])

  return null
}

const Scene = ({
  cubeColor,
  cubeMaterial,
  lightIntensity,
  rotationSpeed,
  onCubeColorCycle,
}) => {
  const [hoveredName, setHoveredName] = useState(null)
  const [selectedName, setSelectedName] = useState(null)

  const handleHoverChange = (name, hovering) => {
    setHoveredName((current) => (hovering ? name : current === name ? null : current))
  }

  const handleSelect = (name) => {
    setSelectedName(name ?? null)
  }

  const ambientIntensity = Math.min(Math.max(lightIntensity * 0.35, 0.2), 1.2)

  return (
    <Canvas shadows camera={{ position: [4, 3.8, 6.2], fov: 55 }}>
      <Skybox />
      <ambientLight intensity={ambientIntensity} />
      <directionalLight
        position={[6, 9, 4]}
        intensity={lightIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={35}
        shadow-bias={-0.0004}
      />
      <Suspense fallback={null}>
        <Ground />
        <WavePlane />
        <RotatingCube
          cubeColor={cubeColor}
          cubeMaterial={cubeMaterial}
          rotationSpeed={rotationSpeed}
          isHovered={hoveredName === 'cube'}
          isSelected={selectedName === 'cube'}
          onHoverChange={(hovering) => handleHoverChange('cube', hovering)}
          onSelect={handleSelect}
          onCubeColorCycle={onCubeColorCycle}
        />
        <TexturedSphere
          isHovered={hoveredName === 'sphere'}
          isSelected={selectedName === 'sphere'}
          onHoverChange={(hovering) => handleHoverChange('sphere', hovering)}
          onSelect={handleSelect}
        />
        <TexturedTorus
          isHovered={hoveredName === 'torus'}
          isSelected={selectedName === 'torus'}
          onHoverChange={(hovering) => handleHoverChange('torus', hovering)}
          onSelect={handleSelect}
        />
        <LogoBillboard
          isHovered={hoveredName === 'logo'}
          isSelected={selectedName === 'logo'}
          onHoverChange={(hovering) => handleHoverChange('logo', hovering)}
          onSelect={handleSelect}
        />
      </Suspense>
      <SelectionManager onSelect={handleSelect} />
      <CameraRig />
      <EffectComposer>
        <Bloom intensity={0.55} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
      </EffectComposer>
      <OrbitControls enableDamping maxPolarAngle={Math.PI / 2.05} />
    </Canvas>
  )
}

export default Scene
