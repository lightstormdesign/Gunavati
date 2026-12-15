# Putting Gunavati's site online

A plain-English walkthrough. Everything runs on **her own Cloudflare account**, so she owns it outright. The free plan covers it. Plan on about an hour the first time.

You'll need:
- a Cloudflare account (free) at dash.cloudflare.com
- access to the GitHub repo `lightstormdesign/Gunavati`
- her domain, **gunavati.com** (what she asked for), and the login for wherever it was bought. If she doesn't own it yet, Cloudflare sells domains at cost: **Domain Registration → Register Domains**. Buying it there means DNS is already set up for step 5.

---

## 1. Connect the site to Cloudflare

1. In Cloudflare, go to **Workers & Pages → Create → Import a repository**.
2. Connect GitHub and pick **lightstormdesign/Gunavati**.
3. Fill in the build settings:
   - **Project name:** `gunavati-website`
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** `/` (leave it empty)
   - **Production branch:** `main`
4. Click **Deploy**. A few minutes later you'll have a working address like `gunavati-website.<account>.workers.dev`. That's the preview link to send her.

From then on, every change pushed to `main` (including her own edits made at `/edit`) redeploys automatically.

The site works at this point. Until the steps below are done, the forms open a pre-filled email to her instead of sending, so no message is ever lost.

## 2. Make the forms send email (Resend)

1. Create a free account at resend.com.
2. **Domains → Add domain.** Add the domain the emails will come from (her own domain, or lightstorm.co). Add the DNS records Resend shows you in Cloudflare (**her domain → DNS → Add record**), then wait for it to say *Verified*.
3. **API Keys → Create API key** (sending access). Copy it.
4. In Cloudflare: **Workers & Pages → gunavati-website → Settings → Variables and Secrets → Add**
   - Type **Secret**, name `RESEND_API_KEY`, and paste the key.
5. If you're sending from her own domain, change `FORM_FROM` in `wrangler.jsonc` to something like `Gunavati <hello@herdomain.com>`. It must be on the domain you verified. Commit that change.

Booking requests and contact messages go to `gunavatidevi@gmail.com` (`CONTACT_TO` and `BOOKING_TO` in `wrangler.jsonc`). Every visitor also gets a short, warm reply from her ("Aloha … Thank you for reaching out …").

## 3. Switch on the newsletter list (D1)

1. Cloudflare → **Storage & Databases → D1 → Create database**, and name it `gunavati-list`.
2. Copy its **Database ID**.
3. In `wrangler.jsonc`, replace the commented D1 lines near the bottom with:
   ```jsonc
   "d1_databases": [{ "binding": "DB", "database_name": "gunavati-list", "database_id": "PASTE-ID-HERE" }]
   ```
   Commit that change. The table creates itself on the first sign-up.
4. Add a secret named `ADMIN_KEY` (same place as step 2.4). It's a password you choose for her list page. Give it to her privately.

She can now go to **herdomain.com/admin**, enter that password, and see everyone who signed up, with a button to download the list as a spreadsheet (CSV) for her email tool.

Until D1 is connected, each sign-up is emailed to her instead (once Resend is working).

## 4. Let her edit the words herself (/edit)

1. On GitHub: **Settings → Developer settings → OAuth Apps → New OAuth App**
   - **Homepage URL:** `https://herdomain.com`
   - **Authorization callback URL:** `https://herdomain.com/api/callback`
2. Copy the **Client ID**, then generate a **Client secret** and copy it too.
3. In Cloudflare, add two secrets: `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`.
4. Give her GitHub account write access to the repo (**repo → Settings → Collaborators**).

She goes to **herdomain.com/edit**, signs in with GitHub, changes the text, and presses Publish. The site updates in a couple of minutes.

(Testing on the workers.dev address first? Use that address in step 1, then switch it to her domain later.)

## 5. Connect her domain

**If her domain's DNS is already on Cloudflare:**
Workers & Pages → gunavati-website → **Settings → Domains & Routes → Add → Custom domain**. Enter `herdomain.com`, then add `www.herdomain.com` too. Cloudflare sets up the records and the security certificate for you.

**If the domain is with GoDaddy, Namecheap, Squarespace, etc.:**
1. Cloudflare → **Add a domain**, enter her domain, choose the Free plan.
2. Cloudflare shows two **nameservers**. Log in where the domain was bought, find *Nameservers*, choose *Custom*, and paste in Cloudflare's two.
3. Wait (usually under an hour, sometimes up to a day). Cloudflare emails when it's active.
4. Then follow the "already on Cloudflare" steps above.

⚠️ If she has email on that domain (for example through Google Workspace), check that Cloudflare copied the MX records during step 1 before switching the nameservers.

## 6. Optional: spam protection (Turnstile)

The forms already have a hidden honeypot trap. If spam ever gets through:
1. Cloudflare → **Turnstile → Add site** and add her domain.
2. Put the **site key** in `frontend/src/data/site.js` (`TURNSTILE_SITE_KEY`). It's public, so this is fine. Commit it.
3. Add the **secret key** as a secret named `TURNSTILE_SECRET`.

## 7. Online booking

When she chooses a booking tool (Calendly, Acuity, etc.), paste its embed link into **/edit → Contact & Book → Booking embed link**. The booking page then shows her calendar in place of the request form.

---

### Secrets checklist

All of these go in Cloudflare (**Settings → Variables and Secrets**). Never put them in the code or in GitHub.

| Name | What it's for | Needed? |
|---|---|---|
| `RESEND_API_KEY` | sends form emails | yes |
| `ADMIN_KEY` | password for /admin | yes, with D1 |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | the /edit sign-in | for self-editing |
| `TURNSTILE_SECRET` | spam check | optional |

### If something's wrong

- **Forms open an email instead of sending:** `RESEND_API_KEY` is missing, or the `FORM_FROM` domain isn't verified in Resend.
- **/admin says the list isn't switched on:** the D1 block in `wrangler.jsonc` hasn't been added yet (step 3).
- **/edit sign-in fails:** the OAuth callback URL must exactly match the address you're on, ending in `/api/callback`.
- **A page shows old text:** check the deploy finished under Workers & Pages → Deployments, then hard-refresh.
