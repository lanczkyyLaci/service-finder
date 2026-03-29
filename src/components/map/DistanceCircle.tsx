import { useEffect, useRef } from 'react';
import { useMap } from '@vis.gl/react-google-maps';

interface DistanceCircleProps {
  center: { lat: number; lng: number };
  radius: number; // km-ben
  isDarkMode: boolean;
}

const DistanceCircle = ({ center, radius, isDarkMode }: DistanceCircleProps) => {
  const map = useMap();
  const circleRef = useRef<google.maps.Circle | null>(null);

  useEffect(() => {
    if (!map) return;

    if (!circleRef.current) {
      circleRef.current = new google.maps.Circle({
        map,
        center,
        radius: radius * 1000,
        fillColor: '#f97316', // Orange-500
        fillOpacity: 0.1,
        strokeColor: '#f97316',
        strokeOpacity: 0.5,
        strokeWeight: 2,
        clickable: false,
      });
    } else {
      circleRef.current.setCenter(center);
      circleRef.current.setRadius(radius * 1000);
      
      // Frissítjük a színeket ha kell, bár az narancssárga fix marad a sliderhez
      circleRef.current.setOptions({
        strokeColor: '#f97316',
        fillColor: '#f97316',
      });
    }

    return () => {
      if (circleRef.current) {
        circleRef.current.setMap(null);
        circleRef.current = null;
      }
    };
  }, [map, center, radius, isDarkMode]);

  return null;
};

export default DistanceCircle;
