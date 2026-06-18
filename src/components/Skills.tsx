import { useInView } from '../hooks/useInView';
import { CrossLines, HorizontalPulse } from './DecoLines';

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'PHP',
  'MySQL',
  'REST API',
  'Tailwind CSS',
  'phpMyAdmin',
  'Express.js',
  'React.js',
  'Node.js',
  'n8n',
  'Cursor',
  'ChatGPT',
];

function SkillTag({ name, index, animate }: { name: string; index: number; animate: boolean }) {
  return (
    <div
      className={`glow-card group flex items-center justify-center px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl
        border border-slate-200/60 dark:border-dark-border
        bg-white/70 dark:bg-white/[0.04]
        hover:border-accent/40 dark:hover:border-neon/40
        hover:shadow-lg hover:shadow-accent/5 dark:hover:shadow-[0_0_20px_rgba(57,255,20,0.07)]
        transition-all duration-500 hover:-translate-y-1
        ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${150 + index * 70}ms` }}
    >
      <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-gray-200">
        {name}
      </span>
    </div>
  );
}

export default function Skills() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-16 sm:py-24 md:py-32 bg-slate-50/50 dark:bg-dark-bg border-y border-slate-100 dark:border-dark-border overflow-hidden"
    >
      {/* Background decorations - hidden on mobile */}
      <div className="hidden sm:block absolute top-1/2 -translate-y-1/2 -left-20 w-60 h-60 bg-accent/5 dark:bg-neon/5 rounded-full blur-[80px] pointer-events-none animate-float-reverse" />
      <CrossLines className="hidden sm:block top-10 left-[5%] opacity-40" />
      <CrossLines className="hidden sm:block bottom-10 right-[5%] opacity-40" />
      <HorizontalPulse className="hidden sm:block bottom-0 left-0 right-0" />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-6">
        {/* Header */}
        <div className={`text-center mb-10 sm:mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block w-fit mx-auto px-4 py-1.5 mb-3 sm:mb-4 text-xs font-semibold tracking-widest uppercase rounded-full
            bg-accent-subtle dark:bg-neon-subtle text-accent dark:text-neon border border-accent/20 dark:border-neon/20">
            Skills
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white section-line">
            My Tech Stack
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 dark:text-gray-500 max-w-lg mx-auto">
            Technologies and tools I work with.
          </p>
        </div>

        {/* Skill grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {skills.map((name, i) => (
            <SkillTag key={name} name={name} index={i} animate={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
