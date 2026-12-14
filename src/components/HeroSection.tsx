import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import type { PortfolioData, SocialLinkItem } from '../types/portfolio';

interface HeroSectionProps {
  identity: PortfolioData['identity'];
  hero: PortfolioData['hero'];
  socialLinks: SocialLinkItem[];
}

function HeroSocialIcon({ kind }: { kind: SocialLinkItem['kind'] }) {
  switch (kind) {
    case 'email':
      return <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />;
    case 'github':
      return <Github className="w-3.5 h-3.5" strokeWidth={1.5} />;
    case 'linkedin':
      return <Linkedin className="w-3.5 h-3.5" strokeWidth={1.5} />;
    case 'instagram':
      return <Instagram className="w-3.5 h-3.5" strokeWidth={1.5} />;
  }
}

export function HeroSection({ identity, hero, socialLinks }: HeroSectionProps) {
  const emailLink = socialLinks.find((link) => link.kind === 'email');

  return (
    <header className="space-y-8">
      {/* Terminal Powerline Prompt Breadcrumb */}
      <div
        className="w-full rounded-xl bg-[#131313] border border-white/[0.06] overflow-x-auto"
        aria-label="Identity breadcrumb"
      >
        <div className="flex items-stretch w-full min-w-max font-mono text-[12px] tracking-[0.04em]">
          <div className="chevron-first bg-[#D4D4D4] text-[#111111] font-semibold pl-4 pr-5 py-2.5 flex items-center">
            0
          </div>
          <div className="chevron-mid -ml-2.5 bg-[#2A2A2A] text-[#E5E5E5] pl-5 pr-6 py-2.5 flex items-center">
            whoami ~
          </div>
          <div className="chevron-mid -ml-2.5 bg-[#1F1F1F] text-[#D4D4D4] pl-5 pr-6 py-2.5 flex items-center">
            {identity.shortName} ~
          </div>
          <div className="chevron-mid -ml-2.5 bg-[#171717] text-[#A1A1A1] pl-5 pr-7 py-2.5 flex items-center flex-1">
            {identity.role} ~
          </div>
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-[152px_1fr] gap-6 sm:gap-9 items-start pt-1">
        {/* Left Profile Photo + Direct Email Action */}
        <div className="flex sm:flex-col items-center sm:items-stretch gap-4 sm:gap-3.5">
          <div className="relative w-28 h-28 sm:w-[152px] sm:h-[152px] rounded-[20px] overflow-hidden border border-white/15 bg-[#161616] shrink-0 select-none">
            {identity.avatarUrl ? (
              <img
                src={identity.avatarUrl}
                alt={identity.fullName}
                className="w-full h-full object-cover object-[50%_28%] scale-[1.18] origin-[50%_32%]"
              />
            ) : (
              <div className="w-full h-full warm-corner-glow flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] text-[#F5F5F5]">
                  {identity.monogram}
                  <span className="text-[#EA5826]">.</span>
                </span>
              </div>
            )}
          </div>

          {emailLink && (
            <a
              href={emailLink.href}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#222222] hover:bg-[#2B2B2B] border border-white/[0.08] hover:border-[#EA5826]/40 px-4 py-2.5 text-xs font-medium text-[#E5E5E5] transition-colors duration-200 ease-out"
            >
              <Mail className="w-3.5 h-3.5 text-[#EA5826]" strokeWidth={1.5} />
              <span>Email me</span>
            </a>
          )}
        </div>

        {/* Right Editorial Display Headline & Direct Social Links */}
        <div className="flex flex-col justify-center space-y-4 sm:pt-1">
          <div className="space-y-1.5">
            <p className="micro-label text-[#EA5826] font-semibold">
              {identity.role}
            </p>
            <p className="font-mono text-xs text-[#777777] tracking-[0.04em]">
              {identity.fullName}
            </p>
          </div>

          <h1 className="text-[30px] sm:text-[38px] md:text-[42px] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#F5F5F5] uppercase">
            {hero.tagline}
          </h1>

          <p className="text-[15px] sm:text-base text-[#8A8A8A] leading-relaxed max-w-[560px]">
            {identity.headline}
          </p>

          {/* Direct Social Links Strip (Email, GitHub, LinkedIn, Instagram) */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {socialLinks.map((link) => {
              const isMailto = link.href.startsWith('mailto:');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isMailto ? undefined : '_blank'}
                  rel={isMailto ? undefined : 'noopener noreferrer'}
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#161616] hover:bg-[#202020] border border-white/[0.06] hover:border-[#EA5826]/40 px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#A1A1A1] hover:text-[#F5F5F5] transition-colors duration-200 ease-out"
                >
                  <span className="text-[#777777] group-hover:text-[#EA5826] transition-colors duration-200">
                    <HeroSocialIcon kind={link.kind} />
                  </span>
                  <span>{link.kind === 'instagram' ? link.handle : link.label}</span>
                  {!isMailto && (
                    <ArrowUpRight
                      className="w-3 h-3 text-[#555555] group-hover:text-[#EA5826] transition-colors duration-200"
                      strokeWidth={1.5}
                    />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll To Explore Hairline */}
      <div className="flex items-center gap-4 pt-1">
        <a
          href="#projects"
          className="group inline-flex items-center gap-2.5 text-[#777777] hover:text-[#F5F5F5] transition-colors duration-200 shrink-0"
        >
          <span className="w-7 h-7 rounded-lg bg-[#1A1A1A] border border-white/[0.08] group-hover:border-[#EA5826]/50 flex items-center justify-center transition-colors duration-200">
            <ArrowDown
              className="w-3.5 h-3.5 text-[#A1A1A1] group-hover:text-[#EA5826] transition-colors duration-200"
              strokeWidth={1.5}
            />
          </span>
          <span className="micro-label">SCROLL TO EXPLORE</span>
        </a>
        <div className="h-px flex-1 bg-gradient-to-r from-[#EA5826]/35 via-[#EA5826]/12 to-transparent" />
      </div>
    </header>
  );
}
