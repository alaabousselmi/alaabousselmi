import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { constellations, projects } from '../content/portfolio';
import { Plate } from '../components/Plate';
import { PlateHeading } from '../components/PlateHeading';

const W = 1000, H = 640;

type Star = { id: string; name: string; used: string[]; x: number; y: number; c: number };

export function openDossier(id: string) {
  document.getElementById('expeditions')?.scrollIntoView({ behavior: 'smooth' });
  window.dispatchEvent(new CustomEvent('open-dossier', { detail: id }));
}

export function SkillTree() {
  const reduce = useReducedMotion();
  const [skill, setSkill] = useState<string | null>(null);
  const [project, setProject] = useState<string | null>(null);

  // Hand-placed star positions: each constellation keeps its own region of the sky.
  const layout: Record<string, [number, number]> = {
    agentic: [150, 250], multiagent: [255, 175], llm: [345, 245], rag: [300, 345], graphml: [190, 400], cv: [110, 330],
    python: [470, 140], fastapi: [585, 120], backend: [640, 220], arch: [520, 250],
    pytorch: [720, 370], langgraph: [830, 330], memgraph: [880, 450], ue5: [760, 480],
  };
  const labelAt: [number, number][] = [[230, 470], [560, 72], [810, 570]];
  const stars: Star[] = useMemo(
    () => constellations.flatMap((c, ci) => c.skills.map((s) => ({ ...s, x: layout[s.id][0], y: layout[s.id][1], c: ci }))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const selected = stars.find((s) => s.id === skill);
  const lit = (s: Star) => (project ? s.used.includes(project) : skill ? s.id === skill : true);
  const usedBy = selected ? projects.filter((p) => selected.used.includes(p.id)) : [];

  return (
    <section id="skills" className="night on-dark relative isolate overflow-hidden px-5 py-24 md:px-12 md:py-36 lg:px-20" aria-label="The Skill Tree">
      <PlateHeading numeral="VII" title="The Skill Tree" dark lede="Three constellations of confirmed skills. No percentages: select a star to see where it was used, or pick an expedition to light up the skills it needed." />

      <div className="mx-auto grid max-w-7xl gap-10 xl:grid-cols-[1fr_20rem]">
        <div className="relative aspect-[1000/640] overflow-hidden rounded-[1.5rem] border border-gold/25">
          <Plate id="planisphere" alt="" treatment="negative" sizes="70vw" className="absolute inset-0 opacity-30" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(farthest-side,transparent_55%,#16241d)]" />
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full">
            {/* graticule */}
            {[120, 220, 320].map((r) => <ellipse key={r} cx={W / 2} cy={H / 2} rx={r * 1.45} ry={r} fill="none" stroke="#be9e5c" strokeOpacity=".12" />)}
            {constellations.map((c, ci) => {
              const ss = stars.filter((s) => s.c === ci);
              return (
                <g key={c.id}>
                  {[...ss.slice(1), ...(ss.length > 4 ? [ss[0]] : [])].map((s, i) => (
                    <motion.line
                      key={s.id}
                      x1={ss[i].x} y1={ss[i].y} x2={s.x} y2={s.y}
                      stroke="#be9e5c"
                      strokeWidth="1.1"
                      animate={{ strokeOpacity: lit(s) && lit(ss[i]) ? 0.7 : 0.15 }}
                      initial={reduce ? false : { pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.2 + i * 0.12 }}
                    />
                  ))}
                  <text x={labelAt[ci][0]} y={labelAt[ci][1]} textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="30" fill="#be9e5c" fillOpacity=".85">{c.name}</text>
                </g>
              );
            })}
            {stars.map((s) => {
              const on = lit(s);
              const sel = s.id === skill;
              return (
                <g key={s.id} transform={`translate(${s.x} ${s.y})`}>
                  <motion.path
                    d="M0,-13 L3,-3 L13,0 L3,3 L0,13 L-3,3 L-13,0 L-3,-3 Z"
                    fill={sel ? '#f2e2b8' : '#be9e5c'}
                    animate={{ opacity: on ? 1 : 0.25, scale: sel ? 1.5 : on && (skill || project) ? 1.2 : 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <text y="32" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="17" fill="#e8dec6" fillOpacity={on ? 0.95 : 0.35} className="hidden md:block">{s.name}</text>
                </g>
              );
            })}
          </svg>
          {/* Accessible hit targets over each star */}
          {stars.map((s) => (
            <button
              key={s.id}
              onClick={() => { setProject(null); setSkill(skill === s.id ? null : s.id); }}
              aria-pressed={skill === s.id}
              aria-label={s.name}
              className="absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%` }}
            />
          ))}
        </div>

        <aside className="flex flex-col gap-8">
          <div className="min-h-[9rem] border-t border-gold/30 pt-5">
            {selected ? (
              <>
                <p className="annot text-gold/80">{constellations[selected.c].name}</p>
                <h3 className="display mt-1 text-4xl text-parchment">{selected.name}</h3>
                <p className="mt-3 text-parchment/70">Used in:</p>
                <ul className="mt-2 space-y-1">
                  {usedBy.map((p) => (
                    <li key={p.id}>
                      <button onClick={() => openDossier(p.id)} className="ink-link text-left text-parchment hover:text-gold">{p.name}</button>
                    </li>
                  ))}
                </ul>
              </>
            ) : project ? (
              <>
                <p className="annot text-gold/80">Skills used on</p>
                <h3 className="display mt-1 text-4xl text-parchment">{projects.find((p) => p.id === project)!.name}</h3>
                <p className="mt-3 text-parchment/70">{stars.filter((s) => s.used.includes(project)).map((s) => s.name).join(', ')}</p>
              </>
            ) : (
              <p className="display text-2xl italic text-parchment/70">Select a star, or an expedition below.</p>
            )}
          </div>
          <div>
            <p className="annot text-parchment/55">Light up by expedition</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {projects.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => { setSkill(null); setProject(project === p.id ? null : p.id); }}
                    aria-pressed={project === p.id}
                    className={`border px-3 py-1.5 text-sm transition-colors ${project === p.id ? 'border-gold bg-gold text-forest' : 'border-gold/40 text-parchment/85 hover:border-gold'}`}
                  >
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <dl className="space-y-4 md:hidden">
            {constellations.map((c) => (
              <div key={c.id}>
                <dt className="display text-xl italic text-gold">{c.name}</dt>
                <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-parchment/85">
                  {c.skills.map((s) => (
                    <button key={s.id} onClick={() => { setProject(null); setSkill(s.id); }} className={`underline decoration-gold/40 underline-offset-4 ${skill === s.id ? 'text-gold' : ''}`}>{s.name}</button>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
