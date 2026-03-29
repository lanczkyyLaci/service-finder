import React from 'react';
import { Tag, ArrowRight } from 'lucide-react';
import type { Ad } from '../../../ads';

interface AdCardProps {
  ad: Ad;
}

const AdCard: React.FC<AdCardProps> = ({ ad }) => {
  return (
    <div className="group border border-border-custom rounded-[24px] overflow-hidden mb-5 bg-card-bg hover:border-accent/50 transition-all duration-500 relative shadow-lg">
      <div className="h-64 relative overflow-hidden">
        <img 
          src={ad.imageUrl} 
          alt={ad.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        {/* Badge - Top Left */}
        <span className="absolute top-4 left-4 bg-accent text-bg-sidebar dark:text-black text-[11px] font-black px-3 py-1.5 rounded-full shadow-xl flex items-center gap-1.5 uppercase tracking-wider">
          <Tag size={12} fill="currentColor" />
          {ad.badge}
        </span>

        {/* Price - Top Right */}
        {ad.price && (
          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 shadow-2xl">
            <span className="text-white text-lg font-bold tracking-tight">
              {ad.price}
            </span>
          </div>
        )}

        {/* Content - Bottom area (over the image) */}
        <div className="absolute bottom-0 left-0 right-0 p-5 pt-10">
          <h3 className="text-2xl font-black mb-1.5 text-white leading-tight drop-shadow-md">
            {ad.title}
          </h3>
          <p className="text-gray-200 text-[13px] leading-snug mb-5 line-clamp-2 drop-shadow-sm font-medium">
            {ad.description}
          </p>
          
          <button className="w-full py-3.5 bg-accent hover:opacity-95 text-bg-sidebar dark:text-black font-black rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(var(--accent),0.3)] hover:shadow-[0_12px_25px_rgba(var(--accent),0.4)] active:scale-[0.98] group/btn">
            <span className="text-sm uppercase tracking-widest">Részletek</span>
            <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(AdCard);
