import React from 'react';
import { motion } from 'framer-motion';
interface UnitToggleProps {
  unit: 'C' | 'F';
  onToggle: (unit: 'C' | 'F') => void;
}
export function UnitToggle({ unit, onToggle }: UnitToggleProps) {
  return (
    <div className="flex items-center bg-white/60 backdrop-blur-md rounded-full p-1 shadow-sm border border-white/40">
      <button
        onClick={() => onToggle('C')}
        className={`relative px-4 py-1.5 text-sm font-semibold rounded-full transition-colors ${unit === 'C' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
        
        {unit === 'C' &&
        <motion.div
          layoutId="unit-active"
          className="absolute inset-0 bg-white rounded-full shadow-sm"
          transition={{
            type: 'spring',
            bounce: 0.2,
            duration: 0.4
          }} />

        }
        <span className="relative z-10">°C</span>
      </button>
      <button
        onClick={() => onToggle('F')}
        className={`relative px-4 py-1.5 text-sm font-semibold rounded-full transition-colors ${unit === 'F' ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
        
        {unit === 'F' &&
        <motion.div
          layoutId="unit-active"
          className="absolute inset-0 bg-white rounded-full shadow-sm"
          transition={{
            type: 'spring',
            bounce: 0.2,
            duration: 0.4
          }} />

        }
        <span className="relative z-10">°F</span>
      </button>
    </div>);

}