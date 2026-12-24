import { skillCategories } from '@/data/tech';
import { GlassPanel } from '@/components/GlassPanel';
import { ScrambleText } from '@/components/ScrambleText';
import { useReveal } from '@/lib/hooks';

interface SkillsProps {
  active: boolean;
  reducedMotion: boolean;
}

export function Skills({ active, reducedMotion }: SkillsProps) {
  const { ref, revealed } = useReveal();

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

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {skillCategories.flatMap((c) => c.skills).map((skill) => {
            const Icon = skill.icon;
            return (
              <GlassPanel key={skill.name} className="flex flex-col items-center gap-3 p-5 text-center transition-transform hover:-translate-y-1">
                <Icon className="h-8 w-8 text-cyan" />
                <h3 className="font-heading text-sm font-bold text-text">{skill.name}</h3>
                <p className="text-xs leading-relaxed text-muted">{skill.description}</p>
              </GlassPanel>
            );
          })}
        </div>
      </div>
    </div>
  );
}