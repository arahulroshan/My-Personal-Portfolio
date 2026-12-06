import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

const FOOTER_LINKS = [
  { id: 'home', label: 'HOME' },
  { id: 'work', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050505]/95 px-4 sm:px-6 lg:px-8 py-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-white">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-[#FF003C]">
              {PROFILE.kicker}
            </p>
          </div>

          <nav
            aria-label="Footer Quick Navigation"
            className="flex flex-wrap items-center gap-5"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-xs font-medium tracking-[0.14em] text-[#A1A1AA] hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-white hover:border-[#FF003C] hover:text-[#FF003C] transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-white hover:border-[#FF003C] hover:text-[#FF003C] transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF003C]/50 bg-[#FF003C]/15 px-3.5 py-2.5 text-xs font-semibold tracking-[0.1em] text-white hover:bg-[#FF003C] transition-colors whitespace-nowrap"
            >
              <span>TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#A1A1AA]">
          <p>&copy; {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
          <p>{PROFILE.education.institution} · {PROFILE.education.location}</p>
        </div>
      </div>
    </footer>
  );
}
