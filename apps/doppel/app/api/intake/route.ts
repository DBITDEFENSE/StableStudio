import { NextResponse } from 'next/server';

import { intakeSchema } from '@/lib/intake/schema';
import { supabaseAdmin } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = intakeSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('intake_submissions')
    .insert({
      payload: parsed.data,
      status: 'new'
    })
    .select('id')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ id: data.id });
}
