import { useState } from 'react';
import { Compass } from 'lucide-react';

interface EarnSmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}

export function EarnSmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: EarnSmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0e1530] via-[#15183a] to-[#0a0f22] text-slate-300 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium tracking-wide text-slate-300">{fallbackTitle}</p>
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
