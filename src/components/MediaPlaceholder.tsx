import { useState } from 'react';
import { Cpu, Server, Terminal } from 'lucide-react';
import { resolveBannerAsset } from '../data/portfolio';

interface MediaPlaceholderProps {
  bannerPath: string;
  alt: string;
  label: string;
  category: string;
  projectId: string;
  className?: string;
}

export function MediaPlaceholder({
  bannerPath,
  alt,
  label,
  category,
  projectId,
  className = '',
}: MediaPlaceholderProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolveBannerAsset(bannerPath);

  if (resolvedSrc && !failed) {
    return (
      <img
        src={resolvedSrc}
        alt={alt}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover object-top ${className}`}
        loading="lazy"
      />
    );
  }

  const renderGlyph = () => {
    if (projectId === 'proxmox-homelab') {
      return <Server className="w-5 h-5 text-[#EA5826]" strokeWidth={1.5} />;
    }
    if (projectId === 'simple-heap-allocator') {
      return <Cpu className="w-5 h-5 text-[#EA5826]" strokeWidth={1.5} />;
    }
    return <Terminal className="w-5 h-5 text-[#EA5826]" strokeWidth={1.5} />;
  };

  return (
    <div
      className={`relative w-full h-full placeholder-grid flex flex-col items-center justify-center p-6 select-none overflow-hidden ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Minimal monochrome terminal header dots */}
      <div className="absolute top-3.5 left-4 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-white/10" />
        <span className="w-2 h-2 rounded-full bg-white/10" />
        <span className="w-2 h-2 rounded-full bg-white/10" />
      </div>
      <div className="absolute top-3.5 right-4 font-mono text-[10px] tracking-[0.12em] text-[#555555] uppercase">
        {category}
      </div>

      {/* Monochrome architectural module preview */}
      <div className="w-full max-w-[290px] rounded-xl border border-white/[0.08] bg-[#161616]/95 p-4 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-lg bg-[#202020] border border-white/[0.06] flex items-center justify-center shrink-0">
            {renderGlyph()}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#F5F5F5] truncate">{label}</p>
            <p className="font-mono text-[10px] text-[#666666] truncate mt-0.5">
              {bannerPath}
            </p>
          </div>
        </div>
        <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
          <div className="h-1.5 w-2/3 rounded-sm bg-white/10" />
          <div className="h-1.5 w-full rounded-sm bg-white/[0.05]" />
          <div className="h-1.5 w-4/5 rounded-sm bg-white/[0.04]" />
        </div>
      </div>
    </div>
  );
}
