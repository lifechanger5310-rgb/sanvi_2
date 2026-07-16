"use client";

import dynamic from "next/dynamic";
import type { ModelEntry } from "@/lib/models";

// WebGL canvas is client-only: no SSR, and no window/WebGLRenderingContext on the server.
// The ssr:false dynamic import must live inside a Client Component boundary.
const ModelViewer = dynamic(() => import("@/components/ModelViewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[70vh] rounded-xl bg-[#0a0c10] border border-white/10 flex items-center justify-center">
      <span className="text-sm text-white/40 font-mono">Loading viewer…</span>
    </div>
  ),
});

export default function ModelViewerClient({ model }: { model: ModelEntry }) {
  return <ModelViewer model={model} />;
}
