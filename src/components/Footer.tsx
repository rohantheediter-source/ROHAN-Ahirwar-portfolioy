import React from 'react';
import { ArrowUp, Mail, FileText, MapPin } from 'lucide-react';
import { NAV_ITEMS, PROFILE_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#020305] text-zinc-400 border-t border-white/[0.08] py-14 relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.08]">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl btn-obsidian-glass text-white flex items-center justify-center font-mono font-bold text-sm tracking-wider">
                {PROFILE_DATA.initials}
              </div>
              <div>
                <div className="font-bold text-white text-base tracking-tight">
                  {PROFILE_DATA.name}
                </div>
                <div className="text-xs text-zinc-400 font-medium">
                  {PROFILE_DATA.headline}
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              {PROFILE_DATA.education.degree} • {PROFILE_DATA.education.institution} ({PROFILE_DATA.education.period})
            </p>

            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
              <span>{PROFILE_DATA.contact.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-300">
              Navigation
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-block text-zinc-400 hover:text-white hover:translate-x-0.5 transition-[color,transform] duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links & Resume */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-300">
              Connect & Documents
            </div>
            <p className="text-xs text-zinc-400">
              View my verified GitHub repositories, LinkedIn profile, or original resume document.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={PROFILE_DATA.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-obsidian-glass inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                <GitHubIcon className="w-3.5 h-3.5 text-zinc-300" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE_DATA.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-obsidian-glass inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                <LinkedInIcon className="w-3.5 h-3.5 text-zinc-300" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE_DATA.contact.email}`}
                className="btn-obsidian-glass inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                <Mail className="w-3.5 h-3.5 text-zinc-300" />
                <span>Email</span>
              </a>

              <a
                href={PROFILE_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-obsidian-glass inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                <FileText className="w-3.5 h-3.5 text-zinc-300" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            © {new Date().getFullYear()} {PROFILE_DATA.name}. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg btn-obsidian-glass text-zinc-300 hover:text-white cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
