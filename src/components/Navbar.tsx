import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Home,
  User,
  Code2,
  FolderGit2,
  ShieldCheck,
  Award,
  Mail,
  FileText,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (y / docHeight) * 100)));
      }

      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
        Boolean
      ) as HTMLElement[];

      let current = 'home';
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 140) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const iconMap: Record<string, React.ElementType> = {
    home: Home,
    about: User,
    skills: Code2,
    projects: FolderGit2,
    certifications: ShieldCheck,
    achievements: Award,
    contact: Mail,
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#030406]/92 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.9)] py-3'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      {/* Top hairline scroll progress indicator */}
      <div
        className="absolute top-0 left-0 h-[1.5px] bg-gradient-to-r from-zinc-500 via-white to-zinc-400 transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Monogram (Photo-free) */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none rounded-lg py-1 shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-white/[0.12] to-[#080A0F] text-white flex items-center justify-center font-mono font-bold tracking-wider text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] border border-white/15 group-hover:border-white/35 transition-all">
              {PROFILE_DATA.initials}
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-white text-sm sm:text-base tracking-tight leading-tight group-hover:text-zinc-200 transition-colors">
                {PROFILE_DATA.name}
              </span>
              <span className="text-[11px] text-zinc-400 font-medium tracking-wide hidden sm:block">
                Web Developer | Cybersecurity
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#07090E]/85 border border-white/[0.08] backdrop-blur-md shadow-inner"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-full transition-[color,background-color,border-color,box-shadow] duration-200 ${
                    isActive
                      ? 'bg-white/[0.11] text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-3 right-3 -bottom-px h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Header Socials & Resume CTA */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href={PROFILE_DATA.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
              className="p-2 rounded-xl btn-obsidian-glass text-zinc-300 hover:text-white"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_DATA.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="p-2 rounded-xl btn-obsidian-glass text-zinc-300 hover:text-white"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-obsidian-glass inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl"
            >
              <FileText className="w-3.5 h-3.5 text-zinc-300" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className="btn-platinum hidden xl:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl"
            >
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-xl btn-obsidian-glass text-zinc-200 hover:text-white focus:outline-none cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#050609]/98 border-b border-white/[0.1] px-4 pt-3 pb-6 shadow-2xl backdrop-blur-2xl animate-modal-in">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = iconMap[item.id] || Home;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                    isActive
                      ? 'bg-white/[0.09] text-white border border-white/15'
                      : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 text-zinc-400" />
                  <span>{item.label}</span>
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-white/10 grid grid-cols-2 gap-2">
              <a
                href={PROFILE_DATA.social.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-obsidian-glass flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-xl"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE_DATA.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-obsidian-glass flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-xl"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            <a
              href={PROFILE_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 btn-platinum flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
