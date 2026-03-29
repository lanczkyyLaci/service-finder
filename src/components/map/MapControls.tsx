import React from 'react';
import { Plus, Minus, Maximize } from 'lucide-react';

interface MapControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onToggleFullScreen: () => void;
}

const MapControls: React.FC<MapControlsProps> = ({ 
  onZoomIn, 
  onZoomOut,
  onToggleFullScreen,
}) => {
  return (
    <div className="absolute bottom-10 right-2 flex flex-col items-end gap-4 z-50 pointer-events-none">
      {/* Map Type Toggle - Top-right corner stays for clarity or moves? User said Zoom and Fullscreen to bottom right */}
      {/* For now moving all controls to bottom right, stacked */}
      
      <div className="flex flex-col gap-3 pointer-events-auto">
        {/* Zoom Controls */}
        <div className="flex flex-col bg-bg-sidebar border border-border-custom rounded-2xl overflow-hidden shadow-2xl self-end">
          <button
              onClick={onZoomIn}
              className="p-3.5 text-text-secondary hover:text-accent hover:bg-card-bg transition-all border-b border-border-custom"
              title="Nagyítás"
          >
            <Plus size={20} />
          </button>
          <button
              onClick={onZoomOut}
              className="p-3.5 text-text-secondary hover:text-accent hover:bg-card-bg transition-all"
              title="Kicsinyítés"
          >
            <Minus size={20} />
          </button>
        </div>

        {/* Fullscreen Control */}
        <button
            onClick={onToggleFullScreen}
            className="bg-bg-sidebar border border-border-custom rounded-2xl p-3.5 text-text-secondary hover:text-accent hover:bg-card-bg shadow-2xl transition-all self-end"
            title="Teljes képernyő"
        >
          <Maximize size={20} />
        </button>
      </div>
    </div>
  );
};

export default MapControls;
