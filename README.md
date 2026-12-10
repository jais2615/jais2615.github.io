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

## Editorial layout

The homepage introduces Jaismeen with a nameplate, a photograph, a short bio, and an Amazon internship feature. The project index lives at `/projects/`, with Software Engineering, AI/ML & Data, and Product views. Previous links such as `/?for=data#projects` still show the requested category. The About page contains the full education, skills, extracurriculars, and contest entries.

## Photography journal

Use `/journal/` to see the full set. Add Jaismeen’s own photographs under `public/photography/` and give each entry in `app/photography.ts` an ID, root-relative image path, descriptive alt text, caption, width, and height. The gallery displays images at their supplied proportions and opens those same files in a keyboard-accessible lightbox.

## Source notes

The two CVs supply public résumé facts and project links. Public project READMEs and relevant source structure inform the architecture descriptions. The thesis page uses the submitted BTP report for its experiments, metrics and limitations. No personal photography was supplied.
