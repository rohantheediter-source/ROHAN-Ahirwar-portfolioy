import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  Download,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export interface PreviewDocument {
  title: string;
  subtitle: string;
  issueDate: string;
  credentialId?: string;
  fileUrl: string;
  fileType: 'pdf' | 'image';
  fileName: string;
  verifyUrl?: string;
}

interface CertificateModalProps {
  document: PreviewDocument | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  document: certDoc,
  onClose,
}) => {
  useEffect(() => {
    if (!certDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certDoc, onClose]);

  if (!certDoc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={certDoc.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-modal-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl bg-[#07090E] text-white rounded-2xl border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.98)] overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Top Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#040508] border-b border-white/[0.09] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-zinc-200" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-white truncate">
                {certDoc.title}
              </h3>
              <p className="text-xs text-zinc-400 truncate">
                {certDoc.subtitle} • {certDoc.issueDate}
                {certDoc.credentialId ? ` • ${certDoc.credentialId}` : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="p-2 rounded-xl btn-obsidian-glass text-zinc-300 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Document Viewport */}
        <div className="flex-1 bg-[#020305] overflow-auto flex items-center justify-center p-3 sm:p-5 min-h-[380px]">
          {certDoc.fileType === 'image' ? (
            <img
              src={certDoc.fileUrl}
              alt={certDoc.title}
              className="max-w-full max-h-[68vh] w-auto h-auto rounded-lg border border-white/10 shadow-2xl object-contain"
            />
          ) : (
            <iframe
              src={`${certDoc.fileUrl}#view=FitH`}
              title={certDoc.title}
              className="w-full h-[66vh] rounded-lg border border-white/10 bg-[#0B0D14]"
            />
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-5 sm:px-6 py-4 bg-[#040508] border-t border-white/[0.09] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono text-zinc-400 truncate">
            Source file: {certDoc.fileName}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {certDoc.verifyUrl && (
              <a
                href={certDoc.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-obsidian-glass inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verify Online</span>
              </a>
            )}

            <a
              href={certDoc.fileUrl}
              download={certDoc.fileName}
              className="btn-obsidian-glass inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl"
            >
              <Download className="w-3.5 h-3.5 text-zinc-300" />
              <span>Download</span>
            </a>

            <a
              href={certDoc.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-platinum inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl"
            >
              <span>Open Full Document</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
