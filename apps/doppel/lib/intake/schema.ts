import { z } from 'zod';

export const intakeSchema = z.object({
  business: z.object({
    companyName: z.string().min(1, 'Company name is required'),
    website: z.string().url('Enter a valid website URL').optional().or(z.literal('')),
    industry: z.string().min(1, 'Industry is required'),
    contactName: z.string().min(1, 'Contact name is required'),
    contactEmail: z.string().email('Enter a valid email'),
    contactPhone: z.string().min(6, 'Enter a valid phone number'),
    timezone: z.string().min(1, 'Timezone is required'),
    businessHours: z.string().min(1, 'Business hours are required'),
    primaryGoal: z.string().min(1, 'Primary goal is required')
  }),
  useCase: z.object({
    deployment: z.array(z.string()).min(1, 'Select at least one location'),
    userIntent: z.string().min(1, 'Primary intent is required'),
    languages: z.string().min(1, 'Languages are required'),
    successMetrics: z.string().min(1, 'Success metrics are required'),
    compliance: z.boolean().refine((value) => value === true, {
      message: 'Compliance confirmation is required'
    })
  }),
  brand: z.object({
    adjectives: z.array(z.string()).min(1, 'Select at least one adjective'),
    voiceStyle: z.string().min(1, 'Voice style is required'),
    avatarLook: z.string().min(1, 'Avatar look preference is required'),
    backgroundStyle: z.string().min(1, 'Background style is required'),
    logo: z.string().optional(),
    brandGuide: z.string().optional(),
    exampleScripts: z.string().optional()
  }),
  knowledge: z.object({
    faqLinks: z.string().min(1, 'FAQ links are required'),
    docsLinks: z.string().min(1, 'Docs or PDF links are required'),
    productList: z.string().min(1, 'Product list is required'),
    policies: z.string().min(1, 'Policies are required'),
    guardrails: z.string().min(1, 'Guardrails are required')
  }),
  integrations: z.object({
    calendarProvider: z.string().min(1, 'Calendar provider is required'),
    crm: z.string().min(1, 'CRM selection is required'),
    messaging: z.string().optional(),
    actions: z.array(z.string()).min(1, 'Select at least one action'),
    technicalContact: z.string().optional()
  })
});

export type IntakePayload = z.infer<typeof intakeSchema>;
