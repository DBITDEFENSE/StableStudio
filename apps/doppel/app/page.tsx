'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

import { Section } from '@/components/section';
import { SectionHeading } from '@/components/section-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { pricingPlans, setupFeeRange } from '@/config/pricing';

const useCases = [
  {
    title: 'Receptionist',
    description: 'Welcome visitors, answer FAQs, and route requests 24/7.'
  },
  {
    title: 'Sales Rep',
    description: 'Qualify leads, capture intent, and schedule demos instantly.'
  },
  {
    title: 'Support Agent',
    description: 'Deflect tickets and escalate with full context.'
  },
  {
    title: 'Trainer',
    description: 'Onboard new customers with guided walkthroughs.'
  }
];

const steps = [
  'Discovery workshop and scope definition',
  'Knowledge ingestion + tone calibration',
  'Avatar build + visual brand alignment',
  'Integrations, guardrails, and actions',
  'Launch, QA, and ongoing optimization'
];

const faqs = [
  {
    question: 'Is this a chatbot?',
    answer:
      'No. Doppel delivers a real-time avatar experience with presence and action workflows.'
  },
  {
    question: 'How does it learn my business?',
    answer:
      'We ingest your docs, FAQs, and product data, then validate responses with you.'
  },
  {
    question: 'Can it book appointments and capture leads?',
    answer:
      'Yes. Doppel supports booking, lead capture, follow-up messaging, and handoffs.'
  },
  {
    question: 'What if it does not know something?',
    answer:
      'It safely escalates to your team or asks for clarification based on your guardrails.'
  },
  {
    question: 'How is pricing calculated (minutes)?',
    answer:
      'Akool runtime minutes are the main variable cost, so plans include minutes and overage.'
  },
  {
    question: 'How long does onboarding take?',
    answer: 'Typical launches run 2-4 weeks depending on integrations.'
  },
  {
    question: 'What integrations do you support?',
    answer: 'Calendars, CRMs, and messaging platforms via API or webhooks.'
  },
  {
    question: 'Is this secure?',
    answer: 'Yes. We use least-privilege access, logging, and secure data handling.'
  }
];

export default function HomePage() {
  return (
    <main className="bg-night text-textDark">
      <section className="relative overflow-hidden bg-hero pb-24 pt-24">
        <div className="hero-aurora">
          <div className="hero-blob" />
          <div className="hero-blob" />
          <div className="hero-blob" />
          <div className="noise-overlay" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-6">
          <Badge className="w-fit">Live signal</Badge>
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-aqua">
                Doppel — Your business, duplicated.
              </p>
              <h1 className="text-4xl font-semibold text-white md:text-5xl">
                Meet Doppel. Your live AI avatar for sales, support, and bookings.
              </h1>
              <p className="text-lg text-textMutedDark md:text-xl">
                A branded, real-time avatar that speaks naturally, answers from your business
                knowledge, and triggers actions like scheduling and lead capture.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild>
                  <Link href="/intake?demo=true">Get a Demo</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/intake">Start Intake</Link>
                </Button>
              </div>
              <p className="text-sm text-textMutedDark">
                Chatbots were text. Voice bots were audio. Doppel is presence.
              </p>
            </div>
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm text-textMutedDark">Live demo status</p>
                <span className="inline-flex items-center gap-2 text-xs text-aqua">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-aqua" />
                  Streaming
                </span>
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-night/70 p-4">
                  <p className="text-sm text-textMutedDark">"Doppel doesn’t just chat. It takes action."</p>
                  <p className="mt-4 text-sm text-textMutedDark">
                    Live avatar sessions flow into lead capture, booking, and CRM updates in real
                    time.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-night/70 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-aqua">Latency</p>
                  <p className="mt-2 text-2xl text-white">150ms</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section className="section-grid">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="What it does"
            title="White-glove AI avatars that act like your best teammate."
            description="Doppel sets up the avatar, the knowledge, and the workflows so you can focus on outcomes."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Custom knowledge ingestion',
                description: 'We ingest docs, FAQs, and CRM data to ground responses.'
              },
              {
                title: 'Action-ready workflows',
                description: 'Booking, lead capture, and escalation built in.'
              },
              {
                title: 'Guardrails + compliance',
                description: 'Define what your avatar can and cannot say.'
              }
            ].map((item) => (
              <div key={item.title} className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-textMutedDark">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Use cases"
            title="Deploy Doppel where conversations become revenue."
            description="Reception, sales, support, and onboarding experiences that scale instantly."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {useCases.map((useCase) => (
              <div key={useCase.title} className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white">{useCase.title}</h3>
                <p className="mt-3 text-sm text-textMutedDark">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-graphite">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="How it works"
            title="High-touch implementation in five focused steps."
            description="Built for small business. Designed for developers."
          />
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {steps.map((step, index) => (
              <li key={step} className="glass-card rounded-2xl p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-aqua">Step {index + 1}</p>
                <p className="mt-3 text-sm text-textMutedDark">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeading
              eyebrow="Developer friendly"
              title="API-first orchestration and realtime triggers."
              description="Connect your stack with webhooks, SDKs, and integrations designed to keep you in control."
            />
            <div className="glass-card rounded-2xl p-6">
              <pre className="overflow-x-auto text-sm text-textMutedDark">
                <code>{`POST /webhooks/lead_created
{
  "session_id": "sess_123",
  "contact": "jordan@client.com",
  "intent": "book_demo"
}

SDK.on('booking_scheduled', (payload) => {
  crm.createLead(payload)
})`}</code>
              </pre>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-graphite">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Social proof"
            title="Teams launching faster with Doppel."
            description="Replace busy lines with a branded avatar that never drops a lead."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {['StudioNorth', 'OrbitCare', 'Latitude Labs'].map((logo) => (
              <div key={logo} className="glass-card flex items-center justify-center rounded-2xl p-6">
                <span className="text-sm text-textMutedDark">{logo}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              {
                quote:
                  '“We replaced two full-time receptionists while improving booking rates.”',
                name: 'Avery P., Clinic Ops'
              },
              {
                quote: '“Doppel feels like a premium concierge experience for our clients.”',
                name: 'Lina G., Agency Partner'
              }
            ].map((item) => (
              <div key={item.name} className="glass-card rounded-2xl p-6">
                <p className="text-sm text-textMutedDark">{item.quote}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.3em] text-aqua">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Pricing preview"
            title="Plans that scale with your Akool runtime."
            description="Transparent pricing with setup and usage minutes baked in."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div key={plan.id} className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-textMutedDark">{plan.description}</p>
                <p className="mt-4 text-3xl font-semibold text-white">${plan.basePrice}/mo</p>
                <p className="mt-1 text-xs text-textMutedDark">
                  Includes {plan.includedMinutes} minutes · ${plan.overagePerMinute}/min overage
                </p>
                <ul className="mt-4 space-y-2 text-sm text-textMutedDark">
                  {plan.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-textMutedDark">
            Implementation & Avatar Build: ${setupFeeRange.min.toLocaleString()}–$
            {setupFeeRange.max.toLocaleString()} one-time.
          </p>
        </div>
      </Section>

      <Section className="bg-graphite">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="FAQ"
            title="Everything you need to know."
            description="Built for clarity and confidence."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question} className="glass-card rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-white">{faq.question}</h3>
                <p className="mt-3 text-sm text-textMutedDark">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Ready to deploy your live avatar?
            </h2>
            <p className="text-base text-textMutedDark md:text-lg">
              Get white-glove onboarding and launch in weeks, not months.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link href="/intake?demo=true">Get a Demo</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/intake">Start Intake</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </Section>
    </main>
  );
}
