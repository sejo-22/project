import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { WeatherData } from '../utils/weatherApi';
import { formatTemp, getShortDayName } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import { Droplets } from 'lucide-react';
interface ForecastProps {
  weather: WeatherData;
  unit: 'C' | 'F';
}
export function Forecast({ weather, unit }: ForecastProps) {
  const { daily } = weather;
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return (
    <div className="w-full mt-6">
      <h3 className="text-xl font-bold text-white mb-4 drop-shadow-md px-2">
        7-Day Forecast
      </h3>

      {/* Mobile: Horizontal Scroll, Desktop: Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex overflow-x-auto pb-4 md:grid md:grid-cols-7 gap-3 snap-x snap-mandatory hide-scrollbar">
        
        {daily.time.map((date, index) => {
          const maxTemp = formatTemp(daily.temperature_2m_max[index], unit);
          const minTemp = formatTemp(daily.temperature_2m_min[index], unit);
          const precipProb = daily.precipitation_probability_max[index];
          const isToday = index === 0;
          return (
            <motion.div
              key={date}
              variants={item}
              className={`min-w-[120px] md:min-w-0 flex-shrink-0 snap-center flex flex-col items-center p-4 rounded-3xl border ${isToday ? 'bg-white/80 border-white/60 shadow-lg' : 'bg-white/50 border-white/30 hover:bg-white/60 transition-colors'} backdrop-blur-md`}>
              
              <span
                className={`text-sm font-bold ${isToday ? 'text-blue-600' : 'text-gray-600'}`}>
                
                {isToday ? 'Today' : getShortDayName(date)}
              </span>

              <div className="my-3">
                <WeatherIcon
                  code={daily.weather_code[index]}
                  className="w-10 h-10 drop-shadow-sm" />
                
              </div>

              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <span>{maxTemp}°</span>
                <span className="text-gray-400 font-medium">{minTemp}°</span>
              </div>

              {precipProb > 0 &&
              <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-blue-500">
                  <Droplets className="w-3 h-3" />
                  <span>{precipProb}%</span>
                </div>
              }
            </motion.div>);

        })}
      </motion.div>
    </div>);

}