import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Wind, Gauge, Thermometer } from 'lucide-react';
import { WeatherData, LocationData } from '../utils/weatherApi';
import {
  getWeatherDescription,
  formatTemp,
  formatDate } from
'../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
interface CurrentWeatherProps {
  weather: WeatherData;
  location: LocationData;
  unit: 'C' | 'F';
}
export function CurrentWeather({
  weather,
  location,
  unit
}: CurrentWeatherProps) {
  const { current } = weather;
  const temp = formatTemp(current.temperature_2m, unit);
  const feelsLike = formatTemp(current.apparent_temperature, unit);
  const description = getWeatherDescription(current.weather_code);
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        scale: 1
      }}
      transition={{
        duration: 0.5
      }}
      className="w-full bg-white/60 backdrop-blur-xl border border-white/40 rounded-3xl p-6 md:p-8 shadow-xl">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            {location.name}
          </h2>
          <p className="text-gray-600 font-medium">
            {formatDate(current.time)}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <WeatherIcon
            code={current.weather_code}
            isDay={current.is_day}
            className="w-20 h-20 md:w-24 md:h-24 drop-shadow-md" />
          
          <div className="flex flex-col">
            <div className="flex items-start">
              <span className="text-6xl md:text-7xl font-black text-gray-900 tracking-tighter">
                {temp}
              </span>
              <span className="text-2xl md:text-3xl font-bold text-gray-600 mt-2">
                °{unit}
              </span>
            </div>
            <span className="text-lg font-medium text-gray-700 capitalize">
              {description}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-300/30">
        <div className="flex items-center gap-3 bg-white/40 rounded-2xl p-4">
          <Thermometer className="w-6 h-6 text-orange-500" />
          <div>
            <p className="text-sm text-gray-500 font-medium">Feels Like</p>
            <p className="text-lg font-bold text-gray-900">
              {feelsLike}°{unit}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white/40 rounded-2xl p-4">
          <Droplets className="w-6 h-6 text-blue-500" />
          <div>
            <p className="text-sm text-gray-500 font-medium">Humidity</p>
            <p className="text-lg font-bold text-gray-900">
              {current.relative_humidity_2m}%
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white/40 rounded-2xl p-4">
          <Wind className="w-6 h-6 text-teal-500" />
          <div>
            <p className="text-sm text-gray-500 font-medium">Wind Speed</p>
            <p className="text-lg font-bold text-gray-900">
              {current.wind_speed_10m} km/h
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white/40 rounded-2xl p-4">
          <Gauge className="w-6 h-6 text-purple-500" />
          <div>
            <p className="text-sm text-gray-500 font-medium">Pressure</p>
            <p className="text-lg font-bold text-gray-900">
              {current.surface_pressure} hPa
            </p>
          </div>
        </div>
      </div>
    </motion.div>);

}