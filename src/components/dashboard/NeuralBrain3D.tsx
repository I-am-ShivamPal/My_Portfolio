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
  grad.addColorStop(0.22, "rgba(186, 230, 253, 0.96)");
  grad.addColorStop(0.54, "rgba(56, 189, 248, 0.36)");
  grad.addColorStop(1, "rgba(37, 99, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

type BrainPartKind = "cortex" | "cerebellum" | "brainstem" | "tracts" | "deep";

interface ClassifiedMesh {
  key: string;
  geometry: THREE.BufferGeometry;
  kind: BrainPartKind;
}

function classifyAnatomyMesh(rawName: string): BrainPartKind | null {
  const n = rawName.toLowerCase();

  // Skip outer dura membranes, sinuses, vascular trees, and peripheral facial/spinal nerves
  if (/sinus|falx|tentorium|venous_plexus/.test(n)) {
    return null;
  }
  if (/artery|branches/.test(n)) {
    return null;
  }
  if (
    /mandibular|alveolar|buccal|mental_nerve|maxillary_nerve|ophthalmic_nerve|abducens_nerve|accessory_nerve|facial_nerve|hypoglossal_nerve|trochlear_nerve|vagus_nerve|vestibular_nerve|trigeminal_nerve|oculomotor_nerve|olfactory_nerve|optic_nerve|optic_chiasm|optic_tract|lingual_nerve/.test(
      n
    )
  ) {
    return null;
  }
  // White matter bulk volume would obscure the crisp internal tracts
  if (/white_matter_of_telencephalon/.test(n)) {
    return null;
  }

  if (
    /cerebell|vermis|flocculus|declive|culmen|lingula|tonsil|biventral|gracile|quadrangular|semilunar/.test(
      n
    )
  ) {
    return "cerebellum";
  }

  if (
    /pons|midbrain|medulla|olive|pyramid|colliculus|interpeduncular|aqueduct|base_of_peduncle/.test(
      n
    )
  ) {
    return "brainstem";
  }

  if (
    /tract|fasciculus|radiation|commissure|corpus_callosum|fornix|lemniscus|stria_/.test(
      n
    )
  ) {
    return "tracts";
  }

  if (
    /gyrus|gyri|sulcus|sulci|pole|lobule|insula|cuneus|precuneus|opercul|lat_fis|temporal_plane/.test(
      n
    )
  ) {
    return "cortex";
  }

  if (
    /hippocampus|thalamus|pulvinar|nucleus|nuclei|caudate|putamen|globus|substantia|ventricle|septum|hypothalamus|geniculate|mamillary|habenula|pineal|hypophysis|choroid|basolateral|corticomedial/.test(
      n
    )
  ) {
    return "deep";
  }

  return null;
}

interface CurvedEdge {
  points: Array<{ x: number; y: number; z: number }>;
  isDeep: boolean;
}

interface NeuralGraph {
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
    isViolet: boolean;
  }>;
}

  function buildNeuralGraph(
    parts: ClassifiedMesh[],
    center: THREE.Vector3,
    scale: number
  ): NeuralGraph {
    const rand = mulberry32(73109);
    const surfaceCandidates: Array<{ x: number; y: number; z: number }> = [];
    const deepCandidates: Array<{ x: number; y: number; z: number }> = [];

      for (const part of parts) {
        const pos = part.geometry.attributes?.position;
        if (!pos) continue;

            if (part.kind === "cortex" || part.kind === "cerebellum") {
              const step = Math.max(1, Math.floor(pos.count / 36));
              for (let i = 0; i < pos.count; i += step) {
                const x = (pos.getX(i) - center.x) * scale;
                const y = (pos.getY(i) - center.y) * scale;
                const z = (pos.getZ(i) - center.z) * scale;
                if (Math.hypot(x, y, z) > 0.48) {
                  surfaceCandidates.push({ x, y, z });
                }
              }
            } else if (part.kind === "tracts" || part.kind === "deep") {
              const step = Math.max(1, Math.floor(pos.count / 45));
              for (let i = 0; i < pos.count; i += step) {
                const x = (pos.getX(i) - center.x) * scale;
                const y = (pos.getY(i) - center.y) * scale;
                const z = (pos.getZ(i) - center.z) * scale;
                deepCandidates.push({ x, y, z });
              }
            }
          }

          const nodes: Array<{ x: number; y: number; z: number; deep: boolean }> = [];

          // Deep internal synaptic hubs
          let attempts = 0;
            while (nodes.length < 34 && attempts < 1400 && deepCandidates.length > 0) {
              attempts++;
              const pick = deepCandidates[Math.floor(rand() * deepCandidates.length)];
              const tooClose = nodes.some(
                (n) => Math.hypot(n.x - pick.x, n.y - pick.y, n.z - pick.z) < 0.17
              );
              if (!tooClose) {
                nodes.push({ x: pick.x, y: pick.y, z: pick.z, deep: true });
              }
            }

            // Cortical & cerebellar surface synaptic nodes
            attempts = 0;
            while (nodes.length < 84 && attempts < 2200 && surfaceCandidates.length > 0) {
              attempts++;
              const pick =
                surfaceCandidates[Math.floor(rand() * surfaceCandidates.length)];
              const sx = pick.x * 1.016;
              const sy = pick.y * 1.016;
              const sz = pick.z * 1.016;
              const tooClose = nodes.some(
                  (n) => Math.hypot(n.x - sx, n.y - sy, n.z - sz) < 0.21
    );
              if (!tooClose) {
                nodes.push({ x: sx, y: sy, z: sz, deep: false });
              }
            }

            const nodePositions = new Float32Array(nodes.length * 3);
            const nodeColors = new Float32Array(nodes.length * 3);

            const cyan = new THREE.Color("#7dd3fc");
            const brightCyan = new THREE.Color("#38bdf8");
            const cobalt = new THREE.Color("#60a5fa");
            const violet = new THREE.Color("#a78bfa");
            const tmpColor = new THREE.Color();

            nodes.forEach((n, idx) => {
              nodePositions[idx * 3] = n.x;
              nodePositions[idx * 3 + 1] = n.y;
              nodePositions[idx * 3 + 2] = n.z;

                if (n.deep) {
                  tmpColor.copy(idx % 3 === 0 ? violet : brightCyan);
                } else if (idx % 4 === 0) {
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
            const segments = 6;

            for (let i = 0; i < nodes.length; i++) {
              const a = nodes[i];
              const nearby: Array<{ j: number; dist: number }> = [];

              for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
                  const maxDist = a.deep || b.deep ? 0.54 : 0.48;
                  if (dist < maxDist) {
                    nearby.push({ j, dist });
                  }
                }

                nearby.sort((p, q) => p.dist - q.dist);
                const links = Math.min(a.deep ? 4 : 3, nearby.length);

                for (let k = 0; k < links; k++) {
                  const b = nodes[nearby[k].j];
                  const isDeep = a.deep || b.deep;
                  const arcPoints: Array<{ x: number; y: number; z: number }> = [];
                  const avgRadius =
                    (Math.hypot(a.x, a.y, a.z) + Math.hypot(b.x, b.y, b.z)) * 0.5;

                  for (let s = 0; s <= segments; s++) {
                    const t = s / segments;
                    const lx = a.x + (b.x - a.x) * t;
                    const ly = a.y + (b.y - a.y) * t;
                    const lz = a.z + (b.z - a.z) * t;

                    const arch = Math.sin(t * Math.PI) * (isDeep ? 0.035 : 0.045);
                    const len = Math.hypot(lx, ly, lz) || 1;
                    const targetLen = len + arch * (avgRadius / len);
                    const factor = targetLen / len;

                    arcPoints.push({
                      x: lx * factor,
                      y: ly * factor,
                      z: lz * factor,
                    });
                  }

                  edges.push({ points: arcPoints, isDeep });

                  const colA = isDeep
                    ? (i + k) % 3 === 0
                      ? violet
                      : brightCyan
                    : (i + k) % 4 === 0
                      ? violet
                      : cyan;
                  const colB = isDeep ? brightCyan : cobalt;

                  for (let s = 0; s < segments; s++) {
                    const p0 = arcPoints[s];
                    const p1 = arcPoints[s + 1];
                    lineVerts.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
                    lineCols.push(colA.r, colA.g, colA.b, colB.r, colB.g, colB.b);
                  }
                }
              }

              const pulses: NeuralGraph["pulses"] = [];
              if (edges.length > 0) {
                const pulseCount = Math.min(44, Math.max(20, Math.floor(edges.length / 2)));
                for (let i = 0; i < pulseCount; i++) {
                  pulses.push({
                    edgeIndex: Math.floor(rand() * edges.length),
                    speed: 0.45 + rand() * 0.72,
                    phase: rand(),
                    reverse: rand() > 0.5,
                    isViolet: rand() > 0.65,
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

            function createHolographicGlassMaterial(
              baseColor: string,
              rimColor: string,
              accentColor: string,
              baseAlpha: number,
              rimStrength: number
            ) {
              return new THREE.ShaderMaterial({
                transparent: true,
                depthWrite: false,
                depthFunc: THREE.LessEqualDepth,
                side: THREE.FrontSide,
                uniforms: {
                  uBaseColor: { value: new THREE.Color(baseColor) },
                  uRimColor: { value: new THREE.Color(rimColor) },
                  uAccentColor: { value: new THREE.Color(accentColor) },
                  uBaseAlpha: { value: baseAlpha },
                  uRimStrength: { value: rimStrength },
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
      uniform vec3 uBaseColor;
      uniform vec3 uRimColor;
      uniform vec3 uAccentColor;
      uniform float uBaseAlpha;
      uniform float uRimStrength;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewDir);
        float ndotv = clamp(dot(n, v), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.35);
        float spec = pow(clamp(dot(reflect(-normalize(vec3(0.45, 0.78, 0.52)), n), -v), 0.0, 1.0), 22.0);
        vec3 rim = mix(uRimColor, uAccentColor, smoothstep(-0.08, 0.08, vLocalPos.z) * 0.48);
        vec3 color = uBaseColor * (0.38 + 0.62 * ndotv) + rim * (fresnel * uRimStrength) + vec3(0.82, 0.94, 1.0) * (spec * 0.8);
        float alpha = clamp(uBaseAlpha + fresnel * 0.78 + spec * 0.35, 0.0, 0.94);
        gl_FragColor = vec4(color, alpha);
      }
    `,
              });
            }

            function AestheticBrainScene({
              pointerTilt,
              reducedMotion,
            }: {
              pointerTilt: { current: { x: number; y: number } };
              reducedMotion: boolean;
            }) {
              const gltf = useGLTF("/models/brain.glb", "/draco/");
              const rootRef = useRef<THREE.Group>(null);
              const ringOneRef = useRef<THREE.Mesh>(null);
              const ringTwoRef = useRef<THREE.Mesh>(null);
              const pulsePointsRef = useRef<THREE.Points>(null);

              const glowTex = useMemo(() => createGlowTexture(), []);

  // Depth-only prepass keeps only the crisp frontmost cortical & cerebellar surface
  const depthOnlyMaterial = useMemo(
                () =>
                    new THREE.MeshBasicMaterial({
                      colorWrite: false,
                      depthWrite: true,
                      side: THREE.FrontSide,
                    }),
                    []
  );

  // Translucent sapphire-glass cortex material with bright cyan/violet Fresnel gyri highlights
  const cortexGlassMaterial = useMemo(
                () =>
                    createHolographicGlassMaterial(
        "#0b1c44",
        "#67d2ff",
        "#a78bfa",
        0.12,
        1.85
                    ),
                    []
  );

              // Subtle metallic specular sheen layer for crisp sulci depth
              const cortexSheenMaterial = useMemo(
                () =>
                  new THREE.MeshPhysicalMaterial({
                    color: new THREE.Color("#143275"),
                    emissive: new THREE.Color("#081b45"),
                    emissiveIntensity: 0.3,
                    roughness: 0.16,
                    metalness: 0.2,
                    clearcoat: 1.0,
                    clearcoatRoughness: 0.1,
                    transparent: true,
                    opacity: 0.16,
                    depthWrite: false,
        depthFunc: THREE.LessEqualDepth,
      }),
    []
  );

  // Cerebellum & brainstem translucent sculpted glass with indigo-cyan edge glow
  const cerebellumMaterial = useMemo(
    () =>
      createHolographicGlassMaterial(
        "#102354",
        "#7dd3fc",
        "#a78bfa",
        0.24,
        1.65
      ),
    []
  );

                    // Deep internal neural structures & white-matter tracts glowing inside the cortex
                    const tractsMaterial = useMemo(
                      () =>
                        new THREE.MeshBasicMaterial({
                          color: new THREE.Color("#38bdf8"),
                          transparent: true,
                          opacity: 0.65,
                          blending: THREE.AdditiveBlending,
                          depthWrite: false,
                        }),
                      []
                    );

                      const deepCoreMaterial = useMemo(
                        () =>
                          new THREE.MeshBasicMaterial({
                            color: new THREE.Color("#818cf8"),
                            transparent: true,
                            opacity: 0.45,
                            blending: THREE.AdditiveBlending,
                            depthWrite: false,
                          }),
                        []
                      );

                      const { parts, center, normScale, graph } = useMemo(() => {
                        const collected: ClassifiedMesh[] = [];
                        const box = new THREE.Box3();
                        let idx = 0;

                        gltf.scene.traverse((obj) => {
                            if (obj instanceof THREE.Mesh && obj.geometry) {
                              const kind = classifyAnatomyMesh(obj.name);
                              if (!kind) return;
                              collected.push({
                                key: `${obj.uuid}-${idx++}`,
                                geometry: obj.geometry,
                                kind,
                              });
                              box.expandByObject(obj);
                            }
                          });

                        const boxCenter = new THREE.Vector3();
                        const boxSize = new THREE.Vector3();
                        box.getCenter(boxCenter);
                        box.getSize(boxSize);

                        const maxDim = Math.max(boxSize.x, boxSize.y, boxSize.z) || 1;
                        const scale = 1.92 / maxDim;

                        return {
                          parts: collected,
                          center: boxCenter,
                          normScale: scale,
                          graph: buildNeuralGraph(collected, boxCenter, scale),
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
                          depthOnlyMaterial.dispose();
                          cortexGlassMaterial.dispose();
                          cortexSheenMaterial.dispose();
                          cerebellumMaterial.dispose();
                          tractsMaterial.dispose();
                          deepCoreMaterial.dispose();
                          glowTex?.dispose();
                        };
                    }, [
                      depthOnlyMaterial,
                      cortexGlassMaterial,
                      cortexSheenMaterial,
                      cerebellumMaterial,
                      tractsMaterial,
                      deepCoreMaterial,
                      glowTex,
                    ]);

                    useFrame((state, delta) => {
                const dt = Math.min(delta, 0.05);
                const t = state.clock.elapsedTime;

                if (rootRef.current) {
                  if (!reducedMotion) {
                    rootRef.current.rotation.y += dt * 0.2;
                    rootRef.current.position.y = Math.sin(t * 1.15) * 0.035;
                  }

                  const targetX = 0.12 + pointerTilt.current.y * 0.16;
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
                    ringOneRef.current.rotation.z += dt * 0.15;
                  }
                  if (ringTwoRef.current) {
                    ringTwoRef.current.rotation.z -= dt * 0.11;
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
                    if (pulse.isViolet) {
                      colAttr.setXYZ(
                        i,
                        0.72 * intensity + 0.24,
                        0.52 * intensity + 0.2,
                        1.0 * intensity + 0.3
                      );
                    } else {
                      colAttr.setXYZ(
                        i,
                        0.42 * intensity + 0.22,
                        0.9 * intensity + 0.2,
                        1.0 * intensity + 0.28
                      );
                    }
                  }

                  posAttr.needsUpdate = true;
                  colAttr.needsUpdate = true;
                }
              });

              return (
    <>
                  {/* Studio rim lighting for translucent holographic depth */}
                  <ambientLight intensity={0.55} color="#93c5fd" />
                  <directionalLight
                    position={[3.5, 4.4, 3.2]}
                    intensity={2.8}
                    color="#e0f2fe"
                  />
                  <directionalLight
                    position={[-3.8, 1.5, -2.5]}
                    intensity={2.2}
                    color="#8b5cf6"
                  />
                  <pointLight
                    position={[0, 0, 0.2]}
                    intensity={1.9}
                    color="#38bdf8"
                    distance={3.2}
                  />

                    <group ref={rootRef} rotation={[0.12, -1.25, 0]} scale={0.96}>
                      {/* Centered and normalized anatomical multi-part brain */}
                      <group
                        scale={normScale}
                        position={[
                          -center.x * normScale,
                          -center.y * normScale,
                          -center.z * normScale,
                        ]}
                      >
                        {parts.map((part) => {
                          if (part.kind === "tracts") {
                            return (
                              <mesh
                                key={part.key}
                                geometry={part.geometry}
                                material={tractsMaterial}
                                renderOrder={1}
                              />
                            );
                          }
                          if (part.kind === "deep") {
                            return (
                              <mesh
                                key={part.key}
                                geometry={part.geometry}
                                material={deepCoreMaterial}
                                renderOrder={1}
                              />
                            );
                          }
                          if (part.kind === "cerebellum" || part.kind === "brainstem") {
                            return (
                              <group key={part.key}>
                                <mesh
                                  geometry={part.geometry}
                                  material={depthOnlyMaterial}
                                  renderOrder={2}
                                />
                                <mesh
                                  geometry={part.geometry}
                                  material={cerebellumMaterial}
                                  renderOrder={3}
                                />
                              </group>
                            );
                          }
                          return (
                            <group key={part.key}>
                              <mesh
                                geometry={part.geometry}
                                material={depthOnlyMaterial}
                                renderOrder={2}
                              />
                              <mesh
                                geometry={part.geometry}
                                material={cortexSheenMaterial}
                                renderOrder={3}
                              />
                              <mesh
                                geometry={part.geometry}
                                material={cortexGlassMaterial}
                                renderOrder={4}
                              />
                            </group>
                          );
                        })}
                      </group>

                        {/* Internal & Surface Neural Pathways */}
                        <lineSegments renderOrder={5}>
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
                            opacity={0.56}
                            blending={THREE.AdditiveBlending}
                            depthWrite={false}
                          />
                        </lineSegments>

                          {/* Glowing Synaptic Hubs */}
                          <points renderOrder={6}>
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
                              size={0.125}
                              sizeAttenuation
                              vertexColors
                              transparent
                              opacity={0.98}
                              blending={THREE.AdditiveBlending}
                              depthWrite={false}
                            />
                          </points>

                            {/* Animated Neural Signal Pulses */}
                            <points ref={pulsePointsRef} renderOrder={7}>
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

                        useGLTF.preload("/models/brain.glb", "/draco/");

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
    return () => { };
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

                        export function NeuralBrain3D({className}: NeuralBrain3DProps) {
  const [webglReady] = useState<boolean>(checkWebGLSupport);
                          const reducedMotion = useSyncExternalStore(
                          subscribeReducedMotion,
                          getReducedMotionSnapshot,
    () => false
                          );
                          const [isDragging, setIsDragging] = useState(false);
                          const pointerTilt = useRef({x: 0, y: 0 });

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
                                  toneMappingExposure: 1.18,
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
