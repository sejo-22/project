import React, { useEffect, useState, useRef } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { searchLocations, LocationData } from '../utils/weatherApi';
import { motion, AnimatePresence } from 'framer-motion';
interface SearchBarProps {
  onLocationSelect: (location: LocationData) => void;
  onGpsClick: () => void;
  isLocating: boolean;
}
export function SearchBar({
  onLocationSelect,
  onGpsClick,
  isLocating
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationData[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node))
      {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length >= 2) {
        setIsSearching(true);
        const data = await searchLocations(query);
        setResults(data);
        setIsOpen(true);
        setIsSearching(false);
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);
  const handleSelect = (location: LocationData) => {
    onLocationSelect(location);
    setQuery('');
    setIsOpen(false);
  };
  return (
    <div className="relative w-full max-w-md z-50" ref={dropdownRef}>
      <div className="relative flex items-center">
        <div className="absolute left-3 text-gray-500">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="w-full pl-10 pr-12 py-3 bg-white/70 backdrop-blur-md border border-white/40 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-gray-800 placeholder-gray-500 font-medium transition-all" />
        
        <button
          onClick={onGpsClick}
          disabled={isLocating}
          className="absolute right-2 p-2 text-gray-500 hover:text-blue-600 hover:bg-white/50 rounded-xl transition-colors disabled:opacity-50"
          title="Use current location">
          
          {isLocating ?
          <Loader2 className="w-5 h-5 animate-spin" /> :

          <MapPin className="w-5 h-5" />
          }
        </button>
      </div>

      <AnimatePresence>
        {isOpen && results.length > 0 &&
        <motion.div
          initial={{
            opacity: 0,
            y: -10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          className="absolute top-full left-0 right-0 mt-2 bg-white/90 backdrop-blur-xl border border-white/50 rounded-2xl shadow-xl overflow-hidden">
          
            <ul className="max-h-64 overflow-y-auto py-2">
              {results.map((location) =>
            <li key={location.id}>
                  <button
                onClick={() => handleSelect(location)}
                className="w-full text-left px-4 py-3 hover:bg-blue-50/80 transition-colors flex flex-col">
                
                    <span className="font-semibold text-gray-800">
                      {location.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      {location.admin1 ? `${location.admin1}, ` : ''}
                      {location.country}
                    </span>
                  </button>
                </li>
            )}
            </ul>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}