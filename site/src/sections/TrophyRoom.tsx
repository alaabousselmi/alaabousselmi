import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { trophies, type Trophy } from '../content/portfolio';
import { Plate } from '../components/Plate';
import { PlateHeading } from '../components/PlateHeading';
import { Medal } from '../components/Medal';

function MedalCase({ t, i }: { t: Trophy; i: number }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const big = t.major;
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
      className={`flex flex-col items-center text-center ${big ? '' : 'md:col-span-2'}`}
    >
      <button
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${t.title}, ${t.event} ${t.year}, for ${t.for}. ${flipped ? 'Show the face' : 'Turn the medal over to read the inscription'}`}
        className={`relative ${big ? 'h-56 w-56 md:h-72 md:w-72' : 'h-36 w-36 md:h-40 md:w-40'} [perspective:900px]`}
      >
        <motion.span
          className="absolute inset-0 block [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 14 }}
          whileHover={reduce || flipped ? undefined : { rotateY: 14, rotateX: -6 }}
        >
          <span className="absolute inset-0 [backface-visibility:hidden]">
            <Medal rank={t.rank} legend={`${t.title.toUpperCase()} · ${t.event.toUpperCase()} · ${t.year}`} tone={big ? 'gold' : 'bronze'} />
          </span>
          <span className="absolute inset-[5%] grid place-items-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#d9bf86,#9a7c42_60%,#5e4520)] p-8 text-forest [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <span>
              <span className="display block text-lg italic">Awarded for</span>
              <span className="display block text-2xl font-semibold leading-tight md:text-3xl">{t.for}</span>
              <span className="annot mt-2 block">{t.event} · {t.year}</span>
            </span>
          </span>
        </motion.span>
      </button>
      <h3 className={`display mt-8 ${big ? 'text-4xl md:text-5xl' : 'text-3xl'} text-parchment`}>{t.title}</h3>
      <p className="annot mt-2 text-gold">{t.event} · {t.year} · {t.for}</p>
      <p className={`mt-3 max-w-[38ch] ${t.pending ? 'italic text-parchment/50' : 'text-parchment/75'}`}>{t.detail}</p>
    </motion.li>
  );
}

export function TrophyRoom() {
  const major = trophies.filter((t) => t.major);
  const minor = trophies.filter((t) => !t.major);
  return (
    <section id="trophies" className="night on-dark relative isolate overflow-hidden px-5 py-24 md:px-12 md:py-36 lg:px-20" aria-label="The Trophy Room">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Plate id="carthage" alt="" treatment="night" sizes="100vw" className="h-full w-full opacity-45" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_45%,rgba(22,36,29,.35),#16241d_85%)]" />
      </div>
      <PlateHeading numeral="V" title="The Trophy Room" dark align="center" lede="Kept in the ruins of Carthage, a few kilometres from home. Turn a medal over to read its inscription." />
      <ul className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2 md:gap-10">
        {major.map((t, i) => <MedalCase key={t.id} t={t} i={i} />)}
        {minor.map((t, i) => <MedalCase key={t.id} t={t} i={i + 2} />)}
      </ul>
    </section>
  );
}
