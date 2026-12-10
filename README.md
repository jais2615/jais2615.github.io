# Jaismeen Kaur · Engineering portfolio

A static Next.js, React and TypeScript site. CSS handles responsive layout, local typography and motion. Projects are rendered as a list with optional shareable reading paths, and the process diagrams use native expandable details. The site requires no API keys, databases or server runtimes.

## Run and deploy

Use Node.js 22 or later. Run `npm ci`, then `npm run dev`. Run `npm run build` for the production export in `out/`. Serve that directory with a host that resolves directory index files.

For Vercel, import the GitHub repository as a Next.js project, set `SITE_URL` to the production origin and deploy. The build generates absolute canonical, sitemap and Open Graph URLs from this origin. For a custom domain, attach it in the hosting dashboard and rebuild with the updated origin.

The GitHub repository is `jais2615.github.io`, which serves the site from the domain root. Edit the source on `main`. GitHub Pages serves the generated files on the `gh-pages` branch from its root. After editing, run `npm ci` and `npm run build`, then publish the contents of `out/` to `gh-pages`, keeping the branch’s empty `.nojekyll` file so GitHub serves the `_next` assets. For a custom domain, set the domain in GitHub Pages and rebuild with `SITE_URL` set to the new origin.

## Maintain the portfolio

- Edit project and experience content in `app/content.ts`.
- Update education, achievements and extracurriculars in `app/page.tsx`.
- Update thesis copy, result tables and charts in `app/research/page.tsx`. Replace the reviewed BTP report in `public/research/` when updating the research. The current PDF removes the roll number.
- Replace the files in `public/resumes/` to update public downloads. The current PDFs preserve the CV content and remove the phone number, roll number and secondary email.
- Keep the contact email and social profiles in `app/content.ts` current.

## Design

The site uses DM Serif Display for editorial headings and Geist for reading, with warm ivory, dusty rose, plum and muted sage. Project categories and dates accompany each summary. Use `/?for=engineering#projects`, `/?for=data#projects`, or `/?for=product#projects` to show only relevant projects, with short reader-specific notes and a link to the matching résumé. The homepage and photo journal use photographs supplied by Jaismeen. Recruiters can reach Amazon directly from Experience or open the research page from the main navigation.

## Photography journal

Add your own photos under `public/photography/` and add entries in `app/photography.ts` with a root-relative `src`, descriptive `alt`. The gallery shows a short note until entries are added. The journal scrolls horizontally, with each photo keeping its original aspect ratio. Each photo opens in a keyboard-accessible lightbox.

## Source notes

The two CVs supply public résumé facts and project links. Public project READMEs and relevant source structure inform the architecture descriptions. The thesis page uses the submitted BTP report for its experiments, metrics and limitations. No personal photography was supplied.
