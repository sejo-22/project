import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudRain, AlertCircle, MapPin } from 'lucide-react';
import { SearchBar } from './components/SearchBar';
import { UnitToggle } from './components/UnitToggle';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import {
  fetchWeather,
  getCurrentPosition,
  LocationData,
  WeatherData } from
'./utils/weatherApi';
import { getBackgroundGradient } from './utils/weatherUtils';
export function App() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [isLoading, setIsLoading] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Load weather when location changes
  useEffect(() => {
    if (!location) return;
    const loadWeather = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchWeather(location.latitude, location.longitude);
        setWeatherData(data);
      } catch (err) {
        setError('Failed to fetch weather data. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadWeather();
  }, [location]);
  // Initial GPS check
  useEffect(() => {
    handleGpsLocation();
  }, []);
  const handleGpsLocation = async () => {
    setIsLocating(true);
    setError(null);
    try {
      const position = await getCurrentPosition();
      const { latitude, longitude } = position.coords;
      // Reverse geocode to get city name (using Open-Meteo geocoding API with coordinates is tricky,
      // so we'll fetch weather directly and set a generic name, or use a reverse geocoding service.
      // For simplicity and to avoid extra API keys, we'll set a generic name if we just have coords,
      // but ideally we'd reverse geocode. Let's just fetch weather and call it "Current Location")
      setLocation({
        id: 0,
        name: 'Current Location',
        latitude,
        longitude,
        country: 'Detected via GPS'
      });
    } catch (err) {
      console.log('GPS location denied or unavailable');
      // Don't show an error, just let them use the search bar
    } finally {
      setIsLocating(false);
    }
  };
  // Determine background based on weather
  const bgGradient = weatherData ?
  getBackgroundGradient(
    weatherData.current.weather_code,
    weatherData.current.is_day
  ) :
  'from-sky-400 via-blue-400 to-sky-200'; // Default sunny background
  return (
    <div
      className={`min-h-screen w-full bg-gradient-to-br ${bgGradient} transition-colors duration-1000 ease-in-out p-4 md:p-8 flex flex-col items-center`}>
      
      <div className="w-full max-w-4xl mx-auto space-y-6">
        {/* Header / Controls */}
        <header className="flex flex-col md:flex-row justify-between items-center gap-4 z-50 relative">
          <div className="flex items-center gap-2 text-white drop-shadow-md">
            <CloudRain className="w-8 h-8" />
            <h1 className="text-2xl font-bold tracking-tight">WeatherFlow</h1>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <SearchBar
              onLocationSelect={setLocation}
              onGpsClick={handleGpsLocation}
              isLocating={isLocating} />
            
            <UnitToggle unit={unit} onToggle={setUnit} />
          </div>
        </header>

        {/* Main Content Area */}
        <main className="w-full min-h-[60vh] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {/* Loading State */}
            {isLoading &&
            <motion.div
              key="loading"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              className="w-full flex flex-col items-center justify-center py-20 text-white">
              
                <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4" />
                <p className="text-lg font-medium animate-pulse">
                  Fetching weather data...
                </p>
              </motion.div>
            }

            {/* Error State */}
            {!isLoading && error &&
            <motion.div
              key="error"
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              exit={{
                opacity: 0
              }}
              className="w-full max-w-md mx-auto bg-red-500/20 backdrop-blur-md border border-red-500/50 rounded-3xl p-6 text-center text-white">
              
                <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-100" />
                <h3 className="text-xl font-bold mb-2">Oops!</h3>
                <p className="text-red-50">{error}</p>
              </motion.div>
            }

            {/* Empty State */}
            {!isLoading && !error && !weatherData &&
            <motion.div
              key="empty"
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0
              }}
              className="w-full max-w-lg mx-auto bg-white/20 backdrop-blur-md border border-white/30 rounded-3xl p-8 text-center text-white shadow-xl">
              
                <MapPin className="w-16 h-16 mx-auto mb-6 text-white/80" />
                <h2 className="text-3xl font-bold mb-4 drop-shadow-sm">
                  Welcome to WeatherFlow
                </h2>
                <p className="text-lg text-white/90 mb-8">
                  Search for a city or use your current location to get
                  real-time weather updates and forecasts.
                </p>
                <button
                onClick={handleGpsLocation}
                disabled={isLocating}
                className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-md disabled:opacity-70">
                
                  {isLocating ?
                'Detecting Location...' :
                'Use Current Location'}
                </button>
              </motion.div>
            }

            {/* Weather Display */}
            {!isLoading && !error && weatherData && location &&
            <motion.div
              key="weather"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              className="w-full space-y-6">
              
                <CurrentWeather
                weather={weatherData}
                location={location}
                unit={unit} />
              
                <Forecast weather={weatherData} unit={unit} />
              </motion.div>
            }
          </AnimatePresence>
        </main>
      </div>
    </div>);

}