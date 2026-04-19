import React from 'react';
import {
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudSnow,
  CloudFog,
  CloudDrizzle,
  CloudSun,
  CloudMoon } from
'lucide-react';
interface WeatherIconProps {
  code: number;
  isDay?: number;
  className?: string;
}
export function WeatherIcon({
  code,
  isDay = 1,
  className = 'w-6 h-6'
}: WeatherIconProps) {
  // Clear
  if (code === 0) {
    return isDay ?
    <Sun className={`${className} text-amber-500`} /> :

    <Moon className={`${className} text-slate-300`} />;

  }
  // Mainly clear, partly cloudy
  if (code === 1 || code === 2) {
    return isDay ?
    <CloudSun className={`${className} text-amber-500`} /> :

    <CloudMoon className={`${className} text-slate-300`} />;

  }
  // Overcast
  if (code === 3) {
    return <Cloud className={`${className} text-slate-400`} />;
  }
  // Fog
  if (code >= 45 && code <= 48) {
    return <CloudFog className={`${className} text-slate-400`} />;
  }
  // Drizzle
  if (code >= 51 && code <= 57) {
    return <CloudDrizzle className={`${className} text-blue-400`} />;
  }
  // Rain
  if (code >= 61 && code <= 67 || code >= 80 && code <= 82) {
    return <CloudRain className={`${className} text-blue-500`} />;
  }
  // Snow
  if (code >= 71 && code <= 77 || code === 85 || code === 86) {
    return <CloudSnow className={`${className} text-sky-300`} />;
  }
  // Thunderstorm
  if (code >= 95) {
    return <CloudLightning className={`${className} text-purple-500`} />;
  }
  // Default fallback
  return isDay ?
  <Sun className={`${className} text-amber-500`} /> :

  <Moon className={`${className} text-slate-300`} />;

}