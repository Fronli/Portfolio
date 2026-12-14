import { ArrowUpRight, Globe, MapPin, Server, Shield } from 'lucide-react';
import type { FocusPillar, PortfolioData } from '../types/portfolio';
import { SectionDivider } from './SectionDivider';

interface AboutSectionProps {
  identity: PortfolioData['identity'];
  aboutSection: PortfolioData['aboutSection'];
}

function PillarIcon({ icon }: { icon: FocusPillar['icon'] }) {
  if (icon === 'server') {
    return <Server className="w-5 h-5 text-[#F5F5F5]" strokeWidth={1.5} />;
  }
  return <Shield className="w-5 h-5 text-[#F5F5F5]" strokeWidth={1.5} />;
}

export function AboutSection({ identity, aboutSection }: AboutSectionProps) {
  return (
    <section id="about" className="space-y-5 scroll-mt-10" aria-label="About">
      <SectionDivider leftLabel="ABOUT" rightLabel="PROFILE" />

      {/* 2-Column Split About Bento Card */}
      <div className="bento-card p-6 sm:p-8 md:p-9">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-0">
          {/* Left Column: Beyond The Code + Bio */}
          <div className="md:col-span-8 md:pr-9 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2.5">
                <p className="micro-label font-semibold text-[#EA5826]">
                  {aboutSection.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-[-0.03em] leading-[1.16] text-[#F5F5F5]">
                  {aboutSection.heading}
                </h2>
              </div>

              {/* Circular Profile Photo + Speech Bubble Greeting */}
              <div className="flex flex-col items-end shrink-0">
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-white/15 bg-[#202020] flex items-center justify-center select-none">
                  {identity.avatarUrl ? (
                    <img
                      src={identity.avatarUrl}
                      alt={identity.fullName}
                      className="w-full h-full object-cover object-[50%_26%] scale-[1.32] origin-[50%_30%]"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-base font-extrabold tracking-[-0.03em] text-[#F5F5F5]">
                      {identity.monogram}
                      <span className="text-[#EA5826]">.</span>
                    </span>
                  )}
                </div>
                <span className="mt-2 px-3 py-1 rounded-full bg-[#242424] border border-white/[0.08] text-[11px] font-medium text-[#E5E5E5] whitespace-nowrap">
                  {aboutSection.greeting}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-[15px] text-[#8A8A8A] leading-[1.78]">
              {identity.about}
            </p>
          </div>

          {/* Right Column: Structured Real Metadata */}
          <div className="md:col-span-4 pt-6 md:pt-0 md:pl-9 border-t md:border-t-0 md:border-l border-white/[0.06] flex flex-col justify-center space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-[#202020] border border-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-[#D4D4D4]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="micro-label text-[#555555]">BASED IN</p>
                <p className="text-sm font-semibold text-[#F5F5F5] mt-1">
                  {identity.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-[#202020] border border-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                <Server className="w-4 h-4 text-[#D4D4D4]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="micro-label text-[#555555]">FOCUS</p>
                <p className="text-sm font-semibold text-[#F5F5F5] mt-1">
                  {aboutSection.primaryFocus}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-[#202020] border border-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                <Shield className="w-4 h-4 text-[#D4D4D4]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="micro-label text-[#555555]">EXPLORING</p>
                <p className="text-sm font-semibold text-[#F5F5F5] mt-1">
                  {aboutSection.exploring}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-[#202020] border border-white/[0.06] flex items-center justify-center shrink-0 mt-0.5">
                <Globe className="w-4 h-4 text-[#D4D4D4]" strokeWidth={1.5} />
              </div>
              <div>
                <p className="micro-label text-[#555555]">DOMAIN</p>
                <a
                  href={identity.personalWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm font-semibold text-[#F5F5F5] hover:text-[#EA5826] transition-colors duration-200 mt-1"
                >
                  <span>{identity.personalWebDisplay}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#EA5826] transition-colors duration-200"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Engineering Focus Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {aboutSection.pillars.map((pillar, index) => (
          <article
            key={pillar.eyebrow}
            className={`bento-card relative overflow-hidden p-6 sm:p-8 flex flex-col justify-between min-h-[300px] ${
              index === 0 ? 'warm-corner-glow' : 'warm-center-glow'
            }`}
          >
            <div className="space-y-4">
              <PillarIcon icon={pillar.icon} />
              <div className="space-y-2">
                <p className="micro-label text-[#666666]">{pillar.eyebrow}</p>
                <h3 className="text-xl sm:text-[22px] font-bold tracking-[-0.03em] text-[#F5F5F5]">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm text-[#8A8A8A] leading-relaxed">
                {pillar.description}
              </p>
            </div>

            <ul className="space-y-2.5 pt-6 mt-7 border-t border-white/[0.06]">
              {pillar.highlights.map((line) => (
                <li
                  key={line}
                  className="font-mono text-[11px] tracking-[0.03em] text-[#A1A1A1]"
                >
                  {line}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Availability Status Bar */}
      <div className="bento-card px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <span className="micro-label text-[#666666]">{aboutSection.statusBarLeft}</span>
        <div className="inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#EA5826] shrink-0" />
          <span className="micro-label font-semibold text-[#EA5826]">
            {identity.availability}
          </span>
        </div>
      </div>
    </section>
  );
}
