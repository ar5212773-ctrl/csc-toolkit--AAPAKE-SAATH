# AI saved messages and feedback setup

## Included
- A **Save this AI message** button appears after each successful AI answer.
- The question, answer and language are stored only after the user clicks Save.
- Row Level Security restricts saved messages to their owner.
- The `site-feedback` Edge Function verifies the signed-in user and stores feedback.
- Only trusted owner accounts can read the feedback inbox.

## 1. Apply database changes
Open Supabase Dashboard → SQL Editor → New query. Run the updated `supabase.sql` file from this repository. It adds the saved-message table and owner-only feedback inbox policy.

## 2. Deploy the feedback function
From the repository root, run:

```powershell
npx --yes supabase@latest login
npx --yes supabase@latest link --project-ref sldgizsowwxvxwqomqpz
npx --yes supabase@latest functions deploy site-feedback
```

Supabase provides the standard `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` function secrets. Never put the service-role key in browser code.

## 3. Test
1. Sign in, ask the AI a question, then click **Save this AI message**.
2. Submit a feedback message from the footer.
3. Sign in with the trusted owner account and click **Refresh inbox** in the Feedback section.

Feedback is stored in the private inbox; email alerts are not configured by this implementation.
