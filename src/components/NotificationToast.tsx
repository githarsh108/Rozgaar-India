import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, X, Bell } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
  visible: boolean;
}

export default function NotificationToast({ message, type, onClose, visible }: ToastProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="notification-toast"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3 rounded-xl bg-white p-4 shadow-xl border border-warm-stone/20"
        >
          <div className="flex-shrink-0">
            {type === 'success' && <CheckCircle2 className="h-6 w-6 text-rust" />}
            {type === 'error' && <AlertCircle className="h-6 w-6 text-red-600" />}
            {type === 'info' && <Bell className="h-6 w-6 text-brand-charcoal" />}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-brand-charcoal">{message}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-brand-charcoal transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
