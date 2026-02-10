# 122 Estates (EkDoDo)

Premium-but-approachable real estate website + lead capture + scraper-ready API.

## Quick start

1. Install deps: `npm install`
2. Create env: `cp .env.example .env.local`
3. Update `NEXT_PUBLIC_WHATSAPP_NUMBER` and other env values.
4. Run: `npm run dev`

## Lead capture setup

This project sends leads to a Google Sheet via a webhook and optionally stores them in Supabase.

### Option A: Google Sheets webhook (recommended)

1. Create a Google Sheet with a header row:
   - `createdAt`, `fullName`, `phone`, `email`, `intent`, `propertyType`, `budget`, `locality`, `message`, `source`
2. Open **Extensions → Apps Script** and paste:

```javascript
function doPost(e) {
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  const body = JSON.parse(e.postData.contents || '{}');
  const requestSecret = body.secret;

  if (secret && requestSecret !== secret) {
    return ContentService.createTextOutput('Unauthorized').setMimeType(ContentService.MimeType.TEXT).setResponseCode(401);
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sheet.appendRow([
    body.createdAt,
    body.fullName,
    body.phone,
    body.email,
    body.intent,
    body.propertyType,
    body.budget,
    body.locality,
    body.message,
    body.source
  ]);

  return ContentService.createTextOutput('ok');
}
```

3. Deploy **New deployment → Web app**.
4. Set `GOOGLE_SHEETS_WEBHOOK_URL` to the Web App URL.
5. Optional: Set a secret in Apps Script **Project Properties** as `SECRET`, then set `GOOGLE_SHEETS_SHARED_SECRET` in `.env.local`.

### Option B: Supabase (optional)

1. Create a project and a `leads` table.
2. Schema example:

```sql
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  intent text,
  property_type text,
  budget text,
  locality text,
  message text,
  source text,
  created_at timestamptz default now()
);
```

3. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.

## Scraper API

The scraper endpoint is available at `GET /api/scrape`. Configure your targets in `SCRAPE_TARGETS_JSON`.

Example:

```json
[
  {
    "name": "Housing",
    "url": "https://www.housing.com/in/buy/gurgaon",
    "itemSelector": ".css-...",
    "titleSelector": ".css-...",
    "priceSelector": ".css-...",
    "locationSelector": ".css-...",
    "linkSelector": "a"
  }
]
```

The endpoint returns a JSON array of listings. Update selectors per site once you finalize the HTML structure you have permission to scrape.

## Deploying to Vercel

- Push to GitHub and import the repo into Vercel.
- Add env variables in Vercel project settings.
- Deploy.

## Customizing copy

All copy lives in `app/page.tsx`. Replace contact details and add testimonials as you gather them.
