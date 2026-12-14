import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { projects } from '../content/portfolio';
import { Plate } from '../components/Plate';
import { PlateHeading } from '../components/PlateHeading';
import { Emblem } from '../components/Emblem';
import { Dossier } from '../components/Dossier';

export function Expeditions() {
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const nav = useCallback((id: string) => setOpen(id), []);
  useEffect(() => {
    const h = (e: Event) => setTimeout(() => setOpen((e as CustomEvent<string>).detail), 500);
    window.addEventListener('open-dossier', h);
    return () => window.removeEventListener('open-dossier', h);
  }, []);
  const shown = projects.find((p) => p.id === (hover ?? 'unfrauded'))!;

  return (
    <section id="expeditions" className="night on-dark relative isolate overflow-hidden px-5 py-24 md:px-12 md:py-36 lg:px-20" aria-label="The Expeditions">
      {/* Into the forest: the light paper gives way to the dark plate */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[95vh] [mask-image:linear-gradient(180deg,black_40%,transparent)]">
        <Plate id="dore-forest" alt="" treatment="night" sizes="100vw" className="h-full w-full opacity-60" imgClassName="object-[50%_30%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,36,29,.15)_0%,rgba(22,36,29,.55)_100%)]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-16 bg-[linear-gradient(180deg,#e8dec6,transparent)] opacity-90" />

      <PlateHeading numeral="IV" title="The Expeditions" dark lede="Six expeditions, each into different territory. Open a folio to read the full dossier: the problem, my part in it, and the decisions that mattered." />

      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20">
        <ol className="border-t border-gold/30">
          {projects.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06 }}
              className="border-b border-gold/30"
            >
              <button
                onClick={() => setOpen(p.id)}
                onMouseEnter={() => setHover(p.id)}
                onFocus={() => setHover(p.id)}
                className="group grid w-full grid-cols-[2.6rem_1fr_auto] items-baseline gap-x-4 py-6 text-left md:grid-cols-[4rem_1fr_auto] md:py-8"
                aria-haspopup="dialog"
              >
                <span className="display text-2xl italic text-gold/70 md:text-3xl">{p.folio}</span>
                <span>
                  <span className="display block text-[clamp(2.1rem,5vw,4rem)] leading-none text-parchment transition-[letter-spacing,color] duration-500 group-hover:text-gold motion-safe:group-hover:tracking-[0.01em]">
                    {p.name}
                  </span>
                  <span className="mt-2 block max-w-[48ch] text-parchment/65">{p.tagline}</span>
                  {p.honour && <span className="annot mt-2 inline-block text-gold">✦ {p.honour}</span>}
                </span>
                <span className="annot hidden self-center text-parchment/45 transition-colors group-hover:text-gold sm:inline">Open dossier</span>
                <Emblem env={p.env} className="w-14 self-center text-gold/80 sm:hidden" />
              </button>
            </motion.li>
          ))}
        </ol>

        {/* The emblem of whichever expedition the visitor is looking at */}
        <div className="relative hidden lg:block">
          <div className="sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={shown.id}
                initial={{ opacity: 0, rotate: -6, scale: 0.94 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 6, scale: 0.96 }}
                transition={{ duration: 0.45 }}
              >
                <Emblem env={shown.env} className="w-full text-gold" />
                <p className="annot mt-6 text-center text-parchment/55">Expedition {shown.folio} · {shown.name}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {createPortal(<AnimatePresence>{open && <Dossier key="dossier" id={open} onClose={close} onNavigate={nav} />}</AnimatePresence>, document.body)}
    </section>
  );
}
