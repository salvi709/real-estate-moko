import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Architectural Monograph',
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-stone via-warm-ivory to-stone-border/60 text-espresso p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-antique-brass-dark text-[32px] mb-1" aria-hidden="true">
          architecture
        </span>
        <span className="font-headline text-title-lg text-espresso">{fallbackTitle}</span>
        <span className="font-body text-body-sm text-muted-taupe max-w-xs mt-1 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
