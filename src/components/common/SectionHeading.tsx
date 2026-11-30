import React from 'react';

export interface SectionHeadingProps {
  badge?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: 'left' | 'center';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  size = 'md',
  className = '',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  const titleSizes = {
    sm: 'text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-brand-charcoal break-words',
    md: 'text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-brand-charcoal break-words',
    lg: 'text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-brand-charcoal leading-[1.15] break-words',
  };

  const subtitleSizes = {
    sm: 'text-xs sm:text-sm md:text-base text-brand-grey max-w-2xl break-words',
    md: 'text-sm sm:text-base lg:text-lg text-brand-grey max-w-3xl leading-relaxed break-words',
    lg: 'text-base sm:text-lg lg:text-xl text-brand-grey max-w-3xl leading-relaxed break-words',
  };

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      {badge && (
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-emerald bg-brand-emerald-light border border-brand-emerald/20 mb-3 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
          <span>{badge}</span>
        </div>
      )}
      <h2 className={titleSizes[size]}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 sm:mt-4 ${subtitleSizes[size]}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
