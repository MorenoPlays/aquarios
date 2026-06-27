import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface TankProps {
  fillLevel: number;
  maxLiters?: number;
}

function AnimatedWater({ y, radius, height }: { y: number; radius: number; height: number }) {
  const bodyRef = useRef<THREE.Mesh>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!surfaceRef.current) return;
    const geo = surfaceRef.current.geometry as THREE.PlaneGeometry;
    const positions = geo.attributes.position;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const yPos = positions.getY(i);
      positions.setZ(i, Math.sin(x * 2.2 + time * 1.3) * 0.08 + Math.cos(yPos * 1.8 + time * 0.8) * 0.08);
    }
    positions.needsUpdate = true;
    geo.computeVertexNormals();
  });

  const waterY = -height / 2;
  const waterHeight = Math.max(y - waterY, 0.15);

  return (
    <group>
      <mesh ref={bodyRef} position={[0, waterY + waterHeight / 2, 0]}>
        <cylinderGeometry args={[radius * 0.94, radius * 0.94, waterHeight, 32, 1, true]} />
        <meshPhysicalMaterial
          color="#0284c7"
          transparent
          opacity={0.9}
          roughness={0.1}
          metalness={0.02}
          transmission={0.05}
          thickness={0.25}
          side={THREE.DoubleSide}
          depthWrite={true}
        />
      </mesh>

      <mesh ref={surfaceRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
        <circleGeometry args={[radius * 0.94, 32]} />
        <meshPhysicalMaterial
          color="#7dd3fc"
          transparent
          opacity={0.95}
          roughness={0.05}
          metalness={0.02}
          transmission={0}
          side={THREE.DoubleSide}
          depthWrite={true}
        />
      </mesh>
    </group>
  );
}

function Bubbles({ count = 40, surfaceY, waterBottom }: { count?: number; surfaceY: number; waterBottom: number }) {
  const bubbles = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      x: (Math.random() - 0.5) * 1.4,
      z: (Math.random() - 0.5) * 0.7,
      scale: 0.05 + Math.random() * 0.1,
      speed: 0.1 + Math.random() * 0.2,
      offset: Math.random(),
    }));
  }, [count]);

  return (
    <group>
      {bubbles.map((b, i) => (
        <Bubble key={i} {...b} surfaceY={surfaceY} waterBottom={waterBottom} />
      ))}
    </group>
  );
}

function Bubble({ x, z, scale, speed, offset, surfaceY, waterBottom }: any) {
  const ref = useRef<THREE.Mesh>(null);
  const range = surfaceY - waterBottom;

  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.getElapsedTime() * speed + offset) % 1;
    ref.current.position.y = waterBottom + t * range;
  });

  return (
    <mesh ref={ref} position={[x, waterBottom, z]} scale={scale}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial color="white" transparent opacity={0.85} roughness={0} metalness={0} depthWrite={false} />
    </mesh>
  );
}

function ScaleMark({ y, showLabel, side }: { y: number; showLabel: boolean; side: 'left' | 'right' }) {
  const x = side === 'left' ? -1.4 : 1.4;

  const canvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, 128, 64);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 34px Inter, sans-serif';
    ctx.textAlign = side === 'left' ? 'end' : 'start';
    ctx.textBaseline = 'middle';
    const liters = Math.round((y + 1.2) / 2.4 * 1000);
    ctx.fillText(showLabel ? `${liters}` : '', side === 'left' ? 118 : 10, 32);
    return c;
  }, [y, showLabel, side]);

  const texture = useMemo(() => new THREE.CanvasTexture(canvas), [canvas]);

  return (
    <group position={[x, y, 0]}>
      <mesh>
        <planeGeometry args={[0.35, 0.03]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.85} depthWrite={false} />
      </mesh>
      {showLabel && (
        <sprite position={[side === 'left' ? -0.25 : 0.25, 0, 0]} scale={[0.6, 0.26, 1]}>
          <spriteMaterial map={texture} transparent depthWrite={false} />
        </sprite>
      )}
    </group>
  );
}

export default function WaterTank({ fillLevel, maxLiters = 1000 }: TankProps) {
  const height = 2.4;
  const radius = 1.1;

  const waterHeight = (fillLevel / maxLiters) * height;
  const bottomY = -height / 2;
  const surfaceY = bottomY + waterHeight;

  const marks = useMemo(() => {
    const steps = 5;
    const stepSize = maxLiters / steps;
    return Array.from({ length: steps + 1 }).map((_, i) => {
      const liters = Math.round(i * stepSize);
      const y = bottomY + (liters / maxLiters) * height;
      return { liters, y, showLabel: true, side: (i % 2 === 0 ? 'left' : 'right') as 'left' | 'right' };
    });
  }, [maxLiters, height, bottomY]);

  const currentLiters = Math.round(fillLevel);
  const spentLiters = Math.round(maxLiters - fillLevel);
  const percentage = Math.round((fillLevel / maxLiters) * 100);

  return (
    <div className="relative w-full">
      <div className="w-full h-[520px] select-none">
        <Canvas camera={{ position: [2.6, 0.1, 3.6], fov: 50 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.7} />
          <spotLight position={[4, 3, 3]} angle={0.35} penumbra={0.5} intensity={1.6} color="#bae6fd" />
          <pointLight position={[-2, 1, -2]} intensity={0.8} color="#7dd3fc" />

          <group>
            <mesh rotation={[0, 0, 0]}>
              <cylinderGeometry args={[radius, radius, height, 48, 1, true]} />
              <meshPhysicalMaterial
                color="#e0f2fe"
                transparent
                opacity={0.2}
                roughness={0.1}
                metalness={0.05}
                transmission={0.7}
                thickness={0.1}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>

            {waterHeight > 0.01 && (
              <AnimatedWater y={surfaceY} radius={radius} height={height} />
            )}

            {waterHeight > 0.05 && (
              <Bubbles surfaceY={surfaceY} waterBottom={bottomY + 0.05} />
            )}

            {marks.map((m) => (
              <ScaleMark key={m.liters} y={m.y} showLabel={m.showLabel} side={m.side} />
            ))}
          </group>

          <Environment preset="city" />
          <OrbitControls enablePan={false} minDistance={2.2} maxDistance={6} target={[0, 0, 0]} autoRotate autoRotateSpeed={0.4} />
        </Canvas>
      </div>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-slate-950/80 backdrop-blur border border-slate-800 px-4 py-3">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">No tanque</div>
          <div className="text-xl font-bold text-sky-300 tabular-nums">{currentLiters} L</div>
        </div>
        <div className="h-8 w-px bg-slate-800" />
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Saído</div>
          <div className="text-xl font-bold text-orange-300 tabular-nums">{spentLiters} L</div>
        </div>
        <div className="h-8 w-px bg-slate-800" />
        <div className="text-right">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Nível</div>
          <div className="text-xl font-bold text-emerald-300 tabular-nums">{percentage}%</div>
        </div>
      </div>
    </div>
  );
}
