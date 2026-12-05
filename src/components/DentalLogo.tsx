import {useState} from 'react';

export function DentalLogo({className = 'w-8 h-8'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#EFFAF6" />
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="9.25"
        stroke="#0D9488"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M12.5 10.5C10.3 10.5 8.8 12.4 9.1 15.1C9.5 18.7 11.1 25.5 13.4 25.5C14.8 25.5 15.4 21.6 18 21.6C20.6 21.6 21.2 25.5 22.6 25.5C24.9 25.5 26.5 18.7 26.9 15.1C27.2 12.4 25.7 10.5 23.5 10.5C21.6 10.5 20 11.8 18 11.8C16 11.8 14.4 10.5 12.5 10.5Z"
        stroke="#0D9488"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 15.5C15.5 16.5 20.5 16.5 21.5 15.5"
        stroke="#0284C7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`bg-gradient-to-br from-[#EEF7FA] via-[#F7FBFD] to-[#EFFAF6] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <DentalLogo className="w-12 h-12 mb-3" />
        {fallbackTitle ? (
          <span className="text-xs font-medium text-[#4A6572] max-w-[18ch]">
            {fallbackTitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
