import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not defined');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
});

export const PRICING_PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: [
      '1 GB Memory',
      '100K operations/day',
      'Community support',
      'Basic monitoring',
      '99% uptime SLA',
    ],
    highlighted: false,
    stripePriceId: null,
  },
  {
    id: 'pro',
    name: 'Professional',
    price: 49,
    interval: 'month',
    features: [
      '10 GB Memory',
      '10M operations/day',
      'Priority support',
      'Advanced monitoring',
      '99.9% uptime SLA',
      'Backup & restore',
      'Custom domains',
    ],
    highlighted: true,
    stripePriceId: 'price_pro_monthly',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    interval: 'month',
    features: [
      'Unlimited Memory',
      'Unlimited operations',
      '24/7 dedicated support',
      'Enterprise monitoring',
      '99.99% uptime SLA',
      'Advanced backup',
      'Multi-region',
      'Custom SLA',
      'On-premise option',
    ],
    highlighted: false,
    stripePriceId: 'price_enterprise_monthly',
  },
];
