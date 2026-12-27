# Deploy `tekron-leaderboard` to Vercel

1. Push this repository to its own GitHub repository.
2. In Vercel, click **Add New → Project** and import this repo.
3. Keep **Root Directory** as `/`.
4. Add **ONLY** the 3 public variables from `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_EVENT_SLUG=all`
   *(Do NOT add `SUPABASE_SERVICE_ROLE_KEY` or `PIN_SESSION_SECRET`!)*
5. Click **Deploy**.
6. *(Optional)* Add custom domain `live.tekron.college.edu`.

## Routes
- `/` — Live 5-Event Overview Grid
- `/tv?rotate=15&event=all` — Stage/Hallway Kiosk Wallboard
- `/event/[slug]` — Full Standings per Event
- `/team/[code]` — Cross-Event Team Lookup (zero PII)
- `/standings` — Overall Festival Championship
- `/podium` — Top-3 Ceremony Podium
