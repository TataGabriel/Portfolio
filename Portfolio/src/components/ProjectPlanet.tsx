import { Canvas, useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { projects as projectData } from '../data/content';

type Project = (typeof projectData)[number];
type ProjectPlanetProps = { projects: Project[]; paused: boolean; onSelect: (project: Project) => void };

const DEG = Math.PI / 180;

function projectPosition(index: number, count: number) {
  const lon = -40 + (360 * index) / count;
  const lat = index % 2 === 0 ? 24 : -18;
  return { lat, lon };
}

function curvedPatch(lat: number, lon: number, width: number, height: number) {
  const a = lat * DEG;
  const o = lon * DEG;
  const center = new THREE.Vector3(Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o));
  const east = new THREE.Vector3(Math.cos(o), 0, -Math.sin(o));
  const north = center.clone().cross(east);
  const geometry = new THREE.PlaneGeometry(1, 1, 48, 32);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  const point = new THREE.Vector3();

  for (let i = 0; i < position.count; i++) {
    const u = (uv.getX(i) - 0.5) * width;
    const v = (uv.getY(i) - 0.5) * height;
    point.copy(center).multiplyScalar(Math.cos(v) * Math.cos(u))
      .addScaledVector(east, Math.cos(v) * Math.sin(u))
      .addScaledVector(north, Math.sin(v))
      .multiplyScalar(1.008);
    position.setXYZ(i, point.x, point.y, point.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

function makePanelTexture(project: Project, anisotropy: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  if (!context) return null;

  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#202020');
  gradient.addColorStop(1, '#10151d');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, 300);

  context.fillStyle = '#020d24e6';
  context.fillRect(0, 300, 800, 212);
  context.fillStyle = '#fff';
  context.font = '700 58px Sora, sans-serif';
  context.fillText(project.name, 36, 375, 728);
  context.fillStyle = '#a9dcff';
  context.font = '300 30px Sora, sans-serif';

  let line = '';
  let y = 426;
  for (const word of project.description.split(' ')) {
    if (line && context.measureText(`${line}${word}`).width > 720) {
      context.fillText(line, 36, y);
      line = '';
      y += 40;
    }
    line += `${word} `;
  }
  context.fillText(line.trim(), 36, y);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = anisotropy;

  if (project.image) {
    const image = new Image();
    image.onload = () => {
      const scale = Math.max(800 / image.width, 300 / image.height);
      const width = image.width * scale;
      const height = image.height * scale;
      context.drawImage(image, (800 - width) / 2, (300 - height) / 2, width, height);
      context.fillStyle = '#020d24e6';
      context.fillRect(0, 300, 800, 212);
      context.fillStyle = '#fff';
      context.font = '700 58px Sora, sans-serif';
      context.fillText(project.name, 36, 375, 728);
      context.fillStyle = '#a9dcff';
      context.font = '300 30px Sora, sans-serif';
      context.fillText(project.description, 36, 426, 728);
      texture.needsUpdate = true;
    };
    image.src = project.image;
  }

  return texture;
}

const vertexShader = `
varying vec2 vUv;
varying vec3 n;
varying vec3 v;
void main() {
  vUv = uv;
  vec4 p = modelMatrix * vec4(position, 1.0);
  n = normalize(mat3(modelMatrix) * normal);
  v = normalize(cameraPosition - p.xyz);
  gl_Position = projectionMatrix * viewMatrix * p;
}`;

function earthMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: `
varying vec3 n;
varying vec3 v;
void main() {
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  gl_FragColor = vec4(vec3(40.0 / 255.0, 44.0 / 255.0, 54.0 / 255.0) + vec3(255.0 / 255.0, 107.0 / 255.0, 53.0 / 255.0) * rim * 0.95, 1.0);
}`,
  });
}

function atmosphereMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: `
varying vec3 n;
varying vec3 v;
void main() {
  float f = pow(clamp(-dot(n, v) * 1.9, 0.0, 1.0), 2.5);
  gl_FragColor = vec4(1.0, 107.0 / 255.0, 53.0 / 255.0, f * 0.8);
}`,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function panelMaterial(texture: THREE.Texture) {
  return new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: `
uniform sampler2D map;
uniform float hover;
uniform float time;
varying vec2 vUv;
varying vec3 n;
varying vec3 v;
void main() {
  vec2 s = vec2(1.5625, 1.0);
  vec2 q = abs(vUv - 0.5) * s - (s * 0.5 - 0.05);
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.05;
  if (d > 0.0) discard;
  float facing = max(dot(n, v), 0.0);
  vec3 col = texture2D(map, vUv).rgb * (0.72 + 0.28 * facing + 0.15 * hover);
  float border = smoothstep(-0.016, -0.004, d);
  float glow = exp(d * 35.0);
  col += vec3(0.15, 0.85, 1.0) * (border + glow * (0.25 + 0.6 * hover));
  col += vec3(0.1, 0.5, 0.7) * hover * smoothstep(0.06, 0.0, abs(vUv.x + vUv.y * 0.4 - fract(time * 0.5) * 2.0 + 0.3));
  gl_FragColor = vec4(col, 0.94);
}`,
    uniforms: {
      map: { value: texture },
      hover: { value: 0 },
      time: { value: 0 },
    },
    transparent: true,
  });
}

function ProjectGlobeScene({ projects, paused, onSelect }: ProjectPlanetProps) {
  const { gl, camera, size } = useThree();
  const globeRef = useRef<THREE.Group>(null);
  const worldRef = useRef<THREE.Group>(null);
  const panelsRef = useRef<THREE.Mesh[]>([]);
  const hoverRef = useRef<THREE.Mesh | null>(null);
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const velocityRef = useRef(0);
  const pinchRef = useRef(0);
  const movedRef = useRef(0);
  const yawRef = useRef(40 * DEG);
  const pitchRef = useRef(0.12);
  const zoomRef = useRef(1);
  const fitRef = useRef(3.55);
  const selectedRef = useRef(-1);
  const lastTouchRef = useRef(-10000);
  const panels = useMemo(() => {
    const anisotropy = gl.capabilities.getMaxAnisotropy();
    return projects.map((project, index) => {
      const { lat, lon } = projectPosition(index, projects.length);
      const texture = makePanelTexture(project, anisotropy)!;
      return { id: project.id, texture, geometry: curvedPatch(lat, lon, 0.74, 0.48), material: panelMaterial(texture) };
    });
  }, [gl, projects]);

  useEffect(() => () => {
    panels.forEach(({ texture, geometry, material }) => { texture.dispose(); geometry.dispose(); material.dispose(); });
  }, [panels]);

  useEffect(() => {
    selectedRef.current = paused ? selectedRef.current : -1;
  }, [paused]);

  useEffect(() => {
    fitRef.current = Math.max(3.55, 1.2 / (Math.tan(20 * DEG) * (size.width / size.height)));
  }, [size]);

  const selectProject = (index: number) => {
    const next = (index + projects.length) % projects.length;
    selectedRef.current = next;
    const position = projectPosition(next, projects.length);
    const target = -position.lon * DEG;
    const delta = Math.atan2(Math.sin(target - yawRef.current), Math.cos(target - yawRef.current));
    gsap.killTweensOf(yawRef);
    velocityRef.current = 0;
    gsap.to(yawRef, { current: yawRef.current + delta, duration: 1.3, ease: 'power3.inOut' });
    gsap.to(pitchRef, { current: position.lat * DEG, duration: 1.3, ease: 'power3.inOut' });
    onSelect(projects[next]);
  };

  useEffect(() => {
    const canvas = gl.domElement;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const pick = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const earth = globeRef.current?.children.find((child) => child.userData.earth) as THREE.Mesh | undefined;
      const hit = raycaster.intersectObjects([earth, ...panelsRef.current].filter(Boolean) as THREE.Object3D[], false)[0];
      return hit && hit.object !== earth ? hit.object as THREE.Mesh : null;
    };

    const setHover = (mesh: THREE.Mesh | null) => {
      if (mesh === hoverRef.current) return;
      const old = hoverRef.current;
      if (old) gsap.to((old.material as THREE.ShaderMaterial).uniforms.hover, { value: 0, duration: 0.35 });
      if (mesh) gsap.to((mesh.material as THREE.ShaderMaterial).uniforms.hover, { value: 1, duration: 0.35 });
      hoverRef.current = mesh;
      canvas.style.cursor = mesh ? 'pointer' : 'grab';
    };

    const onDown = (event: PointerEvent) => {
      canvas.setPointerCapture(event.pointerId);
      pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointersRef.current.size === 1) movedRef.current = 0;
      gsap.killTweensOf(yawRef);
      gsap.killTweensOf(pitchRef);
      velocityRef.current = 0;
    };
    const onMove = (event: PointerEvent) => {
      const last = pointersRef.current.get(event.pointerId);
      if (!last) {
        if (event.pointerType === 'mouse') setHover(pick(event));
        return;
      }
      const dx = event.clientX - last.x;
      const dy = event.clientY - last.y;
      pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointersRef.current.size > 1) {
        const values = [...pointersRef.current.values()];
        const distance = Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y);
        if (pinchRef.current) zoomRef.current = THREE.MathUtils.clamp(zoomRef.current * pinchRef.current / distance, 0.6, 1.6);
        pinchRef.current = distance;
        return;
      }
      movedRef.current += Math.abs(dx) + Math.abs(dy);
      const k = 0.005 * zoomRef.current;
      yawRef.current += dx * k;
      velocityRef.current = dx * k;
      pitchRef.current = THREE.MathUtils.clamp(pitchRef.current + dy * k, -1.2, 1.2);
    };
    const onUp = (event: PointerEvent) => {
      pointersRef.current.delete(event.pointerId);
      pinchRef.current = 0;
      lastTouchRef.current = performance.now();
      if (event.type === 'pointerup' && movedRef.current < 8) {
        const mesh = pick(event);
        if (mesh) selectProject(mesh.userData.index);
      }
    };
    const onLeave = () => setHover(null);

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('pointerleave', onLeave);
    return () => {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [camera, gl, projects, onSelect]);

  useFrame((_state, delta) => {
    if (!globeRef.current) return;
    if (pointersRef.current.size === 0 && selectedRef.current < 0 && !paused) {
      yawRef.current += velocityRef.current;
      velocityRef.current *= Math.pow(0.02, delta);
      if (!hoverRef.current && performance.now() - lastTouchRef.current > 1500) yawRef.current += delta * 0.12;
    }
    globeRef.current.rotation.set(pitchRef.current, yawRef.current, 0);
    const targetZ = fitRef.current * zoomRef.current;
    camera.position.z += (targetZ - camera.position.z) * Math.min(delta * 8, 1);
    panelsRef.current.forEach((panel) => {
      (panel.material as THREE.ShaderMaterial).uniforms.time.value += delta;
    });
  });

  const earth = useMemo(() => earthMaterial(), []);
  const atmosphere = useMemo(() => atmosphereMaterial(), []);

  useEffect(() => () => {
    earth.dispose();
    atmosphere.dispose();
  }, [earth, atmosphere]);

  return (
    <>
      <group ref={worldRef}>
        <group ref={globeRef}>
          <mesh userData={{ earth: true }} material={earth}>
            <sphereGeometry args={[1, 128, 96]} />
          </mesh>
          <mesh scale={1.018}>
            <sphereGeometry args={[1, 96, 72]} />
            <meshBasicMaterial color="#FF6B35" transparent opacity={0.28} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          {panels.map((panel, index) => (
            <mesh
              key={panel.id}
              geometry={panel.geometry}
              material={panel.material}
              userData={{ index }}
              ref={(mesh) => { if (mesh) panelsRef.current[index] = mesh; }}
            />
          ))}
        </group>
        <mesh material={atmosphere} scale={1.18}>
          <sphereGeometry args={[1, 64, 64]} />
        </mesh>
      </group>
    </>
  );
}

export function ProjectPlanet(props: ProjectPlanetProps) {
  return (
    <div className="planet-stage" aria-label="Interactive 3D project globe">
      <Canvas
        camera={{ position: [0, 0, 3.55], fov: 40, near: 0.1, far: 100 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x202020, 0);
          scene.fog = null;
        }}
      >
        <ProjectGlobeScene {...props} />
      </Canvas>
      {/* <div className="planet-instruction"><span className="instruction-orb" /> Drag to explore</div> */}
    </div>
  );
}