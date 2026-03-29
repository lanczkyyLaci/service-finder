import React, { type ReactElement, type RefObject } from 'react';
import { Car, Navigation } from 'lucide-react';
import type { Store } from '../../../stores';
import StoreImage from '../../common/StoreImage';

interface SidebarSearchProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  showDropdown: boolean;
  setShowDropdown: (value: boolean) => void;
  selectedIndex: number;
  setSelectedIndex: (index: number) => void;
  dropdownRef: RefObject<HTMLDivElement | null>;
  filteredStores: Store[];
  handleSelectStore: (store: Store) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  highlightMatch: (text: string, query: string) => ReactElement;
  handleGetCurrentLocation: () => void;
  isLocating: boolean;
  userLocation: { lat: number; lng: number } | null;
}

const SidebarSearch: React.FC<SidebarSearchProps> = ({
  searchTerm,
  setSearchTerm,
  showDropdown,
  setShowDropdown,
  selectedIndex,
  setSelectedIndex,
  dropdownRef,
  filteredStores,
  handleSelectStore,
  handleKeyDown,
  highlightMatch,
  handleGetCurrentLocation,
  isLocating,
  userLocation
}) => {
  return (
    <div className="px-4 sm:px-6 py-4 sm:py-5 flex flex-col gap-3 relative z-[110] bg-bg-sidebar flex-none">
      <div className="relative">
        <input 
          type="text" 
          className="w-full bg-card-bg border border-border-custom rounded-xl py-3 pl-4 pr-10 text-text-primary text-[16px] md:text-sm box-border focus:border-accent focus:outline-none" 
          placeholder="Cím, város vagy szerviz neve..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={(e) => {
            setShowDropdown(true);
            setSelectedIndex(-1);
            // Mobil eszközökön megakadályozzuk az automatikus görgetést fókuszkor,
            // ami gyakran "ugrást" okoz a nézetben.
            if (window.innerWidth < 768) {
              const target = e.target;
              setTimeout(() => {
                target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
              }, 300);
            }
          }}
          onBlur={() => setTimeout(() => {
            setShowDropdown(false);
            setSelectedIndex(-1);
          }, 200)}
          onKeyDown={handleKeyDown}
        />
        {searchTerm.length > 0 && (
          <button 
            onClick={() => setSearchTerm('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-bg-dark text-text-secondary transition-colors"
            title="Keresés törlése"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        )}
        {showDropdown && searchTerm.length > 0 && (
          <div 
            ref={dropdownRef}
            className="absolute top-full left-0 right-0 mt-2 bg-card-bg border border-border-custom rounded-xl overflow-hidden z-[120] shadow-2xl max-h-[300px] overflow-y-auto stores-list-scrollbar"
          >
            {filteredStores.length > 0 ? (
              filteredStores.map((store, index) => (
                <div 
                  key={store.id} 
                  className={`p-3 cursor-pointer flex items-center gap-3 border-b border-border-custom/50 last:border-b-0 transition-colors duration-150 border-l-4 ${
                    selectedIndex === index 
                      ? 'bg-bg-dark border-l-accent' 
                      : 'hover:bg-bg-dark border-l-transparent'
                  }`}
                  onClick={() => handleSelectStore(store)}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <StoreImage 
                    src={store.image} 
                    alt={store.name} 
                    className="w-12 h-12 rounded-lg flex-shrink-0" 
                    showText={false}
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">{highlightMatch(store.name, searchTerm)}</div>
                    <div className="text-text-secondary text-[12px] truncate">
                      {highlightMatch(`${store.zipCode} ${store.city}, ${store.address}`, searchTerm)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 flex flex-col items-center justify-center gap-3 text-center">
                <div className="w-16 h-16 bg-bg-dark rounded-full flex items-center justify-center text-text-secondary">
                  <Car size={32} />
                </div>
                <div>
                  <div className="text-text-primary font-bold text-base mb-1">Nincs találat</div>
                  <div className="text-text-secondary text-sm px-4">Próbáljon más keresési feltételeket</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {!userLocation && (
          <button
              onClick={handleGetCurrentLocation}
              disabled={isLocating}
              className={`w-full bg-transparent border border-border-custom rounded-xl p-3 text-text-primary text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200 hover:bg-card-bg ${isLocating ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <svg className={isLocating ? 'animate-spin' : ''} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isLocating ? (
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              ) : (
                  <><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></>
              )}
            </svg>
            {isLocating ? 'Meghatározás...' : 'Jelenlegi pozícióm'}
          </button>
      )}
      {!userLocation && (
        <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border-y border-orange-500/20 rounded-xl">
          <Navigation size={34} className="text-orange-500" />
          <span className="text-[12px] text-orange-500 font-medium italic">
            A helyadatokhoz való hozzáférés nincs engedélyezve. Kérjük, engedélyezze a böngészőben, hogy a rendszer automatikusan távolság alapján szűrje a találatokat.
          </span>
        </div>
      )}
    </div>
  );
};

export default React.memo(SidebarSearch);
