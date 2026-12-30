# BawdicSoft website

Next.js 16, React 19, TypeScript and Tailwind CSS 3.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm test
npm run build
```

## Where to change things

| To change | Edit |
| --- | --- |
| Text, projects, services, case studies, roles | `src/content` |
| Colours, type, motion | `src/styles/site.css`, `tailwind.config.ts` |
| Pages | `src/app/(site)` |

A client quote appears as soon as `quote` is set for that client in `src/content/company.ts`. A role is marked "Open now" when `open: true` is set in `src/content/careers.ts`.

See `DESIGN_SYSTEM.md` and `ROUTES_AND_CONTENT_MAP.md`.

## Settings

| Name | Needed for |
| --- | --- |
| `MONGODB_URI` | Enquiries, applications, insights, admin |
| `AUTH_SECRET` | Signing admin sessions. Use a long random value |
| `EMAIL_USER`, `EMAIL_PASS`, `SALES_EMAIL` | Email notifications. Optional if the database is set |
| `BREVO_API_KEY`, `ANTHROPIC_API_KEY` | `/free-audit` |
| `CLOUDINARY_*` | Cover images for insights |
