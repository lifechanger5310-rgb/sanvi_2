import ModelGallery from "@/components/ModelGallery";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0c10] px-6 sm:px-10 py-16 max-w-6xl mx-auto">
      <header className="mb-12">
        <p className="text-[#e8a968] text-xs font-mono uppercase tracking-widest mb-2">
          Sanvi Frames
        </p>
        <h1 className="text-white text-3xl sm:text-4xl font-medium tracking-tight">
          3D Model Showcase
        </h1>
        <p className="text-white/50 mt-2 max-w-xl">
          Meshy-generated character and asset models. Click a card to open the
          full interactive viewer.
        </p>
      </header>
      <ModelGallery />
    </main>
  );
}
