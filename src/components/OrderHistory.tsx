import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { collection, query, where, orderBy, getDocs, doc, updateDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useAuth } from '../App';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Clock, CheckCircle2, XCircle, AlertCircle, ChevronRight, Loader2, Play } from 'lucide-react';
import { cn } from '../lib/utils';

interface Order {
  orderId: string;
  userId: string;
  gameName: string;
  itemName: string;
  amount: number;
  status: string;
  createdAt: any;
}

export const OrderHistory: React.FC = () => {
  const { t } = useTranslation();
  const { user, userProfile, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const isAdmin = userProfile?.role === 'admin' || user?.email === 'raraveronica241@gmail.com';

  const simulateStatusChange = async (order: Order, newStatus: string) => {
    setUpdatingId(order.orderId);
    try {
      // 1. Update Order Status
      await updateDoc(doc(db, 'orders', order.orderId), { status: newStatus });

      // 2. Create Notification
      const notifData = {
        id: `notif-${Math.random().toString(36).substring(2, 9)}`,
        userId: order.userId,
        title: newStatus === 'completed' ? t('notifications.order_completed') : t('notifications.order_cancelled'),
        message: `Pesanan ${order.orderId} untuk ${order.gameName} telah ${newStatus === 'completed' ? 'berhasil diproses' : 'dibatalkan'}.`,
        type: 'order_status',
        orderId: order.orderId,
        read: false,
        createdAt: serverTimestamp()
      };
      await addDoc(collection(db, 'notifications'), notifData);

      // Refresh local state
      setOrders(prev => prev.map(o => o.orderId === order.orderId ? { ...o, status: newStatus } : o));
    } catch (error) {
      console.error("Error simulating status change:", error);
      alert("Gagal mengubah status. Pastikan Anda memiliki akses admin.");
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/');
      return;
    }

    const fetchOrders = async () => {
      if (!user) return;
      
      try {
        const q = query(
          collection(db, 'orders'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        
        const querySnapshot = await getDocs(q);
        const ordersData = querySnapshot.docs.map(doc => doc.data() as Order);
        setOrders(ordersData);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'orders');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user, authLoading, navigate]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'failed': return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <AlertCircle className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'completed': return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20";
      case 'pending': return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20";
      case 'failed': return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20";
      default: return "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20";
    }
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
        <p className="text-slate-500 font-medium">{t('loading')}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <div className="flex items-center gap-4">
        <div className="bg-brand-primary/10 p-3 rounded-2xl">
          <ShoppingBag className="w-8 h-8 text-brand-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">{t('order.history')}</h2>
          <p className="text-slate-500 dark:text-slate-400">{t('order.status_desc')}</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="glass rounded-[2rem] p-12 text-center space-y-4 border border-slate-200 dark:border-white/10">
          <div className="bg-slate-100 dark:bg-white/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag className="w-10 h-10 text-slate-400" />
          </div>
          <p className="text-slate-500 dark:text-slate-400 font-medium">{t('order.no_orders')}</p>
          <button 
            onClick={() => navigate('/')}
            className="text-brand-primary font-bold hover:underline inline-flex items-center gap-2"
          >
            {t('hero.cta')} <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="glass rounded-[2rem] overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-white/5 border-b border-slate-200 dark:border-white/10">
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">{t('order.id')}</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">{t('order.game')}</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">{t('order.item')}</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">{t('order.amount')}</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">{t('order.status')}</th>
                  <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">{t('order.date')}</th>
                  {isAdmin && <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">Admin Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {orders.map((order) => (
                  <motion.tr 
                    key={order.orderId}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group"
                  >
                    <td className="px-6 py-5">
                      <span className="font-mono text-sm font-bold text-brand-primary">{order.orderId}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{order.gameName}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm text-slate-600 dark:text-slate-400">{order.itemName}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        Rp {order.amount.toLocaleString('id-ID')}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider",
                        getStatusStyles(order.status)
                      )}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        }) : '-'}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          {order.status === 'pending' && (
                            <>
                              <button 
                                onClick={() => simulateStatusChange(order, 'completed')}
                                disabled={updatingId === order.orderId}
                                className="p-2 bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white rounded-lg transition-all disabled:opacity-50"
                                title="Complete Order"
                              >
                                {updatingId === order.orderId ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                              </button>
                              <button 
                                onClick={() => simulateStatusChange(order, 'cancelled')}
                                disabled={updatingId === order.orderId}
                                className="p-2 bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white rounded-lg transition-all disabled:opacity-50"
                                title="Cancel Order"
                              >
                                {updatingId === order.orderId ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
