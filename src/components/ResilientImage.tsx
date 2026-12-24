import {useState} from 'react';
import {Flame} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = '',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFE8DC] text-[#6B5B4B] dark:bg-[#231D1A] dark:text-[#C7B9A5] ${className}`}
      >
        <Flame className="h-8 w-8 stroke-[1.25] opacity-70 mb-2" aria-hidden="true" />
        <span className="font-display text-lg tracking-wide">{fallbackLabel}</span>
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
