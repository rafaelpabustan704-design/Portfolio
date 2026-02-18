import { MapPin, Mail, Phone } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { CrossLines, DiagonalAccent, HorizontalPulse } from './DecoLines';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'rafaelpabustan704@gmail.com', href: 'mailto:rafaelpabustan704@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+63 908 373 4426', href: 'tel:+639083734426' },
  { icon: MapPin, label: 'Location', value: 'Philippines', href: '#' },
];

export default function Contact() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-16 sm:py-24 md:py-32 bg-slate-50/50 dark:bg-dark-bg border-t border-slate-100 dark:border-dark-border overflow-hidden"
    >
      {/* Background decorations - hidden on mobile */}
      <div className="hidden sm:block absolute top-1/2 -translate-y-1/2 -right-20 w-60 h-60 bg-accent/5 dark:bg-neon/5 rounded-full blur-[80px] pointer-events-none animate-float" />
      <div className="hidden sm:block absolute -bottom-20 left-1/4 w-40 h-40 bg-accent/3 dark:bg-neon/3 rounded-full blur-[60px] pointer-events-none animate-float-reverse" />
      <DiagonalAccent className="hidden sm:block top-10 right-10 opacity-40" />
      <CrossLines className="hidden sm:block bottom-10 left-[5%] opacity-40" />
      <HorizontalPulse className="hidden sm:block top-0 left-0 right-0" />

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
        {/* Header */}
        <div className={`text-center mb-10 sm:mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block w-fit mx-auto px-4 py-1.5 mb-3 sm:mb-4 text-xs font-semibold tracking-widest uppercase rounded-full
            bg-accent-subtle dark:bg-neon-subtle text-accent dark:text-neon border border-accent/20 dark:border-neon/20">
            Contact
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white section-line">
            Get In Touch
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 dark:text-gray-500 max-w-lg mx-auto">
            Have a project in mind or just want to say hello? Feel free to reach out!
          </p>
        </div>

        {/* Contact info */}
        <div className={`space-y-3 sm:space-y-4 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {contactInfo.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              className={`glow-card group flex items-center gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 dark:border-dark-border
                bg-white dark:bg-dark-card
                hover:border-accent/40 dark:hover:border-neon/40
                hover:shadow-xl hover:shadow-accent/10 dark:hover:shadow-[0_0_30px_rgba(57,255,20,0.08)]
                transition-all duration-500 hover:-translate-y-1
                ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <div className="p-2.5 sm:p-3.5 rounded-lg sm:rounded-xl bg-accent-subtle dark:bg-neon-subtle shrink-0
                group-hover:scale-110 group-hover:rotate-6 transition-all duration-300
                group-hover:shadow-[0_0_15px_rgba(5,150,105,0.2)] dark:group-hover:shadow-[0_0_15px_rgba(57,255,20,0.2)]">
                <item.icon size={18} className="sm:w-5 sm:h-5 text-accent dark:text-neon" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-medium text-slate-400 dark:text-gray-600 uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-gray-300 truncate
                  group-hover:text-accent dark:group-hover:text-neon transition-colors">
                  {item.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
