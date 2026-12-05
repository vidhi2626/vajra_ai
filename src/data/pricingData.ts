export interface PricingPlan {
  id: 'starter' | 'growth' | 'business-pro';
  name: string;
  badge: string;
  price: string;
  period: string;
  description: string;
  standeeOptions: string[];
  features: string[];
  buttonText: string;
  buttonVariant: 'primary' | 'secondary';
  recommended: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Plan',
    badge: 'Single Location',
    price: '₹999',
    period: '/year',
    description: 'Essential QR review collection and AI-powered reviews for a single business location.',
    standeeOptions: [
      '1 PVC QR Standee',
      '2 Cardboard QR Standees',
    ],
    features: [
      'Unlimited AI-Powered Reviews',
      'Basic Analytics',
      'Gujarati, Hindi and English Language Support',
      '1 Business Location',
      'Standard Customer Support',
    ],
    buttonText: 'Get Started with Starter',
    buttonVariant: 'secondary',
    recommended: false,
  },
  {
    id: 'growth',
    name: 'Growth Plan',
    badge: 'NFC & Analytics',
    price: '₹1,699',
    period: '/year',
    description: 'Advanced scan analytics with NFC, Acrylic, or Cardboard standee options for 1 location.',
    standeeOptions: [
      '2 PVC NFC QR Standees',
      '1 Acrylic QR Standee',
      '5 Cardboard QR Standees',
    ],
    features: [
      'Advanced Scan Analytics',
      'Unlimited AI-Powered Reviews',
      'Gujarati, Hindi and English Language Support',
      '1 Business Location',
      'Priority Customer Support',
    ],
    buttonText: 'Get Started with Growth',
    buttonVariant: 'secondary',
    recommended: false,
  },
  {
    id: 'business-pro',
    name: 'Business Pro Plan',
    badge: 'Recommended',
    price: '₹2,199',
    period: '/year',
    description: 'Multi-location scale for up to 3 locations with table acrylic QR standees included.',
    standeeOptions: [
      '2 Acrylic NFC QR Standees',
      '5 PVC QR Standees',
      '8 Cardboard QR Standees',
    ],
    features: [
      'Advanced Scan Analytics',
      'Unlimited AI-Powered Reviews',
      'Gujarati, Hindi and English Language Support',
      'Up to 3 Business Locations',
      'Priority Customer Support',
      'Up to 5 Table Acrylic QR Standees',
    ],
    buttonText: 'Get Started with Business Pro',
    buttonVariant: 'primary',
    recommended: true,
  },
];
