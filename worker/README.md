# Offering counter (Cloudflare Workers + D1)

A small backend that keeps two numbers:

- **letters**: letters offered on the site
- **visitors**: browsers that have offered at least one letter

It never receives letter text, titles or names. When a letter is offered, the site sends one
small request containing two random identifiers:

```json
{ "submissionId": "<random id for this letter>", "visitorId": "<random id kept in this browser>" }
```

Everything runs on Cloudflare's free plan. If the counter is down or not configured, the site
works exactly as before.

## How it works

| Concern | How it is handled |
| --- | --- |
| Counting each letter once | The site creates a new `submissionId` for every letter and reuses it if it has to retry. The Worker stores recent ids and ignores repeats. |
| Counting each browser once | The site keeps a random `visitorId` in `localStorage`. The Worker stores only a keyed hash of it, so the database can't be matched to a browser. |
| Atomic updates | The record and its counter are written in one D1 transaction, so the totals always match the records. Tested with 30 simultaneous copies of one letter: it was counted once. |
| Input validation | The body must be at most 200 bytes and contain exactly those two fields, each a version 4 UUID. Anything else gets `400` without touching the database. |
| Abuse prevention | Only the origins in `ALLOWED_ORIGINS` are accepted. Each network address may send 20 letters per 10 minutes, after which it gets `429`. The address is stored as a keyed hash and deleted within a day. |
| Housekeeping | A daily scheduled job deletes rate-limit records and letter ids older than seven days. |
| Logging | The Worker logs nothing, and Cloudflare's Workers Logs are turned off in `wrangler.jsonc`. |

The `Origin` check stops other websites from sending counts from their visitors' browsers.
Scripts outside a browser can fake that header, so the per-address limit is the real protection.
For a small devotional site, the totals are a good guide rather than an exact audit.

### Endpoints

| Method and path | Purpose |
| --- | --- |
| `POST /v1/letters` | Count one offered letter. Returns `201 {"counted":true}`, or `200 {"counted":false}` for a repeat. |
| `GET /v1/stats` | Returns `{"letters": n, "visitors": n}`, cached for 60 seconds. |

`/v1/stats` can be opened by anyone who knows the address. It only shows the two totals.

### Files

```
worker/
├── wrangler.jsonc                     Worker settings, database binding, allowed origins, daily job
├── migrations/0001_create_counters.sql  Database tables
├── src/index.ts                       The Worker
├── .dev.vars.example                  Local secret for development
└── package.json                       Wrangler and TypeScript only
```

On the site, the only additions are `lib/offering-counter.ts`, one call in
`components/letter/LetterExperience.tsx`, and the counter's address in the security policy in
`next.config.ts`.

## Deploying, step by step

You need a free [Cloudflare account](https://dash.cloudflare.com/sign-up) and Node.js 20 or later.
Run every command below from the `worker` folder.

### 1. Install Wrangler

```bash
cd worker
npm install
```

### 2. Sign in to Cloudflare

```bash
npx wrangler login
```

A browser window opens. Approve the access, then return to the terminal.

### 3. Create the database

```bash
npx wrangler d1 create dear-kanha
```

It prints a `database_id`. Copy it into `wrangler.jsonc`, replacing the zeros:

```jsonc
"database_id": "paste-your-id-here",
```

If Wrangler offers to add the binding to your configuration itself, you can accept instead. Then
check that the binding is still called `DB` and that only one `dear-kanha` entry exists.

### 4. Create the tables

```bash
npm run db:migrate:remote
```

Type `y` when asked to confirm. Check that it worked:

```bash
npx wrangler d1 execute dear-kanha --remote --command "SELECT * FROM counters"
```

You should see `letters` and `visitors`, both `0`.

### 5. Set the secret

The Worker uses a secret to scramble identifiers and addresses before storing them. Generate a
long random value:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then save it in Cloudflare and paste the value when prompted:

```bash
npx wrangler secret put HASH_SALT
```

Don't put this value in any file, and don't change it later: a new secret would make every
returning browser count as a new visitor.

### 6. Check the allowed origins

In `wrangler.jsonc`, `ALLOWED_ORIGINS` lists the sites allowed to send counts:

```jsonc
"ALLOWED_ORIGINS": "https://dear-kanha.vercel.app,http://localhost:3000"
```

If you add your own domain later, add it here (with `https://` and no trailing slash), then deploy
again.

### 7. Deploy the Worker

```bash
npm run deploy
```

Wrangler prints the Worker's address, for example:

```
https://dear-kanha-counter.<your-subdomain>.workers.dev
```

If this is your first Worker, Cloudflare may ask you to choose a `workers.dev` subdomain first.

Check that it responds by opening `https://dear-kanha-counter.<your-subdomain>.workers.dev/v1/stats`
in a browser. You should see `{"letters":0,"visitors":0}`.

### 8. Connect the site

In Vercel, open the project and go to **Settings → Environment Variables**, then add:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_COUNTER_URL` | `https://dear-kanha-counter.<your-subdomain>.workers.dev` |

Use the address from step 7, with no trailing slash, and apply it to **Production**.

Then redeploy: **Deployments → ⋯ → Redeploy**. The address is built into the site, so the change
only takes effect after a redeploy. It also lets the site's security policy allow this one
address.

### 9. Check it end to end

1. Open the site, write a short letter and offer it.
2. Open `/v1/stats` on the Worker again. `letters` and `visitors` should both be `1`.

## Viewing the numbers

- In a browser: `https://dear-kanha-counter.<your-subdomain>.workers.dev/v1/stats`
- From the terminal:

  ```bash
  npx wrangler d1 execute dear-kanha --remote --command "SELECT * FROM counters"
  ```

## Free plan limits

At the time of writing, the free plan includes 100,000 Worker requests a day, and D1 includes
5 million rows read, 100,000 rows written and 5 GB of storage. Check
[Workers limits](https://developers.cloudflare.com/workers/platform/limits/) and
[D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) for the current figures.

Each offered letter is one request and writes roughly five rows, so the counter can handle
somewhere around 15,000 letters a day. Rejected requests (bad input, other websites) don't touch
the database. If a daily limit is ever reached, Cloudflare refuses requests until the next day:
the letters offered meanwhile aren't counted, but the site keeps working. You can see usage in the
Cloudflare dashboard under **Workers & Pages** and **D1**.

## Running it locally

```bash
cd worker
cp .dev.vars.example .dev.vars    # on Windows: copy .dev.vars.example .dev.vars
npm run db:migrate:local
npm run dev                       # http://127.0.0.1:8787
```

Then start the site with the counter pointed at it. On macOS or Linux:

```bash
NEXT_PUBLIC_COUNTER_URL=http://127.0.0.1:8787 npm run dev
```

On Windows, put `NEXT_PUBLIC_COUNTER_URL=http://127.0.0.1:8787` in a `.env.local` file in the
project root, then run `npm run dev`. `http://localhost:3000` is already an allowed origin.

To run the daily clean-up by hand: `curl "http://127.0.0.1:8787/cdn-cgi/local/scheduled"`.

## Changing things later

- **Edit the Worker**: change `src/index.ts`, then `npm run deploy`.
- **Change the tables**: add a new numbered file in `migrations/` and run
  `npm run db:migrate:remote`. Never edit a migration that has already been applied.
- **Turn counting off**: delete `NEXT_PUBLIC_COUNTER_URL` in Vercel and redeploy. The site stops
  sending anything.
- **Reset the totals**:

  ```bash
  npx wrangler d1 execute dear-kanha --remote --command "UPDATE counters SET value = 0; DELETE FROM visitors; DELETE FROM submissions;"
  ```

- **Remove it entirely**: turn counting off as above, then `npx wrangler delete` and
  `npx wrangler d1 delete dear-kanha`.
