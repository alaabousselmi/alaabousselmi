import { motion, useReducedMotion } from 'motion/react';
import type { Environment } from '../content/portfolio';

/** Seeded pseudo-random so emblems are stable between renders. */
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

const draw = (i: number, reduce: boolean | null) =>
  reduce
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true },
        transition: { duration: 1.4, delay: 0.04 * i, ease: [0.3, 0.1, 0.2, 1] as const },
      };

function Graph({ reduce }: { reduce: boolean | null }) {
  const r = rng(11);
  const nodes = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + r() * 0.4;
    const d = 30 + r() * 62;
    return [100 + Math.cos(a) * d, 100 + Math.sin(a) * d];
  });
  const hub = [100, 100];
  const edges: [number[], number[]][] = [];
  nodes.forEach((n, i) => {
    if (i % 3 !== 1) edges.push([hub, n]);
    edges.push([n, nodes[(i + 1) % nodes.length]]);
    if (i % 4 === 0) edges.push([n, nodes[(i + 5) % nodes.length]]);
  });
  return (
    <g>
      {edges.map(([a, b], i) => (
        <motion.line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={a === hub ? 1.1 : 0.6} {...draw(i, reduce)} />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n[0]} cy={n[1]} r={i % 5 === 0 ? 5 : 3} fill={i % 5 === 0 ? 'currentColor' : '#16241d'} strokeWidth="1" />
      ))}
      <circle cx="100" cy="100" r="11" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="17" strokeWidth="0.6" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="5" fill="currentColor" />
    </g>
  );
}

function Market({ reduce }: { reduce: boolean | null }) {
  const r = rng(5);
  let v = 120;
  const candles = Array.from({ length: 13 }, (_, i) => {
    const o = v;
    v += (r() - 0.42) * 22;
    const c = v;
    return { x: 22 + i * 12.5, o, c, hi: Math.min(o, c) - 4 - r() * 9, lo: Math.max(o, c) + 4 + r() * 9 };
  });
  const trend = candles.map((k, i) => `${i ? 'L' : 'M'}${k.x},${(k.o + k.c) / 2 - 18}`).join(' ');
  return (
    <g>
      {[50, 80, 110, 140, 170].map((y) => <line key={y} x1="12" x2="188" y1={y} y2={y} strokeWidth="0.35" strokeDasharray="1 3" />)}
      {candles.map((k, i) => (
        <g key={i}>
          <line x1={k.x} x2={k.x} y1={k.hi} y2={k.lo} strokeWidth="0.8" />
          <rect x={k.x - 3.5} y={Math.min(k.o, k.c)} width="7" height={Math.max(2, Math.abs(k.c - k.o))} fill={k.c < k.o ? 'currentColor' : 'none'} strokeWidth="0.9" />
        </g>
      ))}
      <motion.path d={trend} strokeWidth="1.4" {...draw(0, reduce)} />
      <path d="M150 32 l12 -10 l-2 9" strokeWidth="1" />
    </g>
  );
}

function Control({ reduce }: { reduce: boolean | null }) {
  return (
    <g>
      {[[52, 62], [148, 62]].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="30" strokeWidth="1.1" />
          {Array.from({ length: 11 }, (_, t) => {
            const a = Math.PI * (0.8 + (t / 10) * 1.4);
            return <line key={t} x1={cx + Math.cos(a) * 24} y1={cy + Math.sin(a) * 24} x2={cx + Math.cos(a) * 29} y2={cy + Math.sin(a) * 29} strokeWidth="0.7" />;
          })}
          <line x1={cx} y1={cy} x2={cx + Math.cos(i ? -0.6 : -2.2) * 22} y2={cy + Math.sin(i ? -0.6 : -2.2) * 22} strokeWidth="1.6" />
          <circle cx={cx} cy={cy} r="3" fill="currentColor" />
        </g>
      ))}
      <motion.path d="M14 140 H62 V118 H98 V162 H138 V140 H186" strokeWidth="1.4" {...draw(0, reduce)} />
      {[62, 98, 138].map((x, i) => <rect key={i} x={x - 7} y={i === 1 ? 155 : 133} width="14" height="14" fill="#16241d" strokeWidth="1" />)}
      <path d="M91 148 l7 7 l7 -7" strokeWidth="1" />
      <text x="100" y="188" textAnchor="middle" fontSize="9" fill="currentColor" stroke="none" fontFamily="IBM Plex Mono">approve? [y/n]</text>
    </g>
  );
}

function Vision({ reduce }: { reduce: boolean | null }) {
  return (
    <g>
      <path d="M18 100 Q100 30 182 100 Q100 170 18 100 Z" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="34" strokeWidth="1" />
      <circle cx="100" cy="100" r="16" fill="currentColor" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <line key={i} x1={100 + Math.cos(a) * 18} y1={100 + Math.sin(a) * 18} x2={100 + Math.cos(a) * 33} y2={100 + Math.sin(a) * 33} strokeWidth="0.4" />;
      })}
      <motion.rect x="26" y="30" width="56" height="44" strokeWidth="1" strokeDasharray="3 2" {...draw(0, reduce)} />
      <motion.rect x="124" y="118" width="52" height="50" strokeWidth="1" strokeDasharray="3 2" {...draw(2, reduce)} />
      <text x="26" y="26" fontSize="8" fill="currentColor" stroke="none" fontFamily="IBM Plex Mono">0.94</text>
      <text x="124" y="114" fontSize="8" fill="currentColor" stroke="none" fontFamily="IBM Plex Mono">0.81</text>
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1="10" x2="190" y1={20 + i * 32} y2={20 + i * 32} strokeWidth="0.25" />)}
    </g>
  );
}

function Library({ reduce }: { reduce: boolean | null }) {
  const books = [[30, 70, 18], [50, 56, 14], [66, 80, 20], [88, 62, 12], [102, 74, 17], [121, 50, 15], [138, 84, 22], [162, 66, 14]];
  return (
    <g>
      <line x1="16" x2="186" y1="160" y2="160" strokeWidth="1.4" />
      {books.map(([x, h, w], i) => (
        <g key={i}>
          <rect x={x} y={160 - h} width={w} height={h} strokeWidth="1" fill={i % 3 === 0 ? 'currentColor' : 'none'} fillOpacity="0.15" />
          <line x1={x + 3} x2={x + w - 3} y1={160 - h + 9} y2={160 - h + 9} strokeWidth="0.6" />
          <line x1={x + 3} x2={x + w - 3} y1={152} y2={152} strokeWidth="0.6" />
        </g>
      ))}
      {[[66, 80, '[1]'], [121, 50, '[2]'], [138, 84, '[3]']].map(([x, h, t], i) => (
        <g key={i}>
          <motion.path d={`M${(x as number) + 6} ${160 - (h as number)} v-22 l4 -4 l4 4 v22`} strokeWidth="1" {...draw(i, reduce)} />
          <text x={(x as number) + 2} y={160 - (h as number) - 30} fontSize="8" fill="currentColor" stroke="none" fontFamily="IBM Plex Mono">{t}</text>
        </g>
      ))}
    </g>
  );
}

function Signal({ reduce }: { reduce: boolean | null }) {
  const r = rng(3);
  const raw = Array.from({ length: 60 }, (_, i) => {
    const x = 12 + i * 3;
    const y = 100 + Math.sin(i / 6) * 28 + (r() - 0.5) * 34;
    return `${i ? 'L' : 'M'}${x},${y}`;
  }).join(' ');
  const smooth = Array.from({ length: 60 }, (_, i) => `${i ? 'L' : 'M'}${12 + i * 3},${100 + Math.sin(i / 6) * 28}`).join(' ');
  return (
    <g>
      <line x1="10" x2="190" y1="100" y2="100" strokeWidth="0.4" strokeDasharray="1 3" />
      <path d={raw} strokeWidth="0.6" strokeOpacity="0.55" />
      <motion.path d={smooth} strokeWidth="1.8" {...draw(0, reduce)} />
      {[40, 76, 112, 148].map((x, i) => (
        <g key={i}>
          <line x1={x} x2={x} y1="40" y2="160" strokeWidth="0.4" />
          <text x={x + 3} y="44" fontSize="7" fill="currentColor" stroke="none" fontFamily="IBM Plex Mono">{['calm', 'joy', 'surprise', 'calm'][i]}</text>
        </g>
      ))}
    </g>
  );
}

const map = { graph: Graph, market: Market, control: Control, vision: Vision, library: Library, signal: Signal };

export function Emblem({ env, className = '' }: { env: Environment; className?: string }) {
  const reduce = useReducedMotion();
  const C = map[env];
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" aria-hidden>
      <circle cx="100" cy="100" r="97" strokeWidth="0.5" strokeOpacity="0.5" />
      <C reduce={reduce} />
    </svg>
  );
}

/** Large faint background pattern for each dossier's "environment". */
export function EnvironmentBackdrop({ env }: { env: Environment }) {
  const patterns: Record<Environment, string> = {
    graph: 'radial-gradient(circle at 1px 1px, rgba(190,158,92,.25) 1px, transparent 1.5px) 0 0/28px 28px',
    market: 'linear-gradient(rgba(190,158,92,.10) 1px, transparent 1px) 0 0/100% 36px, linear-gradient(90deg, rgba(190,158,92,.07) 1px, transparent 1px) 0 0/72px 100%',
    control: 'linear-gradient(rgba(190,158,92,.09) 1px, transparent 1px) 0 0/24px 24px, linear-gradient(90deg, rgba(190,158,92,.09) 1px, transparent 1px) 0 0/24px 24px',
    vision: 'repeating-linear-gradient(0deg, rgba(190,158,92,.08) 0 1px, transparent 1px 5px)',
    library: 'repeating-linear-gradient(90deg, rgba(190,158,92,.07) 0 14px, transparent 14px 22px, rgba(190,158,92,.04) 22px 40px, transparent 40px 44px)',
    signal: 'repeating-radial-gradient(circle at 80% 30%, rgba(190,158,92,.08) 0 1px, transparent 1px 22px)',
  };
  return <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: patterns[env] }} />;
}
