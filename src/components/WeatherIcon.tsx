import { Sun, CloudSun, Cloud, CloudRain, CloudSnow } from 'lucide-react';
import type { WeatherCondition } from '@/lib/weather';

interface WeatherIconProps {
  condition: WeatherCondition;
  className?: string;
}

export function WeatherIcon({ condition, className }: WeatherIconProps) {
  switch (condition) {
    case 'Sunny':
      return <Sun className={className} />;
    case 'Partly cloudy':
      return <CloudSun className={className} />;
    case 'Cloudy':
      return <Cloud className={className} />;
    case 'Rain':
      return <CloudRain className={className} />;
    case 'Snow':
      return <CloudSnow className={className} />;
    default:
      return <CloudSun className={className} />;
  }
}
