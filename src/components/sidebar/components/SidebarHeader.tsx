import React from 'react';

import { X } from 'lucide-react';

interface SidebarHeaderProps {
  onClose?: () => void;
  showCloseButton?: boolean;
}

const SidebarHeader: React.FC<SidebarHeaderProps> = ({ onClose, showCloseButton }) => {
  return (
    <div className="p-4 sm:p-6 border-b border-border-custom flex-none bg-bg-sidebar relative">
      <div className="flex items-center justify-between gap-3 mb-1">
        <div className="flex items-center gap-3">
          <div className="bg-accent w-9 h-9 rounded-[10px] flex items-center justify-center text-bg-dark transition-colors duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
          <h1 className="text-xl font-bold m-0 text-text-primary">Szerviz Kereső</h1>
        </div>

        {showCloseButton && (
          <button 
            onClick={onClose}
            className="md:hidden p-2 -mr-2 text-text-secondary hover:text-text-primary hover:bg-white/5 rounded-full transition-all duration-200"
            aria-label="Bezárás"
          >
            <X size={24} />
          </button>
        )}
      </div>
      <p className="text-text-secondary text-sm m-0">Találja meg a legközelebbi szervizpontot</p>
    </div>
  );
};

export default React.memo(SidebarHeader);
