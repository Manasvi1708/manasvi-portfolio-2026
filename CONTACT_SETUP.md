# Contact form setup (Resend + Vercel function)
The form posts to `/api/contact` (`api/contact.js`). It validates input, checks a honeypot, emails you the message (reply-to = the sender) and sends the sender a confirmation. The page shows success only when the API confirms delivery.

1. **Resend account:** sign up at resend.com, create an API key.
2. **Sender address:** with no verified domain you can only send from `onboarding@resend.dev`, and Resend only delivers such mail to **your own account email**. Your notification will arrive (if `CONTACT_EMAIL` is your Resend account email), but **confirmation emails to other people will not be delivered until you verify a domain** in Resend (Domains > Add) and set `CONTACT_FROM` to an address on it, e.g. `Manasvi <hello@yourdomain.com>`. In that situation the site says the message was delivered but the confirmation could not be sent.
3. **Environment variables** (Vercel > Project > Settings > Environment Variables, all environments): `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_FROM`, `PUBLIC_SITE_URL`. Never commit them. Redeploy afterwards.
4. **Test:** submit the live form with a second email address you own. Check your inbox for the message and that address for the confirmation. Local testing: `npx vercel dev`.
5. **Reading messages:** they arrive in `CONTACT_EMAIL`; also visible in Resend > Emails. Reply directly.
Status: implemented, **not tested** (no credentials were available).
