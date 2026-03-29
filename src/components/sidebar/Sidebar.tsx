import { Car, Heart, ArrowUp, LayoutGrid, List } from 'lucide-react';
import type { Store } from '../../stores';
import React, { useState, type RefObject, type ReactElement, useCallback, useMemo, lazy, Suspense } from 'react';
import { useDevice } from '../../hooks/useDevice';

const ReviewDrawer = lazy(() => import('./ReviewDrawer'));

// Alkomponensek importálása
import SidebarHeader from './components/SidebarHeader';
import SidebarTabs from './components/SidebarTabs';
import SidebarSearch from './components/SidebarSearch';
import FiltersSection from './components/FiltersSection';
import StoreCard from './components/StoreCard';
import AdCard from './components/AdCard';
import NewsCard from './components/NewsCard';
import { ads } from '../../ads';
import { news } from '../../news';

interface SidebarProps {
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
  activeServices: string[];
  toggleService: (serviceId: string) => void;
  userLocation: { lat: number; lng: number } | null;
  setSelectedStore: (store: Store | null) => void;
  favoriteStoreIds: string[];
  toggleFavorite: (storeId: string) => void;
  onShowOnMap: (store: Store) => void;
  selectedStore: Store | null;
  setIsSidebarOpen: (value: boolean) => void;
  showOnlyOpen: boolean;
  setShowOnlyOpen: (value: boolean) => void;
  showOnlyExpress: boolean;
  setShowOnlyExpress: (value: boolean) => void;
  showOnlyFeatured: boolean;
  setShowOnlyFeatured: (value: boolean) => void;
  sortByRating: boolean;
  setSortByRating: (value: boolean) => void;
  sortByReviews: boolean;
  setSortByReviews: (value: boolean) => void;
  distanceRange: number;
  setDistanceRange: (value: number) => void;
  isCompactView: boolean;
  setIsCompactView: (value: boolean) => void;
  clearFilters: () => void;
}

const Sidebar = ({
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
  activeServices,
  toggleService,
  userLocation,
  setSelectedStore,
  favoriteStoreIds,
  toggleFavorite,
  onShowOnMap,
  selectedStore,
  setIsSidebarOpen,
  showOnlyOpen,
  setShowOnlyOpen,
  showOnlyExpress,
  setShowOnlyExpress,
  showOnlyFeatured,
  setShowOnlyFeatured,
  sortByRating,
  setSortByRating,
  sortByReviews,
  setSortByReviews,
  distanceRange,
  setDistanceRange,
  isCompactView,
  setIsCompactView,
  clearFilters,
}: SidebarProps) => {
  const { isMobile } = useDevice();
  const [reviewStore, setReviewStore] = useState<Store | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const storesListRef = React.useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(10);
  const [activeTab, setActiveTab] = useState<'all' | 'favorites' | 'ads' | 'news'>('all');

  const allFilteredStores = useMemo(() => {
    return activeTab === 'all' 
      ? filteredStores 
      : filteredStores.filter(s => favoriteStoreIds.includes(s.id));
  }, [activeTab, filteredStores, favoriteStoreIds]);

  const displayStores = useMemo(() => {
    return allFilteredStores.slice(0, visibleCount);
  }, [allFilteredStores, visibleCount]);

  const hasMore = allFilteredStores.length > visibleCount;

  // Görgetés figyelése a "Vissza a tetejére" gombhoz és lazy loadinghoz
  React.useEffect(() => {
    const listElement = storesListRef.current;
    if (!listElement) return;

    const handleScroll = () => {
      // Görgetés a tetejére gomb láthatósága
      if (listElement.scrollTop > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Lazy loading: ha a lista aljára érünk (vagy közelébe)
      const { scrollTop, scrollHeight, clientHeight } = listElement;
      if (scrollTop + clientHeight >= scrollHeight - 300) {
        setVisibleCount(prev => prev + 10);
      }
    };

    handleScroll();
    listElement.addEventListener('scroll', handleScroll);
    return () => listElement.removeEventListener('scroll', handleScroll);
  }, []); // Elegendő egyszer feliratkozni, a listElement ref-ben van

  const scrollToTop = useCallback(() => {
    storesListRef.current?.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  // Automatikus sidebar bezárás hozzászólások megnyitásakor
  React.useEffect(() => {
    if (!isMobile) {
      if (reviewStore !== null) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    }
  }, [reviewStore, setIsSidebarOpen, isMobile]);

  const [hasNewFavorites, setHasNewFavorites] = useState(false);
  const prevFavoriteCount = React.useRef(favoriteStoreIds.length);

  // Értesítés kezelése új kedvencnél
  React.useEffect(() => {
    if (favoriteStoreIds.length > prevFavoriteCount.current) {
      if (activeTab !== 'favorites') {
        setHasNewFavorites(true);
      }
    }
    prevFavoriteCount.current = favoriteStoreIds.length;
  }, [favoriteStoreIds, activeTab]);

  // Értesítés törlése a fülre kattintáskor és számláló reset
  React.useEffect(() => {
    if (activeTab === 'favorites') {
      setHasNewFavorites(false);
    }
    // Új fül esetén reseteljük a betöltött elemek számát
    setVisibleCount(10);
  }, [activeTab]);

  // Számláló resetelése keresés vagy szűrők változásakor
  React.useEffect(() => {
    setVisibleCount(10);
    // Görgetés vissza a tetejére, ha új keresés indul, 
    // de csak ha asztali nézetben vagyunk, hogy mobil fókuszkor ne ugorjon a nézet.
    if (storesListRef.current && !isMobile) {
      storesListRef.current.scrollTop = 0;
    }
  }, [searchTerm, activeServices, showOnlyOpen, showOnlyExpress, sortByRating, sortByReviews, isMobile]);

  // Görgetés a kiválasztott üzlethez a listában
  const prevSelectedStoreId = React.useRef<string | null>(null);
  React.useEffect(() => {
    if (selectedStore && storesListRef.current && selectedStore.id !== prevSelectedStoreId.current) {
      prevSelectedStoreId.current = selectedStore.id;
      const storeIndex = allFilteredStores.findIndex(s => s.id === selectedStore.id);
      
      // Ha az üzlet benne van a szűrt listában, de még nem látható (lazy loading)
      if (storeIndex !== -1 && storeIndex >= visibleCount) {
        setVisibleCount(storeIndex + 1);
        // Várunk egy kicsit, hogy a React kirajzolja az új elemeket
        setTimeout(() => {
          const storeElement = storesListRef.current?.querySelector(`[data-store-id="${selectedStore.id}"]`) as HTMLElement;
          if (storeElement) {
            storeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }, 100);
        return;
      }

      const storeElement = storesListRef.current.querySelector(`[data-store-id="${selectedStore.id}"]`) as HTMLElement;
      if (storeElement) {
        storeElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    } else if (!selectedStore) {
      prevSelectedStoreId.current = null;
    }
  }, [selectedStore, allFilteredStores, visibleCount]);

  const getClosingInfo = useCallback((store: Store) => {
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
  }, []);

  return (
    <aside className="w-full h-full bg-bg-sidebar flex flex-col shrink-0 overflow-hidden">
      <SidebarHeader 
        onClose={() => setIsSidebarOpen(false)} 
        showCloseButton={isMobile} 
      />
      
      <SidebarTabs 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favoriteCount={favoriteStoreIds.length}
        hasNewFavorites={hasNewFavorites}
      />

      {activeTab !== 'ads' && activeTab !== 'news' && (
        <SidebarSearch 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          showDropdown={showDropdown}
          setShowDropdown={setShowDropdown}
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
          dropdownRef={dropdownRef}
          filteredStores={filteredStores}
          handleSelectStore={handleSelectStore}
          handleKeyDown={handleKeyDown}
          highlightMatch={highlightMatch}
          handleGetCurrentLocation={handleGetCurrentLocation}
          isLocating={isLocating}
          userLocation={userLocation}
        />
      )}

      <div className="flex-1 relative overflow-hidden flex flex-col">
        <div 
          ref={storesListRef}
          className="flex-1 overflow-y-auto stores-list-scrollbar pb-12"
        >
          {activeTab === 'all' && (
            <FiltersSection 
              showOnlyOpen={showOnlyOpen}
              setShowOnlyOpen={setShowOnlyOpen}
              showOnlyExpress={showOnlyExpress}
              setShowOnlyExpress={setShowOnlyExpress}
              showOnlyFeatured={showOnlyFeatured}
              setShowOnlyFeatured={setShowOnlyFeatured}
              sortByRating={sortByRating}
              setSortByRating={setSortByRating}
              sortByReviews={sortByReviews}
              setSortByReviews={setSortByReviews}
              activeServices={activeServices}
              toggleService={toggleService}
              clearFilters={clearFilters}
              userLocation={userLocation}
              distanceRange={distanceRange}
              setDistanceRange={setDistanceRange}
            />
          )}

          <div className="px-4 sm:px-6 pb-12 relative">
            {activeTab === 'ads' ? (
              <div className="flex flex-col gap-0 px-2 pt-2">
                <div className="flex flex-col gap-0.5 px-2 pb-6">
                  <span className="font-black text-2xl text-text-primary tracking-tight">Kiemelt ajánlatok</span>
                  <span className="text-text-secondary text-sm font-medium opacity-70">Válogasson aktuális hirdetéseink és promócióink közül</span>
                </div>
                {ads.map(ad => (
                  <AdCard key={ad.id} ad={ad} />
                ))}
              </div>
            ) : activeTab === 'news' ? (
              <div className="flex flex-col gap-0 px-2 pt-2">
                <div className="flex flex-col gap-0.5 px-2 pb-6">
                  <span className="font-black text-2xl text-text-primary tracking-tight">Friss híreink</span>
                  <span className="text-text-secondary text-sm font-medium opacity-70">Legyen naprakész a Point S legújabb híreivel</span>
                </div>
                {news.map(item => (
                  <NewsCard key={item.id} news={item} />
                ))}
              </div>
            ) : (
              <>
                {displayStores.length > 0 && (
                  <div className="flex flex-col gap-1.5 px-2 pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-base text-text-primary">
                          {activeTab === 'all' ? 'Összes szerviz' : 'Kedvenc szervizeid'} ({allFilteredStores.length})
                        </span>
                        {userLocation && !sortByRating && !sortByReviews && (
                          <span className="text-accent text-[12px] font-medium flex items-center gap-1">
                            <div className="w-1 h-1 rounded-full bg-accent" />
                            Távolság szerint rendezve
                          </span>
                        )}
                        {sortByRating && (
                          <span className="text-[#fbbf24] text-[12px] font-medium flex items-center gap-1">
                            <div className="w-1 h-1 rounded-full bg-[#fbbf24]" />
                            Értékelés szerint rendezve
                          </span>
                        )}
                        {sortByReviews && (
                          <span className="text-accent text-[12px] font-medium flex items-center gap-1">
                            <div className="w-1 h-1 rounded-full bg-accent" />
                            Vélemények száma szerint rendezve
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => setIsCompactView(!isCompactView)}
                        className={`p-2 rounded-xl border transition-all duration-300 flex items-center gap-2 group ${
                          isCompactView 
                            ? 'bg-accent/10 border-accent/30 text-accent' 
                            : 'bg-card-bg/50 border-border-custom text-text-secondary hover:border-accent/30 hover:text-accent'
                        }`}
                        title={isCompactView ? "Normál nézet" : "Kompakt nézet"}
                      >
                        {isCompactView ? (
                          <LayoutGrid size={18} className="transition-transform group-hover:scale-110" />
                        ) : (
                          <List size={18} className="transition-transform group-hover:scale-110" />
                        )}
                        <span className="text-[11px] font-bold uppercase tracking-wider hidden sm:inline">
                          {isCompactView ? "Kompakt" : "Lista"}
                        </span>
                      </button>
                    </div>
                    {userLocation && !sortByRating && !sortByReviews ? (
                      <span className="text-text-secondary text-[12px] opacity-80">
                        {activeTab === 'all' ? `${allFilteredStores.length} szerviz található a közelben, távolság szerint rendezve` : `${allFilteredStores.length} kedvenc mentve, távolság szerint rendezve`}
                      </span>
                    ) : (
                      <span className="text-text-secondary text-[12px] opacity-80">
                        {activeTab === 'all' ? `${allFilteredStores.length} szerviz található a közelben` : `${allFilteredStores.length} kedvenc mentve`}
                      </span>
                    )}
                  </div>
                )}

                {displayStores.length > 0 ? (
                  displayStores.map(store => (
                    <StoreCard 
                      key={store.id}
                      store={store}
                      isSelected={selectedStore?.id === store.id}
                      isFavorite={favoriteStoreIds.includes(store.id)}
                      onSelect={setSelectedStore}
                      onToggleFavorite={toggleFavorite}
                      onShowOnMap={onShowOnMap}
                      onOpenReviews={setReviewStore}
                      closingInfo={getClosingInfo(store)}
                      isCompact={isCompactView}
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                    <div className="w-20 h-20 bg-card-bg rounded-full flex items-center justify-center text-text-secondary mb-6 border border-border-custom">
                      {activeTab === 'favorites' ? <Heart size={40} strokeWidth={1.5} /> : <Car size={40} strokeWidth={1.5} />}
                    </div>
                    <h3 className="text-xl font-bold text-text-primary mb-2">
                      {activeTab === 'favorites' ? 'Még nincs kedvenced' : 'Nincs találat'}
                    </h3>
                    <p className="text-text-secondary text-sm max-w-[250px] leading-relaxed">
                      {activeTab === 'favorites' 
                        ? 'Mentse el kedvenc szervizeit a szív ikonra kattintva a gyorsabb eléréshez!' 
                        : 'Próbáljon más keresési feltételeket, vagy törölje a szűrőket a szélesebb körű kereséshez.'}
                    </p>
                  </div>
                )}

                {hasMore && (
                  <div className="py-8 flex justify-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-8 h-8 border-4 border-accent/20 border-t-accent rounded-full animate-spin"></div>
                      <span className="text-text-secondary text-xs font-medium">Továbbiak betöltése...</span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Vissza a tetejére gomb */}
          <div className={`fixed md:absolute bottom-8 right-6 md:left-1/2 md:-translate-x-1/2 z-[40] transition-all duration-500 transform ${
            showScrollTop ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-50 pointer-events-none'
          }`}>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 bg-accent text-bg-dark p-3 md:px-6 md:py-3 rounded-full font-bold text-sm shadow-[0_8px_25px_rgba(var(--accent),0.4)] hover:shadow-[0_12px_30px_rgba(var(--accent),0.5)] active:scale-95 transition-all group border-2 border-white/20 backdrop-blur-md"
              title="Vissza a tetejére"
            >
              <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform duration-300" />
              <span className="hidden md:inline">Vissza a tetejére</span>
            </button>
          </div>
        </div>

        <Suspense fallback={null}>
          <ReviewDrawer 
            store={reviewStore} 
            isOpen={reviewStore !== null} 
            onClose={() => setReviewStore(null)} 
          />
        </Suspense>
      </div>
    </aside>
  );
};

export default Sidebar;
