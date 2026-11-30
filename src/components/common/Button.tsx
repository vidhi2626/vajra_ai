import React from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  to?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  to,
  iconLeft,
  iconRight,
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...rest
}) => {
  const baseStyles =
    'group relative inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2 select-none touch-manipulation text-center active:translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none cursor-pointer';

  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'text-xs px-3.5 py-2 min-h-[38px] gap-1.5',
    md: 'text-xs sm:text-sm px-4 sm:px-5 py-2.5 min-h-[42px] gap-2',
    lg: 'text-sm sm:text-base px-5 sm:px-6 py-3 min-h-[46px] sm:min-h-[48px] gap-2.5',
  };

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-gradient-to-b from-[#189364] to-brand-emerald text-white border border-[#116946]/40 shadow-btn-primary hover:from-[#158258] hover:to-brand-emerald-hover hover:shadow-btn-primary-hover hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.2),0_1px_2px_rgba(22,134,91,0.12)] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none',
    secondary:
      'bg-white text-brand-charcoal border border-brand-border shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-brand-offwhite hover:border-gray-300 hover:text-brand-charcoal hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] active:shadow-inner active:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none',
    outline:
      'bg-transparent text-brand-emerald border border-brand-emerald/80 hover:bg-brand-emerald-light/60 hover:border-brand-emerald hover:shadow-[0_2px_8px_rgba(22,134,91,0.12)] hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
    ghost:
      'bg-transparent text-brand-charcoal hover:bg-brand-offwhite hover:text-brand-emerald hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
  };

  const widthStyle = fullWidth ? 'w-full' : '';
  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`.trim();

  const content = (
    <>
      {iconLeft && (
        <span className="inline-flex shrink-0 transition-transform duration-200 ease-out group-hover:-translate-x-0.5 group-active:translate-x-0 motion-reduce:transform-none">
          {iconLeft}
        </span>
      )}
      <span>{children}</span>
      {iconRight && (
        <span className="inline-flex shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 group-active:translate-x-0.5 motion-reduce:transform-none">
          {iconRight}
        </span>
      )}
    </>
  );

  if (to && !disabled) {
    return (
      <Link to={to} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} disabled={disabled} {...rest}>
      {content}
    </button>
  );
};
