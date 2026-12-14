import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { identity } from '../content/portfolio';
import { Plate } from '../components/Plate';
import { PlateHeading } from '../components/PlateHeading';
import { WaxSeal } from '../components/WaxSeal';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(identity.email); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { /* clipboard unavailable */ }
  };
  const links = [
    { label: 'LinkedIn', href: identity.linkedin, sub: 'in/alaa-bousselmi' },
    { label: 'GitHub', href: identity.github, sub: '@alaabousselmi' },
  ];
  return (
    <section id="contact" className="paper relative isolate overflow-hidden px-5 py-24 md:px-12 md:py-36 lg:px-20" aria-label="Send word">
      <div aria-hidden className="absolute bottom-0 right-0 -z-10 hidden h-[95%] w-[46%] [mask-image:linear-gradient(180deg,transparent,black_30%)] lg:block">
        <Plate id="albatross" alt="" treatment="ink" sizes="46vw" className="h-full w-full opacity-40 [mask-image:linear-gradient(90deg,transparent,black_35%)]" />
      </div>
      <PlateHeading numeral="VIII" title="Send Word" lede="If you are building intelligent systems and need someone for the next expedition, write to me." />

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative max-w-3xl bg-[#efe6d0] p-7 shadow-[0_30px_60px_-30px_rgba(60,40,15,.55)] md:p-12"
      >
        <WaxSeal mark="AB" className="absolute -right-2 -top-8 h-20 w-20 md:-right-6 md:h-24 md:w-24 rotate-12 md:h-28 md:w-28" />
        <p className="display text-2xl italic text-ink-soft">To whoever reads this,</p>
        <p className="mt-4 max-w-[52ch] text-lg">
          I'm looking for a six-month final-year internship from January 2027, in AI engineering: agents, graphs,
          retrieval, or the backends behind them. Research labs and small teams especially welcome.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${identity.email}`} className="display max-w-full bg-ink px-5 py-3 text-xl text-parchment transition-colors hover:bg-bronze md:px-6 md:text-2xl">
            {identity.email.split('@')[0]}<wbr />@{identity.email.split('@')[1]}
          </a>
          <button onClick={copy} className="annot inline-flex items-center gap-2 border border-ink/40 px-4 py-3 hover:border-ink" aria-live="polite">
            {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
            {copied ? 'Copied' : 'Copy address'}
          </button>
        </div>

        <ul className="mt-8 grid gap-0 border-t border-ink/25 sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.label} className="border-b border-ink/25 sm:odd:border-r">
              <a href={l.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-3 px-1 py-4 sm:px-4">
                <span>
                  <span className="display block text-2xl group-hover:text-bronze">{l.label}</span>
                  <span className="annot text-ink-faint">{l.sub}</span>
                </span>
                <ExternalLink size={16} aria-hidden className="text-ink-faint group-hover:text-bronze" />
              </a>
            </li>
          ))}
        </ul>
        <p className="display mt-8 text-right text-2xl italic">— Alaaeddine, from Tunis</p>
      </motion.div>
    </section>
  );
}
