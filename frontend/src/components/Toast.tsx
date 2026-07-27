'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X, Loader2 } from 'lucide-react';
import { EXPLORER } from '@/lib/contract';

export type ToastType = 'success' | 'error' | 'info' | 'loading';

interface ToastItem {
  id: number;
  type: ToastType;
  message: string;
  hash?: string;
  persistent?: boolean;
}

interface ToastContextType {
  addToast: (type: ToastType, message: string, hash?: string, persistent?: boolean) => void;
  removeToast: (id: number) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be inside ToastProvider');
  return ctx;
}

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (type: ToastType, message: string, hash?: string, persistent?: boolean) => {
      const id = nextId++;
      setToasts((prev) => [...prev, { id, type, message, hash, persistent }]);
      if (!persistent && type !== 'error') {
        setTimeout(() => removeToast(id), 8000);
      }
    },
    [removeToast],
  );

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
        <AnimatePresence>
          {toasts.map((toast) => (
            <ToastCard key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

const ICONS: Record<ToastType, typeof CheckCircle> = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  loading: Loader2,
};

const COLORS: Record<ToastType, string> = {
  success: 'border-bio-teal/30 bg-bio-teal/5',
  error: 'border-bio-rose/30 bg-bio-rose/5',
  info: 'border-bio-cyan/30 bg-bio-cyan/5',
  loading: 'border-bio-amber/30 bg-bio-amber/5',
};

const ICON_COLORS: Record<ToastType, string> = {
  success: 'text-bio-teal',
  error: 'text-bio-rose',
  info: 'text-bio-cyan',
  loading: 'text-bio-amber',
};

function ToastCard({ toast, onClose }: { toast: ToastItem; onClose: () => void }) {
  const Icon = ICONS[toast.type];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      className={`glass-panel p-4 border ${COLORS[toast.type]}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${ICON_COLORS[toast.type]} ${toast.type === 'loading' ? 'animate-spin' : ''}`} />
        <div className="flex-1 min-w-0">
          <p className="text-sm text-text-primary">{toast.message}</p>
          {toast.hash && (
            <a
              href={`${EXPLORER}/tx/${toast.hash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-bio-teal hover:underline mt-1 inline-block truncate max-w-full"
            >
              {toast.hash.slice(0, 10)}...{toast.hash.slice(-8)}
            </a>
          )}
        </div>
        <button onClick={onClose} className="text-text-tertiary hover:text-text-primary transition-colors flex-shrink-0" aria-label="Dismiss">
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
