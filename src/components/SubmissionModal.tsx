import React, { useEffect, useRef } from 'react';
import { Check, AlertCircle, Phone, X } from 'lucide-react';

interface SubmissionModalProps {
  isOpen: boolean;
  variant: 'success' | 'error';
  customerEmail?: string;
  customerEmailSent?: boolean;
  onClose: () => void;
  onRetry?: () => void;
}

/**
 * Centered, accessible Success & Error popup modal for all website forms.
 */
export const SubmissionModal: React.FC<SubmissionModalProps> = ({
  isOpen,
  variant,
  customerEmail,
  customerEmailSent,
  onClose,
  onRetry,
}) => {
  const primaryBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      primaryBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submission-modal-title"
      aria-describedby="submission-modal-desc"
      className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="bg-white w-full max-w-md rounded-xs border border-[#E8E4DC] shadow-[0_24px_60px_rgba(0,0,0,0.28)] p-6 sm:p-8 relative text-center animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-[#171717] hover:bg-gray-100 rounded-xs transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {variant === 'success' ? (
          <>
            <div className="w-16 h-16 rounded-full bg-[#2F8B62]/12 border border-[#2F8B62]/30 flex items-center justify-center mx-auto mb-5">
              <div className="w-11 h-11 rounded-full bg-[#2F8B62] text-white flex items-center justify-center shadow-xs">
                <Check className="w-6 h-6" strokeWidth={3} />
              </div>
            </div>

            <h3
              id="submission-modal-title"
              className="text-xl sm:text-2xl font-extrabold text-[#171717] mb-3 leading-snug"
            >
              Thank You! Your Request Has Been Received.
            </h3>

            <p
              id="submission-modal-desc"
              className="text-sm text-[#444444] leading-relaxed mb-3"
            >
              Your inquiry has been successfully submitted. Our team will review your request and get back to you shortly.
            </p>

            {customerEmailSent && customerEmail && (
              <p className="text-xs text-[#2F8B62] font-semibold bg-[#2F8B62]/8 border border-[#2F8B62]/20 rounded-xs px-3 py-2 mb-3">
                A confirmation email has also been sent to {customerEmail}.
              </p>
            )}

            <p className="text-xs text-[#777777] font-medium mb-6">
              We appreciate your interest in Sri Laxmi Enterprises Service.
            </p>

            <button
              ref={primaryBtnRef}
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto min-w-[180px] bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-8 py-3.5 rounded-xs transition-all shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F36B21] focus:ring-offset-2"
            >
              OK, GOT IT
            </button>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mx-auto mb-5">
              <div className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xs">
                <AlertCircle className="w-6 h-6" />
              </div>
            </div>

            <h3
              id="submission-modal-title"
              className="text-xl sm:text-2xl font-extrabold text-[#171717] mb-3 leading-snug"
            >
              Unable to Submit Your Request
            </h3>

            <p
              id="submission-modal-desc"
              className="text-sm text-[#444444] leading-relaxed mb-6"
            >
              We&apos;re sorry, but your request could not be submitted at the moment. Please try again or contact us directly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                ref={primaryBtnRef}
                type="button"
                onClick={onRetry || onClose}
                className="w-full sm:w-auto bg-[#F36B21] hover:bg-[#D95610] text-white font-extrabold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xs transition-all shadow-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F36B21] focus:ring-offset-2"
              >
                TRY AGAIN
              </button>

              <a
                href="tel:7776909413"
                className="w-full sm:w-auto bg-[#171717] hover:bg-black text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3.5 rounded-xs transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#171717] focus:ring-offset-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#F36B21]" />
                <span>CALL US: +91 77769 09413</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
