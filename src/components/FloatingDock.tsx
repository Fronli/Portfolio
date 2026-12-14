import { Folder, Home, Layers, Mail, User } from 'lucide-react';
import type { NavSectionId } from '../types/portfolio';

interface FloatingDockProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

const NAV_ITEMS: Array<{
  id: NavSectionId;
  label: string;
  Icon: typeof Home;
}> = [
  { id: 'home', label: 'HOME', Icon: Home },
  { id: 'projects', label: 'PROJECTS', Icon: Folder },
  { id: 'stack', label: 'STACK', Icon: Layers },
  { id: 'about', label: 'ABOUT', Icon: User },
  { id: 'contact', label: 'CONTACT', Icon: Mail },
];

export function FloatingDock({ activeSection, onNavigate }: FloatingDockProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-24px)]"
    >
      <div className="flex items-center gap-1 rounded-full bg-[#1C1C1C]/85 backdrop-blur-md border border-white/10 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)]">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(id);
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center gap-2 rounded-full px-3 sm:px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-all duration-200 ease-out whitespace-nowrap ${
                isActive
                  ? 'bg-[#EA5826] text-white font-semibold'
                  : 'text-[#8A8A8A] hover:text-[#F5F5F5] hover:bg-white/[0.04]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
              <span className={isActive ? 'inline' : 'hidden sm:inline'}>{label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
