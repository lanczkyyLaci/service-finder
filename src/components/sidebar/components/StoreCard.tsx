import React from 'react';
import { Heart, MessageSquare, Navigation, Crown } from 'lucide-react';
import type { Store } from '../../../stores';
import { services as allServices } from '../../../stores';
import StoreImage from '../../common/StoreImage';

interface StoreCardProps {
  store: Store;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: (store: Store) => void;
  onToggleFavorite: (storeId: string) => void;
  onShowOnMap: (store: Store) => void;
  onOpenReviews: (store: Store) => void;
  closingInfo: string | null;
  isCompact?: boolean;
}

const StoreCard: React.FC<StoreCardProps> = ({
  store,
  isSelected,
  isFavorite,
  onSelect,
  onToggleFavorite,
  onShowOnMap,
  onOpenReviews,
  closingInfo,
  isCompact = false
}) => {
  if (isCompact) {
    return (
      <div 
        data-store-id={store.id}
        className={`group border rounded-xl overflow-hidden mb-2 cursor-pointer transition-all duration-300 relative flex h-24 ${
          isSelected 
            ? store.isFeatured
              ? 'bg-amber-500/15 border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
              : 'bg-accent/10 border-accent shadow-[0_0_10px_rgba(var(--accent),0.1)]' 
            : store.isFeatured
              ? 'bg-amber-500/5 border-amber-500/30 hover:border-amber-500 shadow-[0_2px_8px_rgba(245,158,11,0.05)]'
              : 'bg-card-bg border-border-custom hover:border-accent'
        }`} 
        onClick={() => onSelect(store)}
      >
        <div className="w-24 shrink-0 relative overflow-hidden">
          <StoreImage 
            src={store.image} 
            alt={store.name} 
            className="w-full h-full transition-transform duration-500 group-hover:scale-110" 
          />
          <div className="absolute top-0 left-0 w-16 h-16 pointer-events-none overflow-hidden z-20">
            {store.isFeatured && (
              <div className="absolute top-0 left-0 w-[140%] h-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black text-[7px] font-black flex items-center justify-center uppercase tracking-wider shadow-lg border-b border-amber-200/30 -rotate-45 -translate-x-[32%] translate-y-[12px] gap-0.5">
                <Crown size={8} className="fill-black" />
                <span className="hidden xs:inline">Kiemelt</span>
              </div>
            )}
          </div>
          {(() => {
            if (closingInfo) {
              return <span className={`absolute top-1 left-1 bg-[#f59e0b] text-black text-[9px] font-bold px-1.5 py-0.5 rounded-lg shadow-lg z-10 ${store.isFeatured ? 'ml-10' : ''}`}>!</span>;
            }
            if (!store.openNow) {
              return <span className={`absolute top-1 left-1 bg-[#ef4444] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-lg shadow-lg z-10 ${store.isFeatured ? 'ml-10' : ''}`}>Z</span>;
            }
            return store.openNow && <span className={`absolute top-1 left-1 bg-accent text-white dark:text-black text-[9px] font-bold px-1.5 py-0.5 rounded-lg ${store.isFeatured ? 'ml-10' : ''} z-10`}>Ny</span>;
          })()}
        </div>

        <div className="flex-1 p-3 flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-start gap-2">
            <h3 className="text-[14px] font-bold m-0 leading-tight truncate">{store.name}</h3>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(store.id);
              }}
              className="p-1.5 bg-black/5 hover:bg-black/10 rounded-full transition-all active:scale-90 shrink-0"
            >
              <Heart 
                size={14} 
                className={isFavorite ? "text-red-500 fill-red-500" : "text-text-secondary"} 
              />
            </button>
          </div>

          <div className="flex flex-col gap-0.5">
            <p className="text-text-secondary text-[11px] truncate opacity-80">{store.city}, {store.address}</p>
            <div className="flex items-center gap-1 text-[#fbbf24] text-[11px] font-semibold">
              ★ {store.rating}
            </div>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className="text-accent font-bold text-[11px]">{store.distance} km</span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onShowOnMap(store);
              }}
              className="text-accent hover:underline text-[11px] font-bold uppercase tracking-wider flex items-center gap-1"
            >
              <Navigation size={10} />
              Térképen
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      data-store-id={store.id}
      className={`group border rounded-2xl overflow-hidden mb-4 cursor-pointer transition-all duration-300 relative ${
        isSelected 
          ? store.isFeatured
            ? 'bg-amber-500/15 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
            : 'bg-accent/10 border-accent shadow-[0_0_15px_rgba(var(--accent),0.2)]' 
          : store.isFeatured
            ? 'bg-amber-500/5 border-amber-500/30 hover:border-amber-500 shadow-[0_4px_12px_rgba(245,158,11,0.05)]'
            : 'bg-card-bg border-border-custom hover:border-accent'
      }`} 
      onClick={() => onSelect(store)}
    >
      <div className="h-40 relative overflow-hidden">
        <StoreImage 
          src={store.image} 
          alt={store.name} 
          className="w-full h-full transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-0 left-0 w-24 h-24 pointer-events-none overflow-hidden z-20">
          {store.isFeatured && (
            <div className="absolute top-0 left-0 w-[140%] h-6 bg-gradient-to-r from-amber-400 to-amber-600 text-black text-[9px] font-black flex items-center justify-center uppercase tracking-wider shadow-lg border-b border-amber-200/30 -rotate-45 -translate-x-[32%] translate-y-[20px] gap-1">
              <Crown size={10} className="fill-black" />
              Kiemelt
            </div>
          )}
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(store.id);
          }}
          className="absolute top-3 right-3 z-20 p-2 bg-black/40 backdrop-blur-md rounded-full hover:bg-black/60 transition-all active:scale-90"
        >
          <Heart 
            size={18} 
            className={isFavorite ? "text-red-500 fill-red-500" : "text-white"} 
          />
        </button>
        {(() => {
          if (closingInfo) {
            return <span className={`absolute top-3 left-3 bg-[#f59e0b] text-black text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-lg z-10 ${store.isFeatured ? 'ml-5' : ''}`}>{closingInfo}</span>;
          }
          if (!store.openNow) {
            return <span className={`absolute top-3 left-3 bg-[#ef4444] text-white text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-lg z-10 ${store.isFeatured ? 'ml-[2.8rem]' : ''}`}>Zárva</span>;
          }
          return store.openNow && <span className={`absolute top-3 left-3 bg-accent text-white dark:text-black text-[11px] font-bold px-2.5 py-1 rounded-xl z-10 ${store.isFeatured ? 'ml-[2.8rem]' : ''}`}>Nyitva</span>;
        })()}
        <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-xl">{store.distance} km</span>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-base font-bold m-0">{store.name}</h3>
          <div className="flex items-center gap-1 text-[#fbbf24] text-sm font-semibold">
            ★ {store.rating} <span className="text-text-secondary font-normal">({store.reviewCount})</span>
          </div>
        </div>
        <p className="text-text-secondary text-[13px] mb-1">{store.zipCode} {store.city}, {store.address}</p>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-text-secondary text-[12px] flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            {store.openHours}
          </span>
        </div>
        
        <div className="flex gap-1.5 mb-4">
          {store.services.slice(0, 3).map(s => {
            const service = allServices.find(as => as.id === s);
            const Icon = service?.icon;
            return (
              <span key={s} className="bg-bg-dark text-text-secondary text-[11px] px-2 py-0.5 rounded flex items-center gap-1 transition-colors duration-200">
                {Icon && <Icon size={10} />}
                {service?.label.split(' ')[0]}
              </span>
            );
          })}
          {store.services.length > 3 && <span className="bg-bg-dark text-text-secondary text-[11px] px-2 py-0.5 rounded transition-colors duration-200">+{store.services.length - 3}</span>}
        </div>

        <div className="flex justify-between items-center border-t border-border-custom pt-3">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onOpenReviews(store);
            }}
            className="text-text-secondary text-[13px] flex items-center gap-1.5 hover:text-text-primary transition-colors"
          >
            <MessageSquare size={14} />
            {store.reviews.length} hozzászólás
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onShowOnMap(store);
            }}
            className="bg-accent/10 dark:bg-bg-dark text-accent dark:text-text-primary border-none rounded-lg px-3 py-1.5 text-[13px] cursor-pointer hover:bg-accent hover:text-white dark:hover:text-accent transition-all font-semibold flex items-center gap-1.5 active:scale-95"
          >
            <Navigation size={14} />
            Térképen
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(StoreCard);
