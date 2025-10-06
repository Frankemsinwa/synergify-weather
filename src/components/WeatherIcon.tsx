import { Sun, CloudSun, Cloud, CloudRain, CloudSnow, CloudDrizzle, CloudLightning, Wind, Snowflake, Zap, CloudFog } from 'lucide-react';
import type { WeatherCondition } from '@/lib/weather';

interface WeatherIconProps {
  condition: WeatherCondition;
  className?: string;
}

export function WeatherIcon({ condition, className }: WeatherIconProps) {
  switch (condition) {
    case 'Sunny':
    case 'Clear':
      return <Sun className={className} />;
    case 'Partly cloudy':
      return <CloudSun className={className} />;
    case 'Cloudy':
    case 'Overcast':
      return <Cloud className={className} />;
    case 'Mist':
    case 'Fog':
    case 'Freezing fog':
        return <CloudFog className={className} />;
    case 'Patchy rain possible':
    case 'Patchy light drizzle':
    case 'Light drizzle':
    case 'Patchy light rain':
    case 'Light rain':
    case 'Light rain shower':
      return <CloudDrizzle className={className} />;
    case 'Moderate rain at times':
    case 'Moderate rain':
    case 'Heavy rain at times':
    case 'Heavy rain':
    case 'Moderate or heavy rain shower':
    case 'Torrential rain shower':
    case 'Light freezing rain':
    case 'Moderate or heavy freezing rain':
      return <CloudRain className={className} />;
    case 'Patchy snow possible':
    case 'Patchy light snow':
    case 'Light snow':
    case 'Light snow showers':
      return <CloudSnow className={className} />;
    case 'Patchy moderate snow':
    case 'Moderate snow':
    case 'Patchy heavy snow':
    case 'Heavy snow':
    case 'Moderate or heavy snow showers':
    case 'Blowing snow':
    case 'Blizzard':
        return <Snowflake className={className} />;
    case 'Thundery outbreaks possible':
    case 'Patchy light rain with thunder':
    case 'Moderate or heavy rain with thunder':
    case 'Patchy light snow with thunder':
    case 'Moderate or heavy snow with thunder':
        return <CloudLightning className={className} />;
    case 'Patchy sleet possible':
    case 'Light sleet':
    case 'Moderate or heavy sleet':
    case 'Light sleet showers':
    case 'Moderate or heavy sleet showers':
    case 'Ice pellets':
    case 'Light showers of ice pellets':
    case 'Moderate or heavy showers of ice pellets':
    case 'Freezing drizzle':
    case 'Heavy freezing drizzle':
        return <CloudDrizzle className={className} />; // Or a custom icon
    default:
      return <CloudSun className={className} />;
  }
}
