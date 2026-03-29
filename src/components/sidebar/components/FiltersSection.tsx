import React, { useState } from 'react';
import { Car, MessageSquare, Crown, ChevronDown, ChevronUp, Filter, Navigation } from 'lucide-react';
import { services as allServices } from '../../../stores';

interface FiltersSectionProps {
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
  activeServices: string[];
  toggleService: (serviceId: string) => void;
  clearFilters: () => void;
  userLocation: { lat: number; lng: number } | null;
  distanceRange: number;
  setDistanceRange: (value: number) => void;
}

const FiltersSection: React.FC<FiltersSectionProps> = ({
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
  activeServices,
  toggleService,
  clearFilters,
  userLocation,
  distanceRange,
  setDistanceRange
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const activeFiltersCount = (showOnlyOpen ? 1 : 0) + 
                             (showOnlyExpress ? 1 : 0) + 
                             (showOnlyFeatured ? 1 : 0) + 
                             (sortByRating ? 1 : 0) + 
                             (sortByReviews ? 1 : 0) + 
                             (userLocation && distanceRange < 300 ? 1 : 0) +
                             activeServices.length;

  const hasAnyFilter = activeFiltersCount > 0;

  return (
    <div className="px-6 pb-4 pt-2 flex-none border-b border-border-custom/50">
      <div className="flex items-center justify-between mb-2">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className={`p-1.5 rounded-lg transition-colors ${isExpanded ? 'bg-accent/10 text-accent' : 'bg-card-bg text-text-secondary group-hover:text-text-primary'}`}>
            <Filter size={14} />
          </div>
          <span className="text-[12px] font-bold text-text-secondary uppercase tracking-wider group-hover:text-text-primary transition-colors">
            Szűrők {hasAnyFilter && <span className="ml-1 px-1.5 py-0.5 bg-accent text-bg-dark rounded-full text-[10px]">{activeFiltersCount}</span>}
          </span>
          {isExpanded ? <ChevronUp size={14} className="text-text-secondary" /> : <ChevronDown size={14} className="text-text-secondary" />}
        </button>

        {hasAnyFilter && (
          <button 
            onClick={clearFilters}
            className="text-[11px] font-bold text-accent hover:underline transition-all"
          >
            Összes törlése
          </button>
        )}
      </div>
      
      {!isExpanded && hasAnyFilter && (
        <div className="flex flex-wrap gap-1.5 mt-2 animate-in fade-in duration-300">
          {showOnlyFeatured && (
            <div className="bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-lg text-[10px] font-bold border border-amber-500/20 flex items-center gap-1">
              <Crown size={10} /> Kiemelt
            </div>
          )}
          {showOnlyOpen && (
            <div className="bg-[#10b981]/10 text-[#10b981] px-2 py-0.5 rounded-lg text-[10px] font-bold border border-[#10b981]/20 flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" /> Nyitva
            </div>
          )}
          {showOnlyExpress && (
            <div className="bg-accent/10 text-accent px-2 py-0.5 rounded-lg text-[10px] font-bold border border-accent/20 flex items-center gap-1">
              <Car size={10} /> Gyors
            </div>
          )}
          {sortByRating && (
            <div className="bg-[#fbbf24]/10 text-[#fbbf24] px-2 py-0.5 rounded-lg text-[10px] font-bold border border-[#fbbf24]/20 flex items-center gap-1">
              ★ Értékelés
            </div>
          )}
          {sortByReviews && (
            <div className="bg-accent/10 text-accent px-2 py-0.5 rounded-lg text-[10px] font-bold border border-accent/20 flex items-center gap-1">
              <MessageSquare size={10} /> Vélemények
            </div>
          )}
          {userLocation && distanceRange < 300 && (
            <div className="bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded-lg text-[10px] font-bold border border-orange-500/20 flex items-center gap-1">
              <Navigation size={10} /> {distanceRange} km
            </div>
          )}
          {activeServices.map(serviceId => {
            const service = allServices.find(s => s.id === serviceId);
            if (!service) return null;
            const Icon = service.icon;
            return (
              <div key={serviceId} className="bg-accent/10 text-accent px-2 py-0.5 rounded-lg text-[10px] font-bold border border-accent/20 flex items-center gap-1">
                <Icon size={10} /> {service.label}
              </div>
            );
          })}
        </div>
      )}

      {isExpanded && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-wrap gap-2 mt-3 mb-5">
        <button 
          onClick={() => setShowOnlyFeatured(!showOnlyFeatured)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold border transition-all duration-200 ${
            showOnlyFeatured 
              ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.1)]' 
              : 'bg-card-bg text-text-primary border-border-custom hover:border-text-secondary'
          }`}
        >
          <Crown size={14} className={showOnlyFeatured ? 'text-amber-500' : 'text-text-secondary'} />
          Kiemelt partnerek
        </button>
        <button 
          onClick={() => setShowOnlyOpen(!showOnlyOpen)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold border transition-all duration-200 ${
            showOnlyOpen 
              ? 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/30 shadow-[0_0_12px_rgba(16,185,129,0.1)]' 
              : 'bg-card-bg text-text-primary border-border-custom hover:border-text-secondary'
          }`}
        >
          <div className={`w-2 h-2 rounded-full ${showOnlyOpen ? 'bg-[#10b981] animate-pulse' : 'bg-text-secondary'}`} />
          Most nyitva
        </button>
        <button 
          onClick={() => setShowOnlyExpress(!showOnlyExpress)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold border transition-all duration-200 ${
            showOnlyExpress 
              ? 'bg-accent/10 text-accent border-accent/30 shadow-[0_0_12px_rgba(var(--accent),0.1)]' 
              : 'bg-card-bg text-text-primary border-border-custom hover:border-text-secondary'
          }`}
        >
          <Car size={14} className={showOnlyExpress ? 'text-accent' : 'text-text-secondary'} />
          Gyors szerviz
        </button>
        <button 
          onClick={() => setSortByRating(!sortByRating)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold border transition-all duration-200 ${
            sortByRating 
              ? 'bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/30 shadow-[0_0_12px_rgba(251,191,36,0.1)]' 
              : 'bg-card-bg text-text-primary border-border-custom hover:border-text-secondary'
          }`}
        >
          <span className={sortByRating ? 'text-[#fbbf24]' : 'text-text-secondary'}>★</span>
          Legjobbra értékelt
        </button>
        <button 
          onClick={() => setSortByReviews(!sortByReviews)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-bold border transition-all duration-200 ${
            sortByReviews 
              ? 'bg-accent/10 text-accent border-accent/30 shadow-[0_0_12px_rgba(var(--accent),0.1)]' 
              : 'bg-card-bg text-text-primary border-border-custom hover:border-text-secondary'
          }`}
        >
          <MessageSquare size={14} className={sortByReviews ? 'text-accent' : 'text-text-secondary'} />
          Legtöbb vélemény
        </button>
      </div>

      {userLocation && (
        <div className="mb-6 animate-in fade-in slide-in-from-top-1 duration-300">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-2">
              <Navigation size={14} className="text-orange-500" />
              Keresési távolság
            </span>
            <span className="text-[13px] font-bold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-lg border border-orange-500/20">
              {distanceRange >= 300 ? 'Összes' : `${distanceRange} km`}
            </span>
          </div>
          <div className="relative h-6 flex items-center group">
            <input
              type="range"
              min="5"
              max="300"
              step="5"
              value={distanceRange}
              onChange={(e) => setDistanceRange(parseInt(e.target.value))}
              className="w-full h-1.5 bg-card-bg rounded-lg appearance-none cursor-pointer accent-orange-500 border border-border-custom hover:border-orange-500/50 transition-all"
            />
            <div className="absolute -bottom-4 left-0 w-full flex justify-between px-0.5">
              <span className="text-[9px] text-text-secondary font-medium tracking-tight">5 km</span>
              <span className="text-[9px] text-text-secondary font-medium tracking-tight">150 km</span>
              <span className="text-[9px] text-text-secondary font-medium tracking-tight">Mind</span>
            </div>
          </div>
        </div>
      )}

      <span className="text-[12px] font-semibold text-text-secondary uppercase tracking-wider mb-3 block">Szolgáltatások</span>
      <div className="flex flex-wrap gap-2">
        {allServices.map(service => {
          const Icon = service.icon;
          const isActive = activeServices.includes(service.id);
          return (
            <div 
              key={service.id} 
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[20px] text-[13px] border cursor-pointer transition-all duration-200 ${
                isActive 
                  ? 'bg-accent text-bg-dark border-accent' 
                  : 'bg-card-bg text-text-primary border-border-custom hover:border-text-secondary'
              }`}
              onClick={() => toggleService(service.id)}
            >
              <Icon size={14} />
              {service.label}
            </div>
          );
        })}
      </div>
    </div>
    )}
    </div>
  );
};

export default React.memo(FiltersSection);
