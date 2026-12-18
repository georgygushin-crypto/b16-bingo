# Email accounts

Email OTP login is enabled. NotiSend SMTP and both Confirm sign up and Magic link templates were configured in Supabase; the owner confirmed receipt of a code (in Spam). Delivery to other recipients and end-to-end sign-in still require verification. SMTP credentials must remain in Supabase settings, never in this repository.

History contains user-saved game results and watched episodes. RLS restricts profiles/history to auth.uid() = user_id. Room expiry does not delete personal history.
