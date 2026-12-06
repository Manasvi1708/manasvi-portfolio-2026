# Manasvi Mahesh Gome: Portfolio
React + Vite + TypeScript + Tailwind + Framer Motion + React Three Fiber. Contact form: Vercel serverless function (`api/contact.js`) + Resend.

```
npm install
npm run dev      # frontend only (the contact API needs `npx vercel dev`)
npm run build    # type-check + production build
```

## Deploy (Vercel)
Push to GitHub; the Vercel project connected to `Manasvi1708/manasvi-portfolio` redeploys automatically. Add the environment variables from `.env.example` in Vercel > Settings > Environment Variables (see `CONTACT_SETUP.md`), then redeploy.

```
git add .
git commit -m "Rebuild portfolio: verified projects, working contact API, docs"
git push origin main
```

Docs: `EDITING_GUIDE.md`, `CONTACT_SETUP.md`, `FINAL_CONTENT_CHECKLIST.md`.
