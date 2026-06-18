import { Code2, Palette, Database, Zap } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { DiagonalAccent, HorizontalPulse } from './DecoLines';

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
      className="relative py-16 sm:py-24 md:py-32 bg-white dark:bg-dark-bg overflow-hidden"
    >
      {/* Background decorations - hidden on mobile */}
      <div className="hidden sm:block absolute -top-40 -right-40 w-80 h-80 bg-accent/5 dark:bg-neon/5 rounded-full blur-[100px] pointer-events-none animate-float-slow" />
      <DiagonalAccent className="hidden sm:block top-10 right-10 opacity-40" />
      <HorizontalPulse className="hidden sm:block top-0 left-0 right-0" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        {/* Section header */}
        <div className={`text-center mb-10 sm:mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block w-fit mx-auto px-4 py-1.5 mb-3 sm:mb-4 text-xs font-semibold tracking-widest uppercase rounded-full
            bg-accent-subtle dark:bg-neon-subtle text-accent dark:text-neon border border-accent/20 dark:border-neon/20">
            About Me
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white section-line">
            Who I Am
          </h2>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Text side */}
          <div className={`transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-400 leading-relaxed mb-4 sm:mb-6">
              I am a recent BS Information Systems graduate with hands-on experience in front-end web
              development gained through my internship. During my OJT, I worked on developing and improving
              user interfaces, ensuring responsive designs, and creating user-friendly web experiences.
            </p>
            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-400 leading-relaxed mb-4 sm:mb-6">
              I have a solid foundation in HTML, CSS, JavaScript, PHP, and MySQL, which has helped me
              understand both the front-end and back-end aspects of web development. While my primary
              experience is in front-end development, I am continuously expanding my knowledge by learning
              Tailwind CSS and the MERN Stack (MongoDB, Express.js, React.js, and Node.js).
            </p>
            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-400 leading-relaxed">
              As an aspiring web developer, I am passionate about creating clean, responsive, and functional
              websites. I enjoy learning new technologies, exploring modern development practices, and working
              on personal projects to strengthen my skills. I am eager to grow professionally, contribute to
              meaningful projects, and gain more experience in the web development industry.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            {highlights.map((item, i) => (
              <div
                key={item.title}
                className={`glow-card group p-4 sm:p-7 rounded-xl sm:rounded-2xl border border-slate-100 dark:border-dark-border
                  bg-slate-50/50 dark:bg-dark-card/80 dark:backdrop-blur-sm
                  hover:border-accent/40 dark:hover:border-neon/40
                  hover:shadow-xl hover:shadow-accent/10 dark:hover:shadow-[0_0_40px_rgba(57,255,20,0.1)]
                  transition-all duration-500 hover:-translate-y-2 ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                <div className="mb-3 sm:mb-5 inline-flex p-3 sm:p-4 rounded-lg sm:rounded-xl bg-accent-subtle dark:bg-neon-subtle
                  group-hover:scale-110 group-hover:rotate-3 transition-all duration-300
                  group-hover:shadow-[0_0_20px_rgba(5,150,105,0.2)] dark:group-hover:shadow-[0_0_20px_rgba(57,255,20,0.2)]">
                  <item.icon size={20} className="sm:w-6 sm:h-6 text-accent dark:text-neon" />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white mb-1 sm:mb-2
                  group-hover:text-accent dark:group-hover:text-neon transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-500 leading-relaxed">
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
