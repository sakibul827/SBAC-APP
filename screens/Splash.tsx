
import React from 'react';
import { COLORS } from '../constants';

const SplashScreen: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-white">
      <div className="relative flex flex-col items-center animate-pulse">
        <div 
          className="w-24 h-24 rounded-2xl flex items-center justify-center mb-4 shadow-xl rotate-12"
          style={{ backgroundColor: COLORS.primary }}
        >
          <span className="text-white text-4xl font-bold italic">SBAC</span>
        </div>
        <h1 className="text-2xl font-bold tracking-wider text-[#004A99]">SBAC APP</h1>
        <p className="text-gray-400 text-sm mt-2">Connecting Communities</p>
      </div>
      <div className="absolute bottom-12 flex flex-col items-center">
        <div className="w-1.5 h-1.5 bg-[#004A99] rounded-full animate-bounce"></div>
      </div>
    </div>
  );
};

export default SplashScreen;
