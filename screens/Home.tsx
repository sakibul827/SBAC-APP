
import React, { useState } from 'react';
import { User, Screen } from '../types';
import { COLORS, SERVICES } from '../constants';
import { Bell, Search, Eye, EyeOff, LayoutDashboard, ShieldCheck } from 'lucide-react';

interface HomeProps {
  user: User | null;
  onNavigate: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeProps> = ({ user, onNavigate }) => {
  const [showBalance, setShowBalance] = useState(false);

  return (
    <div className="flex flex-col bg-gray-50 min-h-full">
      <div className="bg-[#004A99] text-white pt-8 pb-6 px-5 rounded-b-[2rem] shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
               <span className="font-bold text-white text-lg">{user?.name[0]}</span>
            </div>
            <div>
              <p className="text-[10px] opacity-80 uppercase font-semibold">Welcome back</p>
              <h3 className="text-sm font-bold leading-none truncate max-w-[120px]">{user?.name}</h3>
            </div>
          </div>
          <div className="flex gap-2">
             {user?.isAdmin && (
               <button 
                 onClick={() => onNavigate('ADMIN_DASHBOARD')}
                 className="flex items-center gap-2 px-3 py-1.5 bg-yellow-500 text-black rounded-full shadow-lg active:scale-95 transition-all"
               >
                 <ShieldCheck size={16} />
                 <span className="text-[10px] font-black uppercase">Admin Dashboard</span>
               </button>
             )}
             <div className="flex gap-2">
                <div className="p-2 bg-white/10 rounded-full"><Bell size={18} /></div>
                <div className="p-2 bg-white/10 rounded-full"><Search size={18} /></div>
             </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button 
            onClick={() => setShowBalance(!showBalance)}
            className="bg-white rounded-full px-6 py-2.5 flex items-center gap-3 shadow-md active:scale-95 transition-transform"
          >
            <div className="bg-[#004A99] p-1 rounded-full text-white">
               {showBalance ? <EyeOff size={14} /> : <Eye size={14} />}
            </div>
            <span className={`text-[#004A99] font-bold text-sm min-w-[120px] transition-all duration-300 ${showBalance ? 'opacity-100' : 'opacity-80'}`}>
              {showBalance ? `৳ ${user?.balance.toLocaleString()}` : 'Tap for Balance'}
            </span>
          </button>
        </div>
      </div>

      <div className="px-4 -mt-4 mb-6">
        <div className="bg-white rounded-2xl shadow-sm p-5 grid grid-cols-3 gap-y-8 gap-x-2">
          {SERVICES.map((service) => (
            <button
              key={service.id}
              onClick={() => onNavigate(service.path as Screen)}
              className="flex flex-col items-center gap-2 group active:scale-95 transition-all"
            >
              <div className="w-14 h-14 bg-[#E6F0FF] rounded-2xl flex items-center justify-center group-hover:bg-[#d0e4ff] transition-colors">
                {service.icon}
              </div>
              <span className="text-[11px] font-bold text-gray-600 text-center whitespace-nowrap">{service.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mb-6">
        <div className="flex justify-between items-center mb-3">
           <h4 className="text-sm font-bold text-gray-800">My Offers</h4>
           <button className="text-[11px] font-bold text-[#004A99]">View All</button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
           {[1, 2].map((i) => (
             <div key={i} className="min-w-[280px] h-32 rounded-xl bg-gradient-to-r from-[#004A99] to-[#0070e0] p-4 flex justify-between relative overflow-hidden flex-shrink-0">
                <div className="z-10 flex flex-col justify-center">
                   <p className="text-[10px] text-white/80 font-bold uppercase mb-1">Mobile Recharge</p>
                   <h5 className="text-lg font-bold text-white leading-tight mb-2">Get 50% Cashback <br/> on First Recharge</h5>
                   <button className="bg-white text-[#004A99] text-[10px] font-bold px-3 py-1 rounded-full w-fit">Recharge Now</button>
                </div>
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
             </div>
           ))}
        </div>
      </div>

      <div className="px-4 pb-10">
        <h4 className="text-sm font-bold text-gray-800 mb-3">Suggestions</h4>
        <div className="grid grid-cols-4 gap-4">
           {['Bazar', 'Tickets', 'Games', 'Health'].map((tag) => (
             <div key={tag} className="flex flex-col items-center gap-1.5">
                <div className="w-12 h-12 bg-white rounded-full border border-gray-100 flex items-center justify-center shadow-sm">
                   <img src={`https://picsum.photos/seed/${tag}/64`} className="w-8 h-8 rounded-full opacity-80" alt={tag} />
                </div>
                <span className="text-[10px] font-medium text-gray-500">{tag}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
