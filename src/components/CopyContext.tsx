import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Check } from 'lucide-react';

interface ToastState {
  id: number;
  label: string;
  value: string;
}

interface CopyContextValue {
  copyText: (value: string, type: 'email' | 'phone') => void;
}

const CopyContext = createContext<CopyContextValue | null>(null);

export const CopyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<number | null>(null);

  const copyText = useCallback((value: string, type: 'email' | 'phone') => {
    const performCopy = async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = value;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.focus();
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
      } catch {
        // Ignore clipboard errors in restricted environments
      }
    };

    void performCopy();

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    setToast({
      id: Date.now(),
      label: type === 'email' ? 'Email copied' : 'Phone number copied',
      value,
    });

    timerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2200);
  }, []);

  return (
    <CopyContext.Provider value={{ copyText }}>
      {children}

      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] pointer-events-none animate-fadeIn"
        >
          <div className="flex items-center gap-2 bg-[#171717] text-white px-3.5 py-2 rounded-full shadow-xl border border-white/15 text-xs font-semibold whitespace-nowrap">
            <span className="w-4 h-4 rounded-full bg-[#2F8B62] flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
            </span>
            <span>{toast.label}:</span>
            <span className="text-[#F36B21] font-bold">{toast.value}</span>
          </div>
        </div>
      )}
    </CopyContext.Provider>
  );
};

export const useCopyContact = () => {
  const ctx = useContext(CopyContext);
  if (!ctx) {
    throw new Error('useCopyContact must be used within a CopyProvider');
  }
  return ctx;
};
