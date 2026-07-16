import Link from "next/link";
import { MODELS } from "@/lib/models";

export default function ModelGallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {MODELS.map((model) => (
        <Link
          key={model.id}
          href={`/model/${model.id}`}
          className="group rounded-xl border border-white/10 bg-[#12151b] p-5 hover:border-[#3fa9a0]/60 transition-colors"
        >
          <div className="aspect-square rounded-lg bg-[#0a0c10] mb-4 flex items-center justify-center">
            <span className="text-white/20 text-xs font-mono uppercase tracking-wider">
              {model.hasAnimation ? "Rigged · Animated" : "Static"}
            </span>
          </div>
          <h3 className="text-white text-base font-medium group-hover:text-[#3fa9a0] transition-colors">
            {model.name}
          </h3>
          <p className="text-white/50 text-sm mt-1">{model.description}</p>
        </Link>
      ))}
    </div>
  );
}
