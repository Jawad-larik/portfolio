# Muhammad Jawad Larik — Portfolio

Personal portfolio website of **Muhammad Jawad Larik**, a BSIT student and Python & AI developer building practical software, automation systems and data-driven applications.

**GitHub Repo:** https://github.com/Jawad-larik/portfolio
**Live site:** https://jawadlarik.vercel.app

## Features

- Responsive design for mobile, tablet and desktop
- Dark and light theme toggle (remembers your choice)
- Subtle motion: hero entrance, scroll reveals, hover effects, scroll progress bar and active navigation. All of it switches off for visitors who prefer reduced motion
- Sections: Home, About, Projects, Skills, Experience, Education, Certifications, Contact
- Downloadable resume
- Contact form handled server-side with validation, a honeypot field and basic rate limiting, sending email through [Resend](https://resend.com)
- SEO: page metadata, canonical URL, Open Graph and Twitter preview image, JSON-LD, `sitemap.xml`, `robots.txt` and favicon
- Custom 404 page
- All content lives in one file, so updates need no component changes

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 3, CSS animations |
| Icons | lucide-react |
| Email | Resend |
| Hosting | Vercel |

## Project structure

```
app/
  api/contact/route.ts   Contact form API (validation, rate limit, Resend)
  layout.tsx             Metadata, fonts, theme script, JSON-LD
  page.tsx               All page sections
  globals.css            Theme variables and animations
  not-found.tsx          Custom 404 page
  opengraph-image.tsx    Social preview image
  icon.tsx               Favicon
  robots.ts, sitemap.ts  SEO files
components/              Header, NavLinks, ThemeToggle, ContactForm,
                         Reveal, ScrollProgress, RotatingWords
data/site.ts             All site content and links (edit this file)
public/                  hero.jpg, resume.pdf
```

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local      # on Windows PowerShell: copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

Other commands:

```bash
npm run typecheck   # TypeScript check
npm run build       # production build
npm run start       # run the production build
```

## Environment variables

Used by the contact form only. Set them in `.env.local` for local development and in Vercel under **Settings → Environment Variables** for the live site.

| Variable | Description |
| --- | --- |
| `RESEND_API_KEY` | API key from resend.com |
| `CONTACT_TO_EMAIL` | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Sender, for example `Portfolio <onboarding@resend.dev>` |

Until you verify your own domain in Resend, the test sender `onboarding@resend.dev` can only deliver to the email address of your Resend account.

Never commit `.env.local` or paste API keys into code. Do not add the `NEXT_PUBLIC_` prefix to any of these variables, because that would expose them in the browser.

## Customizing

- **Content and links:** edit `data/site.ts`. This includes the site address (`url`), email, social links, projects, skills, experience, education and certifications. Empty project links are hidden automatically.
- **Hero image:** replace `public/hero.jpg`.
- **Resume:** replace `public/resume.pdf`.
- **Project screenshots:** add images to `public/projects/` and set `image: "/projects/name.png"` on the project in `data/site.ts`.
- **Colors:** edit the CSS variables at the top of `app/globals.css`.
- **Motion:** animations are defined at the bottom of `app/globals.css`.

## Deployment

The site is deployed on Vercel and redeploys automatically on every push to `main`.

1. Push the repository to GitHub.
2. Import it at vercel.com/new (framework preset: Next.js, default settings).
3. Add the three environment variables above.
4. Deploy.

Keep `next`, `react` and `react-dom` on patched versions. Vercel blocks deployments that use Next.js versions with known critical vulnerabilities.

When you move to a custom domain, add it in Vercel under **Settings → Domains** and update `url` and `social.website` in `data/site.ts`.

## Security notes

- No secrets in client code or Git. `.env.local` is git-ignored.
- The contact API validates input lengths and email format, ignores submissions that fill the hidden honeypot field, and limits each IP address to 3 messages per 10 minutes. The limit is per server instance, so add Vercel KV or Upstash if you need a strict limit.

## Contact

- Email: jawadlarik.work@gmail.com
- LinkedIn: https://www.linkedin.com/in/jawad-larik01
- GitHub: https://github.com/Jawad-larik

## License

This is a personal portfolio. You are welcome to take inspiration from the code structure, but please do not reuse my personal content, photos or resume.
