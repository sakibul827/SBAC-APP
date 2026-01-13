
import React, { useState } from 'react';
import { User, Transaction } from '../types';
import { ChevronLeft, Contact2, Search, ArrowRight, X } from 'lucide-react';
import { COLORS } from '../constants';

interface SendMoneyProps {
  user: User | null;
  onBack: () => void;
  onComplete: (tx: Transaction) => void;
}

const SendMoneyScreen: React.FC<SendMoneyProps> = ({ user, onBack, onComplete }) => {
  const [step, setStep] = useState<'RECIPIENT' | 'AMOUNT' | 'CONFIRM'>('RECIPIENT');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleNext = () => {
    setError('');
    // Validating standardized +880 format
    if (step === 'RECIPIENT') {
      if (recipient.length === 14 && recipient.startsWith('+880')) {
        setStep('AMOUNT');
      } else {
        setError('Please enter a valid 11-digit mobile number');
      }
    }
    else if (step === 'AMOUNT') {
      const amt = Number(amount);
      if (amt <= 0) {
        setError('Please enter a valid amount');
        return;
      }
      if (user && amt > user.balance) {
        setError('Insufficient Balance');
        return;
      }
      setStep('CONFIRM');
    }
    else if (step === 'CONFIRM') {
      const users = JSON.parse(localStorage.getItem('sbac_users') || '{}');
      
      // Pin check logic
      const isValidPin = user?.isAdmin ? (pin === '66666') : (users[user?.mobile || ''] === pin);
      
      if (isValidPin) {
        onComplete({
          id: Math.random().toString(36).substr(2, 9).toUpperCase(),
          type: 'Send Money',
          amount: Number(amount),
          sender: user?.mobile || 'Unknown',
          recipient,
          date: new Date().toLocaleString(),
          status: 'Success'
        });
      } else {
        setError('wrong number or password please try again');
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="bg-[#004A99] text-white pt-10 pb-4 px-4 flex items-center gap-4">
         <button onClick={onBack}><ChevronLeft size={24} /></button>
         <h2 className="text-lg font-bold">Send Money</h2>
      </div>

      <div className="flex-1 p-5 overflow-y-auto">
        {step === 'RECIPIENT' && (
          <div className="animate-fadeIn">
            <p className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider">Recipient Number</p>
            <div className="flex items-center gap-3 border-b-2 border-gray-100 py-3 mb-6 focus-within:border-[#004A99] transition-colors">
               <Contact2 className="text-gray-400" size={20} />
               <input 
                 autoFocus
                 type="tel" 
                 value={recipient}
                 onChange={(e) => {
                   let val = e.target.value;
                   if (!val.startsWith('+880') && val.length > 0) val = '+880' + val.replace(/\D/g, '');
                   setRecipient(val.slice(0, 14));
                 }}
                 placeholder="Enter Mobile Number"
                 className="flex-1 text-xl font-bold outline-none"
               />
               {recipient && <button onClick={() => setRecipient('')}><X size={18} className="text-gray-400" /></button>}
            </div>
            
            <h4 className="text-sm font-bold text-gray-800 mb-4">Common Formats</h4>
            <div className="p-3 bg-blue-50 rounded-lg text-[11px] text-[#004A99] font-medium leading-relaxed">
               Please enter the 11-digit mobile number starting with 01. <br/> Example: 01712345678
            </div>

            {error && <p className="text-red-500 text-xs mt-4 font-bold">{error}</p>}
          </div>
        )}

        {step === 'AMOUNT' && (
          <div className="animate-fadeIn">
            <div className="flex items-center gap-4 mb-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
               <div className="w-10 h-10 rounded-full bg-[#004A99] text-white flex items-center justify-center font-bold">R</div>
               <div>
                  <p className="text-xs text-gray-500 font-medium">To Account</p>
                  <p className="text-sm font-bold text-gray-800">{recipient}</p>
               </div>
               <button onClick={() => setStep('RECIPIENT')} className="ml-auto text-xs font-bold text-[#004A99]">Change</button>
            </div>

            <p className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider">Enter Amount</p>
            <div className="text-center py-8">
               <div className="flex items-center justify-center gap-1 mb-2">
                 <span className="text-2xl font-bold text-gray-800">৳</span>
                 <input 
                    autoFocus
                    type="tel"
                    value={amount}
                    onChange={e => setAmount(e.target.value.replace(/\D/g, ''))}
                    className="w-40 text-5xl font-bold outline-none text-center bg-transparent border-none"
                    placeholder="0"
                 />
               </div>
               <p className="text-sm text-gray-400">Available Balance: ৳ {user?.balance.toLocaleString()}</p>
               {error && <p className="text-red-500 text-xs mt-4 font-bold">{error}</p>}
            </div>
          </div>
        )}

        {step === 'CONFIRM' && (
          <div className="animate-fadeIn flex flex-col items-center">
            <div className="w-full bg-gray-50 p-6 rounded-2xl border border-gray-200 mb-8">
               <h4 className="text-sm font-bold text-gray-800 border-b border-gray-200 pb-3 mb-4">Transaction Summary</h4>
               <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500">Recipient</span>
                    <span className="text-sm font-bold">{recipient}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500">Amount</span>
                    <span className="text-sm font-bold">৳ {Number(amount).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-dashed border-gray-300">
                    <span className="text-xs text-gray-500 font-bold">Total Payable</span>
                    <span className="text-sm font-bold text-[#004A99]">৳ {Number(amount).toLocaleString()}</span>
                  </div>
               </div>
            </div>

            <div className="w-full mb-4">
              <p className="text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider text-center">Enter PIN to Confirm</p>
              <input 
                type="password"
                maxLength={5}
                value={pin}
                onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="•••••"
                className="w-full text-center text-3xl font-bold tracking-widest border-b-2 border-gray-200 py-2 outline-none focus:border-[#004A99]"
                autoFocus
              />
              {error && <p className="text-red-500 text-xs mt-4 font-bold text-center">{error}</p>}
            </div>
          </div>
        )}
      </div>

      <div className="p-5 flex justify-end">
         <button 
           disabled={(step === 'RECIPIENT' && recipient.length < 14) || (step === 'AMOUNT' && !amount) || (step === 'CONFIRM' && pin.length < 5)}
           onClick={handleNext}
           className="w-full h-14 bg-[#004A99] text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50 transition-all"
         >
           {step === 'CONFIRM' ? 'Tap to Confirm' : 'Next'}
           <ArrowRight size={20} />
         </button>
      </div>
    </div>
  );
};

export default SendMoneyScreen;
