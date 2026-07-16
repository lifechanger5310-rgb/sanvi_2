import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELS, getModel } from "@/lib/models";
import ModelViewerClient from "@/components/ModelViewerClient";

export function generateStaticParams() {
  return MODELS.map((m) => ({ id: m.id }));
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const model = getModel(id);
  if (!model) notFound();

  return (
    <main className="min-h-screen bg-[#0a0c10] px-6 sm:px-10 py-12 max-w-5xl mx-auto">
      <Link
        href="/"
        className="text-white/50 hover:text-[#3fa9a0] text-sm font-mono transition-colors"
      >
        ← Back to gallery
      </Link>
      <h1 className="text-white text-2xl sm:text-3xl font-medium tracking-tight mt-4 mb-1">
        {model.name}
      </h1>
      <p className="text-white/50 mb-8">{model.description}</p>
      <ModelViewerClient model={model} />
    </main>
  );
}
