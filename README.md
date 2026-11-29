# Drugi Dom website

Website for Drugi Dom, associated with the historical Polish refugee settlement at Valivade, Kolhapur, India.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS. Sanity CMS and Vercel deployment follow in later stages.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
```

The design system is at `/styleguide`.

## Structure

- `src/styles/globals.css`: design tokens (colours, type scale, layout widths)
- `src/components/ui/`: primitives (Container, Section, Heading, Eyebrow, Button, TextLink, Tag, Card, Divider, Prose)
- `src/components/media/`: ImagePlaceholder, RenderLabel
- `src/content/strings.ts`: all interface text
- `src/app/(site)/`: site pages

## Content rules

Never add historical facts, names, dates, quotes or images without a verified source. Use the placeholder components until real content is supplied. Conceptual renders must carry the RenderLabel.
