'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

import { SectionHeading } from '@/components/section-heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { pricingPlans, setupFeeRange } from '@/config/pricing';

function formatMinutes(value: number) {
  return new Intl.NumberFormat('en-US').format(value);
}

export default function PricingPage() {
  const [sessionsPerDay, setSessionsPerDay] = useState(12);
  const [minutesPerSession, setMinutesPerSession] = useState(6);

  const estimate = useMemo(() => {
    const monthlyMinutes = sessionsPerDay * minutesPerSession * 30;
    const recommended =
      pricingPlans.find((plan) => monthlyMinutes <= plan.includedMinutes) ??
      pricingPlans[pricingPlans.length - 1];

    return {
      monthlyMinutes,
      recommended
    };
  }, [sessionsPerDay, minutesPerSession]);

  return (
    <main className="bg-night text-textDark">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-24">
        <SectionHeading
          eyebrow="Pricing"
          title="Usage-based pricing that tracks Akool runtime."
          description="White-glove setup plus flexible minutes keeps costs transparent as you scale."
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
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white">Implementation & Avatar Build</h3>
            <p className="mt-2 text-sm text-textMutedDark">
              One-time setup fee range: ${setupFeeRange.min.toLocaleString()}–$
              {setupFeeRange.max.toLocaleString()} (based on integrations + complexity)
            </p>
            <p className="mt-4 text-sm text-textMutedDark">
              Akool runtime minutes are the primary cost driver, so your monthly plan includes a
              block of minutes with simple overage pricing.
            </p>
            <p className="mt-4 text-xs text-textMutedDark">
              Akool runtime rates may change; Doppel plans reflect current provider costs.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white">Why minutes?</h3>
            <p className="mt-2 text-sm text-textMutedDark">
              Akool powers the live avatar stream. Minutes keep pricing aligned to real runtime
              usage instead of flat seats.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <SectionHeading
          eyebrow="Estimator"
          title="Predict your monthly runtime in seconds."
          description="Adjust sessions and average duration to see total minutes and a recommended plan."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <div className="glass-card rounded-2xl p-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-aqua">
                  Sessions / day
                </label>
                <Input
                  type="number"
                  min={1}
                  value={sessionsPerDay}
                  onChange={(event) => setSessionsPerDay(Number(event.target.value))}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-aqua">
                  Minutes / session
                </label>
                <Input
                  type="number"
                  min={1}
                  value={minutesPerSession}
                  onChange={(event) => setMinutesPerSession(Number(event.target.value))}
                />
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-white/10 bg-night/60 p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-aqua">Estimated monthly</p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {formatMinutes(estimate.monthlyMinutes)} minutes
              </p>
              <p className="mt-2 text-sm text-textMutedDark">
                Recommended plan: <span className="text-white">{estimate.recommended.name}</span>
              </p>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white">Talk to Sales</h3>
            <p className="mt-2 text-sm text-textMutedDark">
              We will tailor your plan, avatar, and integrations around your usage profile.
            </p>
            <Button asChild className="mt-6">
              <Link href="/intake?demo=true">Schedule a call</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
