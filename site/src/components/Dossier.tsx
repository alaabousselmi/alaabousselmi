import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X, ExternalLink } from 'lucide-react';
import { projects, type Project } from '../content/portfolio';
import { Emblem, EnvironmentBackdrop } from './Emblem';
import { lockScroll } from '../lib/scroll';

const envName: Record<Project['env'], string> = {
  graph: 'Investigation room',
  market: 'Trading floor',
  control: 'Control room',
  vision: 'Observation post',
  library: 'Reading room',
  signal: 'Listening station',
};

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-gold/25 pt-5">
      <h3 className="display text-2xl italic text-gold">{title}</h3>
      <div className="mt-3 text-parchment/85">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((t) => {
        const pending = /^to be added/i.test(t);
        return (
          <li key={t} className={`grid grid-cols-[1rem_1fr] gap-2 ${pending ? 'italic text-parchment/45' : ''}`}>
            <span aria-hidden className="mt-[0.7em] h-px w-2.5 bg-gold/70" />
            <span>{t}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function Dossier({ id, onClose, onNavigate }: { id: string; onClose: () => void; onNavigate: (id: string) => void }) {
  const idx = projects.findIndex((p) => p.id === id);
  const p = projects[idx];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const closeRef = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lockScroll(true);
    const restore = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(next.id);
      if (e.key === 'ArrowLeft') onNavigate(prev.id);
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href],button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); lockScroll(false); restore?.focus?.(); };
  }, [onClose, onNavigate, next.id, prev.id]);

  useEffect(() => { panel.current?.scrollTo({ top: 0 }); }, [id]);

  return (
    <motion.div
      className="fixed inset-0 z-50 on-dark"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <div className="absolute inset-0 bg-forest/80 backdrop-blur-[2px]" onClick={onClose} />
      <motion.div
        ref={panel}
        data-lenis-prevent
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        exit={{ clipPath: 'inset(100% 0 0 0)' }}
        transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
        className="night absolute inset-0 overflow-y-auto md:inset-4 md:border md:border-gold/30"
      >
        <EnvironmentBackdrop env={p.env} />

        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-gold/20 bg-forest/90 px-5 py-3 backdrop-blur md:px-10">
          <span className="annot text-gold/80">Folio {p.folio} of {projects.length} · {envName[p.env]}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => onNavigate(prev.id)} className="grid h-10 w-10 place-items-center text-parchment/80 hover:text-gold" aria-label={`Previous expedition: ${prev.name}`}><ArrowLeft size={18} /></button>
            <button onClick={() => onNavigate(next.id)} className="grid h-10 w-10 place-items-center text-parchment/80 hover:text-gold" aria-label={`Next expedition: ${next.name}`}><ArrowRight size={18} /></button>
            <button ref={closeRef} onClick={onClose} className="ml-2 grid h-10 w-10 place-items-center border border-gold/40 text-parchment hover:bg-gold hover:text-forest" aria-label="Close dossier"><X size={18} /></button>
          </div>
        </div>

        <motion.article
          key={p.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="relative mx-auto grid max-w-6xl gap-12 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-[22rem_1fr] lg:gap-16"
        >
          <header className="lg:sticky lg:top-24 lg:self-start">
            <Emblem env={p.env} className="w-40 text-gold md:w-52" />
            <p className="display mt-6 text-2xl italic text-gold/80">Expedition {p.folio}</p>
            <h2 id="dossier-title" className="display mt-1 text-[clamp(2.8rem,6vw,4.5rem)] text-parchment">{p.name}</h2>
            <p className="mt-3 text-lg text-parchment/80">{p.tagline}</p>
            {p.honour && (
              <p className="mt-5 inline-flex items-center gap-2 border border-gold/50 px-3 py-1.5 text-gold">
                <span aria-hidden>✦</span>{p.honour}
              </p>
            )}
            {p.team && <p className="annot mt-5 text-parchment/60">{p.team}</p>}
            {p.links.length > 0 && (
              <ul className="mt-6 space-y-2">
                {p.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-parchment hover:text-gold">
                      <span className="ink-link">{l.label}</span><ExternalLink size={14} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </header>

          <div className="space-y-10">
            <p className="display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-snug text-parchment">{p.intro}</p>
            <Block title="The problem"><p className={/^to be added/i.test(p.problem) ? 'italic text-parchment/45' : ''}>{p.problem}</p></Block>
            <Block title="My contribution"><List items={p.contribution} /></Block>
            <Block title="The approach"><List items={p.approach} /></Block>
            <Block title="Engineering decisions"><List items={p.decisions} /></Block>
            <Block title="Instruments">
              <ul className="flex flex-wrap gap-2">
                {p.tech.map((t) => <li key={t} className="annot border border-gold/35 px-2.5 py-1 text-parchment/85">{t}</li>)}
              </ul>
            </Block>
            {p.pending && (
              <aside className="border border-dashed border-gold/40 p-5">
                <p className="annot text-gold/80">Field notes still to be written</p>
                <p className="mt-2 text-parchment/60">{p.pending.join(' · ')}</p>
              </aside>
            )}
            <div className="flex flex-wrap justify-between gap-4 border-t border-gold/25 pt-6">
              <button onClick={() => onNavigate(prev.id)} className="group text-left">
                <span className="annot block text-parchment/50">Previous</span>
                <span className="display text-2xl text-parchment group-hover:text-gold">{prev.name}</span>
              </button>
              <button onClick={() => onNavigate(next.id)} className="group text-right">
                <span className="annot block text-parchment/50">Next</span>
                <span className="display text-2xl text-parchment group-hover:text-gold">{next.name}</span>
              </button>
            </div>
          </div>
        </motion.article>
      </motion.div>
    </motion.div>
  );
}
