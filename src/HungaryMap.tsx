import { Drawer } from 'vaul';
import { useEffect, useState, useRef, useMemo, useCallback, memo } from 'react';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { toast } from 'sonner';
import { stores as initialStores } from './stores';
import type { Store } from './stores';
import Sidebar from './components/sidebar/Sidebar';
import { getCustomMarkerIcon, getUserMarkerIcon } from './utils/markerUtils';
import StoreDetailsCard from './components/map/StoreDetailsCard';
import MapControls from './components/map/MapControls';
import MapControlsView from "./components/map/MapControlsView.tsx";
import DistanceCircle from './components/map/DistanceCircle';
import WeatherDisplay from './components/map/WeatherDisplay';
import SOSDialog from './components/map/SOSDialog';
import { darkMapStyle, lightMapStyle } from './mapStyle';
import { useDevice } from './hooks/useDevice';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
// const MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID || '';

// Magyarország középpontja és határai
const HUNGARY_CENTER = { lat: 47.1625, lng: 19.5033 };
const HUNGARY_BOUNDS = {
  north: 48.58,
  south: 45.73,
  west: 16.11,
  east: 22.9,
};

interface HungaryMapProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const HungaryMap: React.FC<HungaryMapProps> = ({ isDarkMode, onToggleDarkMode }) => {
  const { isMobile } = useDevice();
  const [stores, setStores] = useState<Store[]>([]);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [activeServices, setActiveServices] = useState<string[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number }>(HUNGARY_CENTER);
  const [mapZoom, setMapZoom] = useState<number>(8);
  const [isLocating, setIsLocating] = useState(false);
  const [favoriteStoreIds, setFavoriteStoreIds] = useState<string[]>([]);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showOnlyOpen, setShowOnlyOpen] = useState(false);
  const [showOnlyExpress, setShowOnlyExpress] = useState(false);
  const [showOnlyFeatured, setShowOnlyFeatured] = useState(false);
  const [sortByRating, setSortByRating] = useState(false);
  const [sortByReviews, setSortByReviews] = useState(false);
  const [distanceRange, setDistanceRange] = useState<number>(50);
  const [isCompactView, setIsCompactView] = useState(false);
  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [isSOSLoading, setIsSOSLoading] = useState(false);
  const [pendingSOS, setPendingSOS] = useState(false);
  const lastToastTime = useRef<number>(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Görgetés a kijelölt elemhez
  useEffect(() => {
    if (selectedIndex >= 0 && dropdownRef.current) {
      const selectedElement = dropdownRef.current.children[selectedIndex] as HTMLElement;
      if (selectedElement) {
        const container = dropdownRef.current;
        const elementTop = selectedElement.offsetTop;
        const elementBottom = elementTop + selectedElement.offsetHeight;
        const containerTop = container.scrollTop;
        const containerBottom = containerTop + container.offsetHeight;

        if (elementTop < containerTop) {
          container.scrollTop = elementTop;
        } else if (elementBottom > containerBottom) {
          container.scrollTop = elementBottom - container.offsetHeight;
        }
      }
    }
  }, [selectedIndex]);

  // Haversine formula a távolság kiszámításához km-ben
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Föld sugara km-ben
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Hiba!', {
        description: 'A geolokáció nem támogatott a böngésződben.',
        duration: 4000,
      });
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        
        // Ellenőrizzük, hogy a koordináták ésszerű határokon belül vannak-e Magyarországon
        // Magyarország kb: lat: 45.7 - 48.6, lng: 16.1 - 22.9
        const isLikelyInHungary = 
          newPos.lat > 45.0 && newPos.lat < 49.0 && 
          newPos.lng > 16.0 && newPos.lng < 23.0;

        setUserLocation(newPos);
        
        // Csak akkor centerezzük a térképet, ha nagyjából Magyarországon van
        // Különben csak a távolságokat számoljuk ki, de maradunk a jelenlegi nézetben
        if (isLikelyInHungary) {
          setMapCenter(newPos);
        } else {
          console.warn('A kapott pozíció kívül esik Magyarországon:', newPos);
          toast.info('Helyzet meghatározva', {
            description: 'A pozíciód távol esik a szervizektől, de a távolságokat frissítettük.',
            duration: 5000,
          });
        }
        
        setIsLocating(false);
        console.log('Helyzet meghatározva:', newPos);
        
        if (isLikelyInHungary) {
          toast.success('Helyzet meghatározva!', {
            description: 'A rendszer automatikusan a legközelebbi szervizeket sorolja előre.',
            duration: 4000,
          });
        }
      },
      (error) => {
        console.error('Hiba a helymeghatározáskor:', error);
        setPendingSOS(false);
        setIsSOSLoading(false);
        toast.error('Helymeghatározási hiba', {
          description: 'Nem sikerült lekérni a pozíciódat. Kérlek ellenőrizd a böngésző jogosultságait!',
          duration: 4000,
        });
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  useEffect(() => {
    setStores(initialStores);

    // Kedvencek betöltése a sessionStorage-ból
    const savedFavorites = sessionStorage.getItem('favoriteStoreIds');
    if (savedFavorites) {
      try {
        setFavoriteStoreIds(JSON.parse(savedFavorites));
      } catch (e) {
        console.error('Hiba a kedvencek betöltésekor:', e);
      }
    }
  }, []);

  const handleSOS = useCallback(() => {
    setIsSOSOpen(true);
    if (!userLocation) {
      handleGetCurrentLocation();
    }
  }, [userLocation]);

  useEffect(() => {
    if (pendingSOS && userLocation) {
      setPendingSOS(false);
      handleSOS();
    }
  }, [userLocation, pendingSOS, handleSOS]);

  const toggleFavorite = (storeId: string) => {
    let isRemoving = false;
    setFavoriteStoreIds(prev => {
      isRemoving = prev.includes(storeId);
      const newFavorites = isRemoving
        ? prev.filter(id => id !== storeId)
        : [...prev, storeId];
      
      sessionStorage.setItem('favoriteStoreIds', JSON.stringify(newFavorites));
      return newFavorites;
    });

    // Toast értesítés az állapotfrissítésen kívül
    const store = stores.find(s => s.id === storeId);
    if (store) {
      if (isRemoving) {
        toast.info('Eltávolítva a kedvencekből', {
          description: `${store.name} kikerült a kedvenceid közül.`,
          duration: 3000,
        });
      } else {
        toast.success('Hozzáadva a kedvencekhez!', {
          description: `${store.name} mostantól a kedvenceid között szerepel.`,
          duration: 3000,
        });
      }
    }
  };

  const filteredStores = useMemo(() => {
    return stores
      .map(store => {
        if (userLocation) {
          const dist = calculateDistance(
            userLocation.lat, 
            userLocation.lng, 
            store.position.lat, 
            store.position.lng
          );
          return { ...store, distance: parseFloat(dist.toFixed(1)) };
        }
        return store;
      })
      .filter(store => {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch = store.name.toLowerCase().includes(searchLower) ||
                             store.city.toLowerCase().includes(searchLower) ||
                             store.address.toLowerCase().includes(searchLower) ||
                             store.zipCode.toLowerCase().includes(searchLower);
        
        const matchesServices = activeServices.length === 0 || 
                               activeServices.some(s => store.services.includes(s));
        
        const matchesOpen = !showOnlyOpen || store.openNow;
        const matchesExpress = !showOnlyExpress || store.isExpress;
        const matchesFeatured = !showOnlyFeatured || store.isFeatured;
        
        const matchesDistance = !userLocation || !store.distance || distanceRange >= 300 || store.distance <= distanceRange;
        
        return matchesSearch && matchesServices && matchesOpen && matchesExpress && matchesFeatured && matchesDistance;
      })
      .sort((a, b) => {
        // Kiemelt partnerek előresorolása, ha nincs egyéb rendezés bekapcsolva
        if (!sortByRating && !sortByReviews && !userLocation) {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
        }

        // Hozzászólások száma szerinti rendezés
        if (sortByReviews) {
          return b.reviews.length - a.reviews.length;
        }

        // Értékelés szerinti rendezés prioritást élvez, ha be van kapcsolva
        if (sortByRating) {
          return b.rating - a.rating;
        }
        
        if (userLocation) {
          return (a.distance || 0) - (b.distance || 0);
        }
        return 0;
      });
  }, [stores, userLocation, searchTerm, activeServices, showOnlyOpen, showOnlyExpress, showOnlyFeatured, sortByReviews, sortByRating, distanceRange]);

  const toggleService = useCallback((serviceId: string) => {
    setActiveServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  }, []);

  const clearFilters = useCallback(() => {
    setShowOnlyOpen(false);
    setShowOnlyExpress(false);
    setShowOnlyFeatured(false);
    setSortByRating(false);
    setSortByReviews(false);
    setActiveServices([]);
    setDistanceRange(50);
  }, []);

  const highlightMatch = useCallback((text: string, query: string) => {
    if (!query) return <span>{text}</span>;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === query.toLowerCase() 
            ? <span key={i} className="text-accent font-bold">{part}</span> 
            : part
        )}
      </span>
    );
  }, []);

  const handleCameraChange = (ev: { detail: { center: { lat: number, lng: number }, zoom: number } }) => {
    setMapCenter(ev.detail.center);
    setMapZoom(ev.detail.zoom);

    console.log(`Map center: ${ev.detail.center.lat}, ${ev.detail.center.lng}, zoom: ${ev.detail.zoom}`);

    // Zoom figyelés toast értesítéssel - ha a kamera mozgása váltja ki (pl. gombokkal)
    if (ev.detail.zoom <= 7) {
      showZoomToast();
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    // Ha a felhasználó kifelé görget (zoom out szándék) és már a min zoomon vagyunk
    // e.deltaY > 0 jelenti a lefelé (kifelé) görgetést
    if (e.deltaY > 0 && mapZoom <= 8) {
      showZoomToast();
    }
  };

  const showZoomToast = () => {
    // Mobilon ne mutassuk a toastot, mivel ott más a zoom viselkedés
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) return;

    const now = Date.now();
    if (now - lastToastTime.current > 2000) {
      console.log('Megkíséreljük a toast megjelenítését...');
      toast.error('Minimális zoom szint elérve', {
        description: 'Ezen a szinten a navigáció korlátozott.',
        duration: 5000,
      });
      lastToastTime.current = now;
    }
  };

  const handleSelectStore = useCallback((store: Store) => {
    setSelectedStore(store);
    setSearchTerm(store.name);
    setMapCenter(store.position);
    setMapZoom(14);
    setShowDropdown(false);
    setSelectedIndex(-1);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown || filteredStores.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < filteredStores.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : filteredStores.length - 1));
    } else if (e.key === 'Enter') {
      if (selectedIndex >= 0 && selectedIndex < filteredStores.length) {
        handleSelectStore(filteredStores[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setShowDropdown(false);
      setSelectedIndex(-1);
    }
  }, [showDropdown, filteredStores, selectedIndex, handleSelectStore]);

  const handleZoomIn = () => {
    if (mapZoom < 15) setMapZoom(prev => prev + 1);
  };

  const handleZoomOut = () => {
    if (mapZoom > 7) setMapZoom(prev => prev - 1);
  };

  const handleToggleMapType = () => {
    setMapType(prev => prev === 'roadmap' ? 'satellite' : 'roadmap');
  };

  useEffect(() => {
    if (selectedStore) {
      const isStillVisible = filteredStores.some(s => s.id === selectedStore.id);
      if (!isStillVisible) {
        setSelectedStore(null);
      }
    }
  }, [filteredStores, selectedStore]);

  const handleToggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };


  const handleResetZoom = () => {
    setMapZoom(7);
    setMapCenter(HUNGARY_CENTER);
  };

  const handleShowOnMap = useCallback((store: Store) => {
    setSelectedStore(store);
    setMapCenter(store.position);
    setMapZoom(14);
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(true);
    }
  }, [isMobile]);

  if (!API_KEY) {
    return (
      <div style={{
        padding: '20px',
        textAlign: 'center',
        background: '#f8d7da',
        color: '#721c24',
        border: '1px solid #f5c6cb',
        borderRadius: '4px',
        margin: '20px'
      }}>
        <h3>Nincs megadva Google Maps API kulcs!</h3>
        <p>A térkép megjelenítéséhez szükség van egy érvényes API kulcsra a <code>.env</code> fájlban.</p>
        <p>Lásd a <code>.env.example</code> fájlt útmutatásért.</p>
      </div>
    );
  }

  return (
    <div className="flex w-full h-full overflow-hidden relative">
      {/* Sidebar - Desktop: Fixed, Mobile: Drawer */}
      {!isMobile ? (
        <div className={`h-full bg-bg-sidebar transition-all duration-300 ease-in-out border-r border-border-custom overflow-hidden shrink-0 ${isSidebarOpen ? 'w-[450px]' : 'w-0'}`}>
          <div className="w-[450px] h-full">
            <Sidebar 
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
              activeServices={activeServices}
              toggleService={toggleService}
              userLocation={userLocation}
              setSelectedStore={setSelectedStore}
              favoriteStoreIds={favoriteStoreIds}
              toggleFavorite={toggleFavorite}
              onShowOnMap={handleShowOnMap}
              selectedStore={selectedStore}
              setIsSidebarOpen={setIsSidebarOpen}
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
              distanceRange={distanceRange}
              setDistanceRange={setDistanceRange}
              isCompactView={isCompactView}
              setIsCompactView={setIsCompactView}
              clearFilters={clearFilters}
            />
          </div>
        </div>
      ) : (
        <Drawer.Root 
          open={isSidebarOpen} 
          onOpenChange={setIsSidebarOpen}
          direction="left"
          dismissible={true}
        >
          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-sm" />
            <Drawer.Content 
              className="bg-bg-sidebar flex flex-col h-full w-[90%] max-w-[600px] fixed top-0 left-0 z-[110] outline-none shadow-2xl"
            >
              <div className="flex-1 overflow-hidden h-full">
                <Sidebar 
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
                  activeServices={activeServices}
                  toggleService={toggleService}
                  userLocation={userLocation}
                  setSelectedStore={setSelectedStore}
                  favoriteStoreIds={favoriteStoreIds}
                  toggleFavorite={toggleFavorite}
                  onShowOnMap={handleShowOnMap}
                  selectedStore={selectedStore}
                  setIsSidebarOpen={setIsSidebarOpen}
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
                  distanceRange={distanceRange}
                  setDistanceRange={setDistanceRange}
                  isCompactView={isCompactView}
                  setIsCompactView={setIsCompactView}
                  clearFilters={clearFilters}
                />
              </div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      )}

      {/* Weather Info */}
      <div className="fixed top-3 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {!isMobile && selectedStore && (
          <div className="pointer-events-auto">
            <WeatherDisplay 
              lat={selectedStore.position.lat} 
              lng={selectedStore.position.lng} 
              label={`Időjárás: ${selectedStore.name}`}
            />
          </div>
        )}
        {!isMobile && !selectedStore && userLocation && (
          <div className="pointer-events-auto">
            <WeatherDisplay 
              lat={userLocation.lat} 
              lng={userLocation.lng} 
              label="Időjárás Önnél"
            />
          </div>
        )}
      </div>

      {/* Map */}
      <div 
        className="flex-1 h-screen relative"
        onWheel={handleWheel}
      >
        <APIProvider apiKey={API_KEY}>
          <Map
            center={mapCenter}
            zoom={mapZoom}
            onCameraChanged={handleCameraChange}
            minZoom={7}
            maxZoom={15}
            gestureHandling={'greedy'}
            disableDefaultUI={true}
            streetViewControl={false}
            clickableIcons={false}
            mapTypeId={mapType}
            restriction={{
              latLngBounds: HUNGARY_BOUNDS,
              strictBounds: false,
            }}
            styles={isDarkMode ? darkMapStyle : lightMapStyle}
          >
            <MapControlsView 
              onToggleMapType={handleToggleMapType} 
              mapType={mapType}
              onToggleSidebar={handleToggleSidebar}
              isSidebarOpen={isSidebarOpen}
              isDarkMode={isDarkMode}
              onToggleDarkMode={onToggleDarkMode}
              onResetZoom={handleResetZoom}
              zoom={mapZoom}
              onSOS={handleSOS}
              isSOSLoading={isSOSLoading}
            />
            <MapControls 
              onZoomIn={handleZoomIn}
              onZoomOut={handleZoomOut}
              onToggleFullScreen={handleToggleFullScreen}
            />
            {userLocation && (
              <>
                <Marker
                  position={userLocation}
                  icon={getUserMarkerIcon()}
                  title="Te itt vagy"
                  zIndex={1000}
                />
                <DistanceCircle 
                  center={userLocation} 
                  radius={distanceRange} 
                  isDarkMode={isDarkMode} 
                />
              </>
            )}
            <Markers 
              stores={filteredStores} 
              onSelectStore={setSelectedStore} 
              selectedStoreId={selectedStore?.id} 
              isDarkMode={isDarkMode} 
            />

            {!isMobile && selectedStore && (
              <StoreDetailsCard 
                store={selectedStore} 
                onClose={() => {
                  setSelectedStore(null);
                }}
                userLocation={userLocation}
                isFavorite={favoriteStoreIds.includes(selectedStore.id)}
                toggleFavorite={toggleFavorite}
              />
            )}
          </Map>
        </APIProvider>
      </div>

      {isMobile && selectedStore && (
        <StoreDetailsCard 
          store={selectedStore} 
          onClose={() => {
            setSelectedStore(null);
            setIsSidebarOpen(true);
          }}
          userLocation={userLocation}
          isFavorite={favoriteStoreIds.includes(selectedStore.id)}
          toggleFavorite={toggleFavorite}
        />
      )}
      {/* SOS Dialógus */}
      <SOSDialog 
        isOpen={isSOSOpen}
        onClose={() => setIsSOSOpen(false)}
        userLocation={userLocation}
        stores={stores}
        onShowOnMap={(store) => {
          setSelectedStore(store);
          setMapCenter(store.position);
          setMapZoom(14);
        }}
        calculateDistance={calculateDistance}
      />
    </div>
  );
};

export default HungaryMap;

/**
 * Belső komponens a markerek kezeléséhez
 */
const Markers = memo(({ 
  stores, 
  onSelectStore, 
  selectedStoreId, 
  isDarkMode 
}: { 
  stores: Store[], 
  onSelectStore: (store: Store) => void, 
  selectedStoreId?: string, 
  isDarkMode: boolean 
}) => {
  return (
    <>
      {stores.map((store) => (
        <Marker
          key={store.id}
          position={store.position}
          onClick={() => onSelectStore(store)}
          title={store.name}
          icon={getCustomMarkerIcon(selectedStoreId === store.id, isDarkMode)}
        />
      ))}
    </>
  );
});
