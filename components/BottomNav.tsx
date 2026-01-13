
import React from 'react';
import { NAV_ITEMS, COLORS } from '../constants';
import { Screen } from '../types';

interface BottomNavProps {
  activeScreen: string;
  onNavigate: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  return (
    <div className="absolute bottom-0 left-0 w-full bg-white h-16 border-t border-gray-200 flex justify-between items-center px-6 z-40">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id as Screen)}
          className={`flex flex-col items-center justify-center transition-colors ${
            item.isFab 
              ? 'bg-[#004A99] p-3 rounded-full -mt-12 shadow-lg text-white border-4 border-gray-50' 
              : activeScreen === item.id ? 'text-[#004A99]' : 'text-gray-400'
          }`}
        >
          {item.icon}
          {!item.isFab && <span className="text-[10px] mt-1 font-medium">{item.label}</span>}
        </button>
      ))}
    </div>
  );
};

export default BottomNav;
