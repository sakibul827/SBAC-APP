
import React, { useEffect, useState, useMemo } from 'react';
import { Transaction } from '../types';
import { ChevronLeft, ArrowDownUp, Filter, Users, ScrollText, TrendingDown, Crown, Trophy } from 'lucide-react';

interface AdminDashboardProps {
  onBack: () => void;
}

type Tab = 'LOGS' | 'LEADERBOARD';

interface SpendingSummary {
  mobile: string;
  totalSpent: number;
  count: number;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [history, setHistory] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>('LOGS');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('sbac_global_transactions') || '[]');
    setHistory(data);
  }, []);

  // Aggregating data for the Leaderboard - EXCLUDING ADMINS
  const leaderboard = useMemo(() => {
    const summary: Record<string, SpendingSummary> = {};
    
    history.forEach(tx => {
      // Logic: Filter out admin spending from the leaderboard
      // Admin username is '1admin0'
      if (tx.sender === '1admin0') return;

      if (!summary[tx.sender]) {
        summary[tx.sender] = { mobile: tx.sender, totalSpent: 0, count: 0 };
      }
      summary[tx.sender].totalSpent += tx.amount;
      summary[tx.sender].count += 1;
    });

    // Convert to array and sort by total spent descending
    return Object.values(summary).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [history]);

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-[#004A99] text-white pt-10 pb-4 px-4 flex items-center justify-between shadow-md z-10">
         <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-full transition-colors"><ChevronLeft size={24} /></button>
            <h2 className="text-lg font-bold">Admin Control Center</h2>
         </div>
         <div className="flex gap-3">
            <Filter size={20} className="opacity-70" />
            <ArrowDownUp size={20} className="opacity-70" />
         </div>
      </div>

      {/* Tabs - Now clearly labeled "Leaderboard" */}
      <div className="flex border-b border-gray-100 bg-white sticky top-0 z-10">
        <button 
          onClick={() => setActiveTab('LOGS')}
          className={`flex-1 py-4 flex flex-col items-center justify-center gap-1 transition-all ${activeTab === 'LOGS' ? 'border-b-2 border-[#004A99] text-[#004A99]' : 'text-gray-400'}`}
        >
          <ScrollText size={18} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Transaction Logs</span>
        </button>
        <button 
          onClick={() => setActiveTab('LEADERBOARD')}
          className={`flex-1 py-4 flex flex-col items-center justify-center gap-1 transition-all ${activeTab === 'LEADERBOARD' ? 'border-b-2 border-[#004A99] text-[#004A99]' : 'text-gray-400'}`}
        >
          <Trophy size={18} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Leaderboard</span>
        </button>
      </div>

      {/* Content Section Info */}
      <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
         <div>
            <h3 className="text-xs font-bold text-gray-600 uppercase tracking-widest flex items-center gap-2">
              {activeTab === 'LOGS' ? 'Live Activity' : 'Top Customer Board'}
              {activeTab === 'LEADERBOARD' && <Crown size={14} className="text-yellow-500" />}
            </h3>
            <p className="text-[10px] text-gray-400 mt-1">
              {activeTab === 'LOGS' 
                ? `Recording all system movements` 
                : `Ranking normal users by total spending`}
            </p>
         </div>
      </div>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-10">
        {activeTab === 'LOGS' ? (
          history.length === 0 ? (
            <EmptyState message="No Transaction Logs" />
          ) : (
            <div className="divide-y divide-gray-100">
              {history.map((tx, idx) => (
                <div key={idx} className="p-4 hover:bg-blue-50/30 transition-colors animate-fadeIn">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${tx.sender === '1admin0' ? 'bg-purple-100 text-purple-700' : 'bg-[#E6F0FF] text-[#004A99]'}`}>
                      {tx.type} {tx.sender === '1admin0' && '(ADMIN)'}
                    </span>
                    <span className="text-[10px] text-gray-400">{tx.date}</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <div className="space-y-1">
                        <div className="flex items-center gap-2">
                           <span className="text-[9px] text-gray-400 w-10 font-bold uppercase">From:</span>
                           <span className="text-xs font-bold text-gray-700">{tx.sender}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <span className="text-[9px] text-gray-400 w-10 font-bold uppercase">To:</span>
                           <span className="text-xs font-bold text-gray-700">{tx.recipient}</span>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="text-sm font-black text-[#004A99]">৳ {tx.amount.toLocaleString()}</p>
                        <p className="text-[8px] font-bold text-green-500 uppercase">Success</p>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          leaderboard.length === 0 ? (
            <EmptyState message="No spending data available yet" />
          ) : (
            <div className="divide-y divide-gray-100">
              {leaderboard.map((item, idx) => (
                <div key={item.mobile} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors animate-fadeIn">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${
                      idx === 0 ? 'bg-yellow-400 text-white ring-4 ring-yellow-100' : 
                      idx === 1 ? 'bg-slate-300 text-white ring-4 ring-slate-100' : 
                      idx === 2 ? 'bg-orange-400 text-white ring-4 ring-orange-100' : 
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {idx + 1}
                    </div>
                    <div>
                       <p className="text-sm font-black text-gray-800 tracking-tight">{item.mobile}</p>
                       <p className="text-[10px] text-gray-400 font-medium">{item.count} Transactions</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-black text-[#004A99]">৳ {item.totalSpent.toLocaleString()}</p>
                    <div className="flex items-center justify-end gap-1">
                      <TrendingDown size={10} className="text-red-400" />
                      <span className="text-[9px] font-bold text-gray-400 uppercase">Total Spent</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
};

const EmptyState = ({ message }: { message: string }) => (
  <div className="h-full flex flex-col items-center justify-center p-12 text-center">
     <div className="w-20 h-20 rounded-full bg-gray-50 mb-4 border border-gray-100 flex items-center justify-center">
        <Trophy className="text-gray-200" size={40} />
     </div>
     <p className="text-sm font-bold text-gray-400">{message}</p>
     <p className="text-xs text-gray-300 mt-2">Data will appear here once normal users start making transactions.</p>
  </div>
);

export default AdminDashboard;
