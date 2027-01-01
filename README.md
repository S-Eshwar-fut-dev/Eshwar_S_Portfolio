# Eshwar S · Systems in Motion V2

The portfolio is a static React and TypeScript site, pre-rendered with Vite and hydrated in the browser. The home page, six case studies and 404 page have complete HTML documents. The design follows one question through the work — what happens when a request fails?

## Start

Use Node 24 with npm. Extract the ZIP and enter its root directory.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Development rebuilds on startup. Restart after editing. For a reproducible install use npm ci.

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm run start
```

The app has no backend dependencies. Tests use Playwright. Run npx playwright install chromium and npm run qa after building. Optional environment variable CHROME points to a compatible Chromium binary.

The private deployment uses the original site and its access settings. Before public distribution review the downloadable PDF, which includes a phone number, the previous portfolio URL and a CGPA different from the earlier written brief. The web page omits CGPA. Check permission for team images before changing the audience.

- DESIGN.md describes the visual and rendering decisions.
- RESEARCH.md preserves the original research with an updated comparison.
- CUSTOMIZATION.md covers project data, art, controls and content.
- DEPLOYMENT.md covers production hosting and custom domains.
- TESTING.md records the validation and remaining limits.
- previews includes the screenshots. The complete case study is under previews/CaseStudy.png.
