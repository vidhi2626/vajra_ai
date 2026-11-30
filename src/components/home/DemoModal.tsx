import React, { useEffect } from 'react';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';
import { SmartphonePlayer } from '../demo/SmartphonePlayer';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  // Lock body scroll when open and restore when closed
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-brand-charcoal/70 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Surface */}
      <div className="relative w-full max-w-sm sm:max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-brand-border overflow-hidden z-10 flex flex-col max-h-[94vh] sm:max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-brand-border flex items-center justify-between bg-brand-offwhite/50">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-brand-emerald-light flex items-center justify-center text-brand-emerald shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 id="demo-modal-title" className="text-sm sm:text-base font-bold text-brand-charcoal truncate">
                VAJRA AI Smartphone Demonstration
              </h3>
              <p className="text-[11px] text-brand-grey truncate">
                The 30-second customer review journey
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-brand-grey hover:text-brand-charcoal hover:bg-brand-offwhite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald shrink-0 ml-2"
            aria-label="Close demo modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Clean Smartphone Video Demonstration */}
        <div className="p-3 sm:p-4 overflow-y-auto flex flex-col items-center justify-center bg-brand-offwhite/20">
          <SmartphonePlayer
            autoplay={true}
            hideControls={true}
            hideModeSwitcher={true}
            compact={true}
          />
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-t border-brand-border bg-brand-offwhite flex items-center justify-between gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={onClose}
            className="flex-1 sm:flex-initial"
          >
            Close
          </Button>
          <Button
            to="/contact-us"
            variant="primary"
            size="sm"
            iconRight={<ArrowRight className="w-3.5 h-3.5" />}
            className="flex-1 sm:flex-initial"
            onClick={onClose}
          >
            Get Started
          </Button>
        </div>
      </div>
    </div>
  );
};
