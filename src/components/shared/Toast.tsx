import { useState, useEffect, useCallback, createContext, useContext, type ReactNode } from 'react';

interface ToastContextValue {
  showToast: (msg: string) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState('');
  const [visible, setVisible] = useState(false);

  const showToast = useCallback((m: string) => {
    setMsg(m);
    setVisible(true);
    setTimeout(() => setVisible(false), 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] px-6 py-3 bg-slate-900 text-white text-sm font-medium rounded-full shadow-xl flex items-center space-x-2 transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <iconify-icon class="text-green-400 text-lg" icon="ph:check-circle-fill" />
        <span>{msg}</span>
      </div>
    </ToastContext.Provider>
  );
}
