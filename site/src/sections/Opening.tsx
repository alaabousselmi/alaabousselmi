import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { identity } from '../content/portfolio';
import { Plate } from '../components/Plate';
import { CompassRose } from '../components/CompassRose';
import { plateSources } from '../lib/plates';

/** Rhumb lines radiating from a wind rose, as on a portolan chart. */
function RhumbLines({ cx, cy, rose = 300 }: { cx: number; cy: number; rose?: number }) {
  const lines = Array.from({ length: 32 }, (_, i) => (i / 32) * Math.PI * 2);
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {lines.map((a, i) => (
        <motion.line
          key={i}
          x1={cx}
          y1={cy}
          x2={cx + Math.cos(a) * 2000}
          y2={cy + Math.sin(a) * 2000}
          stroke={i % 4 === 0 ? '#8c5a2e' : i % 2 === 0 ? '#3c5a44' : '#1d1c18'}
          strokeWidth={i % 4 === 0 ? 1.1 : 0.6}
          strokeOpacity={i % 4 === 0 ? 0.55 : 0.3}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, delay: 0.3 + (i % 8) * 0.06, ease: [0.3, 0.1, 0.2, 1] }}
        />
      ))}
      <motion.g
        initial={{ rotate: -40, opacity: 0, scale: 0.8 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
        style={{ transformOrigin: `${cx}px ${cy}px`, transformBox: 'view-box' }}
        className="text-ink/80"
      >
        <CompassRose x={cx - rose / 2} y={cy - rose * 0.513} width={rose} height={rose * 1.027} />
      </motion.g>
    </svg>
  );
}

/** Magnifying glass over the engraving (fine pointers only). */
function Loupe({ box }: { box: React.RefObject<HTMLDivElement | null> }) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const { src } = plateSources('tunis-1573');
  const reduce = useReducedMotion();
  if (reduce) return null;
  const R = 92;
  const Z = 2.2;
  return (
    <div
      className="absolute inset-0 hidden [@media(pointer:fine)]:block"
      onPointerMove={(e) => {
        const r = box.current!.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerLeave={() => setPos(null)}
      style={{ cursor: pos ? 'none' : 'auto' }}
    >
      {pos && box.current && (
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-full border-[3px] border-bronze shadow-[0_0_0_1px_rgba(29,28,24,.6),0_18px_40px_-10px_rgba(29,28,24,.6)]"
          style={{
            width: R * 2,
            height: R * 2,
            left: pos.x - R,
            top: pos.y - R,
            backgroundImage: `url("${src}")`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${box.current.clientWidth * Z}px ${box.current.clientHeight * Z}px`,
            backgroundPosition: `${-(pos.x * Z - R)}px ${-(pos.y * Z - R)}px`,
            backgroundColor: '#e8dec6',
            filter: 'grayscale(1) sepia(.45) contrast(1.1)',
          }}
        >
          <span className="annot absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-ink-soft">×{Z.toFixed(1)}</span>
        </div>
      )}
    </div>
  );
}

export function Opening() {
  const ref = useRef<HTMLElement>(null);
  const plateBox = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = matchMedia('(max-width: 767px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  return (
    <section id="opening" ref={ref} className="paper relative isolate min-h-[100svh] overflow-hidden" aria-label="Opening">
      {/* The engraving */}
      <motion.div ref={plateBox} style={{ y: drift }} className="absolute inset-0">
        <motion.div
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 3.2, ease: [0.2, 0.6, 0.2, 1] }}
          className="absolute inset-0"
        >
          <Plate id="tunis-1573" alt="Engraved map of Tunis and the Goletta in 1573, with ships in the bay" priority className="h-full w-full opacity-[0.42]" imgClassName="object-[50%_40%]" />
        </motion.div>
        <Loupe box={plateBox} />
      </motion.div>

      <RhumbLines key={narrow ? "n" : "w"} cx={narrow ? 930 : 1230} cy={narrow ? 175 : 330} rose={narrow ? 170 : 300} />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_90%_at_22%_70%,rgba(232,222,198,.97)_25%,rgba(232,222,198,.75)_55%,rgba(232,222,198,.15)_85%)]" />

      {/* Map margin annotations */}
      <div className="annot pointer-events-none absolute left-5 top-5 text-ink-soft md:left-8 md:top-7">
        Archive of {identity.name} · {identity.coords}
      </div>

      {/* Cartouche */}
      <motion.div style={{ opacity: fade }} className="pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-16 pt-28 md:px-12 md:pb-20 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="display mb-4 text-2xl italic text-bronze md:text-3xl"
        >
          Being a true chart of the journey of
        </motion.p>
        <h1 className="display text-ink" aria-label={identity.name}>
          {[identity.givenName, identity.familyName].map((word, w) => (
            <span key={word} className={`block overflow-hidden ${w === 1 ? 'pl-[0.6em] italic' : ''}`}>
              <motion.span
                className="block text-[clamp(3.6rem,13vw,12.5rem)] leading-[0.86]"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.3, delay: 0.5 + w * 0.18, ease: [0.2, 0.75, 0.15, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-8 grid max-w-5xl gap-6 border-t border-ink/30 pt-6 md:grid-cols-[1.4fr_1fr] md:gap-12"
        >
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink md:text-xl">{identity.oneLiner}</p>
          <dl className="annot grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 self-end text-ink-soft">
            <dt>Departing</dt><dd className="text-ink">{identity.base}</dd>
            <dt>Field</dt><dd className="text-ink">Agentic AI · graphs · backends</dd>
            <dt>Next port</dt><dd className="text-ink">Final-year internship, Jan 2027</dd>
          </dl>
        </motion.div>
        <motion.a
          href="#explorer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="pointer-events-auto group mt-10 inline-flex items-center gap-3 self-start text-ink"
        >
          <span className="relative block h-10 w-px overflow-hidden bg-ink/20">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-bronze motion-safe:animate-[drop_1.8s_ease-in-out_infinite]" />
          </span>
          <span className="display text-xl italic ink-link">Open the archive</span>
        </motion.a>
      </motion.div>
      <style>{`@keyframes drop{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
