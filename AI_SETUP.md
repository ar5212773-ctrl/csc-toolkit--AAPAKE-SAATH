# CSC AI Assistant setup

The assistant sends signed-in users' questions to ChatGPT through the OpenAI API and Supabase Edge Function. A ChatGPT app subscription is separate and does not include API access. OpenAI API usage may be billed separately. Keep the OpenAI API key in Supabase secrets; never add it to `config.js` or frontend code.

1. In Supabase SQL Editor, run the `ai_usage_events` table and `consume_ai_usage` function block at the end of `supabase.sql`.
2. Create an OpenAI API key and configure billing/usage limits for the OpenAI project.
3. In Supabase Dashboard, open **Edge Functions → Secrets** and add `OPENAI_API_KEY` with that key.
4. From the workspace root, deploy the function:

   ```powershell
   npx --yes supabase@latest functions deploy ai-assistant --project-ref YOUR_PROJECT_REF
   ```

5. Publish the static website changes.

The endpoint verifies the user's Supabase session. Regular accounts need an active 30-day trial or subscription; an account with the trusted `app_metadata.role = "owner"` claim bypasses that access check. All accounts, including the owner, remain subject to limits of 5 requests per minute and 30 per day. There is no 2,000-character question cap; the endpoint rejects request bodies larger than 64 KiB. Questions are not stored by CSC Toolkit, but are sent to OpenAI for processing; regular users see a privacy and safety notice, while the owner does not. The model is `gpt-6-luna` with low reasoning effort and a maximum answer size enforced by the endpoint.
