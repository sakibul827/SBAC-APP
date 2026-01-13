
import React, { useState } from 'react';
import { COLORS } from '../constants';
import { ArrowRight, ChevronLeft, ShieldCheck, UserPlus, LogIn, FileText, Download, CheckCircle2, Info } from 'lucide-react';
import { Screen } from '../types';

interface AuthProps {
  currentStep: 'AUTH_CHOICE' | 'AUTH_REGISTER' | 'AUTH_LOGIN' | 'AUTH_ADMIN';
  onNavigate: (screen: Screen) => void;
  onLoginSuccess: (mobile: string, isAdmin: boolean) => void;
}

const AuthScreens: React.FC<AuthProps> = ({ currentStep, onNavigate, onLoginSuccess }) => {
  const [mobile, setMobile] = useState('');
  const [pin, setPin] = useState('');
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [downloading, setDownloading] = useState(false);

  // Official SBAC Bank Play Store URL
  const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.sbac";

  const triggerAndroidDownload = () => {
    setDownloading(true);
    
    // Redirect to official Play Store link
    window.open(PLAY_STORE_URL, '_blank');

    setTimeout(() => {
      setDownloading(false);
      setSuccess('আপনাকে গুগল প্লে-স্টোরে নিয়ে যাওয়া হচ্ছে। সেখান থেকে অফিসিয়াল SBAC App টি ইনস্টল করুন।');
      // Success clear
      setTimeout(() => setSuccess(''), 6000);
    }, 1000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile.startsWith('+880') || mobile.length !== 14) {
      setError('Mobile must be +880 followed by 10 digits');
      return;
    }
    if (pin.length !== 5) {
      setError('PIN must be 5 digits');
      return;
    }

    const users = JSON.parse(localStorage.getItem('sbac_users') || '{}');
    if (users[mobile]) {
      setError('Account already exists');
      return;
    }

    users[mobile] = pin;
    localStorage.setItem('sbac_users', JSON.stringify(users));
    
    const balances = JSON.parse(localStorage.getItem('sbac_balances') || '{}');
    if (!balances[mobile]) {
      // 100 Taka Free Bonus for new registration
      balances[mobile] = 100.0;
      localStorage.setItem('sbac_balances', JSON.stringify(balances));
    }

    setSuccess('Account created successfully! You received ৳100 Bonus.');
    setTimeout(() => {
      onNavigate('AUTH_LOGIN');
      setSuccess('');
      setError('');
    }, 2000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('sbac_users') || '{}');
    if (users[mobile] === pin) {
      setSuccess('successfully login your account');
      setTimeout(() => onLoginSuccess(mobile, false), 1200);
    } else {
      setError('wrong number or password please try again');
    }
  };

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUser === '1admin0' && adminPass === '66666') {
      setSuccess('successfully login your account');
      setTimeout(() => onLoginSuccess(adminUser, true), 1200);
    } else {
      setError('wrong number or password please try again');
    }
  };

  if (currentStep === 'AUTH_CHOICE') {
    return (
      <div className="h-full flex flex-col bg-white p-8">
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-20 h-20 rounded-2xl bg-[#004A99] flex items-center justify-center mb-8 shadow-xl">
            <span className="text-white text-3xl font-bold italic">SBAC</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Join SBAC APP</h2>
          <p className="text-gray-500 text-center mb-12">Secure financial services at your fingertips</p>
          
          <div className="w-full space-y-4">
            <button 
              onClick={() => onNavigate('AUTH_LOGIN')}
              className="w-full py-4 bg-[#004A99] text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all"
            >
              <LogIn size={20} /> Login Account
            </button>
            <button 
              onClick={() => onNavigate('AUTH_REGISTER')}
              className="w-full py-4 border-2 border-[#004A99] text-[#004A99] rounded-2xl font-bold flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              <UserPlus size={20} /> Create Account
            </button>
            
            <div className="flex justify-center pt-4">
              <button 
                onClick={() => onNavigate('AUTH_ADMIN')}
                className="text-gray-300 text-[10px] font-bold tracking-[0.15em] flex items-center justify-center gap-2 hover:text-gray-400 transition-colors uppercase"
              >
                <ShieldCheck size={12} /> Admin Login
              </button>
            </div>
          </div>
        </div>
        
        <div className="text-center pb-4 flex flex-col items-center gap-1.5">
           {success && (
             <div className="bg-green-50 text-green-600 p-3 rounded-lg text-[10px] font-bold mb-3 flex items-start gap-2 border border-green-100 max-w-[300px] text-left animate-fadeIn">
               <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" /> 
               <span>{success}</span>
             </div>
           )}
           
           <button 
             onClick={() => onNavigate('TERMS')}
             className="text-[11px] text-[#004A99] font-bold flex items-center gap-1 hover:underline mb-1"
           >
             <FileText size={12} /> Terms of Service
           </button>
           <p className="text-[10px] text-gray-300 font-medium">© 2026 SBAC Bank Ltd.</p>
           
           <button 
             disabled={downloading}
             className={`mt-2 flex items-center gap-2 px-6 py-2.5 rounded-2xl transition-all active:scale-95 border-2 shadow-sm ${
               downloading 
               ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' 
               : 'bg-white text-[#004A99] border-[#004A99] hover:bg-blue-50'
             }`}
             onClick={triggerAndroidDownload}
           >
             <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-white ${downloading ? 'bg-gray-400' : 'bg-[#004A99]'}`}>
                <Download size={14} strokeWidth={3} className={downloading ? 'animate-bounce' : ''} />
             </div>
             <div className="flex flex-col items-start">
               <span className="text-[10px] font-black uppercase tracking-widest leading-none">
                 {downloading ? 'Opening...' : 'Official SBAC App'}
               </span>
               <span className="text-[7px] font-bold text-gray-400 uppercase mt-0.5 tracking-tighter">Available on Play Store</span>
             </div>
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white p-6">
      <button onClick={() => onNavigate('AUTH_CHOICE')} className="mb-8 text-gray-400 self-start">
        <ChevronLeft size={24} />
      </button>

      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {currentStep === 'AUTH_REGISTER' ? 'Register' : currentStep === 'AUTH_LOGIN' ? 'Login' : 'Admin Portal'}
        </h2>
        <p className="text-gray-500 text-sm">
          {currentStep === 'AUTH_REGISTER' ? 'Create your new SBAC account' : 'Enter credentials to access your account'}
        </p>
      </div>

      <form 
        onSubmit={currentStep === 'AUTH_REGISTER' ? handleRegister : currentStep === 'AUTH_LOGIN' ? handleLogin : handleAdminAuth} 
        className="flex-1 space-y-6"
      >
        {currentStep !== 'AUTH_ADMIN' ? (
          <>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Mobile Number</label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => {
                  let val = e.target.value;
                  if (!val.startsWith('+880') && val.length > 0) val = '+880' + val.replace(/\D/g, '');
                  setMobile(val.slice(0, 14));
                }}
                placeholder="+880**********"
                className="w-full text-xl font-semibold border-b-2 border-gray-100 focus:border-[#004A99] outline-none py-2 transition-all"
                autoFocus
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">5-Digit PIN</label>
              <input
                type="password"
                maxLength={5}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="•••••"
                className="w-full text-xl font-semibold border-b-2 border-gray-100 focus:border-[#004A99] outline-none py-2 transition-all"
              />
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Admin ID</label>
              <input
                type="text"
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
                placeholder="Admin Username"
                className="w-full text-xl font-semibold border-b-2 border-gray-100 focus:border-[#004A99] outline-none py-2 transition-all"
                autoFocus
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Admin Password</label>
              <input
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                placeholder="••••••"
                className="w-full text-xl font-semibold border-b-2 border-gray-100 focus:border-[#004A99] outline-none py-2 transition-all"
              />
            </div>
          </>
        )}

        {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}
        {success && <p className="text-green-500 text-xs font-bold text-center">{success}</p>}

        <button 
          type="submit"
          className="w-full h-14 bg-[#004A99] text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-all"
        >
          {currentStep === 'AUTH_REGISTER' ? 'Register Now' : 'Sign In'}
          <ArrowRight size={20} />
        </button>
      </form>
    </div>
  );
};

export default AuthScreens;
