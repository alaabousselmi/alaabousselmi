import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { milestones, type Milestone, type MilestoneKind } from '../content/portfolio';
import { Plate } from '../components/Plate';
import { PlateHeading } from '../components/PlateHeading';

const W = 1000;
const H = 640;

const kindLabel: Record<MilestoneKind, string> = {
  education: 'Study',
  work: 'Work',
  award: 'Award',
  guild: 'Guild',
  project: 'Project',
  next: 'Next port',
};

/** Small engraved glyphs, one per kind of milestone. */
export function KindGlyph({ kind, size = 18 }: { kind: MilestoneKind; size?: number }) {
  const s = { width: size, height: size };
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6 };
  switch (kind) {
    case 'education':
      return <svg viewBox="0 0 20 20" style={s} aria-hidden><circle cx="10" cy="10" r="7" {...common} /><circle cx="10" cy="10" r="2.5" fill="currentColor" /></svg>;
    case 'work':
      return <svg viewBox="0 0 20 20" style={s} aria-hidden><rect x="4" y="4" width="12" height="12" {...common} /><path d="M4 10h12M10 4v12" {...common} strokeWidth={1} /></svg>;
    case 'award':
      return <svg viewBox="0 0 20 20" style={s} aria-hidden><path d="M10 2l2.4 5.2 5.6.6-4.2 3.8 1.2 5.5L10 14.3 5 17.1l1.2-5.5L2 7.8l5.6-.6z" fill="currentColor" /></svg>;
    case 'guild':
      return <svg viewBox="0 0 20 20" style={s} aria-hidden><path d="M10 2.5l7 12.5H3z" {...common} /><circle cx="10" cy="11" r="1.6" fill="currentColor" /></svg>;
    case 'project':
      return <svg viewBox="0 0 20 20" style={s} aria-hidden><path d="M10 2l8 8-8 8-8-8z" {...common} /><path d="M10 6l4 4-4 4-4-4z" fill="currentColor" /></svg>;
    default:
      return <svg viewBox="0 0 20 20" style={s} aria-hidden><circle cx="10" cy="10" r="7.5" {...common} strokeDasharray="2.5 2" /><path d="M10 5v10M5 10h10" {...common} strokeWidth={1} /></svg>;
  }
}

function routePath(ms: Milestone[]) {
  const p = ms.map((m) => [(m.x / 100) * W, (m.y / 100) * H]);
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

function Detail({ m, onClose }: { m: Milestone; onClose?: () => void }) {
  return (
    <motion.div
      key={m.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.35 }}
      className="relative"
    >
      <div className="annot flex items-center gap-2 text-bronze">
        <KindGlyph kind={m.kind} size={14} />
        <span>{kindLabel[m.kind]}</span>
        <span className="text-ink-faint">· {m.when}</span>
      </div>
      <h3 className="display mt-2 text-4xl">{m.title}</h3>
      {m.where && <p className="annot mt-1 text-ink-soft">{m.where}</p>}
      <p className="mt-3 text-ink-soft">{m.summary}</p>
      {onClose && (
        <button onClick={onClose} className="annot mt-4 text-ink-faint underline decoration-dotted underline-offset-4 hover:text-ink">
          Close note
        </button>
      )}
    </motion.div>
  );
}

export function Atlas() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string>('unfrauded');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });
  const drawn = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const d = useMemo(() => routePath(milestones), []);
  const current = milestones.find((m) => m.id === active)!;

  return (
    <section id="atlas" className="paper relative overflow-hidden px-5 py-24 md:px-12 md:py-36 lg:px-20" aria-labelledby="atlas-title">
      <PlateHeading numeral="III" title="The Atlas" lede="The journey so far, charted. Every mark is a stop along the way: select one to read its note." />
      <span id="atlas-title" className="sr-only">The Atlas</span>

      {/* Desktop: interactive chart */}
      <div className="mx-auto hidden max-w-7xl gap-10 lg:grid xl:grid-cols-[1fr_20rem]">
        <div ref={ref} className="relative aspect-[1000/640] overflow-hidden border border-ink/30 bg-parchment-deep shadow-[inset_0_0_80px_rgba(90,60,20,.35)]">
          <Plate id="portolan" alt="" treatment="color" sizes="70vw" className="absolute inset-0 opacity-75" />
          <div aria-hidden className="absolute inset-3 border border-ink/25" />
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" role="presentation">
            <path d={d} fill="none" stroke="#1d1c18" strokeOpacity=".18" strokeWidth="2" strokeDasharray="2 7" />
            <motion.path d={d} fill="none" stroke="#8c5a2e" strokeWidth="2.6" strokeLinecap="round" style={reduce ? undefined : { pathLength: drawn }} />
          </svg>
          <ol className="absolute inset-0">
            {milestones.map((m) => {
              const on = m.id === active;
              return (
                <li key={m.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${m.x}%`, top: `${m.y}%` }}>
                  <button
                    onClick={() => setActive(m.id)}
                    onMouseEnter={() => setActive(m.id)}
                    onFocus={() => setActive(m.id)}
                    aria-pressed={on}
                    aria-label={`${m.title}, ${m.when}`}
                    className={`group relative grid h-11 w-11 ${on ? 'z-20' : 'hover:z-30'} place-items-center rounded-full transition-colors ${on ? 'bg-ink text-parchment' : 'bg-parchment/85 text-ink hover:bg-ink hover:text-parchment'} shadow-[0_0_0_1px_rgba(29,28,24,.5)]`}
                  >
                    <KindGlyph kind={m.kind} />
                    {on && !reduce && <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-bronze" />}
                    <span className={`annot pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap bg-parchment px-1.5 py-0.5 text-ink shadow-sm transition-opacity ${on ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      {m.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="annot absolute bottom-5 left-6 text-ink-soft">Base chart: Genoese portolan, c. 1320–1350</div>
        </div>

        <div className="flex flex-col justify-between border-ink/25 xl:border-l xl:pl-8">
          <div className="min-h-[16rem]">
            <AnimatePresence mode="wait">
              <Detail m={current} />
            </AnimatePresence>
          </div>
          <ul className="annot mt-8 grid grid-cols-2 gap-y-2 text-ink-soft" aria-label="Legend">
            {(Object.keys(kindLabel) as MilestoneKind[]).map((k) => (
              <li key={k} className="flex items-center gap-2"><KindGlyph kind={k} size={14} />{kindLabel[k]}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile and tablet: the same journey as a logbook */}
      <ol className="relative mx-auto max-w-xl lg:hidden">
        <span aria-hidden className="absolute bottom-3 left-[21px] top-3 w-px border-l border-dashed border-bronze/70" />
        {milestones.map((m, i) => (
          <motion.li
            key={m.id}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
            className="relative grid grid-cols-[44px_1fr] gap-4 pb-8"
          >
            <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-parchment text-ink shadow-[0_0_0_1px_rgba(29,28,24,.5)]">
              <KindGlyph kind={m.kind} />
            </span>
            <Detail m={m} />
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
