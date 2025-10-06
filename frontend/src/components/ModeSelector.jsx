import React from 'react';
import { Lock, Unlock } from 'lucide-react';

function ModeSelector({ mode, onModeChange }) {
  return (
  <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center mb-6">
      <button
        className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all duration-200 shadow-security w-full sm:w-auto text-lg border-2 focus:outline-none focus:ring-2 focus:ring-black ${
          mode === 'encrypt'
            ? 'bg-black text-white border-black scale-105 hover:bg-gradient-to-r hover:from-security-accent hover:via-black hover:to-security-success'
            : 'bg-gray-200 text-gray-800 border-gray-300 hover:bg-black hover:text-white hover:bg-gradient-to-r hover:from-security-accent hover:via-black hover:to-security-success'
        }`}
        onClick={() => onModeChange('encrypt')}
        aria-label="Encrypt mode"
      >
        <Lock
          size={22}
          className={mode === 'encrypt' ? 'text-white' : 'text-gray-800 group-hover:text-white'}
        />{' '}
        Encrypt
      </button>
      <button
        className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all duration-200 shadow-security w-full sm:w-auto text-lg border-2 focus:outline-none focus:ring-2 focus:ring-black ${
          mode === 'decrypt'
            ? 'bg-black text-white border-black scale-105 hover:bg-gradient-to-r hover:from-security-accent hover:via-black hover:to-security-success'
            : 'bg-gray-200 text-gray-800 border-gray-300 hover:bg-black hover:text-white hover:bg-gradient-to-r hover:from-security-accent hover:via-black hover:to-security-success'
        }`}
        onClick={() => onModeChange('decrypt')}
        aria-label="Decrypt mode"
      >
        <Unlock
          size={22}
          className={mode === 'decrypt' ? 'text-white' : 'text-gray-800 group-hover:text-white'}
        />{' '}
        Decrypt
      </button>
    </div>
  );
}

export default ModeSelector;
