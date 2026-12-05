# AI Assistant and Image Converter Setup

## AI assistant request flow

1. The user signs in through Supabase Auth in the browser.
2. The browser obtains the current user's Supabase access token. Near-expiry sessions are refreshed before use.
3. The browser calls `/functions/v1/ai-assistant` with the user JWT in `Authorization: Bearer <user-access-token>` and the project's public anon key in the `apikey` header.
4. The Edge Function extracts and verifies the user through Supabase Auth, checks the account's active subscription or server-managed 30-day trial, then applies the per-account AI quota.
5. The function calls the OpenAI Responses API using the server-only `OPENAI_API_KEY` secret. The provider key is never sent to the browser.
6. The browser receives the answer and stores it in `ai_saved_messages` for the authenticated user's own account under Row Level Security.

## Deploy the AI fix

The source-code fix does not automatically update an already deployed Supabase Edge Function. From the project directory, install/use the Supabase CLI and link the existing Supabase project, then run:

```bash
supabase login
supabase link --project-ref sldgizsowwxvxwqomqpz
supabase secrets set OPENAI_API_KEY=your_openai_api_key
supabase functions deploy ai-assistant
```

The function expects Supabase's server-provided `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` environment variables. Keep the OpenAI key and service-role key in Supabase secrets only. Never add either to `config.js`, browser JavaScript, or Git.

The function should keep JWT verification enabled. It independently calls Supabase Auth with the user's bearer token before performing account-specific work. The public anon key belongs in `apikey`, not in the bearer token slot.

Also confirm the SQL in `supabase.sql` has been applied to the linked database. The AI function uses the `subscriptions`, `user_trial_periods`, and `ai_usage_events` tables plus the `consume_ai_usage(uuid)` RPC.

## AI limits

The database quota currently allows up to 5 AI requests per minute and 30 per day per user. Non-owner accounts need an active subscription or an unexpired 30-day trial. The owner role is read from trusted Supabase `app_metadata`; do not set it from user-editable metadata.

## Image converters

- **SVG to PNG** sanitizes active SVG elements and external references, renders the remaining vector artwork locally in a canvas, and exports PNG at 1×–4× scale (maximum 8192 px per side).
- **JPG to SVG** wraps the original JPG as an embedded raster image in an SVG document. It does not perform vector tracing, so the photo is not converted into editable vector paths.
- Both converters run in the user's browser; selected files are not uploaded to the AI service or Supabase.

## Deployment checklist

- Merge the pull request into `main` to publish the static-site changes through GitHub Pages.
- Deploy the updated `ai-assistant` Edge Function to Supabase using the commands above.
- Test with a normal user account and the owner account, including an expired session and a user whose 30-day trial has expired.
- Test SVG to PNG with a simple SVG and JPG to SVG with a JPEG photo.
