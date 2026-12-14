import { useState } from 'react';
import type { PortfolioData, TechDomainId, TechTileItem } from '../types/portfolio';
import { SectionDivider } from './SectionDivider';
import { TechIcon } from './TechIcons';

interface TechStackCardProps {
  techStack: PortfolioData['techStack'];
}

type DomainFilter = 'all' | TechDomainId;

const FILTER_TABS: Array<{ id: DomainFilter; label: string }> = [
  { id: 'all', label: 'ALL' },
  { id: 'backend_and_languages', label: 'BACKEND' },
  { id: 'infrastructure_and_devops', label: 'INFRA / DEVOPS' },
  { id: 'cybersecurity_and_networking', label: 'SECURITY' },
];

export function TechStackCard({ techStack }: TechStackCardProps) {
  const [hoveredItem, setHoveredItem] = useState<TechTileItem | null>(null);
  const [filter, setFilter] = useState<DomainFilter>('all');

  const visibleTiles =
    filter === 'all'
      ? techStack.tiles
      : techStack.tiles.filter((item) => item.domain === filter);

  return (
    <section id="stack" className="space-y-5 scroll-mt-10" aria-label="Tech Stack">
      <SectionDivider leftLabel="TECH STACK" rightLabel="TOOLKIT" />

      {/* Interactive Tilted Icon Showcase Card */}
      <div className="bento-card p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <div className="flex items-center gap-3">
            <span className="micro-label text-[#666666]">STACK</span>
            <span className="h-3 w-px bg-white/10" aria-hidden="true" />
            <span className="micro-label text-[#8A8A8A]">
              {hoveredItem
                ? `${hoveredItem.name} · ${hoveredItem.domainLabel}`
                : `${visibleTiles.length} CORE TOOLS`}
            </span>
          </div>

          {/* Domain Filter Switcher */}
          <div
            className="inline-flex flex-wrap items-center rounded-lg bg-[#111111] border border-white/[0.06] p-0.5"
            role="tablist"
            aria-label="Filter stack by engineering domain"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-[0.1em] transition-colors duration-200 ease-out cursor-pointer ${
                    active
                      ? 'bg-[#242424] text-[#F5F5F5]'
                      : 'text-[#666666] hover:text-[#A1A1A1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tilted Interactive Tile Grid */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-5 pt-3 pb-8 px-1">
          {visibleTiles.map((item) => {
            const isHovered = hoveredItem?.name === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onMouseEnter={() => setHoveredItem(item)}
                onMouseLeave={() => setHoveredItem(null)}
                onFocus={() => setHoveredItem(item)}
                onBlur={() => setHoveredItem(null)}
                style={{
                  transform: isHovered
                    ? 'rotate(0deg) translateY(-4px)'
                    : `rotate(${item.rotation}deg)`,
                }}
                className={`group relative w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-2xl bg-[#242424] border flex items-center justify-center transition-all duration-200 ease-out cursor-pointer focus:outline-none ${
                  isHovered
                    ? 'border-[#EA5826]/60 bg-[#2A2A2A] shadow-[0_8px_24px_rgba(0,0,0,0.45)] z-10'
                    : 'border-white/[0.08] hover:border-white/[0.16]'
                }`}
                aria-label={`${item.name} (${item.domainLabel})`}
              >
                <TechIcon iconKey={item.iconKey} className="w-7 h-7 sm:w-8 sm:h-8" />

                <span
                  className={`pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#111111] border border-white/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-[#F5F5F5] transition-opacity duration-200 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Structured 3-Domain Breakdown Bento Cards (All exact stack entries) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {techStack.groups.map((group) => {
          const isHighlighted = filter === 'all' || filter === group.id;
          return (
            <article
              key={group.id}
              className={`bento-card p-6 flex flex-col justify-between gap-5 transition-all duration-200 ease-out ${
                isHighlighted
                  ? 'border-white/[0.08] opacity-100'
                  : 'opacity-45 hover:opacity-80'
              }`}
            >
              <div className="space-y-2">
                <p className="micro-label text-[#EA5826] font-semibold">
                  {group.index}
                </p>
                <h3 className="text-base font-bold tracking-[-0.02em] text-[#F5F5F5]">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] tracking-[0.02em] px-2.5 py-1 rounded-md bg-[#202020] border border-white/[0.06] text-[#C8C8C8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
