import React, { useState } from 'react';
import { ImageOff, Car } from 'lucide-react';

interface StoreImageProps {
  src: string;
  alt: string;
  className?: string;
  showText?: boolean;
}

const StoreImage: React.FC<StoreImageProps> = ({ src, alt, className = "", showText = true }) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  // Ha nincs megadva URL, vagy korábban hiba történt a betöltésnél
  if (!src || error) {
    return (
      <div className={`flex flex-col items-center justify-center bg-bg-dark border border-border-custom/30 text-text-secondary gap-2 p-4 ${className}`}>
        <div className="relative">
          <Car size={32} className="opacity-20" />
          <ImageOff size={16} className="absolute -top-1 -right-1 text-accent opacity-80" />
        </div>
        {showText && <span className="text-[10px] font-medium uppercase tracking-wider opacity-60">Nincs kép</span>}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {loading && (
        <div className="absolute inset-0 bg-bg-dark animate-pulse flex items-center justify-center">
          <Car size={24} className="opacity-10" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
      />
    </div>
  );
};

export default StoreImage;
