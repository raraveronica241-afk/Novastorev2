import React from 'react';
import { motion } from 'motion/react';
import { Ticket, Gift, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export const PromoSection: React.FC = () => {
  const { t } = useTranslation();

  const promos = [
    {
      id: 1,
      title: 'Cashback 10%',
      desc: 'Gunakan QRIS untuk mendapatkan cashback instan.',
      code: 'NOVAQRIS',
      icon: <Ticket className="w-6 h-6 text-brand-primary" />,
      color: 'from-brand-primary/20 to-brand-secondary/20'
    },
    {
      id: 2,
      title: 'Bonus Diamond',
      desc: 'Top up MLBB minimal 500 Diamond dapat bonus 50.',
      code: 'MLBBBONUS',
      icon: <Gift className="w-6 h-6 text-purple-500" />,
      color: 'from-purple-500/20 to-blue-500/20'
    },
    {
      id: 3,
      title: 'Flash Sale',
      desc: 'Diskon hingga 50% untuk game pilihan hari ini.',
      code: 'FLASHSALE',
      icon: <TrendingUp className="w-6 h-6 text-green-500" />,
      color: 'from-green-500/20 to-emerald-500/20'
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-brand-primary/10 p-2 rounded-xl">
            <Ticket className="w-6 h-6 text-brand-primary" />
          </div>
          <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">{t('nav.promo')} & Diskon</h2>
        </div>
        <Link to="/promo" className="text-sm font-bold text-brand-primary hover:underline">Lihat Semua</Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {promos.map((promo, i) => (
          <motion.div
            key={promo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className={`relative overflow-hidden p-8 rounded-[2rem] border border-white/10 bg-linear-to-br ${promo.color} group transition-all cursor-pointer`}
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all" />
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                  {promo.icon}
                </div>
                <div className="bg-brand-primary text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg shadow-brand-primary/20">
                  AKTIF
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white group-hover:text-brand-primary transition-colors">{promo.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {promo.desc}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <div className="flex items-center justify-between bg-white/10 border border-white/20 p-3 rounded-2xl backdrop-blur-sm group-hover:border-brand-primary/30 transition-all">
                  <span className="text-sm font-mono font-bold text-brand-primary tracking-wider">{promo.code}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigator.clipboard.writeText(promo.code);
                    }}
                    className="text-[10px] font-bold text-slate-900 dark:text-white bg-white/20 px-3 py-1 rounded-lg hover:bg-brand-primary hover:text-white transition-all uppercase"
                  >
                    Salin
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
