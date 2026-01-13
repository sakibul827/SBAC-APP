
import React from 'react';

const MobileFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-200 p-0 sm:p-4">
      <div className="relative w-full h-screen sm:max-w-[420px] sm:max-h-[850px] bg-white sm:rounded-[3rem] sm:shadow-2xl sm:border-[8px] border-gray-800 overflow-hidden">
        {/* Notch simulation */}
        <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-800 rounded-b-3xl z-50"></div>
        {children}
      </div>
    </div>
  );
};

export default MobileFrame;
