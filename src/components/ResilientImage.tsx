import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'ARCHIVE STILL',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center bg-surface-container text-on-surface-variant p-6 text-center select-none ${className}`}
      >
        <div className="w-10 h-10 border border-outline mb-4 flex items-center justify-center">
          <span className="w-2 h-2 bg-primary" aria-hidden="true" />
        </div>
        <span className="font-label text-label-sm uppercase tracking-widest text-on-surface">
          {fallbackLabel}
        </span>
        <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant mt-2">
          NOIR // LONDON
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
