# Carshalton Pub Golf

A live scorecard for the SM postcode pub golf tour. Everyone opens the same link on their phone, signs in once, and sees the same scores live.

- **This hole**: the current pub, a countdown ring, and a card per player to log their drink (searchable UK drinks list, or type your own) with a photo, mark it finished and putted out, and add forfeit shots.
- **Leaderboard**: fewest forfeits wins, drinks finished breaks a tie, plus a scorecard for every hole.
- **Stats**: totals, fastest drink, average drink time per player, pace at each pub against the time limit, forfeits, and drinks by type.
- **Route**: set the date, tee-off time and minutes per pub; add, rename, reorder or remove pubs on the day; map links for each.
- **Drinks book**: every drink and forfeit shot per player, with photos.

Double-ups are flagged as you type (drinks already had are struck through in the list), and moving to the next pub lists anyone who ran out of time, finished late or didn't putt out.

It's a static site on GitHub Pages with a free Supabase project for sign-in, data and photos.

## Setup (about 15 minutes, all free)

### 1. Supabase
1. Sign up at [supabase.com](https://supabase.com/dashboard) and create a project on the free plan (region: London).
2. *SQL Editor* > *New query*: paste `setup.sql` and click *Run*.
3. *Authentication* > *Sign In / Providers*: turn **off** "Allow new users to sign up" (keep Email enabled). Also turn off "Confirm email".
4. *Authentication* > *Users* > *Add user* > *Create new user*, four times, ticking *Auto Confirm User*:
   - `marc@pubgolf.example.com`, `conor@pubgolf.example.com`, `steve@pubgolf.example.com`, `garry@pubgolf.example.com`
   - give each a password and send it to that player. No emails are sent to these addresses.
   - (If you'd rather use another made-up domain, change `domain` in `config.js` to match.)
5. *Authentication* > *URL Configuration*: set *Site URL* to your site's address (for example `https://pubgolf.yourdomain.com`).
6. *Project Settings* > *API*: copy the **Project URL** and the **publishable** (or `anon`) key into `config.js`.

### 2. GitHub Pages
1. *Settings* > *Pages* > *Build and deployment*: *Deploy from a branch*, branch `main`, folder `/ (root)`.
2. Custom domain (optional): enter e.g. `pubgolf.yourdomain.com`, then at your DNS provider add a `CNAME` record for `pubgolf` pointing to `<your-github-username>.github.io`. Tick *Enforce HTTPS* once it's offered.

On a phone, open the site and use *Add to Home Screen* so it opens like an app.

## Editing the drinks list
`drinks.js` holds the list, grouped by type. Add or remove names freely.

## Resetting for next year
In Supabase *Table Editor* > `kv`, delete all rows, and empty the `photos` bucket in *Storage*.
