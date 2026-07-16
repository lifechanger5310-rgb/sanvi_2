export type ModelEntry = {
  id: string;
  name: string;
  description: string;
  file: string; // path under /public
  hasAnimation: boolean;
};

export const MODELS: ModelEntry[] = [
  {
    id: "ivory-elegance-running",
    name: "Ivory Elegance — Running",
    description: "Rigged biped, running cycle.",
    file: "/models/ivory-elegance-running.glb",
    hasAnimation: true,
  },
  {
    id: "ivory-elegance-walking",
    name: "Ivory Elegance — Walking",
    description: "Rigged biped, walking cycle.",
    file: "/models/ivory-elegance-walking.glb",
    hasAnimation: true,
  },
];

export function getModel(id: string): ModelEntry | undefined {
  return MODELS.find((m) => m.id === id);
}
