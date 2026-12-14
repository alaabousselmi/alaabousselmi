import { useId } from 'react';

/** Original engraved medal: laurel ring, legend on a circular path, rank at centre. */
export function Medal({ rank, legend, year, tone = 'gold' }: { rank: string; legend: string; year: string; tone?: 'gold' | 'bronze' }) {
  const id = useId().replace(/:/g, '');
  const c = tone === 'gold' ? ['#e3c98a', '#be9e5c', '#7a5f2c'] : ['#d6a679', '#a46d3c', '#5e3a1a'];
  const leaves = Array.from({ length: 22 }, (_, i) => i);
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full drop-shadow-[0_20px_30px_rgba(0,0,0,.45)]" aria-hidden>
      <defs>
        <radialGradient id={`g${id}`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor={c[0]} />
          <stop offset=".55" stopColor={c[1]} />
          <stop offset="1" stopColor={c[2]} />
        </radialGradient>
        <path id={`t${id}`} d="M34,120 a86,86 0 0,1 172,0" />
        <pattern id={`h${id}`} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="3" stroke={c[2]} strokeWidth=".6" strokeOpacity=".35" />
        </pattern>
      </defs>
      <circle cx="120" cy="120" r="114" fill={`url(#g${id})`} />
      <circle cx="120" cy="120" r="114" fill={`url(#h${id})`} />
      <circle cx="120" cy="120" r="108" fill="none" stroke={c[2]} strokeWidth="1.5" />
      <circle cx="120" cy="120" r="70" fill="none" stroke={c[2]} strokeWidth="1.2" />
      <circle cx="120" cy="120" r="66" fill="none" stroke={c[0]} strokeWidth=".8" strokeOpacity=".7" />
      <text fontFamily="Cormorant Garamond, serif" fontSize={legend.length > 24 ? 13.5 : 16} letterSpacing={legend.length > 24 ? 1.2 : 2} fill={c[2]} fontWeight="600">
        <textPath href={`#t${id}`} startOffset="50%" textAnchor="middle">{legend}</textPath>
      </text>
      <text x="120" y="211" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="17" letterSpacing="3" fill={c[2]} fontWeight="600">{year}</text>
      <path d="M70 199 h22 M148 199 h22" stroke={c[2]} strokeWidth="1" />
      {/* laurel */}
      {leaves.map((i) => {
        const side = i < 11 ? -1 : 1;
        const k = i % 11;
        const a = (Math.PI / 2) + side * (0.35 + k * 0.2);
        const r = 58;
        const x = 120 + Math.cos(a) * r;
        const y = 120 + Math.sin(a) * r;
        const rot = (a * 180) / Math.PI + (side < 0 ? 60 : -60);
        return <ellipse key={i} cx={x} cy={y} rx="7" ry="2.8" transform={`rotate(${rot} ${x} ${y})`} fill={c[2]} fillOpacity=".55" />;
      })}
      <text x="120" y="139" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize={rank.length > 1 ? 54 : 64} fontWeight="600" fill={c[2]}>{rank}</text>
      <ellipse cx="92" cy="70" rx="40" ry="18" fill="#fff" opacity=".12" transform="rotate(-30 92 70)" />
    </svg>
  );
}
