import { motion } from 'motion/react';
import { explorer, identity } from '../content/portfolio';
import { Plate } from '../components/Plate';
import { PlateHeading } from '../components/PlateHeading';

export function Explorer() {
  return (
    <section id="explorer" className="paper relative px-5 py-24 md:px-12 md:py-36 lg:px-20" aria-labelledby="explorer-h">
      <span id="explorer-h" className="sr-only">The Explorer</span>
      <PlateHeading numeral="II" title="The Explorer" lede="A page from the journal. Who is drawing this map, and why." />

      {/* Journal spread: two pages with a gutter */}
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-0">
        <div aria-hidden className="absolute inset-y-6 left-1/2 hidden w-10 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(90,60,25,.18),transparent)] lg:block" />

        {/* Left page: the entries */}
        <article className="lg:pr-16">
          <p className="display text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.1] text-ink">
            I'm a final-year software engineering student in Tunis, training to become an{' '}
            <em className="text-bronze">AI engineer</em>.
          </p>
          <div className="mt-10 space-y-9">
            {explorer.entries.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="grid grid-cols-[3.2rem_1fr] gap-x-4"
              >
                <span className="display pt-0.5 text-3xl italic text-bronze/80">{['i', 'ii', 'iii'][i]}.</span>
                <div>
                  <h3 className="display text-2xl italic">{e.title}</h3>
                  <p className="mt-1.5 max-w-[52ch] text-ink-soft">{e.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </article>

        {/* Right page: tipped-in plate + ledger */}
        <aside className="lg:pl-16">
          <motion.figure
            initial={{ opacity: 0, rotate: 2.5, y: 30 }}
            whileInView={{ opacity: 1, rotate: -1.2, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative mx-auto max-w-xl bg-parchment-deep p-3 shadow-[0_25px_50px_-25px_rgba(60,40,15,.6)]"
          >
            <span aria-hidden className="absolute -left-3 -top-3 h-9 w-16 rotate-[-28deg] bg-[#d9c79e]/80 shadow-sm" />
            <span aria-hidden className="absolute -right-3 -top-2 h-9 w-16 rotate-[24deg] bg-[#d9c79e]/80 shadow-sm" />
            <Plate id="tunis-1560" alt="Hand-coloured bird's-eye view of Tunis and its coast, around 1560" treatment="color" sizes="(min-width:1024px) 40vw, 90vw" className="aspect-[4/3] overflow-hidden bg-parchment" />
            <figcaption className="annot mt-3 flex justify-between gap-4 text-ink-soft">
              <span>Fig. 1 — Tunis, c. 1560. Agostino Veneziano.</span>
              <span>Home port</span>
            </figcaption>
          </motion.figure>

          <dl className="mx-auto mt-12 max-w-xl divide-y divide-ink/15 border-y border-ink/25">
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="annot pt-1 text-ink-faint">Education</dt>
              <dd>
                <span className="font-medium">{explorer.education.school}</span>
                <span className="block text-ink-soft">{explorer.education.degree}. {explorer.education.status}. {explorer.education.note}</span>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="annot pt-1 text-ink-faint">Interests</dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1">
                {explorer.interests.map((t, i) => (
                  <span key={t} className="text-ink">
                    {t}
                    {i < explorer.interests.length - 1 && <span className="ml-3 text-bronze/60">/</span>}
                  </span>
                ))}
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="annot pt-1 text-ink-faint">Languages</dt>
              <dd className="text-ink">{explorer.languages.join(', ')}</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="annot pt-1 text-ink-faint">Seeking</dt>
              <dd className="text-ink">{identity.availability}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
