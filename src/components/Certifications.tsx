import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  FileText,
  ExternalLink,
  Eye,
  Calendar,
  Hash,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import type { CertificationItem } from '../types/portfolio';
import { Reveal } from './Reveal';

interface CertificationsProps {
  onPreviewCertificate: (cert: CertificationItem) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({
  onPreviewCertificate,
}) => {
  const [selectedIssuer, setSelectedIssuer] = useState<string>('All');

  const issuerGroups = useMemo(() => {
    return [
      { label: 'All (8)', value: 'All' },
      { label: 'Cyberwarfare Labs', value: 'Cyberwarfare Labs' },
      { label: 'arcX', value: 'arcX' },
      { label: 'TDO Tech', value: 'TDO Tech' },
      { label: 'Red Team Leaders', value: 'Red Team Leaders' },
      { label: 'Simplilearn', value: 'Simplilearn' },
    ];
  }, []);

  const filteredCerts = useMemo(() => {
    if (selectedIssuer === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) =>
      cert.issuer.toLowerCase().includes(selectedIssuer.toLowerCase())
    );
  }, [selectedIssuer]);

  return (
    <section
      id="certifications"
      className="py-24 bg-[#05060A] border-t border-white/[0.06] text-white relative overflow-hidden"
    >
      <div
        className="absolute top-1/3 left-1/4 w-[620px] h-[420px] bg-white/[0.015] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="shimmer-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full obsidian-pill text-zinc-300 text-[11px] font-mono uppercase tracking-widest mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-300" />
                <span>04 // Certifications</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Certifications & Training
              </h2>
              <p className="mt-2.5 text-base text-zinc-400">
                Every certification is linked directly to its original certificate document for verification.
              </p>
            </div>

            {/* Issuer Filter Bar */}
            <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#030406] border border-white/[0.09] overflow-x-auto max-w-full scrollbar-none">
              {issuerGroups.map((group) => {
                const active = selectedIssuer === group.value;
                return (
                  <button
                    key={group.value}
                    type="button"
                    onClick={() => setSelectedIssuer(group.value)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'btn-platinum'
                        : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCerts.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={(idx % 4) * 60} className="flex">
              <article className="obsidian-card cert-card w-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between group">
                <div>
                  {/* Card Meta Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[11px] font-mono tracking-wider text-zinc-400 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10">
                      {cert.codeIndex}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{cert.issueDate}</span>
                    </span>
                  </div>

                  {/* Certificate Name */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug group-hover:text-zinc-100 transition-colors">
                    {cert.name}
                  </h3>

                  {/* Issuing Organization */}
                  <p className="mt-2 text-sm font-medium text-zinc-300">
                    {cert.issuer}
                  </p>

                  {/* Credential ID if present on certificate */}
                  {cert.credentialId && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/10 text-[11px] font-mono text-zinc-400">
                      <Hash className="w-3 h-3 text-zinc-500 shrink-0" />
                      <span className="truncate">{cert.credentialId}</span>
                    </div>
                  )}
                </div>

                {/* Action Footer: Direct View Certificate Link + Modal Preview */}
                <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-platinum flex-1 min-w-[170px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm rounded-xl group/btn"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onPreviewCertificate(cert)}
                    className="btn-obsidian-glass inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-xl cursor-pointer"
                    aria-label={`Preview ${cert.name}`}
                  >
                    <Eye className="w-3.5 h-3.5 text-zinc-300" />
                    <span>Preview</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
