import { useState } from 'react';
import { IceCreamCone } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-dark-surface-container via-dark-surface-container-low to-dark-background text-dark-primary p-6 text-center ${className}`}
      >
        <IceCreamCone className="w-9 h-9 opacity-80" aria-hidden="true" />
        <span className="font-headline text-lg text-dark-on-surface">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
