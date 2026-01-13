
export type Screen = 'SPLASH' | 'AUTH_CHOICE' | 'AUTH_REGISTER' | 'AUTH_LOGIN' | 'AUTH_ADMIN' | 'HOME' | 'SEND_MONEY' | 'CASH_OUT' | 'SUCCESS' | 'PROFILE' | 'NOTIFICATIONS' | 'SCAN' | 'ADMIN_DASHBOARD' | 'TERMS';

export interface User {
  name: string;
  mobile: string;
  balance: number;
  isAdmin?: boolean;
}

export interface Transaction {
  id: string;
  type: 'Send Money' | 'Cash Out' | 'Mobile Recharge' | 'Bill Pay';
  amount: number;
  sender: string;
  recipient: string;
  date: string;
  status: 'Success' | 'Failed';
}

export interface AppNotification {
  id: string;
  userMobile: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface AppState {
  screen: Screen;
  user: User | null;
  lastTransaction: Transaction | null;
  tempMobile: string;
}
