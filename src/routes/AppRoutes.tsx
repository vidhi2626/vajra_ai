import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';

// Independent page imports
import { Home } from '../pages/Home';
import { HowItWorks } from '../pages/HowItWorks';
import { WhyChooseUs } from '../pages/WhyChooseUs';
import { Pricing } from '../pages/Pricing';
import { Customization } from '../pages/Customization';
import { AboutUs } from '../pages/AboutUs';
import { ContactUs } from '../pages/ContactUs';
import { FAQ } from '../pages/FAQ';
import { TermsAndConditions } from '../pages/TermsAndConditions';
import { PrivacyPolicy } from '../pages/PrivacyPolicy';
import { RefundPolicy } from '../pages/RefundPolicy';
import { NotFound } from '../pages/NotFound';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* 1. Home */}
        <Route path="/" element={<Home />} />

        {/* 2. How It Works */}
        <Route path="/how-it-works" element={<HowItWorks />} />

        {/* 3. Why Choose Us */}
        <Route path="/why-choose-us" element={<WhyChooseUs />} />

        {/* 4. Pricing */}
        <Route path="/pricing" element={<Pricing />} />

        {/* 5. Customization */}
        <Route path="/customization" element={<Customization />} />

        {/* 6. About Us */}
        <Route path="/about-us" element={<AboutUs />} />

        {/* 7. Contact Us */}
        <Route path="/contact-us" element={<ContactUs />} />

        {/* 8. FAQ */}
        <Route path="/faq" element={<FAQ />} />

        {/* 9. Terms & Conditions */}
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

        {/* 10. Privacy Policy */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        {/* 11. Refund Policy */}
        <Route path="/refund-policy" element={<RefundPolicy />} />

        {/* 404 Catch-All Route */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};
