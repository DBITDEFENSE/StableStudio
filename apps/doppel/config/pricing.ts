export const setupFeeRange = {
  min: 1500,
  max: 7500
};

export const pricingPlans = [
  {
    id: 'pilot',
    name: 'Pilot',
    description: 'For small businesses validating the concept.',
    basePrice: 650,
    includedMinutes: 300,
    overagePerMinute: 0.75,
    features: [
      '1 avatar + web embed',
      'Basic knowledge ingestion',
      'Essential analytics'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Action-ready avatar with integrations.',
    basePrice: 1850,
    includedMinutes: 1200,
    overagePerMinute: 0.6,
    features: [
      'Actions: booking + lead capture',
      'Integrations + escalation flows',
      'Advanced analytics + priority support'
    ]
  },
  {
    id: 'studio',
    name: 'Studio / White-label',
    description: 'Agencies and multi-location teams.',
    basePrice: 4200,
    includedMinutes: 3000,
    overagePerMinute: 0.5,
    features: [
      'Multiple avatars + environments',
      'API access + webhooks',
      'SLA options + white-labeling'
    ]
  }
] as const;

export type PricingPlan = (typeof pricingPlans)[number];
