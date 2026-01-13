import { redirect } from 'next/navigation';

import { SectionHeading } from '@/components/section-heading';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { type IntakeSubmission } from '@/lib/supabase/types';

async function getSubmissions(): Promise<IntakeSubmission[]> {
  const { data, error } = await supabaseAdmin
    .from('intake_submissions')
    .select('id, created_at, status, payload')
    .order('created_at', { ascending: false });

  if (error || !data) {
    return [];
  }

  return data as IntakeSubmission[];
}

export default async function AdminPage({
  searchParams
}: {
  searchParams?: { token?: string };
}) {
  const adminToken = process.env.ADMIN_PASSWORD;
  if (!adminToken || searchParams?.token !== adminToken) {
    redirect('/');
  }

  const submissions = await getSubmissions();

  return (
    <main className="bg-night text-textDark">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-24">
        <SectionHeading
          eyebrow="Admin"
          title="Intake submissions"
          description="Review incoming onboarding requests and update status in Supabase."
        />
        <div className="mt-10 grid gap-6">
          {submissions.length === 0 ? (
            <div className="glass-card rounded-2xl p-6">
              <p className="text-sm text-textMutedDark">No submissions yet.</p>
            </div>
          ) : (
            submissions.map((submission) => (
              <div key={submission.id} className="glass-card rounded-2xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-textMutedDark">{submission.id}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-aqua">
                      {submission.status}
                    </p>
                  </div>
                  <p className="text-xs text-textMutedDark">
                    {new Date(submission.created_at).toLocaleString()}
                  </p>
                </div>
                <pre className="mt-4 overflow-x-auto text-xs text-textMutedDark">
{JSON.stringify(submission.payload, null, 2)}
                </pre>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
