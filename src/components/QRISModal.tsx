import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Copy, Download, Smartphone } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface QRISModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  orderId: string;
}

export const QRISModal: React.FC<QRISModalProps> = ({ isOpen, onClose, amount, orderId }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-white rounded-[2rem] overflow-hidden shadow-2xl"
        >
          {/* QRIS Header Style */}
          <div className="bg-[#f3f4f6] p-4 flex flex-col items-center border-b border-slate-200">
            <div className="flex items-center justify-between w-full mb-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg" alt="QRIS" className="h-6" />
              <div className="flex gap-2">
                <div className="w-8 h-4 bg-red-600 rounded-sm" />
                <div className="w-8 h-4 bg-blue-600 rounded-sm" />
              </div>
            </div>
            <h3 className="text-slate-900 font-bold text-lg">NOVA STORE</h3>
            <p className="text-slate-500 text-[10px] font-mono uppercase">NMID: ID1020304050607</p>
          </div>

          <div className="p-8 space-y-6 text-center">
            <div className="space-y-1">
              <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Total Tagihan</p>
              <p className="text-4xl font-display font-bold text-slate-900">
                Rp {amount.toLocaleString('id-ID')}
              </p>
              <div className="inline-flex items-center gap-2 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                <span className="text-[10px] font-mono text-slate-500">ORDER ID: {orderId}</span>
              </div>
            </div>

            <div className="relative mx-auto w-64 h-64 bg-white p-2 border-4 border-slate-900 rounded-xl">
              <QRCodeSVG 
                value={`00020101021126670016COM.NOVASTORE.WWW01189360000000000000000215ID10203040506070303UME51440014ID.CO.QRIS.WWW0215ID10203040506070303UME5204599953033605802ID5910NOVA STORE6007JAKARTA61051234562070703A016304${amount.toString().padStart(10, '0')}`} 
                size={240}
                level="M"
                includeMargin={false}
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => {
                    alert('Pembayaran berhasil dikonfirmasi! Pesanan Anda sedang diproses.');
                    onClose();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-secondary py-4 rounded-2xl shadow-lg shadow-brand-primary/20 transition-all text-white font-bold"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Konfirmasi Pembayaran
                </button>
                <button 
                  onClick={onClose}
                  className="w-full py-3 text-slate-400 text-sm font-medium hover:text-slate-600 transition-colors"
                >
                  Batalkan Pesanan
                </button>
              </div>
              <div className="flex items-center justify-center gap-4 grayscale opacity-50">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg" alt="Dana" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/e/eb/Logo_ovo_purple.svg" alt="OVO" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/8/86/Gopay_logo.svg" alt="Gopay" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_LinkAja.svg" alt="LinkAja" className="h-4" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
