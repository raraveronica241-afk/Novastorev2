import React, { useState } from 'react';
import { Gamepad2, Search, User, LogOut, Sun, Moon, Languages, Settings, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth, useTheme, useSearch } from '../App';
import { useTranslation } from 'react-i18next';
import { ProfileModal } from './ProfileModal';
import { NotificationCenter } from './NotificationCenter';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { cn } from '../lib/utils';

export const Navbar: React.FC = () => {
  const { user, openAuth, logout, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery } = useSearch();
  const { t, i18n } = useTranslation();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  React.useEffect(() => {
    if (!user) {
      setUnreadCount(0);
      return;
    }

    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', user.uid),
      where('read', '==', false)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setUnreadCount(snapshot.size);
    });

    return () => unsubscribe();
  }, [user]);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'id' ? 'en' : 'id';
    i18n.changeLanguage(newLang);
    localStorage.setItem('lang', newLang);
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/5 py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative">
            <div className="absolute inset-0 bg-brand-primary/20 blur-lg rounded-full group-hover:bg-brand-primary/40 transition-colors" />
            <div className="relative bg-linear-to-br from-brand-primary to-brand-secondary p-2.5 rounded-2xl shadow-xl shadow-brand-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <Gamepad2 className="text-white w-7 h-7" />
            </div>
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-2xl font-display font-black tracking-tighter text-slate-900 dark:text-white hidden sm:block">
              NOVA<span className="text-brand-primary">STORE</span>
            </span>
            <span className="text-[10px] font-bold text-brand-primary tracking-[0.2em] hidden sm:block">OFFICIAL</span>
          </div>
        </Link>

        <div className="flex-grow max-w-md mx-4 hidden lg:block">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Cari game favorit kamu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="lg:hidden p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <Search className="w-5 h-5" />
          </button>

          <div className="hidden md:flex items-center gap-6 mr-2">
            <Link to="/" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">{t('nav.home')}</Link>
            <Link to="/cek-pesanan" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">{t('nav.check_order')}</Link>
            {user && (
              <Link to="/order-history" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">{t('nav.order_history')}</Link>
            )}
          </div>

          <button 
            onClick={toggleLanguage}
            className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-white/5 flex items-center gap-1"
            title="Ganti Bahasa"
          >
            <Languages className="w-5 h-5" />
            <span className="text-[10px] font-bold uppercase">{i18n.language}</span>
          </button>

          <button 
            onClick={toggleTheme}
            className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-white/5"
            title={theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          {user && (
            <button 
              onClick={() => setIsNotificationOpen(true)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-white/5 relative"
              title={t('notifications.title')}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-brand-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
          )}
          
          {!loading && (
            user ? (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsProfileModalOpen(true)}
                  className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 hover:border-brand-primary/50 transition-all group"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ''} className="w-6 h-6 rounded-full" />
                  ) : (
                    <User className="w-4 h-4 text-brand-primary" />
                  )}
                  <span className="text-sm font-medium text-slate-900 dark:text-white hidden sm:inline">{user.displayName?.split(' ')[0]}</span>
                  <Settings className="w-3 h-3 text-slate-400 group-hover:rotate-90 transition-transform" />
                </button>
                <button 
                  onClick={logout}
                  className="p-2 text-slate-500 dark:text-slate-400 hover:text-red-500 transition-colors"
                  title="Keluar"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={openAuth}
                className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 transition-all"
              >
                <User className="w-4 h-4 text-brand-primary" />
                <span className="text-sm font-medium text-slate-900 dark:text-white">{t('nav.login')}</span>
              </button>
            )
          )}
        </div>
      </div>
      
      {/* Mobile Search Bar */}
      <div className={cn(
        "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
        isSearchOpen ? "max-h-20 mt-4 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Cari game favorit kamu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-3 pl-11 pr-4 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
          />
        </div>
      </div>

      <ProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
        user={user} 
      />

      <NotificationCenter 
        isOpen={isNotificationOpen} 
        onClose={() => setIsNotificationOpen(false)} 
      />
    </nav>
  );
};
