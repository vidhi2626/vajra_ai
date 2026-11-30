import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'full';
  paddingY?: 'none' | 'sm' | 'md' | 'lg';
  breadcrumbs?: BreadcrumbItem[];
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  className = '',
  size = 'lg',
  paddingY = 'md',
  breadcrumbs,
}) => {
  const sizeClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    full: 'max-w-full',
  };

  const paddingYClasses = {
    none: 'py-0',
    sm: 'py-4 sm:py-6 lg:py-8',
    md: 'py-8 sm:py-12 lg:py-16',
    lg: 'py-12 sm:py-18 lg:py-24',
  };

  return (
    <div className={`w-full mx-auto px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${paddingYClasses[paddingY]} ${className}`}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-brand-grey">
            <li>
              <Link to="/" className="inline-flex items-center text-brand-grey hover:text-brand-emerald transition-colors">
                <Home className="w-3.5 h-3.5 mr-1 shrink-0" />
                <span>Home</span>
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="flex items-center gap-1.5 sm:gap-2">
                <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-brand-emerald transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-brand-charcoal font-medium">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      {children}
    </div>
  );
};
