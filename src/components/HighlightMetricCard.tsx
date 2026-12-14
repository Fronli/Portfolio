import { ArrowUpRight } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

interface HighlightMetricCardProps {
  metric: PortfolioData['highlightMetric'];
}

export function HighlightMetricCard({ metric }: HighlightMetricCardProps) {
  return (
    <a
      href="#projects"
      className="group block relative focus:outline-none"
      aria-label={`${metric.value} ${metric.label} — Jump to Projects`}
    >
      {/* Signature Folder-Tab Top Silhouette (Reference: PDF Page 2) */}
      <div className="flex items-end h-5 sm:h-6 -mb-px">
        <div className="w-[33%] sm:w-[35%] h-full shrink-0" />
        {/* Smooth S-curve connector into the rising folder tab with zero seam */}
        <svg
          viewBox="0 0 40 24"
          preserveAspectRatio="none"
          className="w-9 h-5 sm:w-11 sm:h-6 text-[#EA5826] group-hover:text-[#E85324] transition-colors duration-200 shrink-0 -mr-px"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0 24C12 24 16 0 28 0H40V24H0Z" />
        </svg>
        <div className="flex-1 h-full bg-[#EA5826] group-hover:bg-[#E85324] rounded-tr-[22px] transition-colors duration-200" />
      </div>

      {/* Full-Bleed Burnt Orange Body */}
      <div className="relative bg-[#EA5826] group-hover:bg-[#E85324] rounded-tl-[20px] rounded-b-[22px] p-6 sm:p-8 text-[#111111] transition-colors duration-200 ease-out">
        <div className="flex items-center justify-between">
          <span className="micro-label font-semibold text-[#111111]/70">
            {metric.eyebrow}
          </span>
          <ArrowUpRight
            className="w-5 h-5 text-[#111111] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        </div>

        <div className="mt-5 sm:mt-6 max-w-md">
          <div className="text-[48px] sm:text-[58px] font-extrabold leading-none tracking-[-0.04em] text-[#111111]">
            {metric.value}
          </div>
          <p className="mt-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#111111]">
            {metric.label}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/78 max-w-[300px]">
            {metric.description}
          </p>
        </div>
      </div>
    </a>
  );
}
