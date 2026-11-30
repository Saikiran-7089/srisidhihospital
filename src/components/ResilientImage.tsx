import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  variant?: 'card' | 'logo';
  hideOnError?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'local_hospital',
  fallbackLabel,
  variant = 'card',
  hideOnError = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (hideOnError) {
      return null;
    }

    if (variant === 'logo') {
      return (
        <div
          className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0"
          role="img"
          aria-label={alt}
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {fallbackIcon}
          </span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-high text-secondary p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[36px] text-primary mb-1.5" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="text-xs font-semibold text-on-surface-variant max-w-[200px] leading-snug">
          {fallbackLabel || alt}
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
