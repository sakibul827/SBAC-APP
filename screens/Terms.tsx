
import React from 'react';
import { ChevronLeft, ShieldCheck, FileText, CheckCircle } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

const TermsScreen: React.FC<TermsProps> = ({ onBack }) => {
  return (
    <div className="h-full bg-white flex flex-col">
      <div className="bg-[#004A99] text-white pt-10 pb-4 px-4 flex items-center gap-4 shadow-md">
         <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-full transition-colors"><ChevronLeft size={24} /></button>
         <h2 className="text-lg font-bold">Terms of Service</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <div className="flex flex-col items-center text-center">
           <div className="w-16 h-16 bg-blue-50 text-[#004A99] rounded-2xl flex items-center justify-center mb-4">
              <ShieldCheck size={32} />
           </div>
           <h3 className="text-xl font-bold text-gray-800">Your Security is Our Priority</h3>
           <p className="text-sm text-gray-500 mt-2 leading-relaxed">Please read these terms carefully before using the SBAC APP services.</p>
        </div>

        <section className="space-y-4">
           <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1"><CheckCircle className="text-green-500" size={18} /></div>
              <div>
                 <h4 className="text-sm font-bold text-gray-800">User Identification</h4>
                 <p className="text-xs text-gray-500 mt-1 leading-relaxed">Users must provide valid identification and mobile numbers for registration. Standardization with +880 format is mandatory.</p>
              </div>
           </div>
           
           <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1"><CheckCircle className="text-green-500" size={18} /></div>
              <div>
                 <h4 className="text-sm font-bold text-gray-800">Transaction Security</h4>
                 <p className="text-xs text-gray-500 mt-1 leading-relaxed">SBAC will never ask for your PIN over call or SMS. Your PIN is your secret; do not share it with anyone.</p>
              </div>
           </div>

           <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1"><CheckCircle className="text-green-500" size={18} /></div>
              <div>
                 <h4 className="text-sm font-bold text-gray-800">Fund Transfers</h4>
                 <p className="text-xs text-gray-500 mt-1 leading-relaxed">Transactions once completed cannot be reversed. Please verify the recipient's number before confirming any payment.</p>
              </div>
           </div>
        </section>

        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
           <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
             By using this application, you agree to comply with the anti-money laundering policies set by the Bangladesh Bank and SBAC Bank Ltd. Any suspicious activity will be reported to the respective authorities.
           </p>
        </div>

        <div className="pt-4 pb-10 text-center">
           <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Last Updated: January 2026</p>
        </div>
      </div>

      <div className="p-6">
         <button 
           onClick={onBack}
           className="w-full h-14 bg-[#004A99] text-white rounded-xl font-bold shadow-lg active:scale-95 transition-all"
         >
           I Accept & Agree
         </button>
      </div>
    </div>
  );
};

export default TermsScreen;
