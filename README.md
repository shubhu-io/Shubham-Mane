# Shubham Mane · Engineering portfolio

Next.js Pages Router, TypeScript, Tailwind CSS, Framer Motion, Lucide and Mermaid. The site exports static HTML for the homepage, eight case studies, blog, résumé and error page.

## Local development

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000. Run `npm run build` for type checking and static export to `out/`. Run `npm run preview` for a local preview of that export.

The Next.js configuration discovers only files ending in `.page.tsx` under `src/pages`. The prior Vite source is outside the active page graph. Portfolio data lives in `src/engineering/profile.ts` and `src/engineering/projects.ts`. Mermaid renders only author-supplied graphs in strict mode. Terminal input is matched against a local command list.

## Configuration

Set these optional public build variables in `.env.local` before starting or building.

- `NEXT_PUBLIC_SITE_URL` sets the canonical origin, without a trailing slash. Defaults to https://shubhu-io.github.io.
- `NEXT_PUBLIC_BASE_PATH` sets a hosting prefix such as `/Shubham-Mane`. Leave it unset for root hosting.
- `NEXT_PUBLIC_FORMSPREE_ID` sets a public Formspree form ID. Without it the form opens a prefilled email draft. Configure allowed origins and spam protection in Formspree.

Public variables appear in browser code. Keep credentials and API tokens out of them. The dashboard reads public GitHub REST endpoints anonymously. Each panel can retry failed requests. Language counts cover up to 100 recently updated non-fork repositories with a primary language. Challenge folders and numbered problem directories represent published material, not verified completion. Directory listings are limited to the first 1,000 entries returned by GitHub.

## Deployment

In GitHub Settings → Pages, choose GitHub Actions. The workflow builds pull requests and deploys pushes to main or master or a manual run. It targets https://shubhu-io.github.io/Shubham-Mane/. Set the repository variable `FORMSPREE_ID` to enable direct form delivery. For a different hosting destination update the workflow prefix, canonical origin, robots.txt and sitemap.xml. Check direct loads of /projects/aws/ and /blog/ beneath the configured prefix after publishing.

For root hosting, serve the contents of `out/` with directory indexes enabled. A Docker build is also available with `docker build -t portfolio .` and `docker run --rm -p 8080:80 portfolio`.

## Evidence and assets

Add verified screenshots and credential URLs as they become available. AWS screenshots link to the public project. The Compose design and its related repository use different application stacks. Technology marks in `public/tech` are from Iconify Logos and Devicon, subject to their respective brand terms. Generic protocols use Lucide symbols. Fonts are served locally from Fontsource.
