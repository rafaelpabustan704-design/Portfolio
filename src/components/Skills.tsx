import { useInView } from '../hooks/useInView';
import { CrossLines, HorizontalPulse, CircuitDot } from './DecoLines';

type Level = 'Advanced' | 'Intermediate' | 'Learning';

interface Skill {
  name: string;
  level: Level;
}

const levelStyles: Record<Level, { dot: string; text: string; bg: string }> = {
  Advanced: {
    dot: 'bg-emerald-500 dark:bg-neon',
    text: 'text-emerald-600 dark:text-neon',
    bg: 'bg-emerald-50 dark:bg-neon-subtle border-emerald-200/50 dark:border-neon/20',
  },
  Intermediate: {
    dot: 'bg-amber-500 dark:bg-amber-400',
    text: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-50 dark:bg-amber-400/10 border-amber-200/50 dark:border-amber-400/20',
  },
  Learning: {
    dot: 'bg-blue-500 dark:bg-blue-400',
    text: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-400/10 border-blue-200/50 dark:border-blue-400/20',
  },
};

const skills: Skill[] = [
  { name: 'HTML', level: 'Advanced' },
  { name: 'CSS', level: 'Advanced' },
  { name: 'JavaScript', level: 'Intermediate' },
  { name: 'PHP', level: 'Intermediate' },
  { name: 'MySQL', level: 'Intermediate' },
  { name: 'REST API', level: 'Intermediate' },
  { name: 'Tailwind CSS', level: 'Learning' },
  { name: 'MongoDB', level: 'Learning' },
  { name: 'Express.js', level: 'Learning' },
  { name: 'React.js', level: 'Learning' },
  { name: 'Node.js', level: 'Learning' },
  { name: 'n8n', level: 'Learning' },
];

function SkillTag({ skill, index, animate }: { skill: Skill; index: number; animate: boolean }) {
  const style = levelStyles[skill.level];
  return (
    <div
      className={`glow-card group flex items-center justify-between gap-3 px-4 py-3 rounded-xl
        border ${style.bg}
        hover:shadow-lg hover:shadow-accent/5 dark:hover:shadow-[0_0_20px_rgba(57,255,20,0.07)]
        transition-all duration-500 hover:-translate-y-1
        ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${150 + index * 70}ms` }}
    >
      <span className="text-sm font-semibold text-slate-800 dark:text-gray-200">
        {skill.name}
      </span>
      <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${style.text}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
        {skill.level}
      </span>
    </div>
  );
}

export default function Skills() {
  const { ref, isInView } = useInView();

  const advanced = skills.filter(s => s.level === 'Advanced');
  const intermediate = skills.filter(s => s.level === 'Intermediate');
  const learning = skills.filter(s => s.level === 'Learning');

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-24 sm:py-32 bg-slate-50/50 dark:bg-dark-bg border-y border-slate-100 dark:border-dark-border overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 -translate-y-1/2 -left-20 w-60 h-60 bg-accent/5 dark:bg-neon/5 rounded-full blur-[80px] pointer-events-none animate-float-reverse" />
      <CrossLines className="top-10 left-[5%] opacity-40" />
      <CrossLines className="bottom-10 right-[5%] opacity-40" />
      <HorizontalPulse className="bottom-0 left-0 right-0" />
      <CircuitDot className="top-[30%] right-[6%]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block w-fit mx-auto px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest uppercase rounded-full
            bg-accent-subtle dark:bg-neon-subtle text-accent dark:text-neon border border-accent/20 dark:border-neon/20">
            Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white section-line">
            My Tech Stack
          </h2>
          <p className="mt-4 text-slate-500 dark:text-gray-500 max-w-lg mx-auto">
            Technologies I work with and my current proficiency level in each.
          </p>
        </div>

        {/* Legend */}
        <div className={`flex flex-wrap items-center justify-center gap-6 mb-10 transition-all duration-700 delay-100 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {(['Advanced', 'Intermediate', 'Learning'] as Level[]).map(level => {
            const style = levelStyles[level];
            return (
              <span key={level} className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-gray-500">
                <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                {level}
              </span>
            );
          })}
        </div>

        {/* Skill grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[...advanced, ...intermediate, ...learning].map((skill, i) => (
            <SkillTag key={skill.name} skill={skill} index={i} animate={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
