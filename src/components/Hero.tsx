import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, ShieldCheck, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Hero: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="relative overflow-hidden py-24 px-6">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1920" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-10 dark:opacity-20 blur-sm"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-white dark:from-brand-dark via-transparent to-white dark:to-brand-dark" />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 px-4 py-1.5 rounded-full"
          >
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">Top Up Tercepat di Indonesia</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-tight"
          >
            {t('hero.title')} <br />
            <span className="gradient-text">NovaStore</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-md mx-auto space-y-2 pt-4"
          >
            <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>{t('trust_score')}</span>
              <span className="text-brand-primary">98%</span>
            </div>
            <div className="h-2 w-full bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '98%' }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="h-full bg-linear-to-r from-brand-primary to-brand-secondary shadow-[0_0_10px_rgba(255,107,0,0.5)]"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-8 pt-8"
          >
            <div className="flex items-center gap-3">
              <div className="bg-slate-100 dark:bg-white/5 p-2 rounded-lg border border-slate-200 dark:border-white/10">
                <Zap className="w-5 h-5 text-yellow-500" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">Instan</p>
                <p className="text-xs text-slate-500">Proses detik</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-slate-100 dark:bg-white/5 p-2 rounded-lg border border-slate-200 dark:border-white/10">
                <ShieldCheck className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">Aman</p>
                <p className="text-xs text-slate-500">Terpercaya</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-slate-100 dark:bg-white/5 p-2 rounded-lg border border-slate-200 dark:border-white/10">
                <Star className="w-5 h-5 text-orange-500" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">Rating</p>
                <p className="text-xs text-slate-500">4.9/5.0</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
