import { useState } from 'react';
import { ExternalLink, Github, Shield, Users, Printer, LayoutDashboard, CalendarCheck, FileText, CreditCard, ClipboardList, ShoppingCart, PackageCheck, ChevronLeft, ChevronRight, Hotel, UtensilsCrossed, CalendarDays, Wifi, type LucideIcon } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { DiagonalAccent, HorizontalPulse } from './DecoLines';

interface Project {
  title: string;
  images: string[];
  problem: string;
  solution: string;
  impact: string;
  features: { icon: LucideIcon; text: string }[];
  tags: string[];
  demo?: string;
  code?: string;
}

const projects: Project[] = [
  {
    title: 'NFC-Based Entrance & Visitor Pass System',
    images: ['/projects/nfc-entry.png', '/projects/nfc-dashboard.png'],
    problem: 'Manual visitor registration was slow, error-prone, and created long queues at facility entrances.',
    solution: 'Built a smart entry management system using NFC technology that automatically verifies visitor identity, logs entry data, and prints a visitor pass in real time.',
    impact: 'Eliminated manual check-in bottlenecks, improved facility security with digital audit trails, and reduced average visitor processing time significantly.',
    features: [
      { icon: Shield, text: 'Real-time NFC authentication' },
      { icon: Users, text: 'Automatic visitor logging' },
      { icon: Printer, text: 'Instant pass printing' },
      { icon: LayoutDashboard, text: 'Admin dashboard' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
  {
    title: 'CRM for Dental Clinic',
    images: [],
    problem: 'Dental clinic staff relied on paper records, leading to misplaced patient data, scheduling conflicts, and billing errors.',
    solution: 'Developed a customer relationship management system to centralize patient records, appointments, treatment histories, and billing into one unified platform.',
    impact: 'Streamlined clinic operations, reduced scheduling conflicts, and gave practitioners instant access to complete patient treatment histories.',
    features: [
      { icon: Users, text: 'Patient records management' },
      { icon: CalendarCheck, text: 'Appointment scheduling' },
      { icon: FileText, text: 'Treatment history tracking' },
      { icon: CreditCard, text: 'Billing & invoicing' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
  {
    title: 'POS System for Coffee Shop',
    images: ['/projects/pos-home.png', '/projects/pos-order.png'],
    problem: 'A coffee shop handled daily transactions manually, causing slow service, inventory discrepancies, and inaccurate sales tracking.',
    solution: 'Built a point-of-sale system that handles order processing, payment tracking, sales recording, and basic inventory monitoring from a single interface.',
    impact: 'Accelerated order processing, provided real-time sales visibility to the owner, and minimized stock-out situations through inventory alerts.',
    features: [
      { icon: ShoppingCart, text: 'Order processing' },
      { icon: CreditCard, text: 'Payment tracking' },
      { icon: ClipboardList, text: 'Sales reporting' },
      { icon: PackageCheck, text: 'Inventory monitoring' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
  {
    title: 'Hotel Website',
    images: ['/projects/hotel-website.png'],
    problem: 'A hotel lacked a modern online presence, making it difficult for guests to browse rooms, view amenities, or check availability conveniently.',
    solution: 'Designed and developed a full-featured hotel website with room showcases, dining & cuisine sections, an availability checker, amenities overview, and a contact page — all with a premium, elegant UI.',
    impact: 'Delivered a polished, responsive website that elevates the hotel\'s brand image and provides guests with a seamless browsing and booking experience.',
    features: [
      { icon: Hotel, text: 'Signature rooms showcase' },
      { icon: UtensilsCrossed, text: 'Dining & cuisine section' },
      { icon: CalendarDays, text: 'Availability checker' },
      { icon: Wifi, text: 'Hotel amenities overview' },
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    demo: 'https://hotelv2.vercel.app',
  },
];

function ImageGallery({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) return null;

  const prev = () => setCurrent(i => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setCurrent(i => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="relative w-full rounded-lg sm:rounded-xl overflow-hidden bg-slate-100 dark:bg-dark-bg mb-4 sm:mb-5 group/gallery">
      <div className="max-h-[300px] sm:max-h-[400px] overflow-y-auto scrollbar-thin">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Screenshot ${i + 1}`}
            className={`w-full transition-opacity duration-500 ${
              i === current ? 'block opacity-100' : 'hidden opacity-0'
            }`}
          />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1 sm:p-1.5 rounded-full
              bg-black/50 text-white backdrop-blur-sm
              opacity-0 group-hover/gallery:opacity-100 transition-opacity duration-300
              hover:bg-black/70 z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 sm:p-1.5 rounded-full
              bg-black/50 text-white backdrop-blur-sm
              opacity-0 group-hover/gallery:opacity-100 transition-opacity duration-300
              hover:bg-black/70 z-10"
            aria-label="Next image"
          >
            <ChevronRight size={16} />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-white scale-110'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectCard({ project, index, animate }: { project: Project; index: number; animate: boolean }) {
  return (
    <div
      className={`glow-card group relative rounded-xl sm:rounded-2xl overflow-hidden
        border border-slate-200/60 dark:border-dark-border
        bg-white/70 dark:bg-white/[0.03] backdrop-blur-md
        hover:border-accent/40 dark:hover:border-neon/40
        hover:shadow-2xl hover:shadow-accent/10 dark:hover:shadow-[0_0_50px_rgba(57,255,20,0.08)]
        transition-all duration-500 hover:-translate-y-1
        ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${200 + index * 150}ms` }}
    >
      {/* Top accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-accent dark:via-neon to-transparent" />

      <div className="p-4 sm:p-6 md:p-7 flex flex-col lg:flex-row lg:gap-8">
        {/* Left side: Title + Screenshots + Problem/Solution/Impact */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4
            group-hover:text-accent dark:group-hover:text-neon transition-colors duration-300">
            {project.title}
          </h3>

          {/* Screenshots */}
          <ImageGallery images={project.images} />

          {/* Problem / Solution / Impact */}
          <div className="space-y-2.5 sm:space-y-3 mb-4 lg:mb-0">
            {[
              { label: 'Problem', text: project.problem, colors: 'bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 border-red-200/50 dark:border-red-500/20' },
              { label: 'Solution', text: project.solution, colors: 'bg-accent-subtle dark:bg-neon-subtle text-accent dark:text-neon border-accent/20 dark:border-neon/20' },
              { label: 'Impact', text: project.impact, colors: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200/50 dark:border-blue-500/20' },
            ].map(({ label, text, colors }) => (
              <div key={label} className="flex flex-col sm:flex-row gap-1.5 sm:gap-3">
                <span className={`shrink-0 self-start text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${colors}`}>
                  {label}
                </span>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-500 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal divider (mobile) / Vertical divider (desktop) */}
        <div className="block lg:hidden h-px w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-dark-border to-transparent my-4" />
        <div className="hidden lg:block w-px bg-gradient-to-b from-transparent via-slate-200 dark:via-dark-border to-transparent shrink-0" />

        {/* Right side: Features + Tags + Buttons */}
        <div className="lg:w-[280px] shrink-0 flex flex-col">
          {/* Key features */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5 mb-4 sm:mb-5">
            {project.features.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg
                  bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-dark-border
                  group-hover:border-accent/20 dark:group-hover:border-neon/20 transition-colors"
              >
                <Icon size={13} className="shrink-0 text-accent dark:text-neon" />
                <span className="text-[11px] sm:text-xs font-medium text-slate-600 dark:text-gray-400">{text}</span>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
            {project.tags.map(tag => (
              <span
                key={tag}
                className="px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-mono font-medium rounded-md
                  bg-slate-100 dark:bg-dark-bg text-slate-500 dark:text-gray-500
                  border border-slate-200/50 dark:border-dark-border"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 pt-3 sm:pt-4 mt-auto border-t border-slate-100 dark:border-dark-border">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs font-semibold
                  bg-accent dark:bg-neon text-white dark:text-black
                  hover:shadow-[0_0_15px_rgba(5,150,105,0.3)] dark:hover:shadow-[0_0_15px_rgba(57,255,20,0.3)]
                  transition-all duration-300"
              >
                <ExternalLink size={13} /> View Demo
              </a>
            )}
            {project.code && (
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs font-semibold
                  border border-slate-200 dark:border-dark-border text-slate-600 dark:text-gray-400
                  hover:border-accent dark:hover:border-neon hover:text-accent dark:hover:text-neon
                  transition-all duration-300"
              >
                <Github size={13} /> View Code
              </a>
            )}
            {!project.demo && !project.code && (
              <span className="text-xs text-slate-400 dark:text-gray-600 italic">
                Private / Academic project
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-16 sm:py-24 md:py-32 bg-white dark:bg-dark-bg overflow-hidden"
    >
      {/* Background decorations - hidden on mobile */}
      <div className="hidden sm:block absolute -bottom-40 -right-40 w-80 h-80 bg-accent/5 dark:bg-neon/5 rounded-full blur-[100px] pointer-events-none animate-float" />
      <div className="hidden sm:block absolute top-1/3 -left-20 w-60 h-60 bg-accent/3 dark:bg-neon/3 rounded-full blur-[80px] pointer-events-none animate-float-reverse" />
      <DiagonalAccent className="hidden sm:block bottom-10 left-10 opacity-40" />
      <HorizontalPulse className="hidden sm:block top-0 left-0 right-0" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className={`text-center mb-10 sm:mb-16 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block w-fit mx-auto px-4 py-1.5 mb-3 sm:mb-4 text-xs font-semibold tracking-widest uppercase rounded-full
            bg-accent-subtle dark:bg-neon-subtle text-accent dark:text-neon border border-accent/20 dark:border-neon/20">
            Projects
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white section-line">
            Things I've Built
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-500 dark:text-gray-500 max-w-lg mx-auto">
            Real-world systems I've designed and developed — each solving a specific business problem.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} animate={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
