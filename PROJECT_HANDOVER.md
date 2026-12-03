# Ragav portfolio — Claude Code handover

Prepared: 3 December 2026.

## Start here

This is J.S. Raghavan's existing personal portfolio. Continue the repository;
do not rebuild it from scratch or migrate it to another platform by default.

1. Read `AGENTS.md`, this file, and the relevant implementation files.
2. Check `git status` and the latest commits before editing.
3. Read the applicable installed Next.js guides in `node_modules/next/dist/docs/`
   before changing Next.js code. This is an explicit repository requirement.
4. Start the app, inspect the affected pages, and make small, reviewable changes.
5. Preserve existing user changes, credentials, visual identity and working features.

The user requested this handover. The preceding discussion was about organic
traffic improvements; the proposed SEO work has **not** been implemented or
approved as a complete new work package. Confirm the next implementation scope
after the initial project review. Do not assume Search Console access exists.

## Repository and current state

- Workspace: `F:\Projects\ragav-vercel-ready\ragav-vercel`
- GitHub: https://github.com/iamraghavan/ragav-portfolio-1
- Branch: `main`
- Latest feature commit observed: `716cad2` — achievement slider, original award
  poster and event snapshots. This commit was successfully pushed to `origin/main`.
- Earlier commits: `ce3c586` (resources, media proof, email and Spotify),
  `501f204` (hero photo), `0818cf4` (initial portfolio).
- The working tree was clean immediately before creating this handover.
  This handover and its `CLAUDE.md` reference will be new local documentation changes.
- Vercel is the intended deployment target. The active deployment URL, domain,
  environment settings and automatic deployment status have not been verified here.
- This is a local repository exported from an earlier Sites project. Work here
  does not imply permission to modify the original hosted Sites project.

## Stack and commands

Locked versions in `package.json`:

- Node.js `22.x`
- Next.js `16.3.4`, App Router, Turbopack
- React / React DOM `19.2.6`
- TypeScript `5.9.3`
- Tailwind CSS `4.2.1`, with extensive handwritten CSS
- lucide-react `1.31.0`

Use the lockfile. Avoid dependency upgrades or new UI frameworks unless needed
for the user's requested change. Check icon exports against the installed package;
some familiar brand icon names are unavailable.

```powershell
npm ci                 # Only if dependencies need installation
npm run dev            # http://localhost:3000
npm run typecheck
npm run build
node --test tests/contact.test.mjs tests/spotify.test.mjs
git diff --check
```

In earlier Codex sessions, Node/npm were inaccessible through the sandbox PATH.
This installed Node executable worked with elevated tool permission:

```powershell
$portfolioNode = 'C:\Users\Raghavan Jeeva\.config\herd\bin\nvm\v22.22.2\node.exe'
& $portfolioNode node_modules/next/dist/bin/next dev
& $portfolioNode node_modules/next/dist/bin/next build
& $portfolioNode node_modules/typescript/bin/tsc --noEmit
& $portfolioNode --test tests/contact.test.mjs tests/spotify.test.mjs
```

Verify the executable still exists in your environment. Claude Code may have a
normal Node/npm PATH. Do not install another Node version just because the old
Codex sandbox could not access this one. Git metadata writes and network operations
also required tool elevation in Codex; follow the permissions of your environment.

## Owner, purpose and visual direction

- Owner: J.S. Raghavan, also called Ragav.
- Current positioning: digital marketing, branding, design, web/mobile development,
  CRM/tracking, IT services and event/media coordination.
- Based in Nagapattinam, Tamil Nadu; open to opportunities in Chennai.
- Contact: `raghavanofficials@gmail.com`; phone `+91 99425 02245`.
- Public GitHub: https://github.com/iamraghavan
- Institutional Instagram reference: https://www.instagram.com/egspgoi/
- Visual identity: cream background, sage green surfaces, burgundy accents,
  Newsreader headings and DM Sans body text. Fonts are local in `public/fonts/`.
- Preserve the Ragav wordmark, centered footer logo, mobile navigation and real
  portrait. Keep copy personal and clear. The user prefers completed changes
  over repeated requests for routine implementation confirmation.

## Route and file map

| Route / responsibility | Main files |
| --- | --- |
| Homepage | `app/page.tsx`, `components/Portfolio.tsx` |
| Shared layout, metadata and fonts | `app/layout.tsx`, `app/globals.css` |
| Navigation and footer | `components/SiteHeader.tsx`, `components/SiteFooter.tsx`, `app/site-chrome.css` |
| Hero photo | `components/HeroPortrait.tsx`, `public/raghavan-portrait.jpg` |
| Media videos and achievement slider | `components/MediaProof.tsx`, `components/MediaProof.css`, `public/proof/` |
| Work hub and case studies | `app/work/page.tsx`, `app/work/[slug]/page.tsx`, `lib/case-studies.ts`, `app/work/work.css` |
| Resource collection and detail pages | `app/templates/`, `components/AssetCatalog.tsx`, `components/AssetPreview.tsx`, `lib/digital-assets.ts` |
| Downloadable files and license | `public/downloads/` |
| Resume viewer | `app/resume/page.tsx`, `public/documents/JS-Raghavan-Resume.pdf` |
| Privacy, terms and cookies | `app/policies/page.tsx` |
| Contact form and delivery | `components/ContactForm.tsx`, `app/api/contact/route.ts`, `lib/contact.ts` |
| Spotify UI and public read endpoint | `components/SpotifyShowcase.tsx`, its CSS, `app/api/spotify/route.ts` |
| Spotify server credentials/cache | `lib/spotify-server.ts` |
| Saved public music metadata and owner script | `data/spotify-top-tracks.json`, `scripts/sync-spotify.mjs` |
| Site origin and identity | `lib/site.ts` |
| Structured data and homepage FAQs | `components/SchemaScript.tsx` |
| Crawl configuration | `app/robots.txt/route.ts`, `app/sitemap.xml/route.ts` |

Homepage anchors include `#work`, `#media`, `#achievements`, `#about`, `#skills`,
`#music` and `#contact`. The sticky header needs appropriate anchor offsets.
Work and template styles have explicit imports through their route layouts;
preserve these imports. A prior stale global stylesheet caused unstyled pages.

## Completed features and important decisions

### Portfolio and case studies

The homepage includes results, selected work tabs, media evidence, experience,
skills, education, certifications, FAQs, Spotify and a direct contact form.
The work section has three dedicated case studies:

- `/work/admission-advertising`
- `/work/organic-search-growth`
- `/work/admission-crm`

Existing performance figures were supplied by the owner and are labelled as
reported results. Do not invent dates, budgets, analytics screenshots, attribution
methods, extra clients or testimonials. More detailed evidence remains an opportunity.

### Media, award and event evidence

Three YouTube cards preserve these exact timestamps:

- `rl6j1VVlT5M`: 80 seconds / 1:20.
- `Zl-9n78Ec_I`: 1623 seconds / 27:03.
- `PB6hSXHpgVQ`: 417 seconds / 6:57.

Their images are **video thumbnails**, not extracted frames from those timestamps.
Players load on click using YouTube's privacy-enhanced embed; external timestamp
links remain available.

The manual two-slide carousel at `/#achievements` has previous/next controls,
selection dots, keyboard arrows, touch swipes, a status announcement and properly
hidden inactive slides. There is no auto-advance. Preserve these interactions.

1. Award: https://www.instagram.com/p/DZZ3Q5mSCA9/
   - Use `public/proof/egs-titans-excellence-2026-original.webp` (864 × 1080).
   - This is the full poster obtained from the public Instagram embed.
   - Keep `object-fit: contain`; never crop out people, the plaque or institution name.
   - The award belongs to E.G.S. Pillay Group of Institutions. Do not turn it into
     an individual award claim for Raghavan or infer more about his role from the photo.
   - A smaller cropped `.jpg` exists but is not the slider's current source.
2. Event work: https://www.instagram.com/reels/DY99bXTBK06/
   - Canonical retrieval used `/reel/DY99bXTBK06/`.
   - Image: `public/proof/egs-aksharam-event.jpg`.
   - It is a Galatta interview preview, not a photograph of an Aksharam stage.
   - The owner supplied his involvement with event teams, Aksharam, and large
     cultural/corporate events. Keep that separate from externally verified captions.

The earlier Associate Partner announcement remains a separate source link:
https://www.instagram.com/p/DcRfwBXyNPZ/

See `docs/media-proof-sources.md` for source attribution. Google image search is
linked for discovery; search results alone are not treated as evidence.

### Templates and assets

The catalog supports search and free/paid/category filters. Three original free
resources have real downloads: a single-file studio landing page, weekly content
planner CSV and editable social announcement SVG. License: `public/downloads/LICENSE.txt`.

Three paid concepts are clearly marked **Coming soon**. There is no checkout,
payment integration or paid product delivery. Do not introduce fake prices,
purchase buttons or claims that these products are available. Paid enquiry links
currently open email drafts; the main contact form uses the server endpoint below.

### Contact email

`POST /api/contact` validates the submission, checks browser origin, uses a
honeypot and sends plain-text mail through Resend's REST API. The recipient is
configured server-side; visitor email is Reply-To. The UI has sending/success/error
states. There is no enquiry database, durable rate limit or admin dashboard.

Without the API key or sender, the endpoint returns 503 and does not claim success.
Live inbox delivery has **not** been verified. A successful mock test is not evidence
of production delivery. See `docs/contact-email.md`.

### Personal music

The section showcases **Raghavan's own** top five tracks. Visitors do not connect
accounts or gain write access. Preserve the playful hobby copy:
“Headphones on. World off.” / “My taste. Zero skips.”

Playlist already created and populated:
https://open.spotify.com/playlist/2SskqLxISSEDj0lv8ECuAV

`GET /api/spotify` returns display fields only, coalesces concurrent requests and
caches them in memory for 15 minutes. It falls back to the committed snapshot if
Spotify credentials are absent, expired or the provider is unavailable. Live results
do not silently modify the saved playlist. Embeds load only after user interaction.

An owner-only command can refresh the saved public track metadata:

```powershell
node --env-file=.env.local scripts/sync-spotify.mjs
```

Do not run `--create-playlist` merely to test the site. It performs a real Spotify
write, and the existing playlist should not be duplicated. Playback availability
depends on Spotify, the listener's account and region. See `docs/spotify.md`.

## Environment variables and credentials

Use `.env.example` as a list of variable names, not verified configuration.
Keep `.env.local` private and ignored. Never copy secrets into this handover,
client components, screenshots, logs, public assets or Git. Do not expose provider
credentials through `NEXT_PUBLIC_` variables. A Spotify token was previously pasted
in chat; use fresh credentials for deployment rather than recovering it from history.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Final public origin for canonical URLs, sitemap and structured data |
| `RESEND_API_KEY` | Server-only mail API key |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Inbox; defaults to `raghavanofficials@gmail.com` |
| `SPOTIFY_ACCESS_TOKEN` | Temporary owner token; can expire |
| `SPOTIFY_CLIENT_ID` | Spotify app configuration |
| `SPOTIFY_CLIENT_SECRET` | Server-only client secret |
| `SPOTIFY_REFRESH_TOKEN` | Server-only owner refresh credential |

Origin resolution in `lib/site.ts`: explicit `NEXT_PUBLIC_SITE_URL`, then
`VERCEL_PROJECT_PRODUCTION_URL`, then `http://localhost:3000`. Confirm production
values before asserting that canonical URLs or indexing are correct.

## Validation history and checks to repeat when relevant

Previously completed successfully, not rerun just for this documentation handoff:

- Production build after the achievement slider change, including TypeScript.
- Five mocked contact endpoint tests.
- Four mocked Spotify integration tests.
- Local homepage, case study, template, image and stylesheet HTTP checks.
- Hidden Chrome desktop/mobile checks for carousel arrows, dots, keyboard,
  touch swipes, full 864 × 1080 image loading and no horizontal overflow at 390px.

Browser verification scripts/screenshots were under ignored `.next/` and may not
survive cleanup or exist in another checkout. Do not rely on them as committed tests.
For UI work, test desktop and mobile, links, focus, hidden slides and image fit.
For API work, run the relevant mock tests without sending real messages or modifying
external accounts. Run the production build after meaningful code changes.

## Suggested next work: organic traffic

These were recommendations, not completed work or guaranteed ranking outcomes:

1. Verify the final domain, Search Console ownership, indexability and sitemap.
   Search Console analytics and actual traffic were not available in this session.
2. Fix repeated branding in page titles: some pages include `| Ragav` while the
   root metadata template appends another branded suffix.
3. Consider clearer positioning around education marketing plus development/CRM.
   Keep location accurate; do not imply an established Chennai office.
4. Create substantial service pages for education marketing, website development,
   and CRM/tracking, if the owner approves the scope and content.
5. Strengthen case studies with real periods, measurement details, the owner's
   responsibilities and permission-cleared evidence. Obtain missing facts; do not fabricate.
6. Improve downloadable resource guides and consider genuinely useful tools such
   as a UTM builder or advertising budget calculator, if requested.
7. Measure mobile performance; assess responsive image optimisation and narrower
   client-component boundaries before claiming performance gains.
8. Consider enquiry/download/resume measurement, with accurate privacy disclosures.
   No visitor analytics platform is currently configured in the repository.

There are no implemented dedicated service pages, article system or Search Console
dashboard. Keep the Spotify section as personality rather than the primary SEO focus.

## Maintenance cautions

- Several existing components/styles use very long lines. Avoid whole-file
  formatting churn while making small fixes.
- `README.md` contains stale initial-repository setup instructions and mentions
  a portrait placeholder; the repository already exists and the portrait is installed.
  Do not run `git init` or replace the remote based on that old prose.
- `AGENTS.md` and `CLAUDE.md` are intentional tracked files. `next dev` regenerates
  the Next.js agent-rules block. Preserve it and add project guidance outside it.
- `next-env.d.ts` can change between build and dev route-type paths. It is generated;
  inspect incidental diffs rather than treating them as feature work.
- Provider/DNS/payment setup is not complete merely because frontend UI exists.
- The user has requested commits/pushes explicitly in prior turns. For a new task,
  follow the current user's scope; this handover itself does not request deployment,
  new account writes, a commit, or a push.
