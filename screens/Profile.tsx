
import React, { useState } from 'react';
import { User } from '../types';
import { ChevronLeft, LogOut, ChevronRight, Shield, HelpCircle, FileText, Bell, Download, CheckCircle2 } from 'lucide-react';
import { COLORS } from '../constants';

interface ProfileProps {
  user: User | null;
  onBack: () => void;
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileProps> = ({ user, onBack, onLogout }) => {
  const [downloading, setDownloading] = useState(false);
  const [message, setMessage] = useState('');

  const menuItems = [
    { icon: <Shield size={18} className="text-blue-500" />, label: 'Change PIN' },
    { icon: <Bell size={18} className="text-orange-500" />, label: 'Notifications' },
    { icon: <HelpCircle size={18} className="text-green-500" />, label: 'Help & Support' },
    { icon: <FileText size={18} className="text-purple-500" />, label: 'Terms & Conditions' },
  ];

  // Official SBAC Bank Play Store URL
  const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.sbac";

  const triggerAndroidDownload = () => {
    setDownloading(true);
    setMessage('প্লে-স্টোর ওপেন হচ্ছে...');

    // Open the official Play Store link
    window.open(PLAY_STORE_URL, '_blank');

    setTimeout(() => {
      setDownloading(false);
      setMessage('অফিসিয়াল অ্যাপটি ইনস্টল করার জন্য প্লে-স্টোরে যান।');
      setTimeout(() => setMessage(''), 5000);
    }, 1500);
  };

  return (
    <div className="h-full bg-gray-50">
      <div className="bg-[#004A99] text-white pt-10 pb-16 px-5 relative rounded-b-[3rem]">
        <button onClick={onBack} className="absolute left-4 top-10"><ChevronLeft size={24} /></button>
        <h2 className="text-center font-bold">My Profile</h2>
        
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
           <div className="w-24 h-24 rounded-full border-4 border-white bg-white shadow-xl overflow-hidden relative">
              <img src="https://picsum.photos/seed/profile/200" alt="profile" className="w-full h-full object-cover" />
           </div>
        </div>
      </div>

      <div className="mt-16 px-6 text-center mb-8">
         <h3 className="text-xl font-bold text-gray-800">{user?.name}</h3>
         <p className="text-sm text-gray-500 font-medium">{user?.mobile}</p>
         <div className="inline-block bg-green-100 text-green-600 text-[10px] font-bold px-3 py-1 rounded-full mt-2 uppercase">Verified</div>
      </div>

      <div className="px-6 space-y-3">
        {message && (
          <div className="bg-blue-50 text-[#004A99] p-3 rounded-xl text-xs font-bold flex items-start gap-2 animate-fadeIn border border-blue-100">
            <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" /> 
            <span>{message}</span>
          </div>
        )}
        
        {menuItems.map((item) => (
          <button key={item.label} className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100 active:scale-95 transition-all">
             <div className="flex items-center gap-4">
                <div className="p-2 rounded-xl bg-gray-50">{item.icon}</div>
                <span className="text-sm font-bold text-gray-700">{item.label}</span>
             </div>
             <ChevronRight size={18} className="text-gray-300" />
          </button>
        ))}

        <button 
          onClick={onLogout}
          className="w-full bg-red-50 p-4 rounded-2xl flex items-center justify-between shadow-sm border border-red-100 mt-6 active:scale-95 transition-all"
        >
           <div className="flex items-center gap-4">
              <div className="p-2 rounded-xl bg-red-100"><LogOut size={18} className="text-red-500" /></div>
              <span className="text-sm font-bold text-red-500">Log Out</span>
           </div>
        </button>
      </div>

      <div className="mt-10 mb-20 text-center flex flex-col items-center">
         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">SBAC Official App</p>
         <p className="text-[9px] text-gray-300 mt-1">© 2026 SBAC Bank Limited</p>
         <button 
           disabled={downloading}
           className="mt-4 flex items-center gap-2 text-[#004A99] hover:opacity-80 transition-opacity active:scale-95 group"
           onClick={triggerAndroidDownload}
         >
           <div className={`p-1.5 rounded-lg transition-colors ${downloading ? 'bg-gray-200' : 'bg-[#E6F0FF] group-hover:bg-[#d0e4ff]'}`}>
              <Download size={12} className={downloading ? 'text-gray-400 animate-bounce' : 'text-[#004A99]'} />
           </div>
           <span className="text-[10px] font-black uppercase tracking-widest border-b border-[#004A99]">
             {downloading ? 'Redirecting...' : 'Official Play Store Link'}
           </span>
         </button>
      </div>
    </div>
  );
};

export default ProfileScreen;
