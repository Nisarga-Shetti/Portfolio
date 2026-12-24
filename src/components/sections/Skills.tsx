import { useState } from 'react';
import { skillCategories, type Skill } from '@/data/tech';
import { ScrambleText } from '@/components/ScrambleText';
import { useReveal } from '@/lib/hooks';

interface SkillsProps {
  active: boolean;
  reducedMotion: boolean;
}

export function Skills({ active, reducedMotion }: SkillsProps) {
  const { ref, revealed } = useReveal();
  const [picked, setPicked] = useState<Skill | null>(null);

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`reveal-up ${revealed ? 'revealed' : ''} relative z-10 flex min-h-screen items-center px-6 py-20 md:px-16 lg:px-24`}
    >
      <div className="w-full max-w-3xl">
        <div className="mb-6">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">02 / Skills</span>
        </div>

        <h2 className="mb-8 font-heading text-3xl font-bold text-text md:text-4xl">
          <ScrambleText text="Tech Arsenal" active={active} reducedMotion={reducedMotion} as="span" />
        </h2>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {skillCategories.flatMap((c) => c.skills.map((s) => ({ ...s, color: c.color }))).map((skill) => {
            const Icon = skill.icon;
            return (
              <button
                key={skill.name}
                onClick={() => setPicked(skill)}
                onMouseEnter={() => setPicked(skill)}
                className="flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border p-2 text-center backdrop-blur-md transition-transform hover:-translate-y-1"
                style={{ borderColor: `${skill.color}66`, background: `linear-gradient(160deg, ${skill.color}26, rgba(10,15,36,0.75))`, boxShadow: picked?.name === skill.name ? `0 0 18px ${skill.color}88` : 'none' }}
              >
                <Icon className="h-7 w-7" style={{ color: skill.color }} />
                <span className="text-xs font-semibold leading-tight text-text">{skill.name}</span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-5 min-h-[2.5rem] text-sm text-muted">
          {picked ? `${picked.name}: ${picked.description}` : 'Tap a skill to read about it.'}
        </p>
      </div>
    </div>
  );
}