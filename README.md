# ahrach.me

Portfolio of Achraf Ahrach. Next.js App Router, TypeScript, plain CSS.

```bash
npm install
npm run dev
```

- `lib/site.ts`: name, contact details, links and navigation
- `lib/content.ts`: projects, experience, skills and case studies
- `components/HeroBackdrop.tsx`: the moving lines behind the photo
- `components/CursorTrail.tsx`: the line that follows the mouse
- `components/Reveal.tsx`: fades in anything marked `data-reveal` on scroll
- `app/globals.css`: colours for day and night, and all styles

To add a case study, add an entry to `caseStudies` in `lib/content.ts`. The page and the sitemap entry are generated from it.
