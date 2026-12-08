import { Component, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

class OrbitErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="skills-orbit-fallback">
          <span>3D Interactive Skill Sphere</span>
        </div>
      );
    }
    return this.props.children;
  }
}

function createLabelTexture(text, accentColor, isSelected) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const dpr = 2;
  const fontSize = 24;
  ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
  const textWidth = ctx.measureText(text).width;

  const padX = 26;
  const width = Math.ceil(textWidth + padX * 2);
  const height = 54;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  const radius = height / 2;
  ctx.beginPath();
  ctx.moveTo(radius, 1);
  ctx.lineTo(width - radius, 1);
  ctx.quadraticCurveTo(width - 1, 1, width - 1, radius);
  ctx.quadraticCurveTo(width - 1, height - 1, width - radius, height - 1);
  ctx.lineTo(radius, height - 1);
  ctx.quadraticCurveTo(1, height - 1, 1, radius);
  ctx.quadraticCurveTo(1, 1, radius, 1);
  ctx.closePath();

  ctx.fillStyle = isSelected
    ? "rgba(155, 77, 255, 0.94)"
    : "rgba(12, 7, 26, 0.9)";
  ctx.fill();

  ctx.lineWidth = isSelected ? 2.5 : 1.8;
  ctx.strokeStyle = isSelected ? "#ffffff" : accentColor;
  ctx.stroke();

  ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
  ctx.fillStyle = isSelected ? "#ffffff" : "#ede9fe";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, width / 2, height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  return {
    texture,
    scaleX: width / 220,
    scaleY: height / 220,
  };
}

function SkillNode({ skill, position, isSelected, onSelect }) {
  const meshRef = useRef(null);

  const labelData = useMemo(
    () => createLabelTexture(skill.name, skill.color, isSelected),
    [skill.name, skill.color, isSelected]
  );

  useEffect(() => {
    return () => {
      labelData.texture.dispose();
    };
  }, [labelData]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const targetScale = isSelected
      ? 1.38 + Math.sin(state.clock.elapsedTime * 3.2) * 0.08
      : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.12
    );
  });

  const handleSelect = (event) => {
    event.stopPropagation();
    onSelect(skill.name);
  };

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={handleSelect}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[0.17, 24, 24]} />
        <meshStandardMaterial
          color={isSelected ? "#ffffff" : skill.color}
          emissive={skill.color}
          emissiveIntensity={isSelected ? 2 : 0.95}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>

      <sprite
        position={[0, 0.36, 0]}
        scale={[labelData.scaleX, labelData.scaleY, 1]}
        onClick={handleSelect}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <spriteMaterial map={labelData.texture} transparent depthTest={false} />
      </sprite>
    </group>
  );
}

function ConstellationRig({ skills, selectedSkill, onSelect }) {
  const rigRef = useRef(null);

  const nodePositions = useMemo(() => {
    return skills.map((_, idx) => {
      const angle = (idx / skills.length) * Math.PI * 2;
      const yOffset = Math.sin(idx * 1.35) * 0.85;
      const radius = 1.45;
      return [
        Math.cos(angle) * radius,
        yOffset,
        Math.sin(angle) * radius,
      ];
    });
  }, [skills]);

  const spokePositions = useMemo(() => {
    const arr = [];
    nodePositions.forEach((pos) => {
      arr.push(0, 0, 0, pos[0], pos[1], pos[2]);
    });
    return new Float32Array(arr);
  }, [nodePositions]);

  useFrame((_, delta) => {
    if (!rigRef.current) return;
    rigRef.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={rigRef}>
      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshStandardMaterial
          color="#9b4dff"
          emissive="#7c3aed"
          emissiveIntensity={0.8}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
        <torusGeometry args={[1.45, 0.012, 12, 96]} />
        <meshBasicMaterial color="#9b4dff" transparent opacity={0.35} />
      </mesh>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[spokePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#c084fc" transparent opacity={0.28} />
      </lineSegments>

      {skills.map((skill, index) => (
        <SkillNode
          key={skill.name}
          skill={skill}
          position={nodePositions[index]}
          isSelected={selectedSkill === skill.name}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

export default function SkillsOrbit3D({ skills, selectedSkill, onSelect }) {
  return (
    <div className="skills-orbit-canvas">
      <OrbitErrorBoundary>
        <Canvas
          dpr={[1, 1.6]}
          camera={{ position: [0, 0.5, 7.0], fov: 44 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.8} />
          <pointLight position={[4, 4, 4]} intensity={2} color="#c084fc" />
          <pointLight position={[-4, -3, 3]} intensity={1.5} color="#38bdf8" />

          <ConstellationRig
            skills={skills}
            selectedSkill={selectedSkill}
            onSelect={onSelect}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            rotateSpeed={0.6}
          />
        </Canvas>
      </OrbitErrorBoundary>
      <div className="orbit-hint">DRAG TO ROTATE • CLICK NODE TO INSPECT</div>
    </div>
  );
}
