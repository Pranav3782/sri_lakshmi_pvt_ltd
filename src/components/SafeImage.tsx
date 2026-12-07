import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  category?: string;
}

// Fallback high-uptime images for industrial, facility, and staffing contexts
const DEFAULT_FALLBACKS: Record<string, string> = {
  general: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
  warehouse: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  housekeeping: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80',
  security: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80',
  manufacturing: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=80',
  engineering: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80',
  construction: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
  education: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80',
  retail: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80',
};

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = 'SRI LAXMI ENTERPRISES Pvt Ltd Workforce',
  className = '',
  fallbackSrc,
  category = 'general',
  onError,
  ...props
}) => {
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  React.useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  const fallback = fallbackSrc || DEFAULT_FALLBACKS[category] || DEFAULT_FALLBACKS.general;

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (!hasError && currentSrc !== fallback) {
      setHasError(true);
      setCurrentSrc(fallback);
    }
    if (onError) {
      onError(e);
    }
  };

  return (
    <img
      src={currentSrc || fallback}
      alt={alt}
      className={`${className} ${!isLoaded ? 'bg-[#E8E4DC]/60' : ''}`}
      onLoad={() => setIsLoaded(true)}
      onError={handleError}
      loading={props.loading || 'lazy'}
      {...props}
    />
  );
};
