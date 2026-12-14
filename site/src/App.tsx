import { useEffect } from 'react';
import Lenis from 'lenis';
import { Opening } from './sections/Opening';
import { Explorer } from './sections/Explorer';
import { Atlas } from './sections/Atlas';
import { Expeditions } from './sections/Expeditions';
import { TrophyRoom } from './sections/TrophyRoom';
import { Guild } from './sections/Guild';
import { SkillTree } from './sections/SkillTree';
import { Contact } from './sections/Contact';
import { PlateIndex } from './components/PlateIndex';
import { plateCredits } from './lib/plates';
import { identity } from './content/portfolio';
import { scroll } from './lib/scroll';

export default function App() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    scroll.lenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); scroll.lenis = null; };
  }, []);

  return (
    <>
      <a href="#explorer" className="skip-link">Skip to content</a>
      <PlateIndex />
      <main>
        <Opening />
        <Explorer />
        <Atlas />
        <Expeditions />
        <TrophyRoom />
        <Guild />
        <SkillTree />
        <Contact />
      </main>
      <footer className="night on-dark px-5 py-14 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="display text-3xl">{identity.name}</p>
            <p className="annot mt-2 text-parchment/55">{identity.coords} · {identity.base}</p>
          </div>
          <div>
            <p className="annot text-gold/80">Plates in this archive</p>
            <ul className="mt-3 grid gap-x-8 gap-y-1.5 text-sm text-parchment/65 sm:grid-cols-2">
              {plateCredits.map((p) => (
                <li key={p.id}>
                  <a className="ink-link" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file.replace(/ /g, '_'))}`} target="_blank" rel="noreferrer">
                    {p.title}
                  </a>
                  <span className="text-parchment/45">, {p.creator}. {p.license}, via Wikimedia Commons.</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-parchment/45">Compass rose, emblems, medals and seals are original drawings made for this site.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
