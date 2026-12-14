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
    </>
  );
}
