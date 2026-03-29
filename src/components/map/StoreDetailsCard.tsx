import React from 'react';
import { Phone, Clock, Navigation, ExternalLink, Star, Heart, Map as MapIcon, X, Crown } from 'lucide-react';
import type { Store } from '../../stores';
import { services as allServices } from '../../stores';
import { toast } from 'sonner';
import { useDevice } from '../../hooks/useDevice';
import { Drawer } from 'vaul';
import StoreImage from '../common/StoreImage';
import WeatherDisplay from './WeatherDisplay';

interface StoreDetailsCardProps {
  store: Store;
  onClose: () => void;
  userLocation: { lat: number; lng: number } | null;
  isFavorite: boolean;
  toggleFavorite: (storeId: string) => void;
}

const StoreDetailsCard: React.FC<StoreDetailsCardProps> = ({ store, onClose, userLocation, isFavorite, toggleFavorite }) => {
  const { isMobile } = useDevice();

  const getClosingInfo = (store: Store) => {
    if (store.id === '9') return 'Bezár 50p múlva';
    
    const parts = store.openHours.split(' - ');
    if (parts.length !== 2) return null;
    
    const closingTime = parts[1];
    const [closeH, closeM] = closingTime.split(':').map(Number);
    
    const now = new Date();
    const currentH = now.getHours();
    const currentM = now.getMinutes();
    
    const closingInMinutes = (closeH * 60 + closeM) - (currentH * 60 + currentM);
    
    if (closingInMinutes > 0 && closingInMinutes <= 60) {
      return `Bezár ${closingInMinutes}p múlva`;
    }
    return null;
  };

  const handleGoogleMapsNavigation = () => {
    const fullAddress = `${store.zipCode} ${store.city}, ${store.address}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(fullAddress).then(() => {
      toast.success('Cím másolva a vágólapra!', {
        description: fullAddress,
        duration: 2000
      });
    }).catch(() => {
      console.error('Failed to copy address');
    });

    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.name + ' ' + fullAddress)}`;
    window.open(url, '_blank');
  };

  const handleWazeNavigation = () => {
    const url = `https://waze.com/ul?ll=${store.position.lat},${store.position.lng}&navigate=yes`;
    window.open(url, '_blank');
  };

  const closingSoon = getClosingInfo(store);

  const Content = (
    <div className={`bg-bg-sidebar border rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] ${isMobile ? 'h-full rounded-b-none' : ''} ${
      store.isFeatured 
        ? 'border-amber-500/50 shadow-[0_8px_30px_rgba(245,158,11,0.15)]' 
        : 'border-border-custom'
    }`}>
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <StoreImage 
          src={store.image} 
          alt={store.name} 
          className="w-full h-full transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-0 left-0 w-24 h-24 pointer-events-none overflow-hidden z-20">
          {store.isFeatured && (
            <div className="absolute top-0 left-0 w-[140%] h-6 bg-gradient-to-r from-amber-400 to-amber-600 text-black text-[9px] font-black flex items-center justify-center uppercase tracking-wider shadow-lg border-b border-amber-200/30 -rotate-45 -translate-x-[32%] translate-y-[20px] gap-1">
              <Crown size={10} className="fill-black" />
              Kiemelt
            </div>
          )}
        </div>
        <div className="absolute top-4 left-4 flex gap-2 z-10">
          {closingSoon ? (
            <span className={`bg-[#f59e0b] text-bg-dark text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-lg ${store.isFeatured ? 'ml-[2.8rem]' : ''}`}>
              {closingSoon}
            </span>
          ) : !store.openNow ? (
            <span className={`bg-[#ef4444] text-white text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-lg ${store.isFeatured ? 'ml-[2.8rem]' : ''}`}>
              Zárva
            </span>
          ) : (
            <span className={`bg-accent text-bg-dark text-[11px] font-bold px-2.5 py-1 rounded-xl shadow-lg ${store.isFeatured ? 'ml-[2.8rem]' : ''}`}>
              Nyitva
            </span>
          )}
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(store.id);
            }}
            className="bg-black/40 backdrop-blur-md p-1.5 rounded-full hover:bg-black/60 transition-all active:scale-90"
          >
            <Heart 
              size={20} 
              className={isFavorite ? "text-red-500 fill-red-500" : "text-white"} 
            />
          </button>
          {!isMobile && (
            <button 
              onClick={onClose}
              className="bg-black/40 backdrop-blur-md text-white p-1.5 rounded-full hover:bg-black/60 transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-2">
          <Star size={16} className="text-[#fbbf24] fill-[#fbbf24]" />
          <span className="text-white font-bold text-sm">{store.rating}</span>
          <span className="text-white/60 text-sm font-normal">({store.reviewCount} értékelés)</span>
        </div>
      </div>

      {!userLocation && (
        <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border-y border-orange-500/20">
          <Navigation size={24} className="text-orange-500" />
          <span className="text-[12px] text-orange-500 font-medium italic">  A helyadatokhoz való hozzáférés nincs engedélyezve. Kérjük, engedélyezze a böngészőben.</span>
        </div>
      )}
      <div className="p-6 overflow-y-auto stores-list-scrollbar flex-1">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-text-primary mb-1">{store.name}</h2>
          <p className="text-text-secondary text-sm">{store.zipCode} {store.city}, {store.address}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className={`p-4 rounded-2xl border ${
            store.isFeatured 
              ? 'bg-amber-500/5 border-amber-500/20' 
              : 'bg-card-bg border-border-custom'
          }`}>
            <div className="flex items-center gap-2 text-text-secondary mb-1">
              <Navigation size={14} className={store.isFeatured ? 'text-amber-500' : 'text-accent'} />
              <span className="text-[11px] font-semibold uppercase tracking-wider">Távolság</span>
            </div>
            <div className="text-text-primary font-bold text-base">
                {userLocation && store.distance ? (
                    `${store.distance} km`
                ) : (
                    <span className="text-text-secondary">-- km</span>
                )}
            </div>
          </div>
          <div className={`p-4 rounded-2xl border ${
            store.isFeatured 
              ? 'bg-amber-500/5 border-amber-500/20' 
              : 'bg-card-bg border-border-custom'
          }`}>
            <div className="flex items-center gap-2 text-text-secondary mb-1">
              <Clock size={14} className={store.isFeatured ? 'text-amber-500' : 'text-accent'} />
              <span className="text-[11px] font-semibold uppercase tracking-wider">Nyitvatartás</span>
            </div>
            <div className="text-text-primary font-bold text-base">{store.openHours}</div>
          </div>

          {isMobile && (
              <div className='grid grid-cols-1 gap-3 col-span-2'>
                <WeatherDisplay
                    lat={store.position.lat}
                    lng={store.position.lng}
                    label={`Időjárás: ${store.name}`}
                />
              </div>
          )}
        </div>


        <div className="mb-6">
          <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider mb-3 block">Szolgáltatások</span>
          <div className="flex flex-wrap gap-2">
            {store.services.map(s => {
              const service = allServices.find(as => as.id === s);
              return (
                <span key={s} className={`text-[12px] px-3 py-1 rounded-full font-bold ${
                  store.isFeatured 
                    ? 'bg-amber-500/15 text-amber-500' 
                    : 'bg-accent/10 text-accent'
                }`}>
                  {service?.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <a 
            href={`tel:${store.phone}`}
            className={`flex-1 font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
            store.isFeatured 
              ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-black hover:from-amber-500 hover:to-amber-700' 
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}>
            <Phone size={18} />
            Hívás: {store.phone}
          </a>

          <div className='grid grid-cols-12 gap-3'>
            <button className={`flex-1 font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] col-span-10 ${
                store.isFeatured
                    ? 'bg-amber-500/10 border border-amber-500/30 text-amber-500 hover:bg-amber-500/20'
                    : 'bg-card-bg border border-border-custom text-text-primary hover:bg-border-custom'
            }`}>
              Időpont foglalás
            </button>
            <button className={`w-[56px] h-[56px] border rounded-2xl flex items-center justify-center transition-all active:scale-[0.98] ${
                store.isFeatured
                    ? 'bg-amber-500/5 border-amber-500/30 text-amber-500 hover:border-amber-500 hover:bg-amber-500/10'
                    : 'bg-card-bg hover:bg-border-custom text-text-primary border-border-custom'
            }`}>
              <ExternalLink size={20} />
            </button>
          </div>

          <div>
            <p className='text-text-secondary text-xs font-medium flex items-center justify-center text-center mb-4'>Válaszd ki melyik alkalmazással szeretnél eljutni a szervizhez. Az útvonal automatikusan betöltődik.</p>
            <div className="flex gap-3">
              <button
                  onClick={handleGoogleMapsNavigation}
                  className="flex-1 bg-card-bg hover:bg-border-custom border border-border-custom text-text-primary font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                <MapIcon size={18} className="text-[#4285F4]" />
                Google Maps
              </button>
              {isMobile && (
                  <button
                      onClick={handleWazeNavigation}
                      className="flex-1 bg-card-bg hover:bg-border-custom border border-border-custom text-text-primary font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  >
                    <div className="w-5 h-5 flex items-center justify-center">
                      <svg viewBox="0 0 30 30" className="w-full h-full fill-[#33CCFF]">
                        <path d="M25.323,14.653c0,6.012-4.871,10.887-10.88,10.887c-1.385,0-2.704-0.259-3.918-0.732l-3.327,1.062l1.012-3.232 C6.32,20.841,5.176,18.472,5.176,15.86c0-6.012,4.871-10.887,10.88-10.887C22.065,4.973,26.936,9.847,25.323,14.653z M16.791,9.398 c-0.672,0-1.218,0.546-1.218,1.218s0.546,1.218,1.218,1.218c0.672,0,1.218-0.546,1.218-1.218S17.464,9.398,16.791,9.398z M10.428,9.398c-0.672,0-1.218,0.546-1.218,1.218s0.546,1.218,1.218,1.218c0.672,0,1.218-0.546,1.218-1.218 S11.1,9.398,10.428,9.398z M18.435,17.434c-1.127,1.134-2.83,1.701-5.11,1.701c-2.279,0-3.982-0.567-5.109-1.701 c-0.199-0.2-0.199-0.523,0-0.724c0.199-0.2,0.523-0.2,0.722,0c0.88,0.884,2.274,1.325,4.387,1.325c2.113,0,3.507-0.441,4.387-1.325 c0.199-0.2,0.523-0.2,0.722,0C18.634,16.911,18.634,17.234,18.435,17.434z"/>
                      </svg>
                    </div>
                    Waze
                  </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Drawer.Root open={!!store} onOpenChange={(open) => !open && onClose()} shouldScaleBackground={false}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/40 z-[120] backdrop-blur-sm" />
          <Drawer.Content className="bg-bg-sidebar flex flex-col rounded-t-[32px] h-[85dvh] fixed bottom-0 left-0 right-0 z-[130] outline-none">
            <div className="flex-1 overflow-hidden relative">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-1.5 rounded-full bg-white/40 backdrop-blur-md z-[150] pointer-events-none" />
              {Content}
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    );
  }

  return (
    <div className="absolute bottom-10 z-[70] transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 right-20 w-[380px]">
      {Content}
    </div>
  );
};

export default StoreDetailsCard;
