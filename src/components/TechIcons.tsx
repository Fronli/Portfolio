import type { TechIconKey } from '../types/portfolio';

interface TechIconProps {
  iconKey: TechIconKey;
  className?: string;
}

export function TechIcon({ iconKey, className = 'w-7 h-7' }: TechIconProps) {
  switch (iconKey) {
    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#3178C6" />
          <text
            x="16.5"
            y="22.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="12.5"
          >
            TS
          </text>
        </svg>
      );

    case 'bun':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="17.5" rx="10.5" ry="8.5" fill="#FBF0DF" />
          <circle cx="12.5" cy="16.5" r="1.4" fill="#1A1A1A" />
          <circle cx="19.5" cy="16.5" r="1.4" fill="#1A1A1A" />
          <path
            d="M14.2 19.5C14.8 20.4 17.2 20.4 17.8 19.5"
            stroke="#EA5826"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4.5L26 10.25V21.75L16 27.5L6 21.75V10.25L16 4.5Z"
            stroke="#68A063"
            strokeWidth="1.8"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#68A063"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="9.5"
          >
            JS
          </text>
        </svg>
      );

    case 'express':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="4" stroke="#D4D4D4" strokeWidth="1.5" />
          <text
            x="16"
            y="19.8"
            textAnchor="middle"
            fill="#F5F5F5"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="10.5"
          >
            EX
          </text>
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.8 5.5C11.5 5.5 11.8 7.4 11.8 7.4V9.8H16V10.6H10.2C10.2 10.6 7 10.2 7 15.2C7 20.2 9.8 19.9 9.8 19.9H11.5V17.4C11.5 17.4 11.4 14.6 14.2 14.6H18.4C18.4 14.6 20.8 14.6 20.8 12.2V8.2C20.8 8.2 21.2 5.5 15.8 5.5Z"
            fill="#4B8BBE"
          />
          <path
            d="M16.2 26.5C20.5 26.5 20.2 24.6 20.2 24.6V22.2H16V21.4H21.8C21.8 21.4 25 21.8 25 16.8C25 11.8 22.2 12.1 22.2 12.1H20.5V14.6C20.5 14.6 20.6 17.4 17.8 17.4H13.6C13.6 17.4 11.2 17.4 11.2 19.8V23.8C11.2 23.8 10.8 26.5 16.2 26.5Z"
            fill="#FFD43B"
          />
          <circle cx="13.8" cy="8.2" r="1" fill="#161616" />
          <circle cx="18.2" cy="23.8" r="1" fill="#161616" />
        </svg>
      );

    case 'cpp':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4.5L26 10.25V21.75L16 27.5L6 21.75V10.25L16 4.5Z"
            stroke="#659AD2"
            strokeWidth="1.7"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#9CC3EB"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="9.5"
          >
            C++
          </text>
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="9.5" rx="9" ry="4" stroke="#699ECA" strokeWidth="1.7" />
          <path
            d="M7 9.5V22.5C7 24.7 11 26.5 16 26.5C21 26.5 25 24.7 25 22.5V9.5"
            stroke="#699ECA"
            strokeWidth="1.7"
          />
          <path
            d="M7 16C7 18.2 11 20 16 20C21 20 25 18.2 25 16"
            stroke="#699ECA"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'prisma':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.4 5L24.5 22.8L12.6 26.5L7.5 21.2L16.4 5Z"
            stroke="#E5E5E5"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16.4 5L12.6 26.5" stroke="#EA5826" strokeWidth="1.5" />
        </svg>
      );

    case 'redis':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 7L26 11.5L16 16L6 11.5L16 7Z"
            stroke="#DC382D"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M6 16L16 20.5L26 16"
            stroke="#DC382D"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 20.5L16 25L26 20.5"
            stroke="#DC382D"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'linux':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="7" width="22" height="18" rx="3.5" stroke="#E5E5E5" strokeWidth="1.6" />
          <path
            d="M10 13.5L13.5 16.5L10 19.5"
            stroke="#EA5826"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.5 19.5H21" stroke="#E5E5E5" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'proxmox':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M8.5 10L14.5 16L8.5 22"
            stroke="#EA5826"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.5 10L17.5 16L23.5 22"
            stroke="#EA5826"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 7.5L16 12.5L21 7.5"
            stroke="#D4D4D4"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 24.5L16 19.5L21 24.5"
            stroke="#D4D4D4"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="13" width="3.5" height="3.2" rx="0.6" fill="#2496ED" />
          <rect x="11.5" y="13" width="3.5" height="3.2" rx="0.6" fill="#2496ED" />
          <rect x="16" y="13" width="3.5" height="3.2" rx="0.6" fill="#2496ED" />
          <rect x="11.5" y="9" width="3.5" height="3.2" rx="0.6" fill="#2496ED" />
          <rect x="16" y="9" width="3.5" height="3.2" rx="0.6" fill="#2496ED" />
          <path
            d="M5.5 17.5H23.2C24.4 17.5 25.5 16.9 26.2 16C26.9 16.8 27 18.2 26.4 19.3C25.3 21.8 22.1 24 16.8 24C10.4 24 6 21.2 5.5 17.5Z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'nginx':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4.5L26 10.25V21.75L16 27.5L6 21.75V10.25L16 4.5Z"
            stroke="#009639"
            strokeWidth="1.7"
          />
          <path
            d="M12.2 20.5V11.5L19.8 20.5V11.5"
            stroke="#009639"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'cloudflare':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M9.5 22H23.2C25 22 26.5 20.6 26.5 18.8C26.5 17.2 25.3 15.8 23.7 15.6C23.3 12.4 20.6 10 17.3 10C14.4 10 11.9 11.9 11.1 14.5C8.5 14.7 6.5 16.8 6.5 19.3C6.5 20.8 7.8 22 9.5 22Z"
            stroke="#F38020"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="11" cy="9.5" r="2.3" stroke="#F05032" strokeWidth="1.8" />
          <circle cx="11" cy="22.5" r="2.3" stroke="#F05032" strokeWidth="1.8" />
          <circle cx="21" cy="14" r="2.3" stroke="#F05032" strokeWidth="1.8" />
          <path d="M11 11.8V20.2" stroke="#F05032" strokeWidth="1.8" />
          <path
            d="M21 16.3C21 19 18.5 20.5 13.3 21.5"
            stroke="#F05032"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'burpsuite':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 5.5V11L11.5 15H16V17H20.5L16 21V26.5"
            stroke="#FF6633"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="6" y="6" width="20" height="20" rx="4" stroke="#FF6633" strokeWidth="1.3" strokeOpacity="0.45" />
        </svg>
      );

    case 'wireshark':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 22H25.5"
            stroke="#5BA8D6"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M10 22C10.5 15 15 9.5 21.5 9C18.5 13.5 19 18.2 21.5 22"
            stroke="#5BA8D6"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'wazuh':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 5.5L24.5 9V15.5C24.5 21 20.8 25 16 26.8C11.2 25 7.5 21 7.5 15.5V9L16 5.5Z"
            stroke="#00A9E5"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 15.5L14.5 18.5L20.5 12.5"
            stroke="#00A9E5"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
