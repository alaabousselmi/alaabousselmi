import { motion } from 'motion/react';

type Props = { numeral: string; title: string; lede?: string; dark?: boolean; align?: 'left' | 'center' };

/** Chapter heading. Plates are numbered because the archive is read in order. */
export function PlateHeading({ numeral, title, lede, dark, align = 'left' }: Props) {
  const center = align === 'center';
  return (
    <header className={`mb-12 md:mb-16 ${center ? 'mx-auto text-center' : ''} max-w-4xl`}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ duration: 0.6 }}
        className={`flex items-baseline gap-4 ${center ? 'justify-center' : ''}`}
      >
        <span className={`display italic text-2xl md:text-3xl ${dark ? 'text-gold' : 'text-bronze'}`}>Plate {numeral}</span>
        <span aria-hidden className={`h-px w-16 ${dark ? 'bg-gold/50' : 'bg-bronze/50'}`} />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: 0.05 }}
        className="display mt-3 text-[clamp(3rem,8vw,6.5rem)]"
      >
        {title}
      </motion.h2>
      {lede && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className={`mt-5 max-w-measure text-lg ${center ? 'mx-auto' : ''} ${dark ? 'text-parchment/75' : 'text-ink-soft'}`}
        >
          {lede}
        </motion.p>
      )}
    </header>
  );
}
