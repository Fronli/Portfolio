import { ArrowUp } from 'lucide-react';
import type { NavSectionId, PortfolioData } from '../types/portfolio';

interface FooterProps {
  identity: PortfolioData['identity'];
  tagline: string;
  onNavigate: (id: NavSectionId) => void;
}

const FOOTER_LINKS: Array<{ id: NavSectionId; label: string }> = [
  { id: 'home', label: 'HOME' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'stack', label: 'STACK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'contact', label: 'CONTACT' },
];

export function Footer({ identity, tagline, onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 pt-8 pb-28 sm:pb-32 border-t border-white/[0.06]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        {/* Left Monogram + Role + Tagline */}
        <div className="space-y-2 max-w-md">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-lg font-extrabold tracking-[-0.03em] text-[#F5F5F5]">
              {identity.monogram}
              <span className="text-[#EA5826]">.</span>
            </span>
            <span className="micro-label text-[#666666]">{identity.role}</span>
          </div>
          <p className="text-xs text-[#666666] leading-relaxed">{tagline}</p>
        </div>

        {/* Right Quick Links + Back To Top */}
        <div className="flex flex-wrap items-center gap-5 shrink-0">
          <div className="flex flex-wrap items-center gap-4">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="micro-label text-[#666666] hover:text-[#F5F5F5] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="w-8 h-8 rounded-lg bg-[#161616] hover:bg-[#222222] border border-white/[0.08] hover:border-[#EA5826]/50 flex items-center justify-center text-[#A1A1A1] hover:text-[#F5F5F5] transition-colors duration-200 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
