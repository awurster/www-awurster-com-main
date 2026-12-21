# awurster.com

Standalone portfolio for www-awurster-com-main. The homepage artwork is in public/hills.svg. The social links and project row live in src/app/page.tsx.

Tocar is built and deployed independently. The /tocar route embeds the existing instrument Pages project at full viewport size. Keep that project's pages.dev origin available and able to be framed by the portfolio. Never merge this portfolio into the instrument deployment, which would embed the homepage in itself.

Run npm ci and npm run pages:build. Use .vercel/output/static as the Cloudflare Pages output directory. The Pages project name is www-awurster-com-main.
