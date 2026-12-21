# awurster.com

Standalone portfolio for www-awurster-com-main. The homepage artwork is in public/hills.svg. The social links and project row live in src/app/page.tsx.

Tocar is built and deployed independently. The /tocar route embeds the existing instrument Pages project at full viewport size. Keep that project's pages.dev origin available and able to be framed by the portfolio. Never merge this portfolio into the instrument deployment, which would embed the homepage in itself.

Run npm ci and npm run pages:build. Use .vercel/output/static as the Cloudflare Pages output directory. The Pages project name is www-awurster-com-main.


## Flow

The Flow row links directly to /flow. Pages serves public/flow.html as a standalone instrument. Copy only the approved public/index.html from awurster/flow after staging review. Keep this file byte-identical to the reviewed source. Do not proxy the staging branch. Check the preview homepage, /flow and /tocar before merging.

## LogLab

The homepage links to /log-lab/ (directory index; Cloudflare Pages canonicalizes the extensionless URL). The standalone static app under public/log-lab/ is vendored from https://github.com/awurster/simple-py-log-parser at commit 74bf5090c4aa430e89260d4d13345d020fc60c20. Keep the nine deployed app files byte-identical to reviewed upstream source, preserve GPLv3 license, and update the provenance when changing versions. No case data, original reference files, or test data beyond the app's built-in synthetic sample. Prototype, not a production SIEM. Check homepage, /log-lab/, import, export, theme, local-only behavior, and existing /flow and /tocar routes in preview before production.
