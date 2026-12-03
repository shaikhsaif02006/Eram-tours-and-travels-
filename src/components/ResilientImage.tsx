import { useState } from 'react';
import { Car } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-slate-100 to-blue-100 text-slate-600 p-6 text-center ${className}`}
      >
        <Car className="w-10 h-10 text-blue-700 mb-2" strokeWidth={1.5} />
        <p className="text-sm font-medium text-slate-800">{fallbackTitle || alt}</p>
        <p className="text-xs text-slate-500 mt-1">Eram Tours and Travels</p>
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
