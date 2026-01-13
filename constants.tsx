
import React from 'react';
import { Send, Wallet, Smartphone, Receipt, CreditCard, PlusCircle, Home, Bell, Maximize, User } from 'lucide-react';

export const COLORS = {
  primary: '#004A99', // SBAC Blue
  secondary: '#FFFFFF',
  accent: '#E6F0FF',
  textMain: '#1F2937',
  textSecondary: '#6B7280',
  success: '#10B981',
  error: '#EF4444'
};

export const SERVICES = [
  { id: 'send_money', label: 'Send Money', icon: <Send size={24} className="text-[#004A99]" />, path: 'SEND_MONEY' },
  { id: 'cash_out', label: 'Cash Out', icon: <Wallet size={24} className="text-[#004A99]" />, path: 'CASH_OUT' },
  { id: 'recharge', label: 'Recharge', icon: <Smartphone size={24} className="text-[#004A99]" />, path: 'HOME' },
  { id: 'bill_pay', label: 'Bill Pay', icon: <Receipt size={24} className="text-[#004A99]" />, path: 'HOME' },
  { id: 'payment', label: 'Payment', icon: <CreditCard size={24} className="text-[#004A99]" />, path: 'HOME' },
  { id: 'add_money', label: 'Add Money', icon: <PlusCircle size={24} className="text-[#004A99]" />, path: 'HOME' },
];

export const NAV_ITEMS = [
  { id: 'HOME', label: 'Home', icon: <Home size={22} /> },
  { id: 'NOTIFICATIONS', label: 'Inbox', icon: <Bell size={22} /> },
  { id: 'SCAN', label: 'Scan', icon: <Maximize size={22} />, isFab: true },
  { id: 'PROFILE', label: 'Profile', icon: <User size={22} /> },
];
