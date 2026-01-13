
import React, { useState, useEffect, useCallback } from 'react';
import { Screen, User, Transaction, AppState, AppNotification } from './types';
import SplashScreen from './screens/Splash';
import AuthScreens from './screens/Auth';
import HomeScreen from './screens/Home';
import SendMoneyScreen from './screens/SendMoney';
import SuccessScreen from './screens/Success';
import ProfileScreen from './screens/Profile';
import AdminDashboard from './screens/AdminDashboard';
import NotificationsScreen from './screens/Notifications';
import TermsScreen from './screens/Terms';
import MobileFrame from './components/MobileFrame';
import BottomNav from './components/BottomNav';

const USERS_KEY = 'sbac_users';
const TRANSACTIONS_KEY = 'sbac_global_transactions';
const BALANCES_KEY = 'sbac_balances';
const NOTIFICATIONS_KEY = 'sbac_notifications';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    screen: 'SPLASH',
    user: null,
    lastTransaction: null,
    tempMobile: '',
  });

  const navigate = useCallback((screen: Screen) => {
    setState(prev => ({ ...prev, screen }));
  }, []);

  useEffect(() => {
    if (state.screen === 'SPLASH') {
      const timer = setTimeout(() => navigate('AUTH_CHOICE'), 2500);
      return () => clearTimeout(timer);
    }
  }, [state.screen, navigate]);

  const handleLogin = (mobile: string, isAdmin: boolean = false) => {
    const balances = JSON.parse(localStorage.getItem(BALANCES_KEY) || '{}');
    
    if (isAdmin) {
      // Ensure admin always has 500,000 Taka balance
      balances[mobile] = 500000.0;
      localStorage.setItem(BALANCES_KEY, JSON.stringify(balances));
    } else if (!balances[mobile]) {
      // New normal users get 100 Taka free bonus
      balances[mobile] = 100.0;
      localStorage.setItem(BALANCES_KEY, JSON.stringify(balances));
    }
    
    setState(prev => ({
      ...prev,
      user: {
        name: isAdmin ? 'System Administrator' : (mobile === '1admin0' ? 'Admin' : 'SBAC User'),
        mobile: mobile,
        balance: balances[mobile],
        isAdmin: isAdmin
      },
      screen: 'HOME'
    }));
  };

  const handleTransaction = (transaction: Transaction) => {
    if (!state.user) return;

    const balances = JSON.parse(localStorage.getItem(BALANCES_KEY) || '{}');
    balances[state.user.mobile] = (balances[state.user.mobile] || 0) - transaction.amount;
    balances[transaction.recipient] = (balances[transaction.recipient] || 0) + transaction.amount;
    localStorage.setItem(BALANCES_KEY, JSON.stringify(balances));

    const history = JSON.parse(localStorage.getItem(TRANSACTIONS_KEY) || '[]');
    history.unshift({ ...transaction, sender: state.user.mobile });
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(history));

    // Create Notification for the recipient
    const notifications = JSON.parse(localStorage.getItem(NOTIFICATIONS_KEY) || '[]');
    const newNotification: AppNotification = {
      id: Math.random().toString(36).substr(2, 9),
      userMobile: transaction.recipient,
      title: 'Money Received',
      message: `You have received ৳${transaction.amount.toLocaleString()} from ${state.user.mobile} on ${transaction.date}.`,
      date: transaction.date,
      read: false
    };
    notifications.unshift(newNotification);
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));

    setState(prev => ({
      ...prev,
      lastTransaction: transaction,
      user: prev.user ? { ...prev.user, balance: balances[state.user.mobile] } : null,
      screen: 'SUCCESS'
    }));
  };

  const renderScreen = () => {
    switch (state.screen) {
      case 'SPLASH':
        return <SplashScreen />;
      case 'AUTH_CHOICE':
      case 'AUTH_REGISTER':
      case 'AUTH_LOGIN':
      case 'AUTH_ADMIN':
        return (
          <AuthScreens 
            currentStep={state.screen} 
            onNavigate={navigate}
            onLoginSuccess={(mobile, admin) => handleLogin(mobile, admin)}
          />
        );
      case 'HOME':
        return <HomeScreen user={state.user} onNavigate={navigate} />;
      case 'SEND_MONEY':
        return <SendMoneyScreen user={state.user} onBack={() => navigate('HOME')} onComplete={handleTransaction} />;
      case 'SUCCESS':
        return <SuccessScreen transaction={state.lastTransaction} onDone={() => navigate('HOME')} />;
      case 'PROFILE':
        return <ProfileScreen user={state.user} onBack={() => navigate('HOME')} onLogout={() => navigate('AUTH_CHOICE')} />;
      case 'ADMIN_DASHBOARD':
        return <AdminDashboard onBack={() => navigate('HOME')} />;
      case 'NOTIFICATIONS':
        return <NotificationsScreen user={state.user} onBack={() => navigate('HOME')} />;
      case 'TERMS':
        return <TermsScreen onBack={() => navigate('AUTH_CHOICE')} />;
      default:
        return <div className="flex items-center justify-center h-full">Under Development</div>;
    }
  };

  const showNav = ['HOME', 'NOTIFICATIONS', 'SCAN', 'PROFILE'].includes(state.screen);

  return (
    <MobileFrame>
      <div className="h-full w-full bg-gray-50 flex flex-col relative overflow-hidden">
        <div className={`flex-1 overflow-y-auto no-scrollbar ${showNav ? 'pb-16' : ''}`}>
          {renderScreen()}
        </div>
        {showNav && <BottomNav activeScreen={state.screen} onNavigate={navigate} />}
      </div>
    </MobileFrame>
  );
};

export default App;
