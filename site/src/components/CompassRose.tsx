/** Original engraved-style compass rose. */
export function CompassRose({ className = '', stroke = 'currentColor', ...rest }: { className?: string; stroke?: string } & React.SVGProps<SVGSVGElement>) {
  const pts = Array.from({ length: 32 }, (_, i) => i);
  return (
    <svg viewBox="-112 -118 224 230" className={className} aria-hidden fill="none" stroke={stroke} {...rest}>
      <circle r="96" strokeWidth="0.6" />
      <circle r="90" strokeWidth="0.4" strokeDasharray="1 2.2" />
      <circle r="62" strokeWidth="0.5" />
      {pts.map((i) => {
        const a = (i / 32) * Math.PI * 2;
        const long = i % 4 === 0 ? 90 : i % 2 === 0 ? 78 : 70;
        return <line key={i} x1={Math.cos(a) * 62} y1={Math.sin(a) * 62} x2={Math.cos(a) * long} y2={Math.sin(a) * long} strokeWidth={i % 4 === 0 ? 0.9 : 0.4} />;
      })}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 === 0 ? 86 : 52;
        const w = i % 2 === 0 ? 11 : 8;
        const tip = [Math.cos(a) * r, Math.sin(a) * r];
        const l = [Math.cos(a - Math.PI / 2) * w, Math.sin(a - Math.PI / 2) * w];
        const rr = [Math.cos(a + Math.PI / 2) * w, Math.sin(a + Math.PI / 2) * w];
        return (
          <g key={i} strokeWidth="0.7">
            <path d={`M0 0 L${l[0]} ${l[1]} L${tip[0]} ${tip[1]} Z`} fill={stroke} fillOpacity={i % 2 === 0 ? 0.85 : 0.5} />
            <path d={`M0 0 L${rr[0]} ${rr[1]} L${tip[0]} ${tip[1]} Z`} fill="none" />
          </g>
        );
      })}
      <circle r="5" fill={stroke} />
      <text y="-101" textAnchor="middle" fontSize="13" fill={stroke} stroke="none" fontFamily="Cormorant Garamond, serif" fontStyle="italic">N</text>
    </svg>
  );
}
