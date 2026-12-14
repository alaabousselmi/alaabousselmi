import { motion, useReducedMotion } from 'motion/react';
import { guilds } from '../content/portfolio';
import { PlateHeading } from '../components/PlateHeading';
import { WaxSeal } from '../components/WaxSeal';

const hues = ['#7a2a1c', '#2f4a36', '#6b4a1a', '#3b2f4a'];

export function Guild() {
  const reduce = useReducedMotion();
  return (
    <section id="guild" className="paper relative px-5 py-24 md:px-12 md:py-36 lg:px-20" aria-label="The Guild">
      <PlateHeading numeral="VI" title="The Guild" lede="Nobody charts a map alone. The societies and teams I have served in, and what I was trusted with." />
      <ul className="mx-auto grid max-w-6xl gap-x-12 gap-y-16 md:grid-cols-2">
        {guilds.map((g, i) => (
          <li key={g.id} className={`relative grid grid-cols-[6.5rem_1fr] gap-6 ${i % 2 ? 'md:mt-16' : ''}`}>
            <motion.div
              initial={reduce ? false : { scale: 1.8, opacity: 0, rotate: -25 }}
              whileInView={{ scale: 1, opacity: 1, rotate: i % 2 ? 8 : -6 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 }}
              className="h-[6.5rem] w-[6.5rem]"
            >
              <WaxSeal mark={g.mark} hue={hues[i % hues.length]} className="h-full w-full drop-shadow-[0_8px_10px_rgba(60,25,10,.35)]" />
            </motion.div>
            <div className="border-t border-ink/30 pt-4">
              <p className="annot text-bronze">{g.when}</p>
              <h3 className="display mt-1 text-3xl leading-tight">{g.name}</h3>
              <p className="mt-1 font-medium text-ink">{g.role}</p>
              <p className="mt-2 text-ink-soft">{g.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
