import React from 'react';
import {
  Award,
  Calendar,
  FileImage,
  ExternalLink,
  Eye,
  BookOpen,
} from 'lucide-react';
import { ACHIEVEMENT } from '../data/portfolioData';
import { Reveal } from './Reveal';
import type { PreviewDocument } from './CertificateModal';

interface AchievementsProps {
  onPreviewDocument: (doc: PreviewDocument) => void;
}

export const Achievements: React.FC<AchievementsProps> = ({
  onPreviewDocument,
}) => {
  const handlePreview = () => {
    onPreviewDocument({
      title: ACHIEVEMENT.title,
      subtitle: ACHIEVEMENT.organizer,
      issueDate: ACHIEVEMENT.date,
      fileUrl: ACHIEVEMENT.certificateFileUrl,
      fileType: 'image',
      fileName: ACHIEVEMENT.certificateFileName,
    });
  };

  return (
    <section
      id="achievements"
      className="py-24 bg-[#020305] border-t border-white/[0.06] text-white relative overflow-hidden"
    >
      <div
        className="absolute bottom-1/4 right-1/3 w-[520px] h-[360px] bg-white/[0.018] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <div className="shimmer-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full obsidian-pill text-zinc-300 text-[11px] font-mono uppercase tracking-widest mb-4">
              <Award className="w-3.5 h-3.5 text-zinc-300" />
              <span>05 // Achievements</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Achievement
            </h2>
            <p className="mt-2.5 text-base text-zinc-400">
              Verified technical competition recognition.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="obsidian-card cert-card rounded-2xl p-6 sm:p-9 lg:p-10 group/ach">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Info */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="shimmer-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.1] border border-white/20 text-xs font-mono font-bold tracking-wider text-white">
                    <Award className="w-3.5 h-3.5 text-zinc-200 transition-transform duration-200 group-hover/ach:scale-110" />
                    <span>{ACHIEVEMENT.rankBadge}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{ACHIEVEMENT.date}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {ACHIEVEMENT.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-zinc-300">
                    {ACHIEVEMENT.organizer}
                  </p>
                </div>

                {/* Topics Covered */}
                <div className="pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2.5 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Topics Covered</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ACHIEVEMENT.topics.map((topic) => (
                      <span
                        key={topic}
                        className="obsidian-pill skill-tile px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-200"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Certificate Action Card */}
              <div className="lg:col-span-4">
                <div className="obsidian-pill contact-row rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center shrink-0">
                      <FileImage className="w-5 h-5 text-zinc-200" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">
                        Certificate of Appreciation
                      </div>
                      <div className="text-[11px] font-mono text-zinc-400">
                        Code Crate • Tech Quiz 2026
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <a
                      href={ACHIEVEMENT.certificateFileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-platinum w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm rounded-xl group"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    <button
                      type="button"
                      onClick={handlePreview}
                      className="btn-obsidian-glass w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-zinc-300" />
                      <span>Preview Certificate</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
