import React, { useRef, useState, useEffect } from 'react';
import { LayoutGrid, Heart, Tag, Newspaper, ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarTabsProps {
  activeTab: 'all' | 'favorites' | 'ads' | 'news';
  setActiveTab: (tab: 'all' | 'favorites' | 'ads' | 'news') => void;
  favoriteCount: number;
  hasNewFavorites: boolean;
}

const SidebarTabs: React.FC<SidebarTabsProps> = ({
  activeTab,
  setActiveTab,
  favoriteCount,
  hasNewFavorites
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  // Automatikus görgetés az aktív fülhöz
  useEffect(() => {
    if (activeTabRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const tab = activeTabRef.current;
      
      const containerWidth = container.clientWidth;
      const tabLeft = tab.offsetLeft;
      const tabWidth = tab.clientWidth;
      
      // Kiszámoljuk az új scroll pozíciót, hogy a tab középen legyen
      const scrollLeft = tabLeft - (containerWidth / 2) + (tabWidth / 2);
      
      container.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });
    }
  }, [activeTab]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.6; // Görgetés a konténer szélességének 60%-ával
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative border-b border-border-custom bg-bg-sidebar flex-none group">
      {/* Left Arrow */}
      {showLeftArrow && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-10 px-1 bg-gradient-to-r from-bg-sidebar via-bg-sidebar/80 to-transparent flex items-center justify-center text-text-secondary hover:text-accent transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
      )}

      <div 
        ref={scrollContainerRef}
        onScroll={checkScroll}
        className="px-4 sm:px-6 py-2 flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory"
      >
        <button 
          ref={activeTab === 'all' ? activeTabRef : null}
          onClick={() => setActiveTab('all')}
          className={`flex items-center gap-2 pb-2 px-1 text-sm font-semibold transition-colors relative whitespace-nowrap snap-center ${
            activeTab === 'all' ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <LayoutGrid size={16} />
          Összes
          {activeTab === 'all' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
        </button>
        <button 
          ref={activeTab === 'favorites' ? activeTabRef : null}
          onClick={() => setActiveTab('favorites')}
          className={`flex items-center gap-2 pb-2 px-1 text-sm font-semibold transition-colors relative whitespace-nowrap snap-center ${
            activeTab === 'favorites' ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <div className="relative">
            <Heart size={16} fill={activeTab === 'favorites' ? 'currentColor' : 'none'} />
            {hasNewFavorites && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-ping shadow-[0_0_8px_oklch(var(--accent))]" />
            )}
            {hasNewFavorites && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full shadow-[0_0_4px_oklch(var(--accent))]" />
            )}
          </div>
          Kedvencek
          <div className="flex items-center gap-1 px-1.5 py-0.5 text-[10px] text-accent">
            {favoriteCount}
          </div>
          {activeTab === 'favorites' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
        </button>
        <button 
          ref={activeTab === 'ads' ? activeTabRef : null}
          onClick={() => setActiveTab('ads')}
          className={`flex items-center gap-2 pb-2 px-1 text-sm font-semibold transition-colors relative whitespace-nowrap snap-center ${
            activeTab === 'ads' ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <Tag size={16} />
          Hirdetések
          {activeTab === 'ads' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
        </button>
        <button 
          ref={activeTab === 'news' ? activeTabRef : null}
          onClick={() => setActiveTab('news')}
          className={`flex items-center gap-2 pb-2 px-1 text-sm font-semibold transition-colors relative whitespace-nowrap snap-center ${
            activeTab === 'news' ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          <Newspaper size={16} />
          Hírek
          {activeTab === 'news' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
        </button>
      </div>

      {/* Right Arrow */}
      {showRightArrow && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-10 px-1 bg-gradient-to-l from-bg-sidebar via-bg-sidebar/80 to-transparent flex items-center justify-center text-text-secondary hover:text-accent transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
};

export default React.memo(SidebarTabs);
