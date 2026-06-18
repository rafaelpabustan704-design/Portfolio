import { ArrowDown, Github, Mail, Briefcase } from 'lucide-react';
import TypeWriter from './TypeWriter';
import { DiagonalAccent, CrossLines, CornerBracket, CornerBracketEnd, HorizontalPulse } from './DecoLines';
import { socialLinks } from '../data/socialLinks';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden diagonal-lines
        bg-gradient-to-br from-slate-50 via-white to-emerald-50/30
        dark:from-dark-bg dark:via-dark-bg dark:to-dark-bg"
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-accent/8 dark:bg-neon/10 rounded-full blur-[100px] pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-emerald-300/10 dark:bg-neon/5 rounded-full blur-[100px] pointer-events-none animate-float-reverse" />

      {/* Decorative rings - hidden on mobile */}
      <div className="hidden sm:block absolute top-20 right-20 w-72 h-72 border border-accent/[0.07] dark:border-neon/[0.07] rounded-full animate-spin-slow pointer-events-none" />
      <div className="hidden sm:block absolute bottom-20 left-20 w-48 h-48 border border-accent/[0.07] dark:border-neon/[0.07] rounded-full animate-spin-slow pointer-events-none" style={{ animationDirection: 'reverse' }} />

      {/* Decorative lines - hidden on mobile */}
      <DiagonalAccent className="hidden sm:block top-10 left-10 opacity-60" />
      <DiagonalAccent className="hidden sm:block bottom-10 right-10 rotate-180 opacity-60" />
      <CrossLines className="hidden sm:block top-[20%] right-[8%] opacity-50" />
      <CrossLines className="hidden sm:block bottom-[20%] left-[8%] opacity-50" />
      <CornerBracket className="hidden sm:block top-10 left-10" />
      <CornerBracketEnd className="hidden sm:block bottom-10 right-10" />
      <HorizontalPulse className="hidden sm:block top-[20%] left-0 right-0" />
      <HorizontalPulse className="hidden sm:block bottom-[14%] left-0 right-0" />

      {/* Floating dots - hidden on mobile */}
      <div className="hidden sm:block absolute top-[15%] left-[10%] w-2 h-2 rounded-full bg-accent/30 dark:bg-neon/40 animate-float" />
      <div className="hidden sm:block absolute top-[25%] right-[15%] w-1.5 h-1.5 rounded-full bg-accent/20 dark:bg-neon/30 animate-float-reverse" />
      <div className="hidden sm:block absolute bottom-[30%] left-[20%] w-1 h-1 rounded-full bg-accent/25 dark:bg-neon/35 animate-float-slow" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 text-center py-20 sm:py-0">
        {/* Badge */}
        <div className="animate-fade-in inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 mb-6 sm:mb-8 rounded-full 
          bg-accent-subtle dark:bg-neon-subtle border border-accent/20 dark:border-neon/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent dark:bg-neon opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent dark:bg-neon" />
          </span>
          <span className="text-xs sm:text-sm font-medium text-accent dark:text-neon">
            Available for opportunities
          </span>
        </div>

        {/* Heading */}
        <h1
          className="animate-slide-up text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight 
            text-slate-900 dark:text-white leading-[1.1]"
        >
          Hi, I'm{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light dark:from-neon dark:to-neon-dim">
            Rafael
          </span>
        </h1>

        {/* Typing effect */}
        <div
          className="animate-slide-up mt-3 sm:mt-4 text-lg sm:text-2xl md:text-3xl font-bold text-slate-700 dark:text-gray-300 min-h-[2em] sm:min-h-[1.5em] flex items-center justify-center"
          style={{ animationDelay: '0.1s' }}
        >
          <TypeWriter
            words={['Web Developer', 'Frontend Developer', 'I build clean, responsive, and user-friendly web experiences.', 'Problem Solver']}
            typeSpeed={80}
            deleteSpeed={50}
            pauseDuration={2000}
          />
        </div>

        {/* Value statement */}
        <p
          className="animate-slide-up mt-4 text-sm sm:text-base md:text-lg font-medium text-accent/80 dark:text-neon/70 max-w-xl mx-auto italic px-2"
          style={{ animationDelay: '0.15s' }}
        >
          "Frontend Developer focused on building clean, responsive, and user-friendly web experiences."
        </p>

        <p
          className="animate-slide-up mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-slate-500 dark:text-gray-500 max-w-2xl mx-auto leading-relaxed px-2"
          style={{ animationDelay: '0.25s' }}
        >
          Crafting clean, modern, and user-friendly digital experiences with
          HTML, CSS, JavaScript, PHP, MySQL, and exploring the MERN stack.
        </p>

        {/* CTA buttons */}
        <div
          className="animate-slide-up mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          style={{ animationDelay: '0.35s' }}
        >
          <a
            href="#projects"
            className="glow-btn group relative inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-sm
              bg-accent dark:bg-neon text-white dark:text-black 
              hover:shadow-[0_0_25px_rgba(5,150,105,0.4)] dark:hover:shadow-[0_0_35px_rgba(57,255,20,0.4)]
              transition-all duration-300 hover:-translate-y-1 overflow-hidden w-full sm:w-auto justify-center"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent 
              -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-sm
              border-2 border-slate-200 dark:border-dark-border text-slate-700 dark:text-gray-300
              hover:border-accent dark:hover:border-neon hover:text-accent dark:hover:text-neon
              hover:shadow-[0_0_20px_rgba(5,150,105,0.15)] dark:hover:shadow-[0_0_25px_rgba(57,255,20,0.15)]
              transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto justify-center"
          >
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div
          className="animate-slide-up mt-8 sm:mt-12 flex items-center justify-center gap-3 sm:gap-4"
          style={{ animationDelay: '0.5s' }}
        >
          {[
            { icon: Github, href: socialLinks.github, label: 'GitHub' },
            { icon: Briefcase, href: socialLinks.jobstreet, label: 'JobStreet' },
            { icon: Mail, href: socialLinks.email, label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2.5 sm:p-3 rounded-xl border border-slate-200 dark:border-dark-border
                text-slate-500 dark:text-gray-500 
                hover:text-accent dark:hover:text-neon 
                hover:border-accent dark:hover:border-neon
                hover:bg-accent-subtle dark:hover:bg-neon-subtle
                hover:shadow-[0_0_15px_rgba(5,150,105,0.15)] dark:hover:shadow-[0_0_15px_rgba(57,255,20,0.15)]
                transition-all duration-300 hover:-translate-y-1"
              aria-label={label}
            >
              <Icon size={18} className="sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator - hidden on very small screens */}
      <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-xs font-medium text-slate-400 dark:text-gray-600 tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-slate-300 dark:border-gray-700 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-accent dark:bg-neon animate-bounce" />
        </div>
      </div>
    </section>
  );
}
