# Editing guide
All content is in `src/data/`. After any change, commit and push; Vercel redeploys.

| Task | Where |
|---|---|
| Name, email, GitHub, LinkedIn, availability badge | `src/data/profile.ts` → `site` (set `availability.show: true` to show the badge) |
| Hero / intro text | `src/components/hero/Hero.tsx` and `Intro` in `src/components/sections/Sections.tsx` |
| Update resume | Replace `public/resume/Manasvi-Mahesh-Gome-Resume.pdf` (keep the name) |
| Add a project | Copy a block in `src/data/projects.ts`, give it a new `id`, unique `slug`, `order`; set `featured: true` for the top group |
| Remove a project | Delete its block |
| Change a project image | Put the file in `public/images/projects/`, set `image: '/images/projects/name.jpg'` (and `gallery`) |
| Change a GitHub / live URL | `github` / `live` fields (omit a field to hide its button) |
| Skills | `skills` in `profile.ts` (`learning: true` = dashed "still learning") |
| Certifications | `featuredCert` and `otherCerts` in `profile.ts`; AWS badge image: set `featuredCert.image` |
| Experience, leadership, achievements | `experience`, `leadership`, `achievements` in `profile.ts` |
| Colours / fonts | `src/index.css` (CSS variables), `tailwind.config.js` |
