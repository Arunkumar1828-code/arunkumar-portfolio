import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

function NeuralNetworkCloud() {
  const groupRef = useRef(null);

  const { positions, linePositions } = useMemo(() => {
    const nodeCount = 56;
    const pts = [];
    for (let i = 0; i < nodeCount; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.35 + (i % 4) * 0.28;
      pts.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        )
      );
    }

    const posArray = new Float32Array(nodeCount * 3);
    pts.forEach((p, idx) => {
      posArray[idx * 3] = p.x;
      posArray[idx * 3 + 1] = p.y;
      posArray[idx * 3 + 2] = p.z;
    });

    const segments = [];
    const maxDist = 1.65;
    for (let i = 0; i < pts.length; i += 1) {
      for (let j = i + 1; j < pts.length; j += 1) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          );
        }
      }
    }

    return {
      positions: posArray,
      linePositions: new Float32Array(segments),
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.14;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.25,
      0.04
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -state.pointer.x * 0.18,
      0.04
    );
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#c084fc"
          size={0.075}
          sizeAttenuation
          transparent
          opacity={0.95}
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#9b4dff"
          transparent
          opacity={0.28}
        />
      </lineSegments>
    </group>
  );
}

function NeuralCoreRig() {
  const outerShellRef = useRef(null);
  const innerCoreRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);
  const ringThreeRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (outerShellRef.current) {
      outerShellRef.current.rotation.y += delta * 0.26;
      outerShellRef.current.rotation.x = Math.sin(t * 0.4) * 0.22;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.45;
      innerCoreRef.current.rotation.z += delta * 0.25;
      const pulse = 1 + Math.sin(t * 2.2) * 0.06;
      innerCoreRef.current.scale.setScalar(pulse);
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.35;
      ringOneRef.current.rotation.x = 1.15 + Math.sin(t * 0.5) * 0.1;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.28;
      ringTwoRef.current.rotation.y = 0.75 + Math.cos(t * 0.45) * 0.12;
    }
    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.x += delta * 0.22;
      ringThreeRef.current.rotation.y -= delta * 0.2;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.45}>
      <group scale={1.08}>
        <mesh ref={outerShellRef}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshStandardMaterial
            color="#9b4dff"
            emissive="#6d28d9"
            emissiveIntensity={0.65}
            wireframe
            transparent
            opacity={0.78}
          />
        </mesh>

        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.74, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#a855f7"
            emissiveIntensity={1.5}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshBasicMaterial color="#e879f9" transparent opacity={0.35} />
        </mesh>

        <mesh ref={ringOneRef} rotation={[1.15, 0.3, 0]}>
          <torusGeometry args={[1.88, 0.016, 16, 110]} />
          <meshBasicMaterial color="#c084fc" transparent opacity={0.65} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[0.45, 0.8, 0.5]}>
          <torusGeometry args={[2.16, 0.012, 16, 110]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.5} />
        </mesh>

        <mesh ref={ringThreeRef} rotation={[-0.75, 0.2, 0.9]}>
          <torusGeometry args={[2.46, 0.01, 16, 110]} />
          <meshBasicMaterial color="#ec4899" transparent opacity={0.38} />
        </mesh>

        <NeuralNetworkCloud />
      </group>
    </Float>
  );
}

function NeuralFallback() {
  return (
    <div className="neural-fallback" aria-hidden="true">
      <div className="neural-fallback-ring ring-a" />
      <div className="neural-fallback-ring ring-b" />
      <div className="neural-fallback-core" />
    </div>
  );
}

export default function NeuralCanvas3D() {
  return (
    <div className="neural-canvas-wrap">
      <CanvasErrorBoundary fallback={<NeuralFallback />}>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7.2], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.75} />
          <pointLight position={[5, 5, 5]} intensity={2.2} color="#c084fc" />
          <pointLight position={[-5, -4, 3]} intensity={1.8} color="#38bdf8" />
          <pointLight position={[0, 4, -4]} intensity={1.2} color="#ec4899" />

          <NeuralCoreRig />

          <Sparkles
            count={65}
            scale={6.4}
            size={2}
            speed={0.45}
            opacity={0.7}
            color="#c084fc"
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            rotateSpeed={0.65}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
