# Booking form integrations

The public pages remain statically prerendered. Booking submissions use one
serverless Next.js route so provider credentials never reach the browser.

## Required accounts and configuration

1. **Resend**
   - Verify the sender domain in Resend and create an API key.
   - Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` to that verified sender.
   - `BOOKING_ADMIN_EMAIL` is the clinic inbox that receives new requests.
2. **Google Sheets**
   - Enable the Google Sheets API and create a service account.
   - Set `GOOGLE_SERVICE_ACCOUNT_EMAIL` and
     `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`.
   - Share the target spreadsheet with the service-account email as an Editor.
   - Set `GOOGLE_SHEETS_SPREADSHEET_ID`. Create a worksheet named `Bookings`
     (or set `BOOKING_SHEET_NAME` to another tab name).
   - The route writes a header row on the first submission if the tab is empty.
3. **Upstash Redis**
   - Create a Redis database and set `UPSTASH_REDIS_REST_URL` and
     `UPSTASH_REDIS_REST_TOKEN`.
   - Generate `RATE_LIMIT_HASH_SECRET` locally, for example with:
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - Redis provides a shared limit of five requests per hour per IP and
     idempotency protection for retries.

Copy `.env.example` to `.env.local` for local development and fill in real
values. Add the same variables to the production deployment's server-side
environment settings. Never commit `.env.local`, expose these values through
`NEXT_PUBLIC_*`, or use real patient information for integration testing.

The route also validates the request origin, caps request bodies, validates
service/date/time/contact fields on the server, and uses a honeypot field.
Emails and spreadsheet rows contain the submitted contact details and request;
the optional note is limited to 160 characters. The form asks patients not to
include private health information. A submission is a request only, not a
confirmed appointment.

After configuration, `npm run build` should list the website pages as static
routes and `/api/booking` as the serverless submission endpoint.
