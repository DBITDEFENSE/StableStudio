import { IntakeForm } from '@/components/intake/IntakeForm';
import { SectionHeading } from '@/components/section-heading';

export default function IntakePage() {
  return (
    <main className="bg-night text-textDark">
      <section className="mx-auto max-w-3xl px-6 pb-20 pt-24">
        <SectionHeading
          eyebrow="Onboarding"
          title="Let’s build your live avatar."
          description="Guided onboarding across focused steps with autosave enabled."
        />
        <div className="mt-10">
          <IntakeForm />
        </div>
      </section>
    </main>
  );
}
