# Email accounts

Account UI and private history tables are prepared. EMAIL_ENABLED=false in src/account.js until SMTP is configured. Choose a free SMTP provider, verify the sender and configure Supabase Auth > SMTP. In the Magic Link email template include {{ .Token }}. Set the site URL to https://georgygushin-crypto.github.io/b16-bingo/. Test code delivery and sign-in before enabling the flag and rebuilding.

History is personal user-saved game results, not an anti-cheat leaderboard. It contains own board and marks, season/episode and watched status, never chat or guest credentials. Room deletion does not delete personal history. RLS restricts profiles/history to auth.uid()=user_id.
