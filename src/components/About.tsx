import { Code2, Palette, Database, Zap } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { DiagonalAccent, HorizontalPulse, CircuitDot } from './DecoLines';

const highlights = [
  {
    icon: Code2,
    title: 'Frontend Dev',
    desc: 'Building responsive, pixel-perfect layouts with HTML, CSS, and JavaScript that deliver great UX.',
  },
  {
    icon: Database,
    title: 'Backend Dev',
    desc: 'Designing secure server-side logic with PHP and MySQL, including authentication and database architecture.',
  },
  {
    icon: Palette,
    title: 'Clean Design',
    desc: 'Crafting modern, intuitive interfaces with consistent design systems and attention to every detail.',
  },
  {
    icon: Zap,
    title: 'Fast Learner',
    desc: 'Rapidly adopting new tools and frameworks — currently diving into the MERN stack and workflow automation.',
  },
];

export default function About() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 sm:py-32 bg-white dark:bg-dark-bg overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/5 dark:bg-neon/5 rounded-full blur-[100px] pointer-events-none animate-float-slow" />
      <DiagonalAccent className="top-10 right-10 opacity-40" />
      <HorizontalPulse className="top-0 left-0 right-0" />
      <CircuitDot className="top-[15%] right-[10%]" />
      <CircuitDot className="bottom-[20%] left-[8%]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block w-fit mx-auto px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest uppercase rounded-full
            bg-accent-subtle dark:bg-neon-subtle text-accent dark:text-neon border border-accent/20 dark:border-neon/20">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white section-line">
            Who I Am
          </h2>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Text side */}
          <div className={`transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-lg text-slate-600 dark:text-gray-400 leading-relaxed mb-6">
              I'm a web developer with a strong foundation in both front-end and back-end development.
              I focus on writing clean, maintainable code and building websites that not only look great
              but also perform efficiently.
            </p>
            <p className="text-lg text-slate-600 dark:text-gray-400 leading-relaxed mb-6">
              I have solid experience working with HTML, CSS, JavaScript, PHP, and MySQL, which have
              helped me build dynamic and responsive web applications. I'm currently expanding my skill
              set by learning Tailwind CSS and the MERN stack (MongoDB, Express.js, React.js, and Node.js).
              I'm also exploring n8n as a beginner to develop my skills in workflow automation and system
              integrations.
            </p>
            <p className="text-lg text-slate-600 dark:text-gray-400 leading-relaxed">
              When I'm not coding, I'm exploring new tools, keeping up with the latest web technologies,
              and working on personal projects to continuously improve my skills.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.map((item, i) => (
              <div
                key={item.title}
                className={`glow-card group p-7 rounded-2xl border border-slate-100 dark:border-dark-border
                  bg-slate-50/50 dark:bg-dark-card/80 dark:backdrop-blur-sm
                  hover:border-accent/40 dark:hover:border-neon/40
                  hover:shadow-xl hover:shadow-accent/10 dark:hover:shadow-[0_0_40px_rgba(57,255,20,0.1)]
                  transition-all duration-500 hover:-translate-y-2 ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                <div className="mb-5 inline-flex p-4 rounded-xl bg-accent-subtle dark:bg-neon-subtle
                  group-hover:scale-110 group-hover:rotate-3 transition-all duration-300
                  group-hover:shadow-[0_0_20px_rgba(5,150,105,0.2)] dark:group-hover:shadow-[0_0_20px_rgba(57,255,20,0.2)]">
                  <item.icon size={24} className="text-accent dark:text-neon" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2
                  group-hover:text-accent dark:group-hover:text-neon transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-gray-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
