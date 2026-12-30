# Routes and content map

## Public pages (redesigned)

Code lives in `src/app/(site)`. The route group does not appear in URLs.

| Route | Purpose | Content source |
| --- | --- | --- |
| `/` | Positioning, capabilities, work, process, trust | all of `src/content` |
| `/services` | Three disciplines and how to choose | `services.ts` |
| `/services/ai/{custom,agents,chat,ml-nlp}` | AI service pages | `services.ts` |
| `/services/blockchain/{token,defi,wallet,contracts}` | Blockchain service pages | `services.ts` |
| `/services/saas/{mvp,web,mobile,dashboard}` | SaaS service pages | `services.ts` |
| `/portfolio` | Filter and search all projects | `projects.ts` |
| `/portfolio/[slug]` | Project detail (new) | `projects.ts` |
| `/casestudies` | Case study index | `case-studies.ts` |
| `/casestudies/[slug]` | Case study detail (new) | `case-studies.ts` |
| `/about-us` | Story, leadership, principles | `company.ts` |
| `/careers` | Culture, roles, process, application | `careers.ts` |
| `/contact-us` | Guided enquiry, booking, direct contact | `company.ts` |
| `/blogs`, `/blogs/[slug]` | Insights | MongoDB, then `src/data/blogs.ts` |
| `/free-audit` | AI readiness audit | `/api/audit` |
| `/privacy` | Privacy notice (new) | in page |

## Redirects (permanent, in `next.config.js`)

| From | To |
| --- | --- |
| `/blog`, `/blog/:slug` | `/blogs`, `/blogs/:slug` |
| `/artificial-intelligence` | `/services/ai/custom` |
| `/ai/custom-ai-solution` | `/services/ai/custom` |
| `/ai/machine-learning`, `/ai/natural-language-processing`, `/ai/computer-vision-services` | `/services/ai/ml-nlp` |
| `/token-development`, `/nft-development`, `/nft-marketplace-development` | `/services/blockchain/token` |
| `/defi`, `/cryptocurrency-exchange` | `/services/blockchain/defi` |
| `/web-application`, `/web-app/:slug`, `/word-press/:slug`, `/e-commerce-solution` | `/services/saas/web` |
| `/productDetailes/:id` | `/portfolio` |
| `/deep-trace`, `/cybersecurity` | `/portfolio/deep-trace`, `/portfolio/cybercity` |
| Long service slugs such as `/services/ai/ai-agents-and-automation` | Short equivalents |

## Internal apps (not redesigned)

`/admin/**`, `/employee/**`, `/auth/**`, `/login`, `/signup`

## API

| Endpoint | Used by | Access |
| --- | --- | --- |
| `POST /api/contact` | Contact form, booking dialog | Public, validated, rate limited |
| `POST /api/careers` | Careers form | Public, validated, rate limited |
| `GET /api/admin/applications/[id]/resume` | CRM link on a careers lead | Admin |
| `GET /api/admin/leads` | CRM | Admin |
| `POST /api/admin/leads` | CRM | Admin |
| `GET /api/admin/companies`, `GET /api/track` | Admin dashboard | Admin |
| `POST /api/track`, `POST /api/tracking` | Visit tracking after consent | Public |
| `POST /api/blogs` | `/blogs/create` | Admin |
| `POST /api/audit` | `/free-audit` | Public |

## External services

| Service | Where |
| --- | --- |
| Cal.com `bawdic-soft-cak93o/30min` | Booking dialog |
| EmailJS | Confirmation email after a booking request |
| WhatsApp `+92 317 8866631` | Footer, contact, final call to action |
| Google Analytics `G-HDV25HSV2B` | `VisitTracking`, only after analytics are allowed |
