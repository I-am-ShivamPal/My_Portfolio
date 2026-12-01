"use client";

import {
  Component,
  type ReactNode,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface NeuralBrain3DProps {
  className?: string;
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") {
    return null;
  }
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return null;
  }

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.24, "rgba(186, 230, 253, 0.94)");
  grad.addColorStop(0.55, "rgba(56, 189, 248, 0.34)");
  grad.addColorStop(1, "rgba(37, 99, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

interface CurvedEdge {
  points: Array<{ x: number; y: number; z: number }>;
}

interface SurfaceNeuralGraph {
  nodePositions: Float32Array;
  nodeColors: Float32Array;
  linePositions: Float32Array;
  lineColors: Float32Array;
  edges: CurvedEdge[];
  pulses: Array<{
    edgeIndex: number;
    speed: number;
    phase: number;
    reverse: boolean;
  }>;
}

function buildSurfaceNeuralGraph(meshes: THREE.Mesh[]): SurfaceNeuralGraph {
  const rand = mulberry32(90421);
  const candidates: Array<{ x: number; y: number; z: number }> = [];

  for (const mesh of meshes) {
    const pos = mesh.geometry?.attributes?.position;
    if (!pos) continue;
    const step = Math.max(1, Math.floor(pos.count / 900));
    for (let i = 0; i < pos.count; i += step) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      // Prefer outer gyri ridges (higher radial distance from center)
      if (Math.hypot(x, y, z) > 0.62) {
        candidates.push({ x, y, z });
      }
    }
  }

  // Pick well-spaced cortical surface nodes
  const nodes: Array<{ x: number; y: number; z: number }> = [];
  let attempts = 0;
  while (nodes.length < 62 && attempts < 1800 && candidates.length > 0) {
    attempts++;
    const pick = candidates[Math.floor(rand() * candidates.length)];
    const sx = pick.x * 1.022;
    const sy = pick.y * 1.022;
    const sz = pick.z * 1.022;

    const tooClose = nodes.some(
      (n) => Math.hypot(n.x - sx, n.y - sy, n.z - sz) < 0.24
    );
    if (!tooClose) {
      nodes.push({ x: sx, y: sy, z: sz });
    }
  }

  const nodePositions = new Float32Array(nodes.length * 3);
  const nodeColors = new Float32Array(nodes.length * 3);

  const cyan = new THREE.Color("#7dd3fc");
  const cobalt = new THREE.Color("#60a5fa");
  const violet = new THREE.Color("#a78bfa");
  const tmpColor = new THREE.Color();

  nodes.forEach((n, idx) => {
    nodePositions[idx * 3] = n.x;
    nodePositions[idx * 3 + 1] = n.y;
    nodePositions[idx * 3 + 2] = n.z;

    if (idx % 4 === 0) {
      tmpColor.copy(violet);
    } else if (idx % 2 === 0) {
      tmpColor.copy(cyan);
    } else {
      tmpColor.copy(cobalt);
    }

    nodeColors[idx * 3] = tmpColor.r;
    nodeColors[idx * 3 + 1] = tmpColor.g;
    nodeColors[idx * 3 + 2] = tmpColor.b;
  });

  const edges: CurvedEdge[] = [];
  const lineVerts: number[] = [];
  const lineCols: number[] = [];
  const segments = 5;

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    const nearby: Array<{ j: number; dist: number }> = [];

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (dist < 0.56) {
        nearby.push({ j, dist });
      }
    }

    nearby.sort((p, q) => p.dist - q.dist);
    const links = Math.min(3, nearby.length);

    for (let k = 0; k < links; k++) {
      const b = nodes[nearby[k].j];
      const arcPoints: Array<{ x: number; y: number; z: number }> = [];
      const avgRadius =
        (Math.hypot(a.x, a.y, a.z) + Math.hypot(b.x, b.y, b.z)) * 0.5;

      for (let s = 0; s <= segments; s++) {
        const t = s / segments;
        const lx = a.x + (b.x - a.x) * t;
        const ly = a.y + (b.y - a.y) * t;
        const lz = a.z + (b.z - a.z) * t;

        // Arch subtly outward along the brain surface normal so lines never clip inside
        const arch = Math.sin(t * Math.PI) * 0.065;
        const len = Math.hypot(lx, ly, lz) || 1;
        const targetLen = len + arch * (avgRadius / len);
        const factor = targetLen / len;

        arcPoints.push({
          x: lx * factor,
          y: ly * factor,
          z: lz * factor,
        });
      }

      edges.push({ points: arcPoints });

      const colA = (i + k) % 3 === 0 ? violet : cyan;
      const colB = cobalt;

      for (let s = 0; s < segments; s++) {
        const p0 = arcPoints[s];
        const p1 = arcPoints[s + 1];
        lineVerts.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
        lineCols.push(colA.r, colA.g, colA.b, colB.r, colB.g, colB.b);
      }
    }
  }

  const pulses: SurfaceNeuralGraph["pulses"] = [];
  if (edges.length > 0) {
    const pulseCount = Math.min(28, Math.max(12, Math.floor(edges.length / 2)));
    for (let i = 0; i < pulseCount; i++) {
      pulses.push({
        edgeIndex: Math.floor(rand() * edges.length),
        speed: 0.42 + rand() * 0.65,
        phase: rand(),
        reverse: rand() > 0.5,
      });
    }
  }

  return {
    nodePositions,
    nodeColors,
    linePositions: new Float32Array(lineVerts),
    lineColors: new Float32Array(lineCols),
    edges,
    pulses,
  };
}

function sampleEdgePoint(edge: CurvedEdge, u: number) {
  const pts = edge.points;
  const maxIdx = pts.length - 1;
  const scaled = Math.max(0, Math.min(1, u)) * maxIdx;
  const idx = Math.min(maxIdx - 1, Math.floor(scaled));
  const frac = scaled - idx;
  const p0 = pts[idx];
  const p1 = pts[idx + 1];

  return {
    x: p0.x + (p1.x - p0.x) * frac,
    y: p0.y + (p1.y - p0.y) * frac,
    z: p0.z + (p1.z - p0.z) * frac,
  };
}

function AestheticBrainScene({
  pointerTilt,
  reducedMotion,
}: {
  pointerTilt: { current: { x: number; y: number } };
  reducedMotion: boolean;
}) {
  const gltf = useGLTF("/models/brain.glb");
  const rootRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const pulsePointsRef = useRef<THREE.Points>(null);

  const glowTex = useMemo(() => createGlowTexture(), []);

  // Crisp glossy obsidian-sapphire cortex material that reveals every fold clearly
  const cortexMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#132b63"),
        emissive: new THREE.Color("#0c2459"),
        emissiveIntensity: 0.42,
        roughness: 0.24,
        metalness: 0.28,
        clearcoat: 0.95,
        clearcoatRoughness: 0.14,
        iridescence: 0.5,
        iridescenceIOR: 1.35,
      }),
    []
  );

  // Subtle luminous Fresnel rim shell around the opaque sculpted cortex
  const rimMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uRimColor: { value: new THREE.Color("#4cc2ff") },
          uAccentColor: { value: new THREE.Color("#8b5cf6") },
        },
        vertexShader: `
          varying vec3 vNormalView;
          varying vec3 vViewDir;
          varying vec3 vLocalPos;

          void main() {
            vLocalPos = position;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vNormalView = normalize(normalMatrix * normal);
            vViewDir = normalize(-mvPosition.xyz);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uRimColor;
          uniform vec3 uAccentColor;
          varying vec3 vNormalView;
          varying vec3 vViewDir;
          varying vec3 vLocalPos;

          void main() {
            float ndotv = clamp(dot(normalize(vNormalView), normalize(vViewDir)), 0.0, 1.0);
            float rim = pow(1.0 - ndotv, 2.5);
            vec3 col = mix(uRimColor, uAccentColor, smoothstep(-0.6, 0.8, vLocalPos.z) * 0.45);
            gl_FragColor = vec4(col * rim * 1.15, rim * 0.72);
          }
        `,
      }),
    []
  );

  const { brainMeshes, graph } = useMemo(() => {
    const meshes: THREE.Mesh[] = [];
    gltf.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        meshes.push(obj);
      }
    });
    return {
      brainMeshes: meshes,
      graph: buildSurfaceNeuralGraph(meshes),
    };
  }, [gltf.scene]);

  const pulsePositions = useMemo(
    () => new Float32Array(graph.pulses.length * 3),
    [graph.pulses.length]
  );
  const pulseColors = useMemo(
    () => new Float32Array(graph.pulses.length * 3),
    [graph.pulses.length]
  );

  useEffect(() => {
    return () => {
      cortexMaterial.dispose();
      rimMaterial.dispose();
      glowTex?.dispose();
    };
  }, [cortexMaterial, rimMaterial, glowTex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      if (!reducedMotion) {
        rootRef.current.rotation.y += dt * 0.22;
        rootRef.current.position.y = Math.sin(t * 1.15) * 0.04;
      }

      const targetX = 0.14 + pointerTilt.current.y * 0.16;
      const targetZ = -pointerTilt.current.x * 0.1;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        0.08
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetZ,
        0.08
      );
    }

    if (!reducedMotion) {
      if (ringOneRef.current) {
        ringOneRef.current.rotation.z += dt * 0.16;
      }
      if (ringTwoRef.current) {
        ringTwoRef.current.rotation.z -= dt * 0.12;
      }
    }

    if (pulsePointsRef.current && graph.edges.length > 0) {
      const posAttr = pulsePointsRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const colAttr = pulsePointsRef.current.geometry.attributes
        .color as THREE.BufferAttribute;

      for (let i = 0; i < graph.pulses.length; i++) {
        const pulse = graph.pulses[i];
        const edge = graph.edges[pulse.edgeIndex];
        const progress = reducedMotion
          ? pulse.phase
          : (t * pulse.speed + pulse.phase) % 1;
        const u = pulse.reverse ? 1 - progress : progress;
        const pt = sampleEdgePoint(edge, u);

        posAttr.setXYZ(i, pt.x, pt.y, pt.z);

        const intensity = Math.sin(progress * Math.PI);
        colAttr.setXYZ(
          i,
          0.45 * intensity + 0.2,
          0.88 * intensity + 0.18,
          1.0 * intensity + 0.25
        );
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Studio 3-point lighting so cortical folds read with crisp 3D depth */}
      <ambientLight intensity={0.45} color="#93c5fd" />
      <directionalLight
        position={[3.5, 4.2, 3.2]}
        intensity={2.6}
        color="#e0f2fe"
      />
      <directionalLight
        position={[-3.8, 1.5, -2.5]}
        intensity={2.1}
        color="#8b5cf6"
      />
      <pointLight
        position={[0, -2.6, 2.4]}
        intensity={1.6}
        color="#38bdf8"
        distance={8}
      />

      <group ref={rootRef} rotation={[0.14, -1.15, 0]} scale={0.96}>
        {/* Crisp Sculpted MRI Cortical Mesh */}
        {brainMeshes.map((mesh) => (
          <group key={mesh.uuid}>
            <mesh geometry={mesh.geometry} material={cortexMaterial} />
            <mesh
              geometry={mesh.geometry}
              material={rimMaterial}
              scale={1.006}
            />
          </group>
        ))}

        {/* Surface-Hugging Neural Pathways */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[graph.linePositions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[graph.lineColors, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            vertexColors
            transparent
            opacity={0.45}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>

        {/* Cortical Synaptic Nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[graph.nodePositions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[graph.nodeColors, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            map={glowTex}
            size={0.11}
            sizeAttenuation
            vertexColors
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

        {/* Animated Synaptic Pulses */}
        <points ref={pulsePointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[pulsePositions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[pulseColors, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            map={glowTex}
            size={0.16}
            sizeAttenuation
            vertexColors
            transparent
            opacity={1}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      </group>

      {/* Sleek 3D Orbital Rings */}
      <mesh ref={ringOneRef} rotation={[1.18, 0.32, 0]}>
        <torusGeometry args={[1.32, 0.0045, 6, 96]} />
        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={ringTwoRef} rotation={[-1.08, -0.45, 0.3]}>
        <torusGeometry args={[1.48, 0.0035, 6, 96]} />
        <meshBasicMaterial
          color="#a78bfa"
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.65}
      />
    </>
  );
}

useGLTF.preload("/models/brain.glb");

function FallbackBrainImage() {
  return (
    <Image
      src="/images/ai-brain.jpg"
      alt="Glowing 3D AI neural brain visualization"
      width={440}
      height={440}
      loading="eager"
      className="brain-image"
    />
  );
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function checkWebGLSupport() {
  if (typeof document === "undefined") {
    return false;
  }
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
  } catch {
    return false;
  }
}

export function NeuralBrain3D({ className }: NeuralBrain3DProps) {
  const [webglReady] = useState<boolean>(checkWebGLSupport);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const [isDragging, setIsDragging] = useState(false);
  const pointerTilt = useRef({ x: 0, y: 0 });

  if (!webglReady) {
    return (
      <div className={className}>
        <FallbackBrainImage />
      </div>
    );
  }

  return (
    <div
      className={`${className ?? ""} ${isDragging ? "is-dragging" : ""}`.trim()}
      aria-label="Interactive 3D AI neural brain visualization"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          pointerTilt.current.x =
            ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          pointerTilt.current.y =
            ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        }
      }}
      onPointerLeave={() => {
        pointerTilt.current.x = 0;
        pointerTilt.current.y = 0;
        setIsDragging(false);
      }}
      onPointerDown={() => setIsDragging(true)}
      onPointerUp={() => setIsDragging(false)}
    >
      <WebGLErrorBoundary fallback={<FallbackBrainImage />}>
        <Canvas
          className="brain-canvas"
          resize={{ offsetSize: true }}
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.08, 3.25], fov: 36 }}
          gl={{
            alpha: true,
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
            powerPreference: "high-performance",
          }}
        >
          <Suspense fallback={null}>
            <AestheticBrainScene
              pointerTilt={pointerTilt}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
