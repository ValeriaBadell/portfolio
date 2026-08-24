# Valeria Badell — Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind CSS. Statically prerendered, no backend.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

Push to GitHub, then import the repo at vercel.com. No environment variables, no configuration —
Vercel detects Next.js automatically.

Or from the CLI:

```bash
npx vercel
```

## Editing content

All copy lives in `lib/content.ts` — profile, projects, roles, stack. Nothing in `components/`
needs touching to change text, add a project, or update contact details.

| What to change | Where |
| --- | --- |
| Name, tagline, contact, availability | `profile` in `lib/content.ts` |
| Project cards | `projects` |
| Timeline entries | `roles` |
| Skills grid | `stack`, `stackNote` |
| Hero diagram stages | `requestStages` |
| Colors and fonts | `tailwind.config.ts` |

## Structure

```
app/
  layout.tsx      fonts, metadata
  page.tsx        section composition
  globals.css     Tailwind layers + component classes
components/
  RequestPath.tsx animated request lifecycle (the hero diagram)
  Nav / Hero / Work / Experience / Stack / Contact / Backdrop / Reveal
lib/
  content.ts      all copy and data
```

## Notes

- Runs on Next 16 with React 19. `npm audit` reports 0 vulnerabilities as of this build.
- Fonts are loaded with `next/font/google`, which fetches at build time. This needs network access
  during `npm run build` — fine locally and on Vercel.
- `prefers-reduced-motion` is respected: the hero diagram renders in its committed end state instead
  of animating, and scroll reveals are disabled.
- Responsive from 360px up. Keyboard focus is visible throughout.

## Before going live

- Add links to live sites or repos on the project cards — there are none in the resume, and one real
  link is worth more than any visual change.
- The PostgreSQL entry under Data isn't tied to a specific role. Worth anchoring it to real years.

## Contact form

The form in the Contact section sends through [EmailJS](https://www.emailjs.com) — no backend,
no API route. Credentials are hardcoded as defaults in `components/ContactForm.tsx` and can be
overridden with `.env.local` (see `.env.local.example`).

EmailJS public keys are meant to be exposed client-side. To stop anyone else using the quota,
open the EmailJS dashboard → **Account → Security** and allow-list the deployed domain.

### If messages don't arrive

The form sends the sender's details under several common variable names — `name`, `from_name`,
`email`, `from_email`, `reply_to`, `message`, `subject` — so it works with most templates. If the
email arrives blank, open the EmailJS template and check which variables it references, then match
one of the names above.
