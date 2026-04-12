import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Copy, Download, Smartphone, Loader2, AlertCircle } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';

interface QRISModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  orderId: string;
}

export const QRISModal: React.FC<QRISModalProps> = ({ isOpen, onClose, amount, orderId }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsConfirming(true);
    // Simulate payment verification delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsConfirming(false);
    setIsSuccess(true);
    
    // Close modal after showing success message for a bit
    setTimeout(() => {
      onClose();
      setIsSuccess(false);
    }, 3000);
  };

  const handleDownload = () => {
    const canvas = document.getElementById('qris-canvas') as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `QRIS-${orderId}.png`;
      link.href = url;
      link.click();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={!isConfirming ? onClose : undefined}
          className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-white rounded-[2rem] overflow-hidden shadow-2xl"
        >
          {isSuccess ? (
            <div className="p-12 text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold text-slate-900">Pembayaran Diproses!</h3>
                <p className="text-slate-500">Pembayaran Anda sedang diproses dan pesanan akan segera diperbarui dalam waktu singkat.</p>
              </div>
              <div className="pt-4">
                <div className="inline-flex items-center gap-2 text-brand-primary font-bold animate-pulse">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Memproses Pesanan...
                </div>
              </div>
            </div>
          ) : (
            <>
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

                <div className="relative group mx-auto w-64 h-64 bg-white p-2 border-4 border-slate-900 rounded-xl overflow-hidden">
                  <div ref={qrRef}>
                    <QRCodeCanvas 
                      id="qris-canvas"
                      value={`00020101021126670016COM.NOVASTORE.WWW01189360000000000000000215ID10203040506070303UME51440014ID.CO.QRIS.WWW0215ID10203040506070303UME5204599953033605802ID5910NOVA STORE6007JAKARTA61051234562070703A016304${amount.toString().padStart(10, '0')}`} 
                      size={240}
                      level="M"
                      includeMargin={false}
                    />
                  </div>
                  <button 
                    onClick={handleDownload}
                    className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white"
                  >
                    <Download className="w-8 h-8" />
                    <span className="text-xs font-bold">Simpan QRIS</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={handleConfirm}
                      disabled={isConfirming}
                      className="w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-secondary py-4 rounded-2xl shadow-lg shadow-brand-primary/20 transition-all text-white font-bold disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isConfirming ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Memverifikasi...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          Konfirmasi Pembayaran
                        </>
                      )}
                    </button>
                    <button 
                      onClick={handleDownload}
                      className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 py-3 rounded-xl text-slate-700 font-bold text-sm transition-all"
                    >
                      <Download className="w-4 h-4" />
                      Download QR Code
                    </button>
                    {!isConfirming && (
                      <button 
                        onClick={onClose}
                        className="w-full py-2 text-slate-400 text-xs font-medium hover:text-slate-600 transition-colors"
                      >
                        Batalkan Pesanan
                      </button>
                    )}
                  </div>
                  <div className="flex items-center justify-center gap-4 grayscale opacity-50">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/72/Logo_dana_blue.svg" alt="Dana" className="h-4" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/eb/Logo_ovo_purple.svg" alt="OVO" className="h-4" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/8/86/Gopay_logo.svg" alt="Gopay" className="h-4" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_LinkAja.svg" alt="LinkAja" className="h-4" />
                  </div>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
