// Supabase Edge Function: `hello`
// Returns the signed-in user's email. Demonstrates the withSupabase pattern.
//
// Deploy:
//   supabase functions deploy hello
//
// Invoke from the SPA (already signed in):
//   const { data, error } = await supabase.functions.invoke('hello')
//   console.log(data) // { message: '…', user: 'you@example.com' }
//
// Runtime: Deno (npm: prefix lets us import from npm).
// Env vars are injected automatically when deployed to Supabase:
//   SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, SUPABASE_JWKS_URL

import { withSupabase } from 'npm:@supabase/server';

export default {
  fetch: withSupabase({ auth: 'user' }, async (_req, ctx) => {
    // ctx.supabase is RLS-scoped to the calling user.
    // ctx.supabaseAdmin bypasses RLS — only use for genuinely admin-only writes.
    const { data, error } = await ctx.supabase.auth.getUser();

    if (error || !data.user) {
      return Response.json({ error: 'Not signed in' }, { status: 401 });
    }

    return Response.json({
      message: 'hello from Supabase Edge Functions',
      user: data.user.email,
      role: (data.user.user_metadata as Record<string, unknown> | null)?.role ?? null,
      receivedAt: new Date().toISOString(),
    });
  }),
};
