# TrackDesk — Train Lookup Website

A responsive website that searches a Google Sheet by **TRAIN (column A)** or **Train Name (column F)** and displays matching records, including LOCO, Station, Status and Time.

## Important: one-time Google setup

The spreadsheet URL alone does not grant the website access. This app reads the sheet securely from its server using a Google Cloud service account.

1. Open [Google Cloud Console](https://console.cloud.google.com/).
2. Create/select a project and enable **Google Sheets API**.
3. Create a **Service Account** under IAM & Admin → Service Accounts.
4. Create a JSON key for that service account and keep it private.
5. Copy the service account email (ends in `iam.gserviceaccount.com`).
6. Share the target spreadsheet with that email as **Viewer**.
7. Open the spreadsheet and identify the exact tab name at the bottom. The `gid` in the URL is not the tab name.

## Configure locally

1. Install Node.js 20 or newer.
2. Extract this ZIP and open a terminal in the project folder.
3. Copy `.env.example` to `.env.local`. Next.js automatically loads `.env.local` for local development; `.env.example` is only a template.
4. Set:
   - `GOOGLE_SHEET_ID` to the ID in your spreadsheet URL (the text between `/d/` and `/edit`).
   - `GOOGLE_SHEET_RANGE` to the exact tab name plus `!A:L`, e.g. `Train Data!A:L`. Replace `Your tab name`; it is not a literal value.
   - `GOOGLE_CLIENT_EMAIL` to the service account email.
   - `GOOGLE_PRIVATE_KEY` to the private key from the JSON key file. Keep the `BEGIN PRIVATE KEY` and `END PRIVATE KEY` lines, encode newlines as `\n`, and do not include the JSON field's trailing comma.
5. Run:

```bash
npm install
npm run dev
```

6. Open http://localhost:3000 and select **Enter train lookup** to open the search workspace. Use **Home** in the lookup header to return. Restart the dev server after changing `.env.local`.

Keep `.env.local` private. Never copy real service-account credentials into `.env.example` or commit them.

## Deploy globally with Vercel

1. Push this folder to a private GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Vercel does not read your local `.env.local`. In Vercel → Project → Settings → Environment Variables, add the four server-side variables for **Production** (and **Preview** too if you are testing a preview deployment):
   - `GOOGLE_SHEET_ID`
   - `GOOGLE_SHEET_RANGE`
   - `GOOGLE_CLIENT_EMAIL`
   - `GOOGLE_PRIVATE_KEY`
4. Optionally add `NEXT_PUBLIC_REFRESH_MS` (default 10000).
5. Redeploy after adding or changing environment variables. Vercel provides a public `*.vercel.app` URL. Add a custom domain in project settings if desired.

Do not commit `.env.local`, service-account JSON files, or private keys to GitHub.

## Search and refresh behaviour

- Search matches text in column A (TRAIN) **or** column F (Train Name), case-insensitively.
- Partial text matches are supported; for example `WDSG` can match a longer train name.
- After entering at least two characters, up to eight matching train-name suggestions appear in the search field.
- All matching rows are displayed, not just the first one.
- The page rechecks the current search every 10 seconds by default. Change `NEXT_PUBLIC_REFRESH_MS` to adjust this.
- The API applies a short 5-second per-instance cache to reduce repeated Sheets API calls.
- Use **Settings** in the navigation drawer to choose a light or dark theme and small, default, or large display text. Dark is the default theme; preferences are saved in the browser.
- Fields are read by column position based on the provided screenshot: A TRAIN, B DIV, C UP/DN, D BD No, E SI No, F Train Name, G LOCO, H Station, I Status, J Time, K Remarks, L FOISID.

## Troubleshooting

- **403 / permission denied:** share the spreadsheet with the service account email and ensure the Sheets API is enabled.
- **Unable to parse range / 400:** set the exact tab name in `GOOGLE_SHEET_RANGE`. The URL `gid` is not accepted as an A1 range name.
- **No matches:** confirm the tab contains the expected A:L columns and that row 1 is the header.
- **Private key error / `DECODER routines::unsupported`:** set `GOOGLE_PRIVATE_KEY` to only the PEM `private_key` value from the service-account JSON, including its BEGIN/END lines. Use actual line breaks or literal `\n` sequences; do not use the full JSON file. In Vercel, redeploy after changing it.
- **Google Sheets is not configured:** locally, check all four `GOOGLE_*` variables in `.env.local` and restart the dev server. On Vercel, verify the missing variable names reported by the API in the same project and deployment environment, then redeploy.

## Data and privacy

The browser never receives Google service-account credentials. The API returns only matching rows. The application is read-only and does not modify the spreadsheet.
