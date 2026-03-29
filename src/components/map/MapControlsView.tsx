import React from "react";
import {Layers, Moon, Sun, ZoomOut, X, Menu, Map as MapIcon, CircleAlert} from "lucide-react";
import { useDevice } from "../../hooks/useDevice";

interface MapControlsViewProps {
    onToggleMapType: () => void;
    mapType: 'roadmap' | 'satellite';
    onToggleSidebar: () => void;
    isSidebarOpen: boolean;
    isDarkMode: boolean;
    onToggleDarkMode: () => void;
    onResetZoom: () => void;
    zoom: number;
    onSOS: () => void;
    isSOSLoading?: boolean;
}


const MapControlsView: React.FC<MapControlsViewProps> =({
    onToggleMapType,
    mapType,
    onToggleSidebar,
    isSidebarOpen,
    isDarkMode,
    onToggleDarkMode,
    onResetZoom,
    zoom,
    onSOS,

})=> {
    const { isMobile } = useDevice();
    const isMinZoom = zoom <= 7;
    return (
        <div className={`absolute left-0 right-0 flex flex-col gap-4 z-50 pointer-events-none transition-all duration-300 ${isMobile ? 'top-4' : 'top-3'}`}>
            <div className={`flex items-start ${isMobile ? 'justify-between' : 'justify-start gap-4'} px-3 w-full`}>
                <div className="flex items-start gap-4">
                    {/* Sidebar Toggle Button */}
                    <div className={`pointer-events-auto transition-all duration-300 ${!isMobile ? 'opacity-100' : ''}`}>
                        <button
                            onClick={onToggleSidebar}
                            className="bg-bg-sidebar border border-border-custom rounded-2xl p-3.5 text-text-secondary hover:text-accent hover:bg-card-bg shadow-2xl transition-all flex items-center justify-center"
                            title={isSidebarOpen ? "Oldalsáv bezárása" : "Oldalsáv kinyitása"}
                        >
                            <div className={`transition-transform duration-300 ${isMobile ? '' : (isSidebarOpen ? '' : 'rotate-180')}`}>
                                {isMobile ? (
                                    isSidebarOpen ? <X size={20} /> : <Menu size={20} />
                                ) : (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M15 18l-6-6 6-6" />
                                    </svg>
                                )}
                            </div>
                        </button>
                    </div>

                    <div className={`flex flex-col gap-3 pointer-events-auto transition-all duration-300 ${isMobile && isSidebarOpen ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
                        <div className="flex gap-3">
                            {/* Map Type Toggle */}
                            <div className="bg-bg-sidebar border border-border-custom rounded-2xl overflow-hidden shadow-2xl flex p-1">
                                <button
                                    onClick={onToggleMapType}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                                        mapType === 'roadmap' ? 'bg-accent text-bg-dark' : 'text-text-secondary hover:text-text-primary'
                                    }`}
                                >
                                    <Layers size={16} />
                                    {!isMobile && "Térkép"}
                                </button>
                                <button
                                    onClick={onToggleMapType}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                                        mapType === 'satellite' ? 'bg-accent text-bg-dark' : 'text-text-secondary hover:text-text-primary'
                                    }`}
                                >
                                    {!isMobile && "Műhold"}
                                    {isMobile && <MapIcon size={16} />}
                                </button>
                            </div>

                            {/* Dark Mode Toggle */}
                           <div className='flex gap-1 pointer-events-auto'>
                               <button
                                   onClick={onToggleDarkMode}
                                   className="bg-bg-sidebar border border-border-custom rounded-2xl p-3 text-text-secondary hover:text-accent shadow-2xl transition-all flex items-center justify-center"
                                   title={isDarkMode ? "Világos mód" : "Sötét mód"}
                               >
                                   {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                               </button>

                               {/* Reset Zoom to Min */}
                               <button
                                   onClick={onResetZoom}
                                   disabled={isMinZoom}
                                   className={`bg-bg-sidebar border border-border-custom rounded-2xl p-3 shadow-2xl transition-all flex items-center justify-center ${
                                       isMinZoom ? 'opacity-30 cursor-not-allowed grayscale' : 'text-text-secondary hover:text-accent cursor-pointer'
                                   }`}
                                   title="Vissza az országos nézethez"
                               >
                                   <ZoomOut size={15} />
                               </button>
                           </div>
                        </div>
                    </div>
                </div>

                <div className={`pointer-events-auto transition-all duration-300 ${isMobile && isSidebarOpen ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={onSOS}
                            className="group relative overflow-hidden flex items-center gap-2 px-3 py-3 rounded-2xl font-bold transition-all shadow-xl bg-red-500 hover:bg-red-600 text-white border-2 border-red-400/20 active:scale-95"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <span className="relative flex items-center gap-2 text-xs text-white">
                                <CircleAlert size={16} />
                                {isMobile ? "SOS" : "SOS Segítség"}
                            </span>
                        </button>

                    </div>
                </div>

            </div>

            {/* Quick Demo Actions */}

        </div>
    )
}

export default MapControlsView;