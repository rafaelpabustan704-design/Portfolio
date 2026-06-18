import { Github, Mail, Briefcase } from 'lucide-react';
import { socialLinks } from '../data/socialLinks';

const socials = [
  { icon: Github, href: socialLinks.github, label: 'GitHub' },
  { icon: Briefcase, href: socialLinks.jobstreet, label: 'JobStreet' },
  { icon: Mail, href: socialLinks.email, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="py-8 sm:py-10 bg-white dark:bg-dark-card border-t border-slate-100 dark:border-dark-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-6">
          {/* Logo */}
          <a href="#home" className="text-lg font-bold text-slate-900 dark:text-white">
            <span className="text-accent dark:text-neon">&lt;</span>
            Rafael
            <span className="text-accent dark:text-neon">/&gt;</span>
          </a>

          {/* Social links */}
          <div className="flex items-center gap-2 sm:gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-2.5 rounded-lg text-slate-400 dark:text-gray-600
                  hover:text-accent dark:hover:text-neon
                  hover:bg-accent-subtle dark:hover:bg-neon-subtle
                  transition-all duration-300"
                aria-label={label}
              >
                <Icon size={16} className="sm:w-[18px] sm:h-[18px]" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-100 dark:border-dark-border text-center">
          <p className="text-xs sm:text-sm text-slate-400 dark:text-gray-600">
            &copy; {new Date().getFullYear()} Rafael Pabustan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
