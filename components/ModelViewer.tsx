"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF, useAnimations, Html } from "@react-three/drei";
import * as THREE from "three";
import type { ModelEntry } from "@/lib/models";

function AnimatedModel({ file }: { file: string }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(file);
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    // Autoplay the first baked clip, if any (e.g. Running/Walking cycles).
    if (names.length > 0) {
      const action = actions[names[0]];
      action?.reset().fadeIn(0.3).play();
    }
    return () => {
      if (names.length > 0) actions[names[0]]?.fadeOut(0.2);
    };
  }, [actions, names]);

  return <primitive ref={group} object={scene} />;
}

function LoadingFallback() {
  return (
    <Html center>
      <div className="text-sm text-white/60 font-mono">Loading model…</div>
    </Html>
  );
}

export default function ModelViewer({ model }: { model: ModelEntry }) {
  return (
    <div className="w-full h-[70vh] rounded-xl overflow-hidden bg-[#0a0c10] border border-white/10">
      <Canvas camera={{ position: [0, 1.4, 3.4], fov: 45 }} dpr={[1, 1.75]}>
        <Suspense fallback={<LoadingFallback />}>
          <Stage environment="city" intensity={0.6} shadows={false}>
            <AnimatedModel file={model.file} />
          </Stage>
        </Suspense>
        <OrbitControls
          makeDefault
          enablePan={false}
          minDistance={1.5}
          maxDistance={8}
          target={[0, 0.9, 0]}
        />
      </Canvas>
    </div>
  );
}
