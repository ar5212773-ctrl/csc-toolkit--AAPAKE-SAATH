# CSC Toolkit feedback

Feedback is saved to `public.feedback_messages`. The website shows an owner-only inbox at the bottom of the Feedback section; users cannot read that inbox.

1. Run the `feedback_messages` table and owner-read policy block in `supabase.sql` in the Supabase SQL Editor.
2. Deploy the Edge Function from the workspace root:

   ```powershell
   npx --yes supabase@latest functions deploy site-feedback --project-ref YOUR_PROJECT_REF
   ```

3. Publish the static website files. Feedback submission is enabled in `config.js`.
4. Sign in with an account whose trusted Supabase `app_metadata.role` is `owner`, scroll to Feedback, and use **Refresh inbox** to see recent submissions.

Email alerts are optional. To send them as well, configure `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `ADMIN_NOTIFICATION_EMAIL` as Supabase Edge Function secrets. Without those secrets, feedback is still saved and appears in the owner inbox.
