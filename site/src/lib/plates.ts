import manifest from '../../assets.manifest.json';

export type PlateId = (typeof manifest.plates)[number]['id'];
export const plateCredits = manifest.plates;

const base = import.meta.env.BASE_URL;

export function plateSources(id: string) {
  const p = manifest.plates.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown plate ${id}`);
  const widths = [...p.widths].sort((a, b) => a - b);
  return {
    src: `${base}plates/${id}-${widths[widths.length - 1]}.webp`,
    srcSet: widths.map((w) => `${base}plates/${id}-${w}.webp ${w}w`).join(', '),
    credit: p,
  };
}
