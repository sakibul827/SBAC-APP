
import React, { useEffect, useState } from 'react';
import { User, AppNotification } from '../types';
import { ChevronLeft, Bell, Calendar, Trash2 } from 'lucide-react';

interface NotificationsProps {
  user: User | null;
  onBack: () => void;
}

const NotificationsScreen: React.FC<NotificationsProps> = ({ user, onBack }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('sbac_notifications') || '[]');
    // Filter notifications for the current user
    const userNotifications = data.filter((n: AppNotification) => n.userMobile === user?.mobile);
    setNotifications(userNotifications);

    // Mark all as read when opening the screen
    const allNotifications = JSON.parse(localStorage.getItem('sbac_notifications') || '[]');
    const updated = allNotifications.map((n: AppNotification) => 
      n.userMobile === user?.mobile ? { ...n, read: true } : n
    );
    localStorage.setItem('sbac_notifications', JSON.stringify(updated));
  }, [user]);

  const clearNotifications = () => {
    const data = JSON.parse(localStorage.getItem('sbac_notifications') || '[]');
    const filtered = data.filter((n: AppNotification) => n.userMobile !== user?.mobile);
    localStorage.setItem('sbac_notifications', JSON.stringify(filtered));
    setNotifications([]);
  };

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="bg-[#004A99] text-white pt-10 pb-4 px-4 flex items-center justify-between shadow-md">
         <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-full transition-colors"><ChevronLeft size={24} /></button>
            <h2 className="text-lg font-bold">Notifications</h2>
         </div>
         {notifications.length > 0 && (
           <button onClick={clearNotifications} className="p-2 hover:bg-white/10 rounded-full">
             <Trash2 size={20} className="opacity-70" />
           </button>
         )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {notifications.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-30 mt-20">
            <Bell size={64} className="mb-4" />
            <p className="font-bold">No new notifications</p>
          </div>
        ) : (
          notifications.map((item) => (
            <div 
              key={item.id} 
              className={`p-4 rounded-2xl border ${item.read ? 'border-gray-100 bg-gray-50' : 'border-blue-100 bg-blue-50/30'} animate-fadeIn`}
            >
              <div className="flex justify-between items-start mb-2">
                 <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${item.read ? 'bg-gray-300' : 'bg-[#004A99]'}`}></div>
                    <span className="text-xs font-black text-[#004A99] uppercase tracking-wider">{item.title}</span>
                 </div>
                 <div className="flex items-center gap-1 text-[10px] text-gray-400 font-medium">
                    <Calendar size={10} />
                    {item.date}
                 </div>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                {item.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsScreen;
