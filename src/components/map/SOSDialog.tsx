import React, { useState } from 'react';
import { Drawer } from 'vaul';
import { 
  CircleDot, 
  Wrench, 
  Settings, 
  Droplets, 
  Disc, 
  X, 
  Navigation, 
  Check,
  Search,
  AlertCircle,
  CircleAlert,
  ExternalLink,
  ChevronRight,
  Phone
} from 'lucide-react';
import type { Store } from '../../stores';

interface Service {
  id: string;
  label: string;
  icon: any;
}

export const services: Service[] = [
  { id: "tire-change", label: "Abroncscsere", icon: CircleDot },
  { id: "flat-repair", label: "Defekt javítás", icon: Wrench },
  { id: "wheel-alignment", label: "Futómű beállítás", icon: Settings },
  { id: "oil-change", label: "Olajcsere", icon: Droplets },
  { id: "brake-service", label: "Fékszerviz", icon: Disc },
];

interface SOSDialogProps {
  isOpen: boolean;
  onClose: () => void;
  userLocation: { lat: number; lng: number } | null;
  stores: Store[];
  onShowOnMap: (store: Store) => void;
  calculateDistance: (lat1: number, lon1: number, lat2: number, lon2: number) => number;
}

type Step = 'initial-question' | 'tow-service' | 'select-services' | 'searching' | 'result' | 'no-result';

const SOSDialog: React.FC<SOSDialogProps> = ({ 
  isOpen, 
  onClose, 
  userLocation, 
  stores, 
  // onShowOnMap,
  calculateDistance 
}) => {
  const [currentStep, setCurrentStep] = useState<Step>('initial-question');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [foundStore, setFoundStore] = useState<(Store & { distance: number }) | null>(null);

  const toggleService = (id: string) => {
    setSelectedServiceIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSearch = () => {
    if (!userLocation) return;
    
    setCurrentStep('searching');
    
    setTimeout(() => {
      // Szűrés: nyitva van ÉS (ha van választva szolgáltatás, akkor tartalmazza az összeset)
      const eligibleStores = stores.filter(store => {
        if (!store.openNow) return false;
        if (selectedServiceIds.length === 0) return true;
        return selectedServiceIds.every(id => store.services.includes(id));
      });

      if (eligibleStores.length === 0) {
        setCurrentStep('no-result');
        return;
      }

      const storesWithDistance = eligibleStores.map(store => ({
        ...store,
        distance: calculateDistance(
          userLocation.lat,
          userLocation.lng,
          store.position.lat,
          store.position.lng
        )
      }));

      const nearest = storesWithDistance.sort((a, b) => a.distance - b.distance)[0];
      setFoundStore(nearest);
      setCurrentStep('result');
    }, 1500);
  };

  const handleOpenGoogleMaps = () => {
    if (!foundStore) return;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${foundStore.position.lat},${foundStore.position.lng}`;
    window.open(url, '_blank');
  };

  const handleOpenWaze = () => {
    if (!foundStore) return;
    const url = `https://waze.com/ul?ll=${foundStore.position.lat},${foundStore.position.lng}&navigate=yes`;
    window.open(url, '_blank');
  };

  const resetAndClose = () => {
    setCurrentStep('initial-question');
    setSelectedServiceIds([]);
    setFoundStore(null);
    onClose();
  };

  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && resetAndClose()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 max-h-[92vh] outline-none z-[101] flex flex-col">
          <div className="bg-bg-sidebar border-t border-border-custom rounded-t-[32px] flex-1 overflow-hidden flex flex-col shadow-2xl">
            <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-border-custom mt-4 mb-2" />
            
            <div className="p-6 overflow-y-auto">
              {currentStep === 'initial-question' && (
                <div className="space-y-8 py-4">
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500 shadow-inner">
                      <CircleAlert size={40} />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-black text-text-primary">SOS Segítség</h2>
                      <p className="text-text-secondary text-lg">
                        Az autójával el tud jutni egy szervizig?
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <button
                      onClick={() => setCurrentStep('select-services')}
                      className="w-full py-6 bg-accent text-bg-dark rounded-2xl font-black text-xl shadow-lg shadow-accent/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                    >
                      <Check size={28} />
                      Igen, el tudok jutni
                    </button>

                    <button
                      onClick={() => setCurrentStep('tow-service')}
                      className="w-full py-6 bg-card-bg border-2 border-border-custom text-text-primary rounded-2xl font-black text-xl hover:border-red-500/50 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                    >
                      <X size={28} className="text-red-500" />
                      Nem, mozgásképtelen
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 'tow-service' && (
                <div className="space-y-8 py-4">
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500">
                      <AlertCircle size={40} />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-black text-text-primary">Autómentés Szükséges</h2>
                      <p className="text-text-secondary">
                        Hívja bizalommal éjjel-nappali autómentő partnerünket:
                      </p>
                    </div>
                  </div>

                  <div className="bg-card-bg border-2 border-accent rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                      <Phone size={80} />
                    </div>
                    
                    <div className="space-y-2 relative z-10">
                      <div className="text-accent font-black text-sm uppercase tracking-widest">Partnerünk</div>
                      <div className="text-2xl font-black text-text-primary">Autómentés 0-24</div>
                    </div>

                    <a 
                      href="tel:+36303187702"
                      className="flex items-center gap-4 p-5 bg-accent text-bg-dark rounded-2xl shadow-lg shadow-accent/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="w-12 h-12 bg-bg-dark/20 rounded-xl flex items-center justify-center">
                        <Phone size={24} fill="currentColor" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold opacity-80">Azonnali hívás</div>
                        <div className="text-xl font-black">+36 30 318 7702</div>
                      </div>
                      <ChevronRight size={24} />
                    </a>
                  </div>

                  <button
                    onClick={() => setCurrentStep('initial-question')}
                    className="w-full py-4 text-text-secondary font-bold hover:text-text-primary transition-colors flex items-center justify-center gap-2"
                  >
                    Vissza az előző kérdéshez
                  </button>
                </div>
              )}

              {currentStep === 'select-services' && (
                <div className="space-y-6">
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-black text-text-primary flex items-center justify-center gap-3">
                      <div className="w-10 h-10 bg-red-500 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/20">
                        <AlertCircle className="text-white" size={24} />
                      </div>
                      SOS Segítség
                    </h2>
                    <p className="text-text-secondary">Jelölje meg, milyen problémával kapcsolatos, és segítünk megtalálni a megfelelő szervizt.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {services.map((service) => {
                      const isSelected = selectedServiceIds.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          onClick={() => toggleService(service.id)}
                          className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                            isSelected 
                              ? 'bg-accent/10 border-accent shadow-md shadow-accent/5' 
                              : 'bg-card-bg border-border-custom hover:border-text-secondary/30'
                          }`}
                        >
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                            isSelected ? 'bg-accent text-bg-dark' : 'bg-bg-sidebar text-text-secondary'
                          }`}>
                            <service.icon size={24} />
                          </div>
                          <div className="flex-1">
                            <div className={`font-bold ${isSelected ? 'text-accent' : 'text-text-primary'}`}>
                              {service.label}
                            </div>
                          </div>
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                            isSelected ? 'bg-accent border-accent' : 'border-border-custom'
                          }`}>
                            {isSelected && <Check size={14} className="text-bg-dark font-bold" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={handleSearch}
                    disabled={!userLocation}
                    className="w-full py-5 bg-red-500 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-black text-lg shadow-xl shadow-red-500/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                  >
                    Keresés indítása
                    <ChevronRight size={24} />
                  </button>
                  
                  {!userLocation && (
                    <p className="text-xs text-red-400 text-center animate-pulse font-medium">
                      A helymeghatározás szükséges a kereséshez!
                    </p>
                  )}
                </div>
              )}

              {currentStep === 'searching' && (
                <div className="py-20 flex flex-col items-center justify-center space-y-8">
                  <div className="relative">
                    <div className="w-24 h-24 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Search className="text-accent animate-pulse" size={32} />
                    </div>
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold text-text-primary">Keresés...</h3>
                    <p className="text-text-secondary">Keressük a legközelebbi nyitva lévő szervizt</p>
                  </div>
                </div>
              )}

              {currentStep === 'result' && foundStore && (
                <div className="space-y-8 pb-4">
                  <div className="text-center space-y-2">
                    <div className="text-center space-y-2">
                      <h2 className="text-2xl font-black text-text-primary flex items-center justify-center gap-3">
                        <div className="h-20 w-20 flex items-center justify-center gap-2 px-4 py-1.5 bg-green-500/10 text-green-500 rounded-full text-sm font-bold border border-green-500/20">
                          <Check className="text-green-500" size={24} />
                        </div>

                      </h2>
                    </div>


                    <h2 className="text-2xl font-black text-text-primary">{foundStore.name}</h2>
                    <p className="text-text-secondary flex items-center justify-center gap-2">
                      <Navigation size={16} className="text-accent" />
                      Távolság: <span className="text-text-primary font-bold">{foundStore.distance.toFixed(1)} km</span>
                    </p>
                  </div>

                  <div className="bg-card-bg border border-border-custom rounded-3xl p-6 space-y-4 shadow-xl">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Cím:</span>
                      <span className="text-text-primary font-medium">{foundStore.address}, {foundStore.city}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Nyitvatartás:</span>
                      <span className="text-green-500 font-bold">NYITVA ({foundStore.openHours})</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Telefon:</span>
                      <span className="text-accent font-bold">
                        {foundStore.phone}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-3">
                      <p className='text-secondary text-sm font-medium flex items-center justify-center gap-1.5'>
                        <Phone size={14} />
                        A gomb megnyomásával azonnal hívható a szerviz
                      </p>
                      <a
                        href={`tel:${foundStore.phone}`}
                        className="w-full py-5 bg-green-500 text-white rounded-3xl font-black shadow-lg shadow-green-500/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98] text-lg"
                      >
                        <Phone size={24} />
                        Hívás: {foundStore.phone}
                      </a>

                      {/*<button*/}
                      {/*  onClick={() => {*/}
                      {/*    onShowOnMap(foundStore);*/}
                      {/*    resetAndClose();*/}
                      {/*  }}*/}
                      {/*  className="w-full py-4 bg-accent text-bg-dark rounded-2xl font-bold shadow-lg shadow-accent/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"*/}
                      {/*>*/}
                      {/*  <Search size={20} />*/}
                      {/*  Megtekintés a térképen*/}
                      {/*</button>*/}
                    </div>

                    <div className="pt-4 border-t border-border-custom">
                      <p className='text-secondary text-sm font-medium flex items-center justify-center mb-4'>Külső navigáció indítása</p>
                      <p className='text-secondary text-xs font-medium flex items-center justify-center text-center mb-4'>Válaszd ki melyik alkalmazással szeretnél eljutni a szervizhez. Az útvonal automatikusan betöltődik.</p>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={handleOpenGoogleMaps}
                          className="py-4 bg-[#4285F4] text-white rounded-2xl font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                        >
                          <ExternalLink size={18} />
                          Google Maps
                        </button>
                        <button
                          onClick={handleOpenWaze}
                          className="py-4 bg-[#33CCFF] text-white rounded-2xl font-bold shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                        >
                          <ExternalLink size={18} />
                          Waze
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 'no-result' && (
                <div className="py-12 space-y-8 text-center">
                  <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
                    <AlertCircle className="text-red-500" size={40} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-text-primary">Nincs találat</h3>
                    <p className="text-text-secondary max-w-xs mx-auto">
                      Sajnos nem találtunk olyan nyitva lévő szervizt, amely megfelel a kiválasztott szűréseknek.
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentStep('select-services')}
                    className="w-full py-4 border-2 border-border-custom text-text-primary rounded-2xl font-bold hover:bg-card-bg transition-all"
                  >
                    Vissza a választáshoz
                  </button>
                </div>
              )}
            </div>
            
            <button 
              onClick={resetAndClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-card-bg border border-border-custom text-text-secondary hover:text-text-primary transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default SOSDialog;
