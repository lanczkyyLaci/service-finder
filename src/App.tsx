import { Toaster, toast } from 'sonner'
import { useEffect, useState, lazy, Suspense } from 'react'
import { useDevice } from './hooks/useDevice'

const HungaryMap = lazy(() => import('./HungaryMap'));

function App() {
  const { isMobile } = useDevice();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('isDarkMode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const hasBeenToasted = sessionStorage.getItem('app_loaded_toast');
    if (!hasBeenToasted) {
      toast.success('Rendszer betöltve', {
        description: isMobile ? 'A mobil szerviz kereső készen áll.' : 'A szerviz kereső készen áll.',
        duration: 5000,
      });
      sessionStorage.setItem('app_loaded_toast', 'true');
    }
  }, [isMobile]);

  return (
    <div className="w-screen h-screen flex relative bg-bg-dark text-text-primary transition-colors duration-300 overflow-hidden">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center bg-bg-dark">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin"></div>
            <span className="text-text-secondary font-medium">Térkép betöltése...</span>
          </div>
        </div>
      }>
        <HungaryMap isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} />
      </Suspense>
      <Toaster closeButton position={isMobile ? "bottom-center" : "top-right"} richColors theme={isDarkMode ? 'dark' : 'light'} />
    </div>
  )
}

export default App
