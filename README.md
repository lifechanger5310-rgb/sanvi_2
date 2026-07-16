# sanvi_2

Sanvi Frames — 3D character/asset showcase (Meshy-generated models)

Next.js 16 + React Three Fiber grid gallery. Click a card to open the full 3D viewer
(orbit controls, autoplaying rig animation, model stats).

## Stack

Same core stack as `sanvi` (the cinematic site) for consistency:
Next.js 16 (App Router, Turbopack), React 19, `three`, `@react-three/fiber`, `@react-three/drei`, Tailwind v4, TypeScript.

## Adding a new model

1. Drop the `.glb` into `public/models/`
2. Add an entry to `lib/models.ts` (id, file path, display name, description)
3. That's it — the gallery and viewer both read from that single config file

## Known constraint

GLBs are shipped uncompressed for now (Meshy free-tier exports aren't Draco-compressed).
Fine for a couple of models; if the library grows, run a Draco compression pass before adding more —
see `sanvi`'s PROJECT_GUIDE.md pitfall register for the general pattern.
