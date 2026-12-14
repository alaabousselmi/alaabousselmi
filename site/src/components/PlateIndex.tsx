import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { plates } from '../content/portfolio';
import { CompassRose } from './CompassRose';
import { lockScroll, scroll } from '../lib/scroll';

function go(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (scroll.lenis) scroll.lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

export function PlateIndex() {
  const [active, setActive] = useState('opening');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    plates.forEach((p) => { const el = document.getElementById(p.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => { lockScroll(false); window.removeEventListener('keydown', k); };
  }, [open]);

  const current = plates.find((p) => p.id === active)!;

  return (
    <>
      {/* Desktop: latitude scale on the right edge */}
      <nav aria-label="Plates" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
        <ol className="flex flex-col items-end gap-1">
          {plates.map((p) => {
            const on = p.id === active;
            return (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  onClick={(e) => { e.preventDefault(); go(p.id); }}
                  aria-current={on ? 'true' : undefined}
                  className="group flex items-center gap-2 py-1"
                >
                  <span className={`annot rounded-sm bg-parchment/90 px-1.5 py-0.5 text-ink shadow-sm transition-opacity opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}>
                    {p.name}
                  </span>
                  <span className={`block h-px bg-current transition-all ${on ? 'w-8 text-bronze' : 'w-4 text-ink/40'} mix-blend-difference`} style={{ color: on ? '#be9e5c' : '#8a8578' }} />
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Index button (all sizes) */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-ink/40 bg-parchment/95 py-1.5 pl-1.5 pr-4 text-ink shadow-[0_8px_24px_-10px_rgba(0,0,0,.5)] backdrop-blur lg:bottom-6 lg:right-6"
        aria-label={`Open the index. Current plate: ${current.numeral}, ${current.name}`}
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-parchment"><CompassRose className="h-7 w-7" /></span>
        <span className="display text-lg italic">Plate {current.numeral}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] on-dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Index of plates"
          >
            <div className="night absolute inset-0" onClick={() => setOpen(false)} />
            <div className="absolute inset-0 overflow-y-auto" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
            <motion.nav
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative mx-auto flex min-h-full max-w-4xl flex-col justify-center px-6 py-20"
            >
              <button autoFocus onClick={() => setOpen(false)} className="absolute right-5 top-5 grid h-11 w-11 place-items-center border border-gold/40 text-parchment hover:bg-gold hover:text-forest" aria-label="Close index"><X size={20} /></button>
              <p className="annot text-gold/80">Index of plates</p>
              <ol className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
                {plates.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#${p.id}`}
                      onClick={(e) => { e.preventDefault(); setOpen(false); setTimeout(() => go(p.id), 50); }}
                      className="group grid grid-cols-[4rem_1fr] items-baseline py-3 md:py-4"
                    >
                      <span className="display text-2xl italic text-gold/70">{p.numeral}</span>
                      <span className={`display text-[clamp(1.8rem,5vw,3.2rem)] leading-none transition-colors group-hover:text-gold ${p.id === active ? 'text-gold' : 'text-parchment'}`}>{p.name}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
