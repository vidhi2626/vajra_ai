import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

export interface MainLayoutProps {
  children?: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-brand-charcoal">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 w-full">
        {children ?? <Outlet />}
      </main>
      <Footer />
    </div>
  );
};
