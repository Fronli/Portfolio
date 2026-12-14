interface SectionDividerProps {
  leftLabel: string;
  rightLabel: string;
}

export function SectionDivider({ leftLabel, rightLabel }: SectionDividerProps) {
  return (
    <div className="flex items-center gap-4 py-2 select-none" aria-hidden="true">
      <div className="flex items-center gap-2.5 shrink-0">
        <span className="w-1.5 h-1.5 rounded-full bg-[#EA5826]" />
        <span className="micro-label text-[#8A8A8A] font-medium">{leftLabel}</span>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-[#EA5826]/30 via-white/[0.07] to-white/[0.04]" />
      <span className="micro-label text-[#555555] shrink-0">{rightLabel}</span>
    </div>
  );
}
