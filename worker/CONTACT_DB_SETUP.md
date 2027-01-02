# Contact Database (Cloudflare D1) + Resend Email Setup ($0)

Your `/contact` page submits to `POST https://jefferson-resume-ai.jeffersonqu0428.workers.dev/contact` on your existing Cloudflare Worker.

## Step 1: Create Cloudflare D1 Database (1 minute)
1. In Cloudflare Dashboard, open **Storage & Databases → D1 SQL Database → Create**.
2. Name it `jefferson-contacts` (leave location Automatic) → **Create**.
3. Open the new database → **Console** tab → paste & execute `worker/schema.sql`:
   ```sql
   CREATE TABLE IF NOT EXISTS contacts (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     name TEXT NOT NULL,
     email TEXT NOT NULL,
     topic TEXT NOT NULL DEFAULT 'General Inquiry',
     company TEXT NOT NULL DEFAULT '',
     description TEXT NOT NULL,
     source_ip TEXT NOT NULL DEFAULT '',
     user_agent TEXT NOT NULL DEFAULT '',
     created_at TEXT NOT NULL DEFAULT (datetime('now'))
   );
   CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);
   ```

## Step 2: Bind D1 to Your Existing Worker (30 seconds)
1. Open **Workers & Pages → `jefferson-resume-ai` → Settings → Bindings → + Add**.
2. Choose **D1 database**:
   - **Variable name**: `CONTACTS_DB` (exact match required)
   - **D1 database**: select `jefferson-contacts`
3. Click **Save / Deploy**.

## Step 3: Enable Free Email Alerts via Resend (Optional, 1 minute, $0)
1. Sign up free at https://resend.com (Free Tier: 3,000 emails/month, no credit card required; sign up with `Jeffersonqu0428@gmail.com` so Resend's default `onboarding@resend.dev` sender can deliver directly to your inbox without custom domain DNS!).
2. Create an API key in Resend Dashboard.
3. In Cloudflare Worker **Settings → Variables and Secrets → + Add**:
   - **Type**: `Secret` | **Name**: `RESEND_API_KEY` | **Value**: your Resend API key (`re_...`)
   - *(Optional)* **Type**: `Secret` | **Name**: `ADMIN_TOKEN` | **Value**: any strong random string if you also want to query `GET /contacts` via CLI.

## Step 4: Update Worker Code
1. Open `jefferson-resume-ai` → **Edit code** → replace `src/index.js` with the latest `worker/gemini-proxy.js` → click **Deploy**.

## Viewing Submitted Contacts Anytime
- Open **Cloudflare Dashboard → D1 → `jefferson-contacts` → Tables → `contacts`** to browse all stored messages visually.
