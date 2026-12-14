import { useId } from 'react';

/** Original wax seal: irregular blob edge, pressed ring, monogram. */
export function WaxSeal({ mark, hue = '#7a2a1c', className = '' }: { mark: string; hue?: string; className?: string }) {
  const id = useId().replace(/:/g, '');
  const pts = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const r = 92 + ((i * 37) % 11) - 5 + (i % 3 === 0 ? 4 : 0);
    return `${100 + Math.cos(a) * r},${100 + Math.sin(a) * r}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs>
        <radialGradient id={`w${id}`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#c4553a" />
          <stop offset=".6" stopColor={hue} />
          <stop offset="1" stopColor="#3e130b" />
        </radialGradient>
      </defs>
      <polygon points={pts} fill={`url(#w${id})`} stroke="#3e130b" strokeWidth="1" strokeLinejoin="round" />
      <circle cx="100" cy="100" r="66" fill="none" stroke="#3e130b" strokeOpacity=".55" strokeWidth="4" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="#e8a184" strokeOpacity=".35" strokeWidth="1.2" />
      <text x="100" y="114" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontWeight="600" fontSize={mark.length > 3 ? 34 : 44} fill="#3e130b" fillOpacity=".8">{mark}</text>
      <text x="99" y="112" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontWeight="600" fontSize={mark.length > 3 ? 34 : 44} fill="#e8a184" fillOpacity=".35">{mark}</text>
      <ellipse cx="72" cy="62" rx="26" ry="10" fill="#fff" opacity=".12" transform="rotate(-35 72 62)" />
    </svg>
  );
}
