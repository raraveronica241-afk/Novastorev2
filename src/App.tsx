import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GameCard } from './components/GameCard';
import { QRISModal } from './components/QRISModal';
import { AuthModal } from './components/AuthModal';
import { PromoSection } from './components/PromoSection';
import { OrderHistory } from './components/OrderHistory';
import { games } from './data/games';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from './firebase';
import { onAuthStateChanged, signInWithPopup, signOut, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp, collection, addDoc } from 'firebase/firestore';
import { useTranslation } from 'react-i18next';
import { 
  Gamepad2, 
  ChevronRight, 
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Youtube,
  MessageCircle,
  Phone,
  LogOut,
  User as UserIcon,
  Sun,
  Moon,
  Ticket,
  Headphones,
  Star,
  Search
} from 'lucide-react';
import { cn } from './lib/utils';

// Theme Context
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Auth Context
interface AuthContextType {
  user: FirebaseUser | null;
  userProfile: any | null;
  loading: boolean;
  openAuth: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            setUserProfile(userDoc.data());
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const openAuth = () => setIsAuthModalOpen(true);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, openAuth, logout }}>
      {children}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </AuthContext.Provider>
  );
};

// Search Context
interface SearchContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearch must be used within SearchProvider');
  return context;
};

const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  return (
    <SearchContext.Provider value={{ searchQuery, setSearchQuery }}>
      {children}
    </SearchContext.Provider>
  );
};

const Home: React.FC = () => {
  const { t } = useTranslation();
  const { searchQuery } = useSearch();

  const filteredGames = games.filter(game => 
    game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    game.developer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-24">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-linear-to-r from-brand-primary to-brand-secondary rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-brand-primary/20">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-display font-bold text-white">{t('order.already_paid')}</h3>
            <p className="text-white/80">{t('order.status_desc')}</p>
          </div>
          <Link 
            to="/cek-pesanan" 
            className="bg-white text-brand-primary px-8 py-4 rounded-2xl font-display font-bold hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            {t('order.check_now')}
          </Link>
        </div>
      </div>

      <PromoSection />

      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
              {searchQuery ? `Hasil Pencarian: "${searchQuery}"` : t('game.popular')}
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              {searchQuery 
                ? `Ditemukan ${filteredGames.length} game` 
                : 'Pilih game favorit kamu untuk top up instan'}
            </p>
          </div>
          {!searchQuery && (
            <Link to="/" className="flex items-center gap-2 text-brand-primary hover:text-brand-secondary transition-colors font-bold">
              {t('game.all')} <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filteredGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass rounded-3xl border border-slate-200 dark:border-white/10">
            <div className="bg-slate-100 dark:bg-white/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Game Tidak Ditemukan</h3>
            <p className="text-slate-500 dark:text-slate-400">Coba gunakan kata kunci lain</p>
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                Kenapa Harus Top Up di <span className="gradient-text">NovaStore?</span>
              </h2>
              <div className="space-y-4">
                {[
                  { title: 'Proses Instan', desc: 'Pesanan diproses otomatis dalam hitungan detik.' },
                  { title: 'Harga Termurah', desc: 'Kami memberikan harga terbaik untuk setiap item game.' },
                  { title: 'Layanan 24/7', desc: 'Customer service kami siap membantu kapan saja.' },
                  { title: 'Pembayaran', desc: 'QRIS ONLY' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="bg-brand-primary/20 p-2 rounded-lg mt-1">
                      <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square md:aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800" 
                alt="Gaming Setup" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const GameDetailPage: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const game = games.find(g => g.id === id);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [voucherCode, setVoucherCode] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<{ code: string, discount: number } | null>(null);
  const [voucherError, setVoucherError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleApplyVoucher = () => {
    setVoucherError('');
    const code = voucherCode.toUpperCase();
    
    // Simple mock voucher validation
    const vouchers: Record<string, number> = {
      'NOVAQRIS': 0.1, // 10%
      'FLASHSALE': 0.2, // 20%
      'MLBBBONUS': 0.05 // 5%
    };

    if (vouchers[code]) {
      setAppliedVoucher({ code, discount: vouchers[code] });
      setVoucherCode('');
    } else {
      setVoucherError(t('voucher.invalid'));
    }
  };

  const { user, openAuth } = useAuth();

  if (!game) return <div className="text-slate-900 dark:text-white text-center py-20">Game not found</div>;

  const handleTopUp = async () => {
    if (!user) {
      openAuth();
      return;
    }

    const newErrors: Record<string, string> = {};
    
    // Validate account fields
    game.fields.forEach(f => {
      if (!formData[f.id]) {
        newErrors[f.id] = t('game.error_field_required');
      }
    });

    // Validate nominal selection
    if (!selectedItem) {
      newErrors.nominal = t('game.error_nominal');
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Scroll to first error
      const firstErrorKey = Object.keys(newErrors)[0];
      const element = document.getElementById(`error-${firstErrorKey}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setErrors({});
    setIsLoading(true);
    
    try {
      const newOrderId = `NS-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
      const selectedGameItem = game.items.find(i => i.id === selectedItem);

      const orderData = {
        orderId: newOrderId,
        userId: user.uid,
        gameId: game.id,
        gameName: game.name,
        itemId: selectedItem,
        itemName: selectedGameItem?.name,
        amount: selectedGameItem?.price,
        status: 'pending',
        gameAccountData: formData,
        createdAt: serverTimestamp()
      };

      await setDoc(doc(db, 'orders', newOrderId), orderData);
      
      setOrderId(newOrderId);
      setIsLoading(false);
      setIsModalOpen(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'orders');
      setIsLoading(false);
      alert('Gagal membuat pesanan. Silakan coba lagi.');
    }
  };

  const selectedGameItem = game.items.find(i => i.id === selectedItem);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10">
            <div className="aspect-3/4 relative">
              <img src={game.image} alt={game.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900 dark:from-brand-dark via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs font-bold text-brand-primary uppercase tracking-widest">{game.developer}</p>
                <h1 className="text-3xl font-display font-bold text-white">{game.name}</h1>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Top up {game.name} termurah dan terpercaya hanya di NovaStore. 
                Masukkan data akun kamu, pilih nominal yang diinginkan, 
                dan selesaikan pembayaran. Item akan langsung masuk ke akun kamu!
              </p>
              <div className="flex items-center gap-3 p-3 bg-slate-100 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10">
                <AlertCircle className="w-5 h-5 text-brand-primary" />
                <p className="text-xs text-slate-600 dark:text-slate-400">Pastikan data yang dimasukkan sudah benar sebelum melakukan pembayaran.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <section className="glass rounded-3xl p-8 border border-slate-200 dark:border-white/10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white shadow-lg shadow-brand-primary/20">1</div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{t('game.account')}</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {game.fields.map((field) => (
                <div key={field.id} className="space-y-2" id={`error-${field.id}`}>
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">{field.label}</label>
                  <input 
                    type={field.type}
                    placeholder={field.placeholder}
                    className={cn(
                      "w-full bg-slate-100 dark:bg-white/5 border rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 transition-all text-slate-900 dark:text-white",
                      errors[field.id] 
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" 
                        : "border-slate-200 dark:border-white/10 focus:border-brand-primary focus:ring-brand-primary/20"
                    )}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, [field.id]: e.target.value }));
                      if (errors[field.id]) {
                        setErrors(prev => {
                          const next = { ...prev };
                          delete next[field.id];
                          return next;
                        });
                      }
                    }}
                  />
                  {errors[field.id] && (
                    <p className="text-xs text-red-500 ml-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors[field.id]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="glass rounded-3xl p-8 border border-slate-200 dark:border-white/10 space-y-6" id="error-nominal">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white shadow-lg shadow-brand-primary/20">2</div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{t('game.nominal')}</h3>
              </div>
              {errors.nominal && (
                <p className="text-xs text-red-500 font-bold flex items-center gap-1 animate-pulse">
                  <AlertCircle className="w-4 h-4" /> {errors.nominal}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {game.items.map((item) => {
                const discount = item.originalPrice 
                  ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
                  : 0;
                
                const itemIcon = game.id === 'pubg-mobile' 
                  ? 'https://image2url.com/r2/default/images/1775731776622-uc-stack.png'
                  : 'https://image2url.com/r2/default/images/1775733326622-diamond-stack.png';

                return (
                  <button 
                    key={item.id}
                    onClick={() => {
                      setSelectedItem(item.id);
                      if (errors.nominal) {
                        setErrors(prev => {
                          const next = { ...prev };
                          delete next.nominal;
                          return next;
                        });
                      }
                    }}
                    className={cn(
                      "relative flex flex-col rounded-3xl border transition-all group overflow-hidden h-full min-h-[220px]",
                      selectedItem === item.id 
                        ? "border-brand-primary ring-2 ring-brand-primary/20" 
                        : errors.nominal 
                          ? "border-red-500/50 bg-red-500/5"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 hover:border-brand-primary/50 shadow-sm"
                    )}
                  >
                    {item.isBestSeller && (
                      <div className="absolute top-3 left-3 bg-linear-to-r from-pink-500 to-purple-600 text-white text-[8px] font-bold px-2 py-1 rounded-full flex items-center gap-1 z-10 shadow-lg">
                        <Star className="w-2 h-2 fill-white" />
                        BEST SELLER
                      </div>
                    )}
                    
                    <div className="p-6 flex flex-col items-center justify-center flex-grow space-y-4">
                      <p className="font-display font-bold text-slate-900 dark:text-white text-lg text-center leading-tight">
                        {item.name}
                      </p>
                      <div className="relative">
                        <div className="absolute inset-0 bg-brand-primary/10 blur-xl rounded-full" />
                        <img 
                          src={itemIcon} 
                          alt="Icon" 
                          className="w-16 h-16 object-contain relative z-10 group-hover:scale-110 transition-transform"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/gameitem/200/200';
                          }}
                        />
                      </div>
                    </div>

                    <div className={cn(
                      "p-4 text-right transition-colors space-y-1",
                      selectedItem === item.id 
                        ? "bg-brand-primary/10" 
                        : item.isBestSeller ? "bg-orange-50 dark:bg-orange-500/10" : "bg-slate-50 dark:bg-white/5"
                    )}>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Dari</p>
                      <p className="text-xl font-display font-bold text-brand-primary">
                        Rp {item.price.toLocaleString('id-ID')}
                      </p>
                      
                      <div className="flex items-center justify-end gap-2">
                        {discount > 0 && (
                          <span className="bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 text-[10px] font-bold px-1.5 py-0.5 rounded">
                            -{discount}%
                          </span>
                        )}
                        {item.originalPrice && (
                          <span className="text-[10px] text-slate-400 line-through">
                            Rp {item.originalPrice.toLocaleString('id-ID')}
                          </span>
                        )}
                      </div>

                      {item.rewards && (
                        <div className="flex items-center justify-end gap-1 pt-1">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full flex items-center justify-center">
                            <Star className="w-2 h-2 text-white fill-white" />
                          </div>
                          <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">
                            {item.rewards} Rewards
                          </span>
                        </div>
                      )}
                    </div>

                    {selectedItem === item.id && (
                      <div className="absolute top-3 right-3">
                        <CheckCircle2 className="w-5 h-5 text-brand-primary" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="glass rounded-3xl p-8 border border-slate-200 dark:border-white/10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white shadow-lg shadow-brand-primary/20">3</div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{t('game.payment')}</h3>
            </div>
            <div className="space-y-4">
              <div className="p-5 rounded-2xl border border-brand-primary bg-brand-primary/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-white p-2 rounded-lg">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg" alt="QRIS" className="w-12 h-auto" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">QRIS (Only )</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Proses Instan • Biaya Admin Rp 0</p>
                  </div>
                </div>
                <div className="text-right">
                  {appliedVoucher ? (
                    <div className="space-y-1">
                      <p className="text-[10px] text-slate-400 line-through">Rp {(selectedGameItem?.price || 0).toLocaleString('id-ID')}</p>
                      <p className="text-sm font-bold text-brand-primary">
                        Rp {Math.round((selectedGameItem?.price || 0) * (1 - appliedVoucher.discount)).toLocaleString('id-ID')}
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm font-bold text-brand-primary">Rp {selectedGameItem?.price.toLocaleString('id-ID') || 0}</p>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">{t('voucher.label')}</label>
                <div className="flex gap-2">
                  <div className="relative flex-grow">
                    <Ticket className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text"
                      placeholder={t('voucher.placeholder')}
                      className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-10 pr-4 text-slate-900 dark:text-white focus:outline-none focus:border-brand-primary transition-colors text-sm"
                      value={voucherCode}
                      onChange={(e) => setVoucherCode(e.target.value)}
                    />
                  </div>
                  <button 
                    onClick={handleApplyVoucher}
                    className="bg-slate-200 dark:bg-white/10 px-6 rounded-xl text-sm font-bold text-slate-900 dark:text-white hover:bg-brand-primary hover:text-white transition-all"
                  >
                    {t('voucher.apply')}
                  </button>
                </div>
                {voucherError && <p className="text-[10px] text-red-500 ml-1">{voucherError}</p>}
                {appliedVoucher && (
                  <div className="flex items-center justify-between bg-green-500/10 border border-green-500/20 p-3 rounded-xl">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span className="text-xs font-bold text-green-600">{t('voucher.success')} ({appliedVoucher.code})</span>
                    </div>
                    <button onClick={() => setAppliedVoucher(null)} className="text-[10px] font-bold text-red-500 hover:underline">Hapus</button>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-500 text-center">Metode pembayaran lainnya akan segera hadir.</p>
            </div>
          </section>

          <section className="glass rounded-3xl p-8 border border-slate-200 dark:border-white/10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-brand-primary w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white shadow-lg shadow-brand-primary/20">4</div>
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">{t('game.confirm')}</h3>
            </div>
            <div className="space-y-4">
              <button 
                onClick={handleTopUp}
                disabled={isLoading}
                className={cn(
                  "w-full bg-linear-to-r from-brand-primary to-brand-secondary py-5 rounded-2xl font-display font-bold text-xl text-white shadow-xl shadow-brand-primary/20 transition-all flex items-center justify-center gap-3",
                  isLoading ? "opacity-70 cursor-not-allowed" : "hover:scale-[1.02] active:scale-[0.98]"
                )}
              >
                {isLoading ? (
                  <>
                    <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                    {t('loading')}
                  </>
                ) : (
                  t('game.buy')
                )}
              </button>
              <p className="text-xs text-slate-500 text-center px-8">
                Dengan mengklik tombol di atas, kamu menyetujui Syarat & Ketentuan serta Kebijakan Privasi NovaStore.
              </p>
            </div>
          </section>
        </div>
      </div>

      <QRISModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        amount={selectedGameItem?.price || 0}
        orderId={orderId}
      />
    </div>
  );
};

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="glass border-t border-slate-200 dark:border-white/5 py-16 px-6 mt-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-2 space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-linear-to-br from-brand-primary to-brand-secondary p-2.5 rounded-2xl shadow-lg shadow-brand-primary/20">
              <Gamepad2 className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-2xl font-display font-black tracking-tighter text-slate-900 dark:text-white">
                NOVA<span className="text-brand-primary">STORE</span>
              </span>
              <span className="text-[10px] font-bold text-brand-primary tracking-[0.2em]">OFFICIAL</span>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-400 max-w-md">
            {t('footer.about')}
          </p>
          <div className="flex gap-4">
            <a 
              href="https://www.youtube.com/@MoraCH_Gaming" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-red-600/20 hover:border-red-600 transition-all cursor-pointer group"
            >
              <Youtube className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-red-600 transition-colors" />
            </a>
            <a 
              href="https://wa.me/6282393221272" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-green-600/20 hover:border-green-600 transition-all cursor-pointer group"
            >
              <MessageCircle className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-green-600 transition-colors" />
            </a>
          </div>
        </div>
        
        <div className="space-y-6">
          <h4 className="font-display font-bold text-slate-900 dark:text-white uppercase tracking-widest text-sm">{t('footer.quick_links')}</h4>
          <ul className="space-y-3 text-slate-600 dark:text-slate-400 text-sm">
            <li><Link to="/" className="hover:text-brand-primary transition-colors">{t('nav.home')}</Link></li>
            <li>
              <Link to="/cek-pesanan" className="flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-xl font-bold hover:bg-brand-primary hover:text-white transition-all w-fit">
                <Search className="w-4 h-4" />
                {t('nav.check_order')}
              </Link>
            </li>
            <li><Link to="/promo" className="hover:text-brand-primary transition-colors">{t('nav.promo')}</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-display font-bold text-slate-900 dark:text-white uppercase tracking-widest text-sm">{t('footer.support')}</h4>
          <ul className="space-y-3 text-slate-600 dark:text-slate-400 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-primary" />
              <span>+62 812-9322-1272</span>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-brand-primary" />
              <span>novastore.gmail.com</span>
            </li>
            <li><Link to="/faq" className="hover:text-brand-primary transition-colors">FAQ</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-200 dark:border-white/5 text-center text-slate-500 text-xs">
        <p>© 2026 NovaStore. {t('footer.rights')} Dibuat dengan ❤️ untuk Gamers Indonesia.</p>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SearchProvider>
          <Router>
            <div className="min-h-screen flex flex-col relative bg-white dark:bg-brand-dark transition-colors duration-300">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/game/:id" element={<GameDetailPage />} />
                  <Route path="/order-history" element={<OrderHistory />} />
                </Routes>
              </main>
              <Footer />

            {/* Floating Live Chat Button */}
            <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 max-w-[200px] hidden sm:block"
                >
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Butuh Bantuan?</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Hubungi tim support kami 24/7 untuk bantuan instan.</p>
                </motion.div>
              </AnimatePresence>
              
              <a 
                href="https://wa.me/6282393221272" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-linear-to-br from-brand-primary to-brand-secondary text-white p-4 rounded-full shadow-2xl shadow-brand-primary/40 hover:scale-110 active:scale-95 transition-all group relative"
              >
                <div className="absolute inset-0 bg-white/20 rounded-full animate-ping group-hover:hidden" />
                <Headphones className="w-6 h-6 relative z-10" />
              </a>
            </div>
            </div>
          </Router>
        </SearchProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
