import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import type { PortfolioData, SocialLinkItem } from '../types/portfolio';
import { SectionDivider } from './SectionDivider';

interface ContactSectionProps {
  contact: PortfolioData['contact'];
}

function SocialIcon({ kind }: { kind: SocialLinkItem['kind'] }) {
  switch (kind) {
    case 'email':
      return <Mail className="w-4 h-4 text-[#A1A1A1]" strokeWidth={1.5} />;
    case 'github':
      return <Github className="w-4 h-4 text-[#A1A1A1]" strokeWidth={1.5} />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4 text-[#A1A1A1]" strokeWidth={1.5} />;
    case 'instagram':
      return <Instagram className="w-4 h-4 text-[#A1A1A1]" strokeWidth={1.5} />;
  }
}

export function ContactSection({ contact }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  return (
    <section id="contact" className="space-y-5 scroll-mt-10" aria-label="Contact">
      <SectionDivider leftLabel="CONTACT" rightLabel="GET IN TOUCH" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
        {/* Left Primary CTA Card */}
        <div className="md:col-span-7 bento-card warm-corner-glow p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-3">
            <p className="micro-label font-semibold text-[#EA5826]">
              {contact.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-[-0.03em] leading-[1.15] text-[#F5F5F5]">
              {contact.heading}
            </h2>
            <p className="text-sm text-[#8A8A8A] leading-relaxed max-w-md">
              {contact.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="group inline-flex items-center gap-2 rounded-xl bg-[#EA5826] hover:bg-[#E85324] px-5 py-3 text-sm font-semibold text-[#111111] transition-colors duration-200 ease-out"
            >
              <span>Send Email</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl bg-[#202020] hover:bg-[#282828] border border-white/[0.08] px-4 py-3 font-mono text-xs text-[#E5E5E5] transition-colors duration-200 ease-out cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#EA5826]" strokeWidth={1.75} />
                  <span className="text-[#EA5826]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#8A8A8A]" strokeWidth={1.5} />
                  <span>{contact.email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Social Channels Card */}
        <div className="md:col-span-5 bento-card p-6 sm:p-7 flex flex-col justify-between">
          <p className="micro-label text-[#666666] mb-3">CHANNELS</p>

          <ul className="divide-y divide-white/[0.06]">
            {contact.socialLinks.map((link) => {
              const isMailto = link.href.startsWith('mailto:');
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={isMailto ? undefined : '_blank'}
                    rel={isMailto ? undefined : 'noopener noreferrer'}
                    className="group flex items-center justify-between gap-3 py-3.5 transition-colors duration-200"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#202020] border border-white/[0.06] group-hover:border-[#EA5826]/40 flex items-center justify-center shrink-0 transition-colors duration-200">
                        <SocialIcon kind={link.kind} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F5F5F5] group-hover:text-[#EA5826] transition-colors duration-200">
                          {link.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#666666] truncate">
                          {link.handle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="w-4 h-4 text-[#555555] group-hover:text-[#EA5826] transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
