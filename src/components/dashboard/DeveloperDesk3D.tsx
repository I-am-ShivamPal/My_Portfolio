"use client";

import {
  Component,
  type ReactNode,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface DeveloperDesk3DProps {
  className?: string;
}

type ModelQuality = "4k" | "1k";

const MODEL_PATHS: Record<ModelQuality, string> = {
  "4k": "/models/developer-desk-4k.glb",
  "1k": "/models/developer-desk-1k.glb",
};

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

interface NavigatorNetworkInfo {
  saveData?: boolean;
  effectiveType?: string;
}

function detectHardwareEnvironment(): {
  webglReady: boolean;
  initialQuality: ModelQuality;
} {
  if (typeof document === "undefined" || typeof navigator === "undefined") {
    return { webglReady: false, initialQuality: "1k" };
  }

  let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
  try {
    const probe = document.createElement("canvas");
    gl = (probe.getContext("webgl2") ||
      probe.getContext("webgl")) as
      | WebGL2RenderingContext
      | WebGLRenderingContext
      | null;
  } catch {
    return { webglReady: false, initialQuality: "1k" };
  }

  if (!gl) {
    return { webglReady: false, initialQuality: "1k" };
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: NavigatorNetworkInfo;
  };
  if (
    nav.connection?.saveData ||
    nav.connection?.effectiveType === "slow-2g" ||
    nav.connection?.effectiveType === "2g" ||
    nav.connection?.effectiveType === "3g"
  ) {
    return { webglReady: true, initialQuality: "1k" };
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return { webglReady: true, initialQuality: "1k" };
  }

  if (
    (typeof nav.hardwareConcurrency === "number" &&
      nav.hardwareConcurrency <= 4) ||
    (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4)
  ) {
    return { webglReady: true, initialQuality: "1k" };
  }

  const maxTexSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  if (typeof maxTexSize === "number" && maxTexSize < 4096) {
    return { webglReady: true, initialQuality: "1k" };
  }

  const debugExt = gl.getExtension("WEBGL_debug_renderer_info");
  if (debugExt) {
    const renderer = String(
      gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) || ""
    ).toLowerCase();
    if (
      /swiftshader|llvmpipe|software|microsoft basic render|intel.*hd graphics [234]000|mali-4|adreno 3/.test(
        renderer
      )
    ) {
      return { webglReady: true, initialQuality: "1k" };
    }
  }

  return { webglReady: true, initialQuality: "4k" };
}

function DeskModelScene({
  modelPath,
  quality,
  reducedMotion,
  onLagDetected,
}: {
  modelPath: string;
  quality: ModelQuality;
  reducedMotion: boolean;
  onLagDetected: () => void;
}) {
  const gltf = useGLTF(modelPath);
  const rootRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);

  const perfState = useRef({
    mountedAt: -1,
    samples: 0,
    sumMs: 0,
    slowFrames: 0,
    downgraded: false,
  });

  useEffect(() => {
    perfState.current = {
      mountedAt: -1,
      samples: 0,
      sumMs: 0,
      slowFrames: 0,
      downgraded: false,
    };
  }, [modelPath]);

  const { center, normScale } = useMemo(() => {
    gltf.scene.position.set(0, 0, 0);
    gltf.scene.rotation.set(0, 0, 0);
    gltf.scene.scale.set(1, 1, 1);
    gltf.scene.updateMatrixWorld(true);

    const box = new THREE.Box3();
    const meshBox = new THREE.Box3();
    gltf.scene.traverse((obj) => {
      if (
        obj instanceof THREE.Mesh &&
        !(obj instanceof THREE.SkinnedMesh) &&
        obj.geometry
      ) {
        obj.geometry.computeBoundingBox();
        if (obj.geometry.boundingBox) {
          meshBox.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
          box.union(meshBox);
        }
      }
    });

    if (box.isEmpty()) {
      box.setFromObject(gltf.scene);
    }

    const boxCenter = new THREE.Vector3();
    const sphere = new THREE.Sphere();
    box.getCenter(boxCenter);
    box.getBoundingSphere(sphere);

    const radius = sphere.radius || 1;
    // Scale to fill the circular orbit rings cleanly without edge clipping
    return {
      center: boxCenter,
      normScale: 0.98 / radius,
    };
  }, [gltf.scene]);

  useEffect(() => {
    if (!gltf.animations || gltf.animations.length === 0) {
      return;
    }

    const mixer = new THREE.AnimationMixer(gltf.scene);
    const action = mixer.clipAction(gltf.animations[0]);
    action.play();
    mixer.update(0.01);
    mixerRef.current = mixer;

    return () => {
      action.stop();
      mixer.stopAllAction();
      mixer.uncacheRoot(gltf.scene);
      mixerRef.current = null;
    };
  }, [gltf.scene, gltf.animations]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (!reducedMotion && mixerRef.current) {
      mixerRef.current.update(dt);
    }

    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y += dt * 0.055;
    }

    if (quality === "4k" && !perfState.current.downgraded) {
      const perf = perfState.current;
      if (perf.mountedAt < 0) {
        perf.mountedAt = t;
        return;
      }
      if (t - perf.mountedAt < 1.6) {
        return;
      }

      const rawMs = delta * 1000;
      perf.samples += 1;
      perf.sumMs += rawMs;
      if (rawMs > 50) {
        perf.slowFrames += 1;
      }

      if (perf.samples >= 45) {
        const avgMs = perf.sumMs / perf.samples;
        if (avgMs > 30 || perf.slowFrames >= 8) {
          perf.downgraded = true;
          onLagDetected();
        } else {
          perf.samples = 0;
          perf.sumMs = 0;
          perf.slowFrames = 0;
        }
      }
    }
  });

  return (
    <>
      <ambientLight intensity={1.1} color="#e2e8f0" />
      <hemisphereLight args={["#dbeafe", "#1e293b", 0.85]} />
      <directionalLight
        position={[3.6, 4.8, 3.2]}
        intensity={2.1}
        color="#ffffff"
      />
      <directionalLight
        position={[-3.4, 2.2, -2.6]}
        intensity={1.15}
        color="#60a5fa"
      />
      <pointLight
        position={[0.4, 0.8, 1.4]}
        intensity={0.9}
        color="#a78bfa"
        distance={5}
      />

      <group ref={rootRef} rotation={[0, -0.58, 0]}>
        <group
          scale={normScale}
          position={[
            -center.x * normScale,
            -center.y * normScale,
            -center.z * normScale,
          ]}
        >
          <primitive object={gltf.scene} />
        </group>
      </group>

      <OrbitControls
        target={[0, 0, 0]}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.6}
        minPolarAngle={Math.PI * 0.38}
        maxPolarAngle={Math.PI * 0.38}
      />
    </>
  );
}

export function DeveloperDesk3D({ className }: DeveloperDesk3DProps) {
  const [{ webglReady, initialQuality }] = useState(detectHardwareEnvironment);
  const [quality, setQuality] = useState<ModelQuality>(initialQuality);
  const [isDragging, setIsDragging] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const handleLagDetected = useCallback(() => {
    setQuality((prev) => {
      if (prev === "1k") return prev;
      useGLTF.clear(MODEL_PATHS["4k"]);
      return "1k";
    });
  }, []);

  if (!webglReady) {
    return (
      <div
        className={`${className ?? ""} desk-fallback`.trim()}
        aria-label="3D developer workspace unavailable without WebGL"
      />
    );
  }

  return (
    <div
      className={`${className ?? ""} ${isDragging ? "is-dragging" : ""}`.trim()}
      data-model-quality={quality}
      aria-label="Interactive 3D low-poly developer working at a laptop desk"
      onPointerLeave={() => setIsDragging(false)}
      onPointerDown={() => setIsDragging(true)}
      onPointerUp={() => setIsDragging(false)}
    >
      <WebGLErrorBoundary
        fallback={
          <div
            className="desk-fallback"
            aria-label="3D developer workspace failed to load"
          />
        }
      >
        <Canvas
          className="brain-canvas"
          resize={{ offsetSize: true }}
          dpr={quality === "4k" ? [1, 1.75] : [1, 1.25]}
          camera={{ position: [0, 1.0, 3.35], fov: 36 }}
          gl={{
            alpha: true,
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
            powerPreference:
              quality === "4k" ? "high-performance" : "low-power",
          }}
        >
          <Suspense fallback={null}>
            <DeskModelScene
              modelPath={MODEL_PATHS[quality]}
              quality={quality}
              reducedMotion={reducedMotion}
              onLagDetected={handleLagDetected}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
