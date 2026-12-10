# Revanth Ravichandran — portfolio

Astro 7 · TypeScript · Keystatic CMS · zero client JS except a clock.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Editing content (Revanth, this is the part for you)

Run `npm run dev`, then open **http://localhost:4321/keystatic**.

Everything on the site is editable there, with no code:

| Section | What you can change |
|---|---|
| Settings | Name, role, email, LinkedIn, GitHub, resume file, availability line, local-time toggle |
| Home page | Headline, intro, the three metrics (add, remove, reorder, hide) |
| About page | Heading, photo, paragraphs |
| Work areas | Title, summary, detail points, tags, which diagram shows, show/hide |
| Experience | Roles, dates, points, show/hide, and the career-break styling |
| Toolkit | Groups and items, mark any item as "core" to make it stand out |
| Certifications | Title, issuer, date, show/hide |

**Every item has a "Show on site" checkbox.** Untick it to hide a card or a whole
section without deleting anything, and tick it again later.

**Order** fields control the sequence. Lower numbers come first.

### Editing after it's deployed

Change one line in `keystatic.config.ts`:

```ts
storage: { kind: 'github', repo: 'revanth-ravichandran/revanth-site' }
```

Then `/keystatic` on the live site asks you to sign in with GitHub, and your
edits commit to the repo and redeploy automatically. Follow Keystatic's GitHub
App setup at https://keystatic.com/docs/github-mode.

### Adding the resume PDF

Drop the PDF into `public/`, then in Settings set **Resume file** to its name,
e.g. `Revanth_Ravichandran_Resume.pdf`. The download buttons appear on their own.
Leave it blank and they stay hidden.

### Adding the photo

In Keystatic, About page → Photo → upload. It saves into `public/images/`.
A candid shot works better than a formal headshot.

## Deploying

**Vercel** (recommended, because `/keystatic` needs a server):
push the repo, import it at vercel.com, accept the defaults. Done.

**Netlify**: swap `@astrojs/node` for `@astrojs/netlify` in `astro.config.mjs`.

**GitHub Pages** (static only, no browser CMS): remove the `adapter` line, run
`npm run build`, publish `dist/`. Content edits then happen locally via
`npm run dev` and a push.

## Design notes, so nothing drifts

The page is ink on warm paper. **Colour is reserved for meaning:** rust marks a
figure that does not reconcile, green marks it resolved. Nothing else is
coloured, so when something is coloured it means something.

The diagrams in `src/components/Panel.astro` are drawn in SVG, not screenshots.
They show the *shape* of the work and carry no real figures. When Revanth has a
redacted screenshot of real work, that is strictly better: put it in
`public/images/` and swap it in.

Deliberately absent, because they are the tells that make a page look generated:
gradient headlines, icon tiles, eyebrow caps above every heading, cards that
lift on hover, fade-up-on-scroll, a glow under the primary button. The
`unslop-anything` detector reports zero findings on `src/`. Keep it that way:

```bash
node ~/.claude/plugins/marketplaces/unslop-anything/skills/unslop-anything/scripts/detect.js src --platform web
```

## Facts

Content is seeded from `Revanth_Ravichandran_Resume_Final.pdf` and the live
LinkedIn profile. No Power Query, no DAX, no Power BI dashboard claim at HGSI.
If the resume changes, change the content here in the same pass.
