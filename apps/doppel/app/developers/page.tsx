import { SectionHeading } from '@/components/section-heading';

export default function DevelopersPage() {
  return (
    <main className="bg-night text-textDark">
      <section className="mx-auto max-w-5xl px-6 pb-20 pt-24">
        <SectionHeading
          eyebrow="Developers"
          title="Built for small business. Designed for developers."
          description="API-first avatar orchestration with events, webhooks, and action contracts."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white">Webhooks</h3>
            <ul className="mt-4 space-y-2 text-sm text-textMutedDark">
              <li>lead_created</li>
              <li>booking_scheduled</li>
              <li>handoff_requested</li>
            </ul>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white">Actions contract</h3>
            <p className="mt-2 text-sm text-textMutedDark">
              Doppel sends structured action payloads. Your backend confirms execution and
              returns status updates for the avatar to relay.
            </p>
          </div>
        </div>
        <div className="mt-8 glass-card rounded-2xl p-6">
          <pre className="overflow-x-auto text-sm text-textMutedDark">
            <code>{`import { DoppelClient } from '@doppel/sdk'

const client = new DoppelClient({ apiKey: process.env.DOPPEL_API_KEY })

client.on('lead_created', async (payload) => {
  await crm.upsertLead(payload)
})`}</code>
          </pre>
        </div>
      </section>
    </main>
  );
}
