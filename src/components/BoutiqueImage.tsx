import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface BoutiqueImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function BoutiqueImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'Jaya Vijaya',
  loading = 'lazy',
}: BoutiqueImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#FAF7F2] text-[#665642] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-7 h-7 stroke-[1.3] mb-3 text-[#B69B71]" />
        <p className="font-display text-xl tracking-wide">{fallbackTitle}</p>
        <p className="text-xs text-[#7A6B57] mt-1 max-w-[200px] leading-relaxed">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FAF7F2] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
}
