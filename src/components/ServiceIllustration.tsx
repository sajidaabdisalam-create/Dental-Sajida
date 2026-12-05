export function ServiceIllustration({iconKey}: {iconKey: string}) {
  const common = 'w-9 h-9 text-[#0D9488]';

  switch (iconKey) {
    case 'scan':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M5 11V7a2 2 0 0 1 2-2h4M25 5h4a2 2 0 0 1 2 2v4M31 25v4a2 2 0 0 1-2 2h-4M11 31H7a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M13 12.5c-1.7 0-2.8 1.5-2.5 3.6.3 2.7 1.5 7.4 3.1 7.4 1.1 0 1.6-2.7 4.4-2.7s3.3 2.7 4.4 2.7c1.6 0 2.8-4.7 3.1-7.4.3-2.1-.8-3.6-2.5-3.6-1.5 0-2.8 1-5 1s-3.5-1-5-1Z" stroke="#0284C7" strokeWidth="1.7" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M18 6l2.2 6.3L26.5 14.5l-6.3 2.2L18 23l-2.2-6.3L9.5 14.5l6.3-2.2L18 6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M27 23l1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1L27 23ZM9 22l.9 2.3 2.3.9-2.3.9L9 28.4l-.9-2.3-2.3-.9 2.3-.9L9 22Z" stroke="#0284C7" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="1.8" />
          <path d="M18 5v3M18 28v3M5 18h3M28 18h3M8.8 8.8l2.1 2.1M25.1 25.1l2.1 2.1M27.2 8.8l-2.1 2.1M10.9 25.1l-2.1 2.1" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M18 5l10 4v8c0 6.8-4.3 12.2-10 14-5.7-1.8-10-7.2-10-14V9l10-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 18l3 3 5.5-6" stroke="#0284C7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'microscope':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M14 7l5 2-4 10-5-2 4-10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M18 14c4.5 1.5 7 5 7 9.5 0 2.5-1 4.5-3 6.5M9 30h18M11 23h7" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'implant':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M12.5 7c-1.8 0-3 1.4-2.7 3.3.3 2 1.1 4.7 3 4.7h10.4c1.9 0 2.7-2.7 3-4.7.3-1.9-.9-3.3-2.7-3.3-1.5 0-3.1 1-5.5 1s-4-1-5.5-1Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M14.5 15v13l3.5 2 3.5-2V15M13.5 19.5h9M14 23.5h8" stroke="#0284C7" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'align':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M6 18h24" stroke="#0284C7" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="7" y="13" width="6" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
          <rect x="15" y="12" width="6" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
          <rect x="23" y="13" width="6" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M18 29s-9.5-5.8-9.5-13.2A5.5 5.5 0 0 1 18 12.1a5.5 5.5 0 0 1 9.5 3.7C27.5 23.2 18 29 18 29Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14.5 18.5c1.5 1.5 5.5 1.5 7 0" stroke="#0284C7" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'scissors':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M12.5 10c-2.2 0-3.5 2-3.2 4.6.4 3.4 2 9.4 4.1 9.4 1.3 0 2-3.3 4.6-3.3s3.3 3.3 4.6 3.3c2.1 0 3.7-6 4.1-9.4.3-2.6-1-4.6-3.2-4.6-1.9 0-3.5 1.2-5.5 1.2S14.4 10 12.5 10Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M18 26v5m0 0-2.5-2.5M18 31l2.5-2.5" stroke="#0284C7" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={common} aria-hidden="true">
          <path d="M8 25l2-13 8 6 8-6 2 13H8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M10 29h16" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
