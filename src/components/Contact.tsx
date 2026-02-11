import { useState, type FormEvent } from 'react';
import { Send, MapPin, Mail, Phone, User, AtSign, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { CrossLines, DiagonalAccent, HorizontalPulse } from './DecoLines';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'rafaelpabustan704@gmail.com', href: 'mailto:rafaelpabustan704@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+63 908 373 4426', href: 'tel:+639083734426' },
  { icon: MapPin, label: 'Location', value: 'Philippines', href: '#' },
];

export default function Contact() {
  const { ref, isInView } = useInView();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-24 sm:py-32 bg-slate-50/50 dark:bg-dark-bg border-t border-slate-100 dark:border-dark-border overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-20 w-60 h-60 bg-accent/5 dark:bg-neon/5 rounded-full blur-[80px] pointer-events-none animate-float" />
      <div className="absolute -bottom-20 left-1/4 w-40 h-40 bg-accent/3 dark:bg-neon/3 rounded-full blur-[60px] pointer-events-none animate-float-reverse" />
      <DiagonalAccent className="top-10 right-10 opacity-40" />
      <CrossLines className="bottom-10 left-[5%] opacity-40" />
      <HorizontalPulse className="top-0 left-0 right-0" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block w-fit mx-auto px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest uppercase rounded-full
            bg-accent-subtle dark:bg-neon-subtle text-accent dark:text-neon border border-accent/20 dark:border-neon/20">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white section-line">
            Get In Touch
          </h2>
          <p className="mt-4 text-slate-500 dark:text-gray-500 max-w-lg mx-auto">
            Have a project in mind or just want to say hello? Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className={`lg:col-span-2 space-y-6 transition-all duration-700 delay-200 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {contactInfo.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                className={`glow-card group flex items-center gap-4 p-5 rounded-2xl border border-slate-100 dark:border-dark-border
                  bg-white dark:bg-dark-card
                  hover:border-accent/40 dark:hover:border-neon/40
                  hover:shadow-xl hover:shadow-accent/10 dark:hover:shadow-[0_0_30px_rgba(57,255,20,0.08)]
                  transition-all duration-500 hover:-translate-y-1
                  ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                <div className="p-3.5 rounded-xl bg-accent-subtle dark:bg-neon-subtle shrink-0
                  group-hover:scale-110 group-hover:rotate-6 transition-all duration-300
                  group-hover:shadow-[0_0_15px_rgba(5,150,105,0.2)] dark:group-hover:shadow-[0_0_15px_rgba(57,255,20,0.2)]">
                  <item.icon size={20} className="text-accent dark:text-neon" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 dark:text-gray-600 uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-slate-700 dark:text-gray-300
                    group-hover:text-accent dark:group-hover:text-neon transition-colors">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className={`glow-card lg:col-span-3 relative p-8 rounded-2xl border border-slate-100 dark:border-dark-border
              bg-white dark:bg-dark-card overflow-hidden
              transition-all duration-700 delay-300
              ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Success overlay */}
            <div
              className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-3
                bg-white/95 dark:bg-dark-card/95 backdrop-blur-sm rounded-2xl
                transition-all duration-500 ${submitted ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            >
              <div className="relative">
                <CheckCircle2
                  size={56}
                  className="text-accent dark:text-neon animate-[bounce_0.6s_ease-out]"
                />
                <div className="absolute inset-0 rounded-full bg-accent/20 dark:bg-neon/20 animate-ping" />
              </div>
              <p className="text-lg font-bold text-slate-900 dark:text-white">Message Sent!</p>
              <p className="text-sm text-slate-500 dark:text-gray-500">Thanks for reaching out. I'll get back to you soon.</p>
            </div>

            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-1.5">
                    Name
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-600" />
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm
                        bg-slate-50 dark:bg-dark-bg
                        border border-slate-200 dark:border-dark-border
                        text-slate-900 dark:text-white
                        placeholder:text-slate-400 dark:placeholder:text-gray-600
                        focus:outline-none focus:ring-2 focus:ring-accent/30 dark:focus:ring-neon/30
                        focus:border-accent dark:focus:border-neon
                        focus:shadow-[0_0_10px_rgba(5,150,105,0.1)] dark:focus:shadow-[0_0_10px_rgba(57,255,20,0.08)]
                        transition-all"
                      placeholder="Your name"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-1.5">
                    Email
                  </label>
                  <div className="relative">
                    <AtSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-600" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl text-sm
                        bg-slate-50 dark:bg-dark-bg
                        border border-slate-200 dark:border-dark-border
                        text-slate-900 dark:text-white
                        placeholder:text-slate-400 dark:placeholder:text-gray-600
                        focus:outline-none focus:ring-2 focus:ring-accent/30 dark:focus:ring-neon/30
                        focus:border-accent dark:focus:border-neon
                        focus:shadow-[0_0_10px_rgba(5,150,105,0.1)] dark:focus:shadow-[0_0_10px_rgba(57,255,20,0.08)]
                        transition-all"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-1.5">
                  Message
                </label>
                <div className="relative">
                  <MessageSquare size={16} className="absolute left-3.5 top-3.5 text-slate-400 dark:text-gray-600" />
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm resize-none
                      bg-slate-50 dark:bg-dark-bg
                      border border-slate-200 dark:border-dark-border
                      text-slate-900 dark:text-white
                      placeholder:text-slate-400 dark:placeholder:text-gray-600
                      focus:outline-none focus:ring-2 focus:ring-accent/30 dark:focus:ring-neon/30
                      focus:border-accent dark:focus:border-neon
                      focus:shadow-[0_0_10px_rgba(5,150,105,0.1)] dark:focus:shadow-[0_0_10px_rgba(57,255,20,0.08)]
                      transition-all"
                    placeholder="Tell me about your project..."
                  />
                </div>
              </div>
              <button
                type="submit"
                className="glow-btn group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm
                  bg-accent dark:bg-neon text-white dark:text-black
                  hover:shadow-[0_0_30px_rgba(5,150,105,0.4)] dark:hover:shadow-[0_0_35px_rgba(57,255,20,0.4)]
                  transition-all duration-300 hover:-translate-y-0.5 overflow-hidden
                  disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={submitted}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Send Message
                  <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent
                  -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
