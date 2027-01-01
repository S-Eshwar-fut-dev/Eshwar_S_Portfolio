# Deployment

1. Use Node 24. Push the extracted project to your own private Git repository. Omit previews if you do not want to commit the screenshots.
2. Import the repository into Vercel as a static project with the project root containing package.json. The supplied vercel.json builds with npm run build and publishes dist. Use npm ci for a clean install with development dependencies.
3. Set SITE_URL to the absolute production origin, without a path, before the build. This replaces the private preview origin in canonical links, JSON-LD, social tags, robots and the sitemap. No secret is needed.
4. In the project's Domains settings add the custom domain, follow the exact DNS records shown by the host and wait for verification and HTTPS. Update SITE_URL and redeploy if the origin changes. Redirect secondary hostnames to this canonical origin.
5. Check /work/vista/ directly after a refresh, /Eshwar-S.pdf, /sitemap.xml, /social.png and a missing page. Static hosts must support directory indexes and serve 404.html for missing paths. Avoid rewriting all routes to the homepage.

The local server is for validation. Production hosting needs only dist. Hosting account identity and credentials are excluded from the downloadable project.
