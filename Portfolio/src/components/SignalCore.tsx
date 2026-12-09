import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles, TorusKnot } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, state.pointer.y * 0.35 + 0.45, 0.05);
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, state.pointer.x * 0.55 + state.clock.elapsedTime * 0.14, 0.05);
  });
  return <TorusKnot ref={ref} args={[1.22, 0.27, 160, 32]} scale={1.1}>
    <meshStandardMaterial color="#ff6b35" emissive="#7d240c" emissiveIntensity={1.7} roughness={0.22} metalness={0.72} />
  </TorusKnot>;
}

export function SignalCore() {
  return <div className="scene-shell" aria-label="Interactive orange 3D signal core" role="img">
    <Canvas camera={{ position: [0, 0, 5], fov: 36 }} dpr={[1, 1.7]}>
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 3, 4]} intensity={18} color="#fff1e6" />
      <pointLight position={[-3, -2, 2]} intensity={16} color="#ff6b35" />
      <Float speed={1.1} rotationIntensity={0.28} floatIntensity={0.7}>
        <Core />
      </Float>
      <Sparkles count={55} scale={5.5} size={2.2} speed={0.28} color="#fff1e6" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
    <div className="scene-label scene-label-top">/ signal.core <span>01</span></div>
    <div className="scene-label scene-label-bottom">pointer responsive<br /><span>interactive 3D object</span></div>
  </div>;
}
