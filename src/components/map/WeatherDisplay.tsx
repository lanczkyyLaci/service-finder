import { useEffect, useState } from 'react';
import { Cloud, Sun, CloudRain, CloudLightning, CloudSnow, Wind, Thermometer, Loader2 } from 'lucide-react';

interface WeatherData {
  temp: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

interface WeatherDisplayProps {
  lat: number;
  lng: number;
  label?: string;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ lat, lng, label }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Az OpenWeatherMap API kulcsot itt egy ingyenes, tesztelésre alkalmas módon kezeljük
  const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'; // Ez egy példa kulcs, érdemes sajátot használni

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric&lang=hu`
        );
        
        if (!response.ok) {
          throw new Error('Hiba az időjárás lekérésekor');
        }

        const data = await response.json();
        setWeather({
          temp: Math.round(data.main.temp),
          description: data.weather[0].description,
          icon: data.weather[0].icon,
          humidity: data.main.humidity,
          windSpeed: data.wind.speed
        });
      } catch (err) {
        console.error('Weather Fetch Error:', err);
        setError('Nem sikerült betölteni az időjárást.');
      } finally {
        setLoading(false);
      }
    };

    if (lat && lng) {
      fetchWeather();
    }
  }, [lat, lng]);

  const getWeatherIcon = (iconCode: string) => {
    // Az OpenWeatherMap ikon kódok alapján választunk Lucide ikont
    if (iconCode.includes('01')) return <Sun className="w-6 h-6 text-yellow-500" />;
    if (iconCode.includes('02') || iconCode.includes('03') || iconCode.includes('04')) return <Cloud className="w-6 h-6 text-gray-400" />;
    if (iconCode.includes('09') || iconCode.includes('10')) return <CloudRain className="w-6 h-6 text-blue-400" />;
    if (iconCode.includes('11')) return <CloudLightning className="w-6 h-6 text-purple-500" />;
    if (iconCode.includes('13')) return <CloudSnow className="w-6 h-6 text-blue-200" />;
    return <Sun className="w-6 h-6 text-yellow-500" />;
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 p-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
        <span className="text-sm text-slate-500">Időjárás betöltése...</span>
      </div>
    );
  }

  if (error || !weather) {
    return null; // Ha hiba van, inkább ne zavarjuk a UI-t
  }

  return (
    <div className="flex flex-col gap-1 p-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700 shadow-md animate-in fade-in slide-in-from-top-2 duration-300 h-full">
      {label && (
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
          {label}
        </span>
      )}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
          {getWeatherIcon(weather.icon)}
        </div>
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-slate-800 dark:text-slate-100">{weather.temp}°C</span>
            <span className="text-xs text-slate-500 capitalize">{weather.description}</span>
          </div>
          <div className="flex gap-3 mt-1">
            <div className="flex items-center gap-1 text-[10px] text-slate-500">
              <Thermometer className="w-3 h-3 text-red-400" />
              <span>Páratartalom: {weather.humidity}%</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-slate-500">
              <Wind className="w-3 h-3 text-blue-400" />
              <span>Szél: {weather.windSpeed} km/h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
