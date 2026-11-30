import React from 'react';

export interface ReusableCardProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  badge?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  variant?: 'default' | 'elevated' | 'bordered' | 'soft';
  hoverable?: boolean;
  className?: string;
  onClick?: () => void;
}

export const ReusableCard: React.FC<ReusableCardProps> = ({
  title,
  description,
  icon,
  badge,
  children,
  footer,
  variant = 'default',
  hoverable = true,
  className = '',
  onClick,
}) => {
  const variantStyles = {
    default: 'bg-white border border-brand-border shadow-subtle',
    elevated: 'bg-white border border-brand-border/80 shadow-card',
    bordered: 'bg-white border-2 border-brand-border',
    soft: 'bg-brand-offwhite border border-brand-border shadow-xs',
  };

  const hoverStyles = hoverable
    ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover hover:border-brand-emerald/40'
    : '';

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-5 sm:p-7 flex flex-col ${variantStyles[variant]} ${hoverStyles} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {(icon || badge) && (
        <div className="flex items-center justify-between mb-4">
          {icon && (
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-brand-emerald-light border border-brand-emerald/20 flex items-center justify-center text-brand-emerald shrink-0">
              {icon}
            </div>
          )}
          {badge && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-offwhite text-brand-charcoal border border-brand-border">
              {badge}
            </span>
          )}
        </div>
      )}

      {title && (
        <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-brand-charcoal tracking-tight break-words">
          {title}
        </h3>
      )}

      {description && (
        <p className="mt-2 text-sm text-brand-grey leading-relaxed">
          {description}
        </p>
      )}

      {children && <div className="mt-4 flex-1">{children}</div>}

      {footer && (
        <div className="mt-6 pt-4 border-t border-brand-border/70 text-xs sm:text-sm text-brand-grey">
          {footer}
        </div>
      )}
    </div>
  );
};
