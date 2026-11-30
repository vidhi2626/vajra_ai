import React from 'react';

export const PageLoader: React.FC = () => {
  return (
    <div
      className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center animate-fade-in"
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
    >
      <div className="w-10 h-10 border-3 border-brand-border border-t-brand-emerald rounded-full animate-spin mb-4" />
      <span className="text-xs font-semibold text-brand-grey uppercase tracking-wider">
        Loading VAJRA AI...
      </span>
    </div>
  );
};
