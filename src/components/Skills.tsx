import React from 'react';
import {
  Code2,
  Cpu,
  Wrench,
  ShieldAlert,
  CheckCircle2,
  Terminal,
} from 'lucide-react';
import {
  TECHNICAL_SKILL_GROUPS,
  CYBERSECURITY_LEARNING_AREAS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

export const Skills: React.FC = () => {
  const groupIcons: Record<string, React.ElementType> = {
    web: Code2,
    programming: Cpu,
    tools: Wrench,
  };

  return (
    <section
      id="skills"
      className="py-24 bg-[#05060A] border-t border-white/[0.06] text-white relative overflow-hidden"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[420px] bg-white/[0.015] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="shimmer-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full obsidian-pill text-zinc-300 text-[11px] font-mono uppercase tracking-widest mb-4">
                <Terminal className="w-3.5 h-3.5 text-zinc-300" />
                <span>02 // Technical Skills</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Technical Skills & Learning Areas
              </h2>
              <p className="mt-2.5 text-base text-zinc-400">
                Core web development, programming, tooling, and cybersecurity study areas documented in my resume.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Core Technical Skill Groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {TECHNICAL_SKILL_GROUPS.map((group, idx) => {
            const Icon = groupIcons[group.id] || Code2;
            return (
              <Reveal key={group.id} delayMs={idx * 80}>
                <div className="obsidian-card skill-card h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="obsidian-pill skill-tile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-100"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Dedicated Cybersecurity Learning Areas Panel */}
        <Reveal delayMs={150}>
          <div className="obsidian-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-white shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    Cybersecurity Learning Areas
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                    Security domains explored through completed courses and hands-on certification programs.
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full obsidian-pill text-zinc-300 self-start sm:self-auto shrink-0">
                {CYBERSECURITY_LEARNING_AREAS.length} Focus Areas
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {CYBERSECURITY_LEARNING_AREAS.map((area, index) => (
                <div
                  key={area}
                  className="obsidian-pill skill-tile flex items-center gap-3 px-4 py-3.5 rounded-xl"
                >
                  <span className="text-[11px] font-mono text-zinc-500 shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-zinc-100">
                    {area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
