import React from 'react';
import {
  GraduationCap,
  MapPin,
  Calendar,
  Languages,
  CheckCircle2,
  User,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-24 bg-[#030407] border-t border-white/[0.06] text-white relative overflow-hidden"
    >
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[520px] h-[520px] bg-white/[0.018] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <div className="shimmer-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full obsidian-pill text-zinc-300 text-[11px] font-mono uppercase tracking-widest mb-4">
              <User className="w-3.5 h-3.5 text-zinc-300" />
              <span>01 // About Me</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Profile & Academic Foundation
            </h2>
            <p className="mt-2.5 text-base text-zinc-400">
              Combining practical web development fundamentals with structured cybersecurity learning.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Professional Summary + Strengths + Languages */}
          <Reveal className="lg:col-span-7 flex flex-col justify-between obsidian-card rounded-2xl p-6 sm:p-8">
            <div className="space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3">
                  Professional Summary
                </div>
                <p className="text-base sm:text-lg text-zinc-200 leading-relaxed border-l-2 border-white/25 pl-5">
                  {PROFILE_DATA.summary}
                </p>
              </div>

              {/* Strengths */}
              <div className="pt-4 border-t border-white/[0.08]">
                <div className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3">
                  Core Strengths
                </div>
                <div className="flex flex-wrap gap-2">
                  {PROFILE_DATA.strengths.map((strength) => (
                    <span
                      key={strength}
                      className="obsidian-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>{strength}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Languages */}
            <div className="mt-6 pt-5 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3">
                <Languages className="w-3.5 h-3.5 text-zinc-400" />
                <span>Languages</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROFILE_DATA.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="obsidian-pill flex items-center justify-between px-4 py-2.5 rounded-xl"
                  >
                    <span className="text-sm font-semibold text-white">{lang.name}</span>
                    <span className="text-xs text-zinc-400">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: Education Card */}
          <Reveal delayMs={100} className="lg:col-span-5 flex flex-col justify-between obsidian-card rounded-2xl p-6 sm:p-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full obsidian-pill text-zinc-200">
                  Education
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                  {PROFILE_DATA.education.degree}
                </h3>
                <p className="text-sm font-semibold text-zinc-300 mt-1.5">
                  Vikramaditya College, Bhopal
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="obsidian-pill flex items-center gap-3 p-3.5 rounded-xl">
                  <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                  <div>
                    <div className="text-[11px] text-zinc-400">Institution & Location</div>
                    <div className="text-xs sm:text-sm font-medium text-zinc-100">
                      {PROFILE_DATA.education.institution}
                    </div>
                  </div>
                </div>

                <div className="obsidian-pill flex items-center gap-3 p-3.5 rounded-xl">
                  <Calendar className="w-4 h-4 text-zinc-400 shrink-0" />
                  <div>
                    <div className="text-[11px] text-zinc-400">Duration</div>
                    <div className="text-xs sm:text-sm font-medium text-zinc-100">
                      {PROFILE_DATA.education.period}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs">
              <span className="text-zinc-400">Academic Status</span>
              <span className="font-mono font-semibold text-zinc-200">
                {PROFILE_DATA.education.status}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
