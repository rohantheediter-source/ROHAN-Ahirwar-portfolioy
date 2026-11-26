import React from 'react';
import {
  FolderGit2,
  ExternalLink,
  Globe,
  Monitor,
  Layers,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-24 bg-[#020305] border-t border-white/[0.06] text-white relative overflow-hidden"
    >
      <div
        className="absolute top-1/4 right-1/4 w-[520px] h-[360px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="shimmer-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full obsidian-pill text-zinc-300 text-[11px] font-mono uppercase tracking-widest mb-4">
                <FolderGit2 className="w-3.5 h-3.5 text-zinc-300" />
                <span>03 // Projects</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Websites & Applications
              </h2>
              <p className="mt-2.5 text-base text-zinc-400">
                Websites and software projects listed on my resume, with direct access to live deployments.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PROJECTS.map((project, idx) => {
            const isDesktop = project.liveLinks.length === 0;
            return (
              <Reveal key={project.id} delayMs={idx * 90} className="flex">
                <article className="obsidian-card project-card w-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between group">
                  <div>
                    {/* Top Row: Category & Status */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full obsidian-pill text-zinc-200 text-xs font-semibold">
                        {isDesktop ? (
                          <Monitor className="w-3.5 h-3.5 text-zinc-300" />
                        ) : (
                          <Globe className="w-3.5 h-3.5 text-zinc-300" />
                        )}
                        <span>{project.category}</span>
                      </span>

                      <span className="text-[11px] font-mono text-zinc-400">
                        {project.statusLabel}
                      </span>
                    </div>

                    {/* Project Name */}
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-zinc-100 transition-colors">
                      {project.name}
                    </h3>

                    {/* Short Description */}
                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies (only when actually available) */}
                    {project.technologies.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-white/[0.08]">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                          <Layers className="w-3 h-3" />
                          <span>Technologies</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Live Website Buttons / Desktop Footer */}
                  <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-3">
                    {project.liveLinks.length > 0 ? (
                      project.liveLinks.map((link) => (
                        <div key={link.url} className="space-y-2">
                          <div className="text-[11px] font-mono text-zinc-400 truncate">
                            {link.displayUrl}
                          </div>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-platinum w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm rounded-xl group/btn"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </a>
                        </div>
                      ))
                    ) : (
                      <div className="obsidian-pill w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono text-zinc-300 rounded-xl">
                        <Monitor className="w-4 h-4 text-zinc-400" />
                        <span>Desktop Application (.exe)</span>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
