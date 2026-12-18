import { Html, Sparkles } from '@react-three/drei';
import { Canvas, ThreeEvent, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { projects as projectData } from '../data/content';

type Project = (typeof projectData)[number];

type ProjectPlanetProps = {
  projects: Project[];
  paused: boolean;
  onSelect: (project: Project) => void;
};

const cardPositions = [
  { theta: 0.0, phi: 1.42 },
  { theta: 1.18, phi: 1.58 },
  { theta: 2.38, phi: 1.32 },
  { theta: 3.58, phi: 1.58 },
  { theta: 4.78, phi: 1.38 },
];

function sphericalPosition(radius: number, theta: number, phi: number) {
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function makePlanetTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return null;

  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#242424');
  gradient.addColorStop(0.45, '#171717');
  gradient.addColorStop(1, '#303030');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 2600; i++) {
    const shade = 35 + Math.floor(Math.random() * 48);
    context.fillStyle = `rgba(${shade},${shade},${shade},${0.12 + Math.random() * 0.22})`;
    context.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }

  context.strokeStyle = 'rgba(255,107,53,.09)';
  context.lineWidth = 1;
  for (let i = 0; i < 18; i++) {
    const y = (i / 18) * canvas.height;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(130, y - 18, 320, y + 18, 512, y - 4);
    context.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function makeCardTexture(project: Project) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 360;
  const context = canvas.getContext('2d');
  if (!context) return null;

  context.fillStyle = '#171717';
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = 'rgba(255,107,53,.42)';
  context.lineWidth = 5;
  context.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

  context.fillStyle = 'rgba(255,241,230,.035)';
  for (let x = 0; x < canvas.width; x += 32) context.fillRect(x, 0, 1, canvas.height);
  for (let y = 0; y < canvas.height; y += 32) context.fillRect(0, y, canvas.width, 1);

  const image = new Image();
  image.loading = 'lazy';
  image.onload = () => {
    const coverWidth = canvas.width;
    const coverHeight = 250;
    const scale = Math.max(coverWidth / image.width, coverHeight / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    context.drawImage(image, (coverWidth - width) / 2, 0, width, height);
    context.fillStyle = 'rgba(23,23,23,.86)';
    context.fillRect(0, 250, canvas.width, 110);
    context.fillStyle = '#FFF1E6';
    context.font = '700 34px Arial';
    context.fillText(project.name, 24, 292, 430);
    context.fillStyle = '#FF6B35';
    context.font = '700 18px monospace';
    context.fillText(project.tags.slice(0, 2).join('  /  ').toUpperCase(), 24, 334);
    texture.needsUpdate = true;
  };
  if (project.image) image.src = project.image;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { canvas, texture };
}

function ProjectCard({
  project,
  position,
  index,
  onSelect,
}: {
  project: Project;
  position: { theta: number; phi: number };
  index: number;
  onSelect: (project: Project) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const cardTexture = useMemo(() => makeCardTexture(project), [project]);
  const positionVector = useMemo(() => sphericalPosition(3.05, position.theta, position.phi), [position]);

  useEffect(() => {
    if (groupRef.current) {
      const normal = positionVector.clone().normalize();
      groupRef.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    }
  }, [positionVector]);

  useFrame((state) => {
    const group = groupRef.current;
    if (!group) return;
    const worldNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(group.getWorldQuaternion(new THREE.Quaternion())).normalize();
    const facing = THREE.MathUtils.clamp((worldNormal.z + 0.18) / 1.18, 0.28, 1);
    const targetScale = (hovered ? 1.1 : 1) * THREE.MathUtils.lerp(0.74, 1, facing);
    group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.09);
    group.visible = worldNormal.z > -0.48;
    if (surfaceRef.current) {
      const material = surfaceRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = THREE.MathUtils.lerp(0.38, 1, facing);
    }
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    gsap.fromTo(event.object.scale, { x: 0.86, y: 0.86 }, { x: 1, y: 1, duration: 0.42, ease: 'back.out(2)' });
    onSelect(project);
  };

  return (
    <group ref={groupRef} position={positionVector}>
      <mesh
        ref={surfaceRef}
        onClick={handleClick}
        onPointerEnter={(event) => { event.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerLeave={() => { setHovered(false); document.body.style.cursor = 'grab'; }}
      >
        <planeGeometry args={[2.12, 1.19]} />
        {cardTexture ? (
          <meshBasicMaterial map={cardTexture.texture} transparent opacity={1} side={THREE.DoubleSide} toneMapped={false} />
        ) : (
          <meshBasicMaterial color="#262626" />
        )}
      </mesh>
      <mesh position={[0, 0, -0.025]} scale={hovered ? 1.06 : 1}>
        <planeGeometry args={[2.2, 1.27]} />
        <meshBasicMaterial color="#FF6B35" transparent opacity={hovered ? 0.9 : 0.48} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[2.28, 1.35]} />
        <meshBasicMaterial color="#171717" transparent opacity={0.92} side={THREE.DoubleSide} />
      </mesh>
      <Html
        transform
        distanceFactor={5}
        position={[0, -0.82, 0.05]}
        style={{ pointerEvents: 'none', transition: 'opacity .25s' }}
      >
        <span className="planet-card-index">DESTINATION 0{index + 1}</span>
      </Html>
    </group>
  );
}

function PlanetScene({ projects, paused, onSelect }: ProjectPlanetProps) {
  const planetRef = useRef<THREE.Group>(null);
  const draggingRef = useRef(false);
  const previousPointer = useRef({ x: 0, y: 0 });
  const planetTexture = useMemo(() => makePlanetTexture(), []);
  const tiltRef = useRef(0.12);

  useFrame((_state, delta) => {
    if (!planetRef.current) return;
    if (!paused && !draggingRef.current) planetRef.current.rotation.y += delta * 0.075;
    planetRef.current.rotation.x = THREE.MathUtils.lerp(planetRef.current.rotation.x, tiltRef.current, 0.06);
  });

  const startDrag = (event: ThreeEvent<PointerEvent>) => {
    draggingRef.current = true;
    previousPointer.current = { x: event.clientX, y: event.clientY };
    document.body.style.cursor = 'grabbing';
    (event.target as Element).setPointerCapture?.(event.pointerId);
  };

  const drag = (event: ThreeEvent<PointerEvent>) => {
    if (!draggingRef.current || !planetRef.current) return;
    const dx = event.clientX - previousPointer.current.x;
    const dy = event.clientY - previousPointer.current.y;
    planetRef.current.rotation.y += dx * 0.008;
    tiltRef.current = THREE.MathUtils.clamp(tiltRef.current + dy * 0.006, -0.55, 0.55);
    previousPointer.current = { x: event.clientX, y: event.clientY };
  };

  const endDrag = (event: ThreeEvent<PointerEvent>) => {
    draggingRef.current = false;
    document.body.style.cursor = 'grab';
    (event.target as Element).releasePointerCapture?.(event.pointerId);
  };

  return (
    <>
      <ambientLight intensity={0.34} />
      <directionalLight position={[5, 4, 7]} intensity={3.2} color="#fff1e6" />
      <pointLight position={[-4, -2, 3]} intensity={22} distance={12} color="#ff6b35" />
      <group
        ref={planetRef}
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <mesh>
          {planetTexture ? <sphereGeometry args={[3, 64, 64]} /> : <sphereGeometry args={[3, 48, 48]} />}
          {planetTexture ? (
            <meshStandardMaterial map={planetTexture} roughness={0.38} metalness={0.82} color="#4a4a4a" />
          ) : (
            <meshStandardMaterial color="#242424" roughness={0.38} metalness={0.82} />
          )}
        </mesh>
        <mesh scale={1.045}>
          <sphereGeometry args={[3, 48, 48]} />
          <meshBasicMaterial color="#FF6B35" transparent opacity={0.055} side={THREE.BackSide} blending={THREE.AdditiveBlending} />
        </mesh>
        {projects.slice(0, 5).map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            position={cardPositions[index]}
            index={index}
            onSelect={onSelect}
          />
        ))}
      </group>
      <mesh rotation={[Math.PI / 2.7, 0.18, 0]}>
        <torusGeometry args={[4.15, 0.018, 8, 180]} />
        <meshBasicMaterial color="#FF6B35" transparent opacity={0.58} />
      </mesh>
      <mesh rotation={[Math.PI / 2.15, -0.32, 0]}>
        <torusGeometry args={[4.55, 0.012, 8, 180]} />
        <meshBasicMaterial color="#FFF1E6" transparent opacity={0.22} />
      </mesh>
      <Sparkles count={120} scale={[11, 7, 11]} size={1.45} speed={0.18} color="#FFF1E6" opacity={0.7} />
      <Sparkles count={45} scale={[8, 6, 8]} size={2.4} speed={0.12} color="#FF6B35" opacity={0.48} />
    </>
  );
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

export function ProjectPlanet(props: ProjectPlanetProps) {
  const [webGLAvailable] = useState(hasWebGL);

  if (!webGLAvailable) {
    return (
      <div className="planet-fallback" role="img" aria-label="Project universe preview">
        <div className="fallback-planet">
          {props.projects.map((project, index) => (
            <button key={project.id} onClick={() => props.onSelect(project)} style={{ '--orbit-index': index } as React.CSSProperties}>
              {project.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="planet-stage" aria-label="Interactive 3D project planet">
      <Canvas
        camera={{ position: [0, 0.35, 9], fov: 38 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <PlanetScene {...props} />
      </Canvas>
      <div className="planet-instruction"><span className="instruction-orb" /> Drag to explore</div>
    </div>
  );
}
