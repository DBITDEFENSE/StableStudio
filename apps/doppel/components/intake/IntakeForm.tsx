'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { intakeSchema, type IntakePayload } from '@/lib/intake/schema';
import { Progress } from '@/components/intake/Progress';
import { StepShell } from '@/components/intake/StepShell';
import { ReviewCard } from '@/components/intake/ReviewCard';

const STORAGE_KEY = 'doppel-intake';

const steps = [
  'Business Basics',
  'Use Case & Success',
  'Brand & Avatar',
  'Knowledge & Sources',
  'Integrations & Actions',
  'Review & Submit'
];

const defaultValues: IntakePayload = {
  business: {
    companyName: '',
    website: '',
    industry: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    timezone: '',
    businessHours: '',
    primaryGoal: ''
  },
  useCase: {
    deployment: [],
    userIntent: '',
    languages: '',
    successMetrics: '',
    compliance: false
  },
  brand: {
    adjectives: [],
    voiceStyle: '',
    avatarLook: '',
    backgroundStyle: '',
    logo: '',
    brandGuide: '',
    exampleScripts: ''
  },
  knowledge: {
    faqLinks: '',
    docsLinks: '',
    productList: '',
    policies: '',
    guardrails: ''
  },
  integrations: {
    calendarProvider: '',
    crm: '',
    messaging: '',
    actions: [],
    technicalContact: ''
  }
};

function useLocalDraft() {
  const [draft, setDraft] = useState<IntakePayload>(defaultValues);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setDraft(JSON.parse(stored) as IntakePayload);
      } catch {
        setDraft(defaultValues);
      }
    }
  }, []);

  const saveDraft = (data: IntakePayload) => {
    setDraft(data);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const clearDraft = () => {
    setDraft(defaultValues);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  return { draft, saveDraft, clearDraft };
}

export function IntakeForm() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const { draft, saveDraft, clearDraft } = useLocalDraft();

  const form = useForm<IntakePayload>({
    resolver: zodResolver(intakeSchema),
    defaultValues: draft,
    mode: 'onBlur'
  });

  useEffect(() => {
    form.reset(draft);
  }, [draft, form]);

  useEffect(() => {
    const subscription = form.watch((value) => {
      saveDraft(value as IntakePayload);
    });
    return () => subscription.unsubscribe();
  }, [form, saveDraft]);

  const totalSteps = steps.length;

  const goNext = async () => {
    const currentStepFields = stepFieldMap[step] ?? [];
    const isValid = await form.trigger(currentStepFields as (keyof IntakePayload)[]);
    if (isValid) {
      setStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const goBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const onSubmit = async (data: IntakePayload) => {
    setSubmitting(true);
    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error ?? 'Submission failed');
      }
      setSubmittedId(result.id as string);
      clearDraft();
      setStep(totalSteps + 1);
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const summary = useMemo(() => form.getValues(), [form]);
  const errors = form.formState.errors;

  const stepErrors = useMemo(() => {
    const entries: string[] = [];
    if (step === 1 && errors.business) {
      entries.push('Please complete all required business details.');
    }
    if (step === 2 && errors.useCase) {
      entries.push('Add deployment details, success metrics, and confirm compliance.');
    }
    if (step === 3 && errors.brand) {
      entries.push('Select brand and avatar preferences.');
    }
    if (step === 4 && errors.knowledge) {
      entries.push('Provide the knowledge sources and guardrails.');
    }
    if (step === 5 && errors.integrations) {
      entries.push('Select integrations and desired actions.');
    }
    return entries;
  }, [errors, step]);

  if (step > totalSteps) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-semibold text-white">Submission received.</h2>
        <p className="mt-3 text-sm text-textMutedDark">
          We will review your intake and reach out within 1-2 business days.
        </p>
        <p className="mt-4 text-xs text-textMutedDark">Reference: {submittedId}</p>
        <Button asChild className="mt-6">
          <a href="https://cal.com" target="_blank" rel="noreferrer">
            Schedule a kickoff call
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
      <Progress step={step} total={totalSteps} />
      {stepErrors.length > 0 && (
        <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-100">
          {stepErrors.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </div>
      )}

      {step === 1 && (
        <StepShell
          title="Business basics"
          description="Tell us about your company and the primary stakeholders."
        >
          <Input
            placeholder="Company name"
            {...form.register('business.companyName')}
          />
          <Input placeholder="Website" {...form.register('business.website')} />
          <Input placeholder="Industry" {...form.register('business.industry')} />
          <Input placeholder="Contact name" {...form.register('business.contactName')} />
          <Input placeholder="Contact email" {...form.register('business.contactEmail')} />
          <Input placeholder="Contact phone" {...form.register('business.contactPhone')} />
          <Input placeholder="Timezone" {...form.register('business.timezone')} />
          <Input placeholder="Business hours" {...form.register('business.businessHours')} />
          <Select {...form.register('business.primaryGoal')}>
            <option value="">Primary goal</option>
            <option value="Sales">Sales</option>
            <option value="Support">Support</option>
            <option value="Bookings">Bookings</option>
            <option value="Onboarding">Onboarding</option>
            <option value="Other">Other</option>
          </Select>
        </StepShell>
      )}

      {step === 2 && (
        <StepShell
          title="Use case & success metrics"
          description="Define how and where the avatar will be deployed."
        >
          <Input
            placeholder="Where will Doppel live? (Website, App, Kiosk, etc.)"
            {...form.register('useCase.deployment', {
              setValueAs: (value) =>
                value
                  .split(',')
                  .map((item: string) => item.trim())
                  .filter(Boolean)
            })}
          />
          <Input
            placeholder="Primary user intent"
            {...form.register('useCase.userIntent')}
          />
          <Input placeholder="Languages" {...form.register('useCase.languages')} />
          <Input
            placeholder="Success metrics"
            {...form.register('useCase.successMetrics')}
          />
          <label className="flex items-center gap-2 text-sm text-textMutedDark">
            <input type="checkbox" {...form.register('useCase.compliance')} />
            We confirm Doppel will not provide medical/legal advice.
          </label>
        </StepShell>
      )}

      {step === 3 && (
        <StepShell
          title="Brand & avatar"
          description="Shape the look, feel, and tone of your avatar."
        >
          <Input
            placeholder="Brand adjectives (comma separated)"
            {...form.register('brand.adjectives', {
              setValueAs: (value) =>
                value
                  .split(',')
                  .map((item: string) => item.trim())
                  .filter(Boolean)
            })}
          />
          <Select {...form.register('brand.voiceStyle')}>
            <option value="">Voice style</option>
            <option value="Short and concise">Short and concise</option>
            <option value="Detailed and consultative">Detailed and consultative</option>
          </Select>
          <Select {...form.register('brand.avatarLook')}>
            <option value="">Avatar look preference</option>
            <option value="Realistic">Realistic</option>
            <option value="Stylized">Stylized</option>
          </Select>
          <Select {...form.register('brand.backgroundStyle')}>
            <option value="">Background style</option>
            <option value="Dark neon">Dark neon</option>
            <option value="Clean office">Clean office</option>
            <option value="Branded gradient">Branded gradient</option>
          </Select>
          <Input placeholder="Logo URL" {...form.register('brand.logo')} />
          <Input placeholder="Brand guide URL" {...form.register('brand.brandGuide')} />
          <Input placeholder="Example scripts URL" {...form.register('brand.exampleScripts')} />
        </StepShell>
      )}

      {step === 4 && (
        <StepShell
          title="Knowledge & data sources"
          description="Share the materials we should ingest."
        >
          <Textarea
            rows={3}
            placeholder="FAQ links"
            {...form.register('knowledge.faqLinks')}
          />
          <Textarea
            rows={3}
            placeholder="Docs / PDF links"
            {...form.register('knowledge.docsLinks')}
          />
          <Textarea
            rows={3}
            placeholder="Product / service list"
            {...form.register('knowledge.productList')}
          />
          <Textarea rows={3} placeholder="Policies" {...form.register('knowledge.policies')} />
          <Textarea
            rows={3}
            placeholder="Guardrails: what should the avatar never say?"
            {...form.register('knowledge.guardrails')}
          />
        </StepShell>
      )}

      {step === 5 && (
        <StepShell
          title="Integrations & actions"
          description="Connect your stack and define actions."
        >
          <Select {...form.register('integrations.calendarProvider')}>
            <option value="">Calendar provider</option>
            <option value="Google">Google</option>
            <option value="Outlook">Outlook</option>
            <option value="Calendly">Calendly</option>
            <option value="Other">Other</option>
          </Select>
          <Select {...form.register('integrations.crm')}>
            <option value="">CRM</option>
            <option value="HubSpot">HubSpot</option>
            <option value="Salesforce">Salesforce</option>
            <option value="Zoho">Zoho</option>
            <option value="None">None</option>
            <option value="Other">Other</option>
          </Select>
          <Input
            placeholder="Email/SMS provider (optional)"
            {...form.register('integrations.messaging')}
          />
          <Input
            placeholder="Desired actions (comma separated)"
            {...form.register('integrations.actions', {
              setValueAs: (value) =>
                value
                  .split(',')
                  .map((item: string) => item.trim())
                  .filter(Boolean)
            })}
          />
          <Input
            placeholder="Technical contact info"
            {...form.register('integrations.technicalContact')}
          />
        </StepShell>
      )}

      {step === 6 && (
        <StepShell
          title="Review & submit"
          description="Confirm the details below before submitting."
        >
          <ReviewCard payload={summary} />
        </StepShell>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button type="button" variant="ghost" onClick={goBack} disabled={step === 1}>
          Back
        </Button>
        {step < totalSteps ? (
          <Button type="button" onClick={goNext}>
            Continue
          </Button>
        ) : (
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit intake'}
          </Button>
        )}
      </div>
    </form>
  );
}

const stepFieldMap: Record<number, (keyof IntakePayload)[]> = {
  1: ['business'],
  2: ['useCase'],
  3: ['brand'],
  4: ['knowledge'],
  5: ['integrations'],
  6: ['business', 'useCase', 'brand', 'knowledge', 'integrations']
};
