import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { Reveal } from './Reveal';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [composedFeedback, setComposedFeedback] = useState(false);

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;

    const finalSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`
    );
    const finalBody = encodeURIComponent(
      `Name: ${senderName.trim()}\n\n${message.trim()}`
    );

    window.location.href = `mailto:${PROFILE_DATA.contact.email}?subject=${finalSubject}&body=${finalBody}`;
    setComposedFeedback(true);
    setTimeout(() => setComposedFeedback(false), 4000);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#05060A] border-t border-white/[0.06] text-white relative overflow-hidden"
    >
      <div
        className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[560px] h-[420px] bg-white/[0.018] rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <div className="shimmer-badge inline-flex items-center gap-2 px-3.5 py-1 rounded-full obsidian-pill text-zinc-300 text-[11px] font-mono uppercase tracking-widest mb-4">
              <MessageSquare className="w-3.5 h-3.5 text-zinc-300" />
              <span>06 // Contact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Get in Touch
            </h2>
            <p className="mt-2.5 text-base text-zinc-400">
              Available for web development projects, internships, and cybersecurity learning opportunities.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Details & Social Profiles */}
          <Reveal className="lg:col-span-5 obsidian-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white">{PROFILE_DATA.name}</h3>
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mt-1">
                {PROFILE_DATA.headline}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/[0.08]">
              {/* Email */}
              <div className="obsidian-pill contact-row flex items-center justify-between gap-2 p-3.5 rounded-xl">
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <Mail className="w-4 h-4 text-zinc-300 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-zinc-400">Email</div>
                    <div className="text-xs sm:text-sm font-medium text-zinc-100 group-hover:text-white transition-colors duration-200 truncate">
                      {PROFILE_DATA.contact.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.contact.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg btn-obsidian-glass text-zinc-300 hover:text-white cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="obsidian-pill contact-row flex items-center justify-between gap-2 p-3.5 rounded-xl">
                <a
                  href={`tel:${PROFILE_DATA.contact.phone}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <Phone className="w-4 h-4 text-zinc-300 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                  <div className="min-w-0">
                    <div className="text-[11px] text-zinc-400">Phone</div>
                    <div className="text-xs sm:text-sm font-medium text-zinc-100 group-hover:text-white transition-colors duration-200">
                      {PROFILE_DATA.contact.phone}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.contact.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg btn-obsidian-glass text-zinc-300 hover:text-white cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="obsidian-pill contact-row flex items-center gap-3 p-3.5 rounded-xl">
                <MapPin className="w-4 h-4 text-zinc-300 shrink-0" />
                <div>
                  <div className="text-[11px] text-zinc-400">Location</div>
                  <div className="text-xs sm:text-sm font-medium text-zinc-100">
                    {PROFILE_DATA.contact.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                Profiles
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PROFILE_DATA.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian-glass flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold rounded-xl group"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PROFILE_DATA.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian-glass flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold rounded-xl group"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Direct Email Composer */}
          <Reveal delayMs={100} className="lg:col-span-7 obsidian-card rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-white mb-1.5">
              Send a Direct Email
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mb-6">
              Draft your message below to open your email client addressed directly to{' '}
              <span className="text-zinc-200 font-mono">{PROFILE_DATA.contact.email}</span>.
            </p>

            <form onSubmit={handleComposeEmail} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-zinc-300 mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[#030407] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-white/35 focus:ring-1 focus:ring-white/25 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-zinc-300 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project or opportunity subject"
                    className="w-full px-4 py-3 text-sm rounded-xl bg-[#030407] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-white/35 focus:ring-1 focus:ring-white/25 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-zinc-300 mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 text-sm rounded-xl bg-[#030407] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-white/35 focus:ring-1 focus:ring-white/25 transition-all resize-y"
                />
              </div>

              {composedFeedback && (
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/15 text-xs text-zinc-200 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Email draft opened in your mail client for {PROFILE_DATA.contact.email}.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="btn-platinum w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm rounded-xl cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Compose Email</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
