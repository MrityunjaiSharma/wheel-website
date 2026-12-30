"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

export interface HeroScrollState {
  /** Normalized hero timeline progress: 0 (resting) -> 1 (end of pinned hero) */
  progress: number;
  /** Normalized pointer offset: -1 -> +1 */
  pointerX: number;
  pointerY: number;
}

interface WheelSceneProps {
  scrollRef: MutableRefObject<HeroScrollState>;
  lowPower: boolean;
  onFpsSample?: (fps: number) => void;
}

const SLICE_COUNT = 8;
const RING_RADIUS = 2.68;

/**
 * Custom lightweight Fresnel rim shader to fake thick glowing orange glass edges
 * without expensive multi-pass WebGL transmission.
 */
function createFresnelGlassMaterial(
  colorHex: string,
  rimHex: string,
  intensity: number,
  opacity: number,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uBaseColor: { value: new THREE.Color(colorHex) },
      uRimColor: { value: new THREE.Color(rimHex) },
      uIntensity: { value: intensity },
      uOpacity: { value: opacity },
      uProgress: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uBaseColor;
      uniform vec3 uRimColor;
      uniform float uIntensity;
      uniform float uOpacity;
      uniform float uProgress;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewPos);
        float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.6);
        // Sweeping top crest highlight inspired by the warm orange glass arc
        float crest = smoothstep(0.1, 0.95, sin((vUv.x * 6.28318) - 1.2 + uProgress * 2.1) * 0.5 + 0.5);
        vec3 col = mix(uBaseColor, uRimColor, fresnel * 0.8 + crest * 0.35);
        float alpha = (fresnel * uIntensity + crest * 0.14) * uOpacity;
        gl_FragColor = vec4(col * (1.1 + crest * 0.55), clamp(alpha, 0.0, 0.92));
      }
    `,
  });
}

function ProceduralGlassWheel({ scrollRef, lowPower, onFpsSample }: WheelSceneProps) {
  const wheelGroupRef = useRef<THREE.Group>(null);
  const rotorRef = useRef<THREE.Group>(null);
  const sliceMeshesRef = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const sliceFramesRef = useRef<(THREE.Mesh | null)[]>([]);
  const fpsAccumRef = useRef({ frames: 0, elapsed: 0 });

  const outerSegments = lowPower ? 72 : 128;

  const fresnelOuter = useMemo(
    () => createFresnelGlassMaterial("#FF6B1A", "#FFD1A0", 1.35, 0.72),
    [],
  );
  const fresnelInner = useMemo(
    () => createFresnelGlassMaterial("#FF9A3C", "#FFFFFF", 0.9, 0.45),
    [],
  );

  // Rounded-bezel extruded slice wedge shape
  const wedgeGeo = useMemo(() => {
    const innerR = 1.66;
    const outerR = 3.04;
    const arc = (Math.PI * 2) / SLICE_COUNT;
    const gap = 0.068;
    const shape = new THREE.Shape();
    const a0 = -arc / 2 + gap;
    const a1 = arc / 2 - gap;
    shape.absarc(0, 0, outerR, a0, a1, false);
    shape.absarc(0, 0, innerR, a1, a0, true);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.035,
      bevelSegments: lowPower ? 2 : 4,
      curveSegments: lowPower ? 12 : 24,
    });
  }, [lowPower]);

  // Clean up procedural GPU resources on unmount
  useEffect(() => {
    return () => {
      fresnelOuter.dispose();
      fresnelInner.dispose();
      wedgeGeo.dispose();
    };
  }, [fresnelOuter, fresnelInner, wedgeGeo]);

  const sliceAngles = useMemo(
    () => Array.from({ length: SLICE_COUNT }, (_, i) => (i / SLICE_COUNT) * Math.PI * 2 + Math.PI / 2),
    [],
  );

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);

    // Lightweight FPS sampling once per second (writes to DOM ref, zero React state)
    if (onFpsSample) {
      fpsAccumRef.current.frames += 1;
      fpsAccumRef.current.elapsed += delta;
      if (fpsAccumRef.current.elapsed >= 0.85) {
        const fps = Math.round(fpsAccumRef.current.frames / fpsAccumRef.current.elapsed);
        onFpsSample(fps);
        fpsAccumRef.current.frames = 0;
        fpsAccumRef.current.elapsed = 0;
      }
    }

    const { progress, pointerX, pointerY } = scrollRef.current;
    const t = state.clock.elapsedTime;

    fresnelOuter.uniforms.uProgress.value = progress;
    fresnelInner.uniforms.uProgress.value = progress;

    // Gentle parallax tilt + scale driven directly from scroll ref (no React re-render)
    if (wheelGroupRef.current) {
      const targetRotX = -0.32 + progress * 0.24 + pointerY * 0.06;
      const targetRotY = pointerX * 0.09;
      const targetScale = 1.0 + progress * 0.16;
      const targetY = -1.62 + progress * 0.56;

      wheelGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        wheelGroupRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-7 * clampedDelta),
      );
      wheelGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        wheelGroupRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-7 * clampedDelta),
      );
      wheelGroupRef.current.position.y = THREE.MathUtils.lerp(
        wheelGroupRef.current.position.y,
        targetY,
        1 - Math.exp(-8 * clampedDelta),
      );
      wheelGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(wheelGroupRef.current.scale.x, targetScale, 1 - Math.exp(-8 * clampedDelta)),
      );
    }

    // Rotate ~120 degrees smoothly across the pinned hero timeline + whisper-quiet idle drift
    if (rotorRef.current) {
      const targetZ = -(progress * (Math.PI * 2 / 3)) + Math.sin(t * 0.35) * 0.025;
      rotorRef.current.rotation.z = THREE.MathUtils.lerp(
        rotorRef.current.rotation.z,
        targetZ,
        1 - Math.exp(-8 * clampedDelta),
      );
    }

    // Light slices sequentially as progress advances from 0 -> 1
    for (let i = 0; i < SLICE_COUNT; i += 1) {
      const mat = sliceMeshesRef.current[i];
      const mesh = sliceFramesRef.current[i];
      if (!mat) continue;

      const sliceCenter = (i + 0.5) / SLICE_COUNT;
      const dist = Math.abs(progress - sliceCenter * 0.88);
      const scrollHighlight = Math.max(0, 1 - dist / 0.22);
      const idleWave = Math.max(0, Math.sin(t * 1.1 - i * 0.78)) * 0.16;
      const glow = Math.min(1.6, scrollHighlight * 1.45 + idleWave);

      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        0.08 + glow * 0.95,
        1 - Math.exp(-10 * clampedDelta),
      );

      if (mesh) {
        const zLift = scrollHighlight * 0.14;
        mesh.position.z = THREE.MathUtils.lerp(mesh.position.z, zLift, 1 - Math.exp(-10 * clampedDelta));
      }
    }
  });

  return (
    <group ref={wheelGroupRef} position={[0, -1.62, 0]} rotation={[-0.32, 0, 0]}>
      {/* Main Rotor */}
      <group ref={rotorRef}>
        {/* Solid Dark Anodized Base Chassis */}
        <mesh position={[0, 0, -0.1]}>
          <ringGeometry args={[1.45, 3.38, outerSegments]} />
          <meshStandardMaterial
            color="#0A0C12"
            metalness={0.85}
            roughness={0.28}
          />
        </mesh>

        {/* Outer Sculpted Metallic Rim */}
        <mesh>
          <torusGeometry args={[3.36, 0.11, 20, outerSegments]} />
          <meshStandardMaterial
            color="#1A1E28"
            metalness={0.94}
            roughness={0.14}
            emissive="#FF6B1A"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Fresnel Glowing Glass Outer Arc */}
        <mesh material={fresnelOuter}>
          <torusGeometry args={[3.39, 0.21, 22, outerSegments]} />
        </mesh>

        {/* Subtle Secondary Concentric Ring */}
        <mesh position={[0, 0, 0.04]}>
          <torusGeometry args={[1.54, 0.045, 16, outerSegments]} />
          <meshStandardMaterial
            color="#262B38"
            metalness={0.9}
            roughness={0.2}
            emissive="#FF9A3C"
            emissiveIntensity={0.28}
          />
        </mesh>
        <mesh position={[0, 0, 0.06]} material={fresnelInner}>
          <torusGeometry args={[1.56, 0.12, 16, outerSegments]} />
        </mesh>

        {/* 8 Beveled Procedural Slice Wedges with Sequential Emissive Lighting */}
        {sliceAngles.map((angle, i) => (
          <mesh
            key={i}
            ref={(el) => {
              sliceFramesRef.current[i] = el;
            }}
            geometry={wedgeGeo}
            rotation={[0, 0, angle]}
            position={[0, 0, 0]}
          >
            <meshStandardMaterial
              ref={(el) => {
                sliceMeshesRef.current[i] = el;
              }}
              color="#11141C"
              metalness={0.78}
              roughness={0.22}
              emissive={i % 2 === 0 ? "#FF6B1A" : "#FF9A3C"}
              emissiveIntensity={0.14}
            />
          </mesh>
        ))}

        {/* Small Radial Indicator Nodes along the outer glass channel */}
        {sliceAngles.map((angle, i) => {
          const x = Math.cos(angle) * RING_RADIUS;
          const y = Math.sin(angle) * RING_RADIUS;
          return (
            <mesh key={`node-${i}`} position={[x, y, 0.21]}>
              <cylinderGeometry args={[0.11, 0.13, 0.05, 24]} />
              <meshStandardMaterial
                color="#FFD2A6"
                emissive="#FF7A28"
                emissiveIntensity={0.65}
                roughness={0.15}
                metalness={0.4}
              />
            </mesh>
          );
        })}

        {/* Inner Dark Glass Hub Disc */}
        <mesh position={[0, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.42, 1.48, 0.18, 64]} />
          <meshStandardMaterial
            color="#0B0D14"
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>

        {/* Warm Backlit Corona Disc behind the Wheel */}
        <mesh position={[0, 0, -0.24]}>
          <ringGeometry args={[2.95, 3.85, outerSegments]} />
          <meshBasicMaterial
            color="#FF6B1A"
            transparent
            opacity={0.14}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

interface HeroWheel3DProps {
  scrollRef: MutableRefObject<HeroScrollState>;
  maxDpr: number;
  lowPower: boolean;
  onFpsSample?: (fps: number) => void;
}

export default function HeroWheel3D({
  scrollRef,
  maxDpr,
  lowPower,
  onFpsSample,
}: HeroWheel3DProps) {
  return (
    <Canvas
      dpr={[1, maxDpr]}
      camera={{ position: [0, 0.1, 6.2], fov: 44, near: 0.1, far: 40 }}
      gl={{
        antialias: !lowPower,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ width: "100%", height: "100%" }}
      aria-hidden="true"
    >
      {/* Lightweight procedural lighting (no external HDR downloads) */}
      <ambientLight intensity={0.22} color="#D8DDE8" />
      <directionalLight position={[0, 5.5, 4]} intensity={2.1} color="#FFD8B8" />
      <pointLight position={[2.8, 1.6, 3.5]} intensity={14} distance={10} color="#FF6B1A" />
      <pointLight position={[-3.2, -1, 2.6]} intensity={5.5} distance={9} color="#7CA3FF" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="ring"
          intensity={3.2}
          position={[0, 6, 3]}
          scale={8}
          color="#FF9A3C"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[-5, 3, 4]}
          scale={[6, 2, 1]}
          color="#FFFFFF"
        />
        <Lightformer
          form="circle"
          intensity={1.6}
          position={[4, -2, 3]}
          scale={4}
          color="#FF6B1A"
        />
      </Environment>

      <ProceduralGlassWheel
        scrollRef={scrollRef}
        lowPower={lowPower}
        onFpsSample={onFpsSample}
      />
    </Canvas>
  );
}
