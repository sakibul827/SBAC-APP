
import React from 'react';
import { Transaction } from '../types';
import { CheckCircle2, Share2, Download } from 'lucide-react';

interface SuccessProps {
  transaction: Transaction | null;
  onDone: () => void;
}

const SuccessScreen: React.FC<SuccessProps> = ({ transaction, onDone }) => {
  return (
    <div className="h-full flex flex-col bg-[#004A99] p-6 text-white text-center">
      <div className="flex-1 flex flex-col items-center justify-center animate-scaleIn">
        <CheckCircle2 size={80} className="mb-6 text-white animate-bounce" />
        <h2 className="text-3xl font-bold mb-2">Success!</h2>
        <p className="text-white/80 text-sm mb-12">Transaction Completed Successfully</p>

        <div className="w-full bg-white rounded-3xl p-6 text-gray-800 shadow-2xl relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rotate-45"></div>
          
          <h3 className="text-lg font-bold text-[#004A99] mb-4">SBAC APP</h3>
          
          <div className="space-y-4 text-left border-t border-dashed border-gray-200 pt-4">
             <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">Transaction ID</span>
                <span className="text-xs font-bold">{transaction?.id}</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">Time</span>
                <span className="text-xs font-bold">{transaction?.date}</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">Receiver</span>
                <span className="text-xs font-bold">{transaction?.recipient}</span>
             </div>
             <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                <span className="text-sm font-bold">Total Amount</span>
                <span className="text-xl font-black text-[#004A99]">৳ {transaction?.amount.toLocaleString()}</span>
             </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
           <button className="bg-white/10 p-3 rounded-full"><Share2 size={24} /></button>
           <button className="bg-white/10 p-3 rounded-full"><Download size={24} /></button>
        </div>
      </div>

      <button 
        onClick={onDone}
        className="w-full h-14 bg-white text-[#004A99] rounded-xl font-bold shadow-lg mt-8"
      >
        Back to Home
      </button>
    </div>
  );
};

export default SuccessScreen;
