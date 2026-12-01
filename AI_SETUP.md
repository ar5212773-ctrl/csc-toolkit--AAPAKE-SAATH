# CSC AI Assistant setup

The assistant sends signed-in users' questions to OpenAI through the Supabase Edge Function. The OpenAI API key must stay in Supabase secrets; never add it to `config.js` or frontend code.

1. In Supabase SQL Editor, run the `ai_usage_events` table and `consume_ai_usage` function block at the end of `supabase.sql`.
2. Create an OpenAI API key and configure billing/usage limits for the OpenAI project.
3. In Supabase Dashboard, open **Edge Functions → Secrets** and add `OPENAI_API_KEY` with that key.
4. From the workspace root, deploy the function:

   ```powershell
   npx --yes supabase@latest functions deploy ai-assistant --project-ref YOUR_PROJECT_REF
   ```

5. Publish the static website changes.

The endpoint verifies the user's Supabase session, requires an active 30-day trial or subscription, and limits each account to 5 requests per minute and 30 per day. Questions are not stored by CSC Toolkit, but are sent to OpenAI for processing; users are warned not to submit passwords, OTPs, PINs, or financial credentials. The model is `gpt-6-luna` with low reasoning effort and a maximum answer size enforced by the endpoint.
