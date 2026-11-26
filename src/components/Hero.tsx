import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Award,
  MapPin,
  ChevronDown,
  Terminal,
  ExternalLink,
  Code2,
} from 'lucide-react';
import { PROFILE_DATA, CERTIFICATIONS, ACHIEVEMENT } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[94vh] flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Subtle monochrome ambient spotlights */}
      <div
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-white/[0.03] rounded-full blur-[110px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/5 w-[480px] h-[480px] bg-white/[0.025] rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Developer & Cybersecurity Positioning */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            {/* Shimmer Badge */}
            <div className="hero-enter hero-delay-badge shimmer-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#090B10] border border-white/15 text-zinc-200 text-xs font-mono tracking-wide shadow-[0_0_20px_rgba(255,255,255,0.04)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
              <span>
                BCA ({PROFILE_DATA.education.period}) • {PROFILE_DATA.contact.location}
              </span>
            </div>

            {/* Name & Role Heading */}
            <div className="space-y-2.5">
              <h1 className="hero-name-enter text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                {PROFILE_DATA.name}
              </h1>
              <p className="hero-subtitle-enter text-xl sm:text-2xl font-bold text-zinc-200 tracking-tight">
                {PROFILE_DATA.heroHeadline}
              </p>
            </div>

            {/* Factual Intro Statement */}
            <p className="hero-enter hero-delay-3 text-base sm:text-lg text-zinc-300 font-normal leading-relaxed max-w-2xl border-l-2 border-white/30 pl-4 py-0.5">
              {PROFILE_DATA.summary}
            </p>

            {/* Quick Factual Credential Pills */}
            <div className="hero-enter hero-delay-3 flex flex-wrap items-center gap-2.5 pt-1 text-xs text-zinc-300 font-medium">
              <span className="obsidian-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors duration-200 hover:border-white/25">
                <GraduationCap className="w-3.5 h-3.5 text-zinc-300" />
                <span>Vikramaditya College, Bhopal</span>
              </span>
              <span className="obsidian-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors duration-200 hover:border-white/25">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-300" />
                <span>{CERTIFICATIONS.length} Verified Certifications</span>
              </span>
              <span className="obsidian-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors duration-200 hover:border-white/25">
                <Award className="w-3.5 h-3.5 text-zinc-300" />
                <span>Top 10 — Code Crate Tech Quiz 2026</span>
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="hero-cta-enter flex flex-wrap items-center gap-3.5 pt-2 w-full sm:w-auto">
              <a
                href="#projects"
                className="btn-platinum inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm rounded-xl group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </a>

              <a
                href="#certifications"
                className="btn-obsidian-glass inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-xl"
              >
                <ShieldCheck className="w-4 h-4 text-zinc-300" />
                <span>View Certifications</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE_DATA.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian-glass inline-flex items-center gap-1.5 px-4 py-3.5 text-xs font-semibold rounded-xl text-zinc-200 group"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={PROFILE_DATA.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian-glass inline-flex items-center gap-1.5 px-4 py-3.5 text-xs font-semibold rounded-xl text-zinc-200 group"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Photo-Free Smoked-Glass Profile Dossier Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="hero-enter hero-delay-card relative w-full max-w-md">
              {/* Subtle ambient rim glow */}
              <div
                className="absolute -inset-1 bg-gradient-to-b from-white/10 via-white/[0.03] to-transparent rounded-3xl blur-xl opacity-70 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative obsidian-card rounded-2xl overflow-hidden">
                {/* Terminal / Dossier Top Bar */}
                <div className="px-5 py-3.5 border-b border-white/[0.08] bg-white/[0.02] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
                    <Terminal className="w-3.5 h-3.5 text-zinc-300" />
                    <span>PROFILE // DOSSIER</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-zinc-300">
                    PHOTO-FREE
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  {/* Geometric Monogram Header (Strictly No Photograph) */}
                  <div className="flex flex-col items-center text-center pb-6 border-b border-white/[0.08]">
                    <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-b from-white/[0.1] via-[#0A0C12] to-[#040508] border border-white/20 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_12px_30px_rgba(0,0,0,0.85)]">
                      <span className="font-mono text-3xl font-extrabold tracking-widest text-white">
                        {PROFILE_DATA.initials}
                      </span>
                      <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-lg bg-[#0D1017] border border-white/20 flex items-center justify-center shadow-lg">
                        <ShieldCheck className="w-3.5 h-3.5 text-zinc-200" />
                      </div>
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-white tracking-tight">
                      {PROFILE_DATA.name}
                    </h2>
                    <p className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mt-1">
                      {PROFILE_DATA.headline}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400 mt-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{PROFILE_DATA.contact.location}</span>
                    </p>
                  </div>

                  {/* Verified Factual Highlight Pills */}
                  <div className="pt-5 space-y-2.5">
                    <div className="obsidian-pill flex items-center justify-between p-3 rounded-xl gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-lg bg-white/[0.07] text-zinc-200 border border-white/15 shrink-0">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] text-zinc-400 font-medium">Education</div>
                          <div className="text-xs sm:text-sm font-bold text-white truncate">
                            BCA — Vikramaditya College
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-200 bg-white/[0.07] px-2.5 py-0.5 rounded-full border border-white/15 shrink-0">
                        2026–2029
                      </span>
                    </div>

                    <div className="obsidian-pill flex items-center justify-between p-3 rounded-xl gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-lg bg-white/[0.07] text-zinc-200 border border-white/15 shrink-0">
                          <Code2 className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] text-zinc-400 font-medium">Focus Areas</div>
                          <div className="text-xs sm:text-sm font-bold text-white truncate">
                            Web Dev & Security Learning
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-200 bg-white/[0.07] px-2.5 py-0.5 rounded-full border border-white/15 shrink-0">
                        8 Certs
                      </span>
                    </div>

                    <div className="obsidian-pill flex items-center justify-between p-3 rounded-xl gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-lg bg-white/[0.07] text-zinc-200 border border-white/15 shrink-0">
                          <Award className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] text-zinc-400 font-medium">Achievement</div>
                          <div className="text-xs sm:text-sm font-bold text-white truncate">
                            Code Crate Tech Quiz 2026
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-200 bg-white/[0.07] px-2.5 py-0.5 rounded-full border border-white/15 shrink-0">
                        {ACHIEVEMENT.rankBadge.split(' ')[0]} {ACHIEVEMENT.rankBadge.split(' ')[1]}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
                      <span>Currently Pursuing BCA</span>
                    </span>
                    <a
                      href="#contact"
                      className="text-zinc-200 hover:text-white underline underline-offset-4 transition-colors"
                    >
                      Connect
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="flex flex-col items-center text-[11px] font-mono uppercase tracking-widest text-zinc-500 hover:text-zinc-200 transition-colors group"
          >
            <span className="mb-1.5">Scroll</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
