# CLAUDE.md — Rich Marafioti

@docs/cms/client-website.md
@docs/site.md

## Project Overview

Rich Marafioti's personal website (`https://www.richmarafioti.com`): where people in data and potential employers keep up with what Rich, an analytics engineer, is doing: a home page with his newest posts and an About, his blog, whose long posts he links to from shorter LinkedIn posts, and his projects. Rich is the site owner: he writes the posts in the CMS (the posts ability). The site is barebones and will grow; what it adds next isn't decided yet. It was made from the `rmarafioti/frontend_scaffold` template and is a 3DWD client like any other, kept in step with `rmarafioti/client-kit` by its Sync workflow.

The site owner manages part of the site's content in the 3D Web Dev Headless CMS. This site fetches that content from the CMS's public API and renders it. Everything else on the site (pages, layout, styling, its own images) lives in this repo.

- **The site owner** manages CMS content in the CMS dashboard (`https://3dwebdev.com/dashboard`). They never edit that content in this repo.
- **The CMS** stores the content, serves it from its public API, and calls this site's `POST /api/revalidate` whenever something changes.
- **This repo** renders that content statically and builds every other page of the site.

This site has no login, no database, no user accounts and no stored user data. Its connection to the CMS is specced in full in `docs/cms/` (the base, `client-website.md`, plus a doc per ability), and what is particular to this site in `docs/site.md`.

Production: this site runs on Vercel at `https://www.richmarafioti.com`. The CMS API runs at `https://api.3dwebdev.com`.

## Site Details

This site's details (URL, Vercel project, media and static folders, pages, the contact form's fields), the abilities it uses and its quirks are in `docs/site.md`.

## Tech Stack Summary

- Framework: Next.js (current stable, App Router) / JavaScript
- Rendering: static. Server Components by default; CMS content is fetched at build/regeneration time.
- CMS data: one `server-only` `cmsFetch()` plus a `getX()` function per resource, and `src/app/api/revalidate/route.js` for on-demand revalidation
- Contact form: a server action, `_lib/sendContactMessage.js`, sending through the CMS from the server (`docs/cms/contact.md`), which emails Rich. Rendered on `/contact` (Standard on every site)
- Images: `next/image`. CMS images come from this site's upload folder in 3DWD's Cloudinary account; the site's own images live in `public/` or in its own Cloudinary folder.
- Newsletter: a server action, `_lib/subscribeToNewsletter.js`, adding subscribers through Buttondown's API from the server, and an RSS feed of the posts at `/feed.xml`
- Icons: `react-icons`
- Testing: Vitest
- Hosting: Vercel, in 3DWD's Vercel Pro team (Hobby is non-commercial only, and client sites pay a hosting fee)

## Project Architecture

```
root
├── src/
│   ├── test/
│   │   ├── setup.js              *stubs server-only; sets the HEADLESS_CMS_* and BUTTONDOWN_API_KEY vars to undefined before each test
│   │   └── helpers.js            *mockFetch (the only fake network) and other edge helpers
│   └── app/
│       ├── _components/          *all one-time and reusable components
│       │   ├── AppWrapper.jsx    *Client Component: the accessibility settings, around every page
│       │   ├── accessibility/    *AccessMenu.jsx and Toggle.jsx (standard on every site)
│       │   ├── blog/             *LatestPosts.jsx (home), PostList.jsx (/blog), PostHeading.jsx and PostBody.jsx: how posts render
│       │   ├── forms/            *ContactForm.jsx and FormModal.jsx (standard on every site, on /contact); NewsletterForm.jsx (in the Footer)
│       │   ├── projects/         *ProjectList.jsx: the projects in _data/projects.js (/projects)
│       │   ├── FormattedText.jsx *a post paragraph as React elements: its <p>s, bulleted lists and formatting (docs/cms/posts.md)
│       │   ├── ResponsiveImage.jsx      *scaffold element: one image, a desktop and a mobile source
│       │   └── ResponsiveThemeImage.jsx *scaffold element: one image, a light and a dark source
│       ├── _fonts/               *TTF fonts for the share cards (ImageResponse can't use next/font)
│       ├── _data/
│       │   ├── photos.js         *the site's own photos: Rich's portrait, and the scaffold's placeholders
│       │   └── projects.js       *Rich's projects, the site's own data (not the CMS)
│       ├── _hooks/               *client-only UI hooks: useModal, usePhotoGallery (scaffold element)
│       ├── _layout/              *Navbar.jsx and Footer.jsx
│       ├── _lib/
│       │   ├── cmsFetch.js       *the only place the CMS API is called (server-only)
│       │   ├── getPosts.js       *the published posts, newest first (docs/cms/posts.md)
│       │   ├── getPost.js        *one post by the /blog/[slug] param, found in getPosts()
│       │   ├── buildFeed.js      *the posts as RSS 2.0, one teaser item per post, guid = the post's id
│       │   ├── buildSitemap.js   *the sitemap's entries: the site's pages, then each post dated by its updatedAt
│       │   ├── groupImageRows.js *a post's neighbouring images as rows of one or two, by their shapes
│       │   ├── parseParagraph.js *a paragraph's text as blocks (lines, lists) of formatting segments (docs/cms/posts.md)
│       │   ├── formatPostDate.js *a postDate for display, in UTC so the day never shifts
│       │   ├── isEmail.js        *the email check shared by the contact form and the newsletter signup
│       │   ├── shareCardImage.js *the share card, the image a shared link shows (docs/site.md → Design)
│       │   ├── siteMetadata.js   *the site's name, URL, title, description, Rich's role and profiles, the RSS link, pageMetadata()
│       │   ├── sendContactMessage.js *server action: the only place a contact message is sent, through the CMS
│       │   ├── validateContactMessage.js *the contact form's field checks, in the browser and the server action
│       │   └── subscribeToNewsletter.js *server action: the only place a newsletter subscriber is added (Buttondown)
│       ├── _styling/             *all module.css files; button.module.css holds the shared button and link pieces
│       ├── api/
│       │   └── revalidate/
│       │       └── route.js      *POST only: checks the webhook secret, expires the "cms" tag
│       ├── blog/
│       │   ├── page.js           */blog: every post
│       │   └── [slug]/
│       │       ├── page.js       */blog/<slug>: one post, its Open Graph metadata, 404 when unpublished
│       │       └── opengraph-image.js, twitter-image.js *the post's share card
│       ├── contact/
│       │   └── page.js           */contact: the contact form
│       ├── feed.xml/
│       │   └── route.js          */feed.xml: GET only, static, refreshed with the "cms" tag
│       ├── favicon.ico, icon.svg, apple-icon.png *the RM icon (docs/site.md → Design)
│       ├── projects/
│       │   └── page.js           */projects: Rich's projects
│       ├── opengraph-image.js, twitter-image.js *the site's share card, on every page but a post
│       ├── sitemap.js, robots.js *the sitemap (static, refreshed with the "cms" tag) and robots.txt
│       ├── globals.css           *global styling, the theme variables
│       ├── layout.js             *root layout (AppWrapper, Navbar, Footer, site-wide metadata)
│       ├── not-found.js          *the site's 404
│       └── page.js               *home page: who Rich is, the newest 3 posts, and About (his photo and story)
├── public/                       *the site's own static files and images (rich-marafioti.jpg, the portrait)
├── docs/
│   ├── cms/                      *synced unchanged from client-kit, never edited here
│   └── site.md                   *this site's details, the abilities it uses, its quirks
├── .github/
│   └── workflows/
│       └── ci.yml                *copied unchanged from client-kit's templates/ci.yml: jobs cms (drift) and check (lint, Prettier, test, build, npm audit); actions pinned to a SHA
├── .env.example                  *the HEADLESS_CMS_* and BUTTONDOWN_API_KEY names, empty values
├── .gitignore                    *create-next-app's, plus !.env.example so the example is committed
├── .prettierignore               *docs/cms/, so npm run format never reformats the synced docs
├── .prettierrc
├── eslint.config.mjs             *ESLint (Next.js config, and the ban on raw HTML), run with npm run lint
├── jsconfig.json                 *the `@/*` → `src/*` import alias
├── next.config.mjs               *images.remotePatterns: only this site's Cloudinary folders; the security headers and Content Security Policy
├── vitest.config.mjs             *node environment, @ → src alias, setup file, mocks and stubs reset per test
├── AGENTS.md                     *Next.js agent notes, written and re-added by `next dev`
├── CLAUDE.md                     *project context, loaded automatically every session
└── README.md                     *human-facing overview and local setup
```

*Folders prefixed with an underscore are excluded from routing. Every tested file has its `*.test.js` next to it (see Unit Tests). A `getX()` in `_lib/` and the components that render it are added per ability, once the site uses one (Patterns and Preferences).

## The CMS Integration

`docs/cms/` is the source of truth for everything between this site and the CMS. Follow it exactly. `client-website.md` is the base (env vars, the API, `cmsFetch()`, images, the revalidate route, the Next.js version check, testing) and is imported above. Each ability has its own doc beside it (`posts.md`, `galleries.md`), read when the work touches that ability. `docs/site.md` says which abilities this site uses.

- **`docs/cms/` is synced from the client-kit repo and never edited here, not even a typo.** Every client website gets the same copy. Its facts come from the CMS backend's docs, and the backend's Documentation Sync keeps client-kit in step. If something in it looks wrong or out of date, tell Rich, and the backend session fixes it in client-kit.
- **Sync pull requests:** client-kit's Sync workflow opens a PR from `3dwd-sync[bot]` (branch `3dwd-sync/…`) whenever `docs/cms/` changes. Those PRs auto-merge once CI passes, once this repo's `autoMerge` is `true` in client-kit's `clients.json` (`docs/site.md` → Quirks has the onboarding state). Every other PR waits for Rich.
- **CI** (`.github/workflows/ci.yml`) fails if `docs/cms/` differs from client-kit's main, or if a sync PR changes anything outside `docs/cms/`. While a sync PR is open, the drift check fails on other PRs until the sync merges.
- **client-kit leads, this repo follows.** A new ability or a change to one (the CMS contact form ability, `3d_wd_backend#126`, included) is specced in client-kit's `docs/cms/` first and arrives here as a sync PR. Only then is it built here, from that doc. This repo never writes its own spec for anything between the site and the CMS.
- **A docs-only merge doesn't redeploy:** the Vercel project skips the build when only `docs/` changed.
- Before writing or changing any caching code, check the installed Next.js version as `docs/cms/client-website.md` → "Check the installed Next.js version" says. Read `AGENTS.md` (written by `next dev`) and the docs bundled in `node_modules/next/dist/docs/`, not memory. Next.js APIs change between versions.

## Project Setup

Set up once in the template, then kept by every repo made from it:

- **`.gitignore`:** create-next-app ignores `.env*`, which also hides `.env.example`. Add `!.env.example` so it is committed.
- **`.prettierignore`:** list `docs/cms/`, so `npm run format` never reformats the synced docs (any change there fails CI's drift check).
- **`vitest.config.mjs`:** the node environment, the setup file, `resolve.alias` for @ → `src` (Vitest doesn't read the `jsconfig.json` paths), and `mockReset`, `unstubEnvs` and `unstubGlobals` set to true.
- **`src/test/setup.js`:** stubs `server-only`, and sets the `HEADLESS_CMS_*` and `BUTTONDOWN_API_KEY` vars to undefined in a `beforeEach`, so a real key or secret can never reach a test.
- **`next.config.mjs`:** `images.remotePatterns` allows only this site's own folders (`docs/cms/client-website.md` → Images), here the media folder `richmarafioti` and, until Rich has images of his own, the template's `frontend_scaffold` folder.
- **npm warning:** npm 11 may warn that `unrs-resolver` (from `eslint-config-next`) has an unapproved postinstall script. It's harmless: the platform binary installs as an optional dependency and lint runs fine.

## Standard on every site

These are part of every 3D Web Dev client website. They are restyled per site but never removed without Rich saying so.

- **The accessibility menu** (`_components/accessibility/`): Theme (light or dark), Remove Font Style (a plain system font), and Font Size (four steps), with Reset. The visitor's choice in the menu wins over their system preference, in the CSS and in every themed image. Every control is a real button, reachable and usable by keyboard.
- **The contact form** (`_components/forms/`): full name, email and message, checked in the browser and again on the server with the CMS's limits, sent through the CMS by `_lib/sendContactMessage.js` (`docs/cms/contact.md`), then a success modal. A hidden honeypot field (`contactCode`) is checked in the server action before the CMS is called. Its questions and whether it takes photos are settled with Rich and recorded in `docs/site.md`; extra questions would go to the CMS as `extras`. On this site it is rendered on `/contact`. Only Rich decides a site has none; its files are then deleted, not kept unused.

## Scaffold elements

Optional pieces the template ships so a site can start from them: `ResponsiveImage`, `ResponsiveThemeImage`, `usePhotoGallery`. This site is barebones and doesn't know yet which it will use, so by Rich's decision they are all kept, used or not, and are not raised as dead code. Delete one only when Rich says the site won't need it. The template's `featureOne` to `featureThree` placeholder pages were deleted, since they were live placeholder URLs, and `FadeInSection` (with its `useVisibility` hook and fade-in CSS), since the site's design has no fades.

## Security

The baseline every 3D Web Dev site has, copied from the template:

- **Security headers** (`next.config.mjs`, on every route): no content-type guessing, no framing by other sites, only the origin sent as referrer to other sites, camera, microphone and location turned off, and HTTPS only for two years. HTTPS only leaves out `includeSubDomains` and `preload`, since the domain has a subdomain served elsewhere (`mail.richmarafioti.com`, Buttondown's).
- **A Content Security Policy** (the same file): the browser loads scripts, styles, fonts and data only from this site, and images only from this site and 3DWD's Cloudinary account. Nothing is framed in either direction, and inline event handlers are blocked. `/_next/image` URLs keep Next.js's own, stricter policy.
  - **Its limit:** inline scripts are allowed (`'unsafe-inline'`). Next.js puts each page's data, CMS text included, in inline scripts, and a static page can't carry a per-request nonce. Next.js's `experimental.sri` doesn't help (checked in 16.4.6): it only hashes script files. So never rendering CMS text as HTML is the main defence, and the policy limits the damage.
  - **Development** also allows `'unsafe-eval'` and `ws:`, which React and hot reload need.
  - **On a Vercel preview,** the policy blocks Vercel's comment toolbar, so its console errors there are expected.
- **A lint rule against raw HTML** (`eslint.config.mjs`). It has no exceptions: this site's structured data is microdata, not JSON-LD (Patterns and Preferences).
- **A dependency check in CI:** `npm audit --omit=dev --audit-level=high`. A new high or critical advisory fails every open PR, sync PRs included, until the package is updated.
- **GitHub Actions pinned to a full commit SHA,** with the version in a comment, so a moved tag can't change what CI runs. `ci.yml` is never edited here: a pin is updated in client-kit's `templates/ci.yml` (its README says how), then the file is copied.

**What this site allows beyond that: nothing.** It loads nothing else from elsewhere (the Embeds row of `docs/site.md`); the CMS and Buttondown are called only by the server. The policy blocks anything it doesn't list, so whenever something that loads from elsewhere is added (an iframe, an outside script, analytics, a request from the browser, another image host, a font), follow `docs/cms/client-website.md` → Security policy: allow only its origins in `next.config.mjs`, record them in the Embeds row, and test it for real. Never a bare `*` or `https:`.

## Anti-Patterns to Avoid

**Never call the CMS outside `cmsFetch()`:**
`_lib/cmsFetch.js` is the only place the CMS API is called. It adds the API key, the cache tags and the hourly fallback, unwraps `{ data }` and throws on errors. A second fetch to the CMS anywhere else would drift from those rules.

**Never expose a key or secret:**
`HEADLESS_CMS_API_KEY`, `HEADLESS_CMS_WEBHOOK_SECRET` and `BUTTONDOWN_API_KEY` are server-only. Never prefix them with `NEXT_PUBLIC_`, never read them in a Client Component, never commit them, never log them or an Authorization header.

**Never fetch CMS data from the browser:**
No `useEffect` or client-side hook that calls the CMS. `cmsFetch()` imports `server-only`, and only Server Components call the `getX()` functions. A browser fetch would expose the key and render the content after the page loads, which hurts SEO.

**Never send the contact form or the newsletter signup from the browser:**
`ContactForm.jsx` calls the `sendContactMessage` server action; it never calls the CMS or holds its key. That one file sends the message, through the CMS's contact route. In the same way, `NewsletterForm.jsx` calls the `subscribeToNewsletter` server action, the only place the newsletter vendor is called.

**A page must never quietly become dynamic:**
Fast static pages and SEO are why this site exists. Don't use `cookies()`, `headers()`, `searchParams`, `cache: "no-store"` or `dynamic = "force-dynamic"` on any page. After any change to one that renders CMS content, confirm in the `next build` output that the page is still ○ or ●, not ƒ.

**Never make a page a Client Component:**
Pages and layouts stay Server Components, so they can export `metadata` and call `getX()`. `"use client"` goes only on a small interactive island (the accessibility menu, the contact form, the mobile menu).

**Never render CMS text as HTML:**
A post paragraph's text is rendered through FormattedText (`docs/cms/posts.md`, Paragraph formatting), which builds `<p>`, `<ul>`, `<li>`, `<b>`, `<i>` and `<a>` elements from its markup. All other CMS text is a plain React text node. Never use `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML` or `insertAdjacentHTML`: `npm run lint` fails on each (Security).

**Never render an empty field:**
Optional CMS fields may be `null`. Skip them; never render "`null`" or an empty heading.

**Never hardcode CMS content:**
Content the CMS manages comes only from the CMS. No sample posts, fallback copy or placeholder content for it in the repo. With nothing to show, render nothing or the site's chosen empty message.

**Never add a redirect in front of the stored URL:**
The CMS calls the exact URL it has stored. A www ↔ bare-domain redirect drops the Authorization header and breaks revalidation. Domain redirects are set up in Vercel only after checking that the stored URL is the one the site is served on.

**The revalidate route does one thing:**
Check the secret, expire the cms tag, respond. No other work, no logging of the request.

**Never make aesthetic styling decisions:**
No CSS frameworks, no component libraries, no color, font or spacing choices. Styling is owned entirely by Rich. The agent's only layout job is basic structural formatting (flexbox only) to keep content readable. The required styles are functional: `white-space: pre-line` on post paragraphs, so line breaks show; `max-width: 100%; height: auto` on CMS images, so a large photo never overflows its container; and links in post paragraphs keep the browser's underline.

## Patterns and Preferences

**One shared CMS fetch, one function per resource:**
`cmsFetch(path, { tag, empty, notFound })` in `_lib/cmsFetch.js`, exactly as `docs/cms/client-website.md` → Fetching CMS data specs it: empty when `HEADLESS_CMS_API_URL` is unset (so the template and a new site build before they are wired up), the Bearer key, `next: { tags: ["cms", tag], revalidate: 3600 }`, the `notFound` value on a 404 when given, a throw on any other non-2xx, and the unwrapped data.

Each CMS resource gets its own function in `_lib/`, named `getX`, which calls `cmsFetch` with its path, its own tag and its empty value. The template has none: a `getX` is added only when the site uses that ability and an ability doc in `docs/cms/` specs it. Adding one is a new `getX` file, its rendering per its ability doc, its test, and an update to `docs/site.md`.

**Where CMS content renders is decided per client:**
On its own route or inside an existing page through a component in `_components/`. Either way it is a Server Component that calls `getX()`, and the page builds static. Record the choice in `docs/site.md`.

**`_hooks/` is for client-only UI:**
Hooks there handle browser interaction (a modal, a menu, scroll visibility) and never fetch CMS data.

**Server Components by default:**
Add `"use client"` only to a small interactive island. No Context or state library unless more than one component actually needs the value.

**Every image goes through `next/image`:**
CMS images use the `src`, `width`, `height` and `altText` the CMS sends (`alt={altText}`), styled `max-width: 100%; height: auto`. The site's own images live in `public/` or in its own Cloudinary folder (`docs/site.md`), and also carry real `width`, `height` and alt.

**The site's own data:**
Data the site uses that isn't CMS content (a list of its own photos, for example) lives in `_data/`.

**Every page has metadata:**
Each page exports metadata with at least a title and description, since search is the reason the site is static. Every page but a post builds it with `pageMetadata()` (`_lib/siteMetadata.js`): its canonical URL, its own share title and URL, the feed link and the site's share card. A post's page builds its own article metadata. A new page is added to `buildSitemap.js`'s page list too.

**Structured data is microdata:**
schema.org data is plain `itemScope`/`itemType`/`itemProp` attributes, with invisible `<meta>`/`<link>` tags for details the page doesn't show: a Person on `/`, a BlogPosting on each post. Never a JSON-LD `<script>`, by Rich's decision, since it would need `dangerouslySetInnerHTML`.

**Saving notes:**
When Rich asks to save or remember something, write it into the most fitting project md file (`CLAUDE.md`, `docs/site.md` or `README.md`, never `docs/cms/`), not only into private memory, so it survives a context clear. In plan mode, where only the plan file can be edited, put the doc edit in the plan.

**In-line comments:**
Keep all code readable and explicit. Comments explain the logic in more abstract code, and every comment must be validated and true. Each file has a header comment explaining its purpose.

## Out of Scope (do not build)

- Anything that writes to the CMS: no admin pages or editing of CMS content. The site owner uses the CMS dashboard. The contact form is the one form that sends to the CMS: its message, which the CMS saves and emails to Rich (`docs/cms/contact.md`).
- Any CMS endpoint not specced in `docs/cms/`.
- Login, user accounts, a database, or storing any visitor data.

## Code Style

Formatting is Prettier with default settings (`.prettierrc`), run before every commit (`npm run format`), plus `npm run lint` clean.

- **File naming:** components in PascalCase.jsx (`ContactForm.jsx`), hooks in camelCase.js prefixed with use (`useModal.js`), CSS modules in snake_case (`contact_form.module.css`), everything else camelCase.js (`cmsFetch.js`).
- **File shape, top to bottom:** header comment → `"use client"` or `"use server"` if needed → imports (React, then Next, then third-party, then local, then styles) → module constants (`UPPER_SNAKE`) → helpers → the main export. Inside a component: hooks and state → derived values → handlers → JSX.
- **Exports:** components and pages use `export default function Name`. Hooks and lib functions are named exports (`export function useModal`, `export async function sendContactMessage`).
- **Functions:** function declarations for components, hooks and helpers. Arrows only inline (callbacks, `.map`).
- **Naming:** CMS fetchers are `getX`. Booleans read as questions (`isOpen`, `hasPosts`). Use the vocabulary of `docs/cms/` (post, body, paragraph, image, link, gallery), not synonyms.
- **Control flow:** early returns over nested if/else. No nested ternaries in JSX.
- **Quotes:** Prettier's defaults (double quotes). The `docs/cms/` snippets already use them, so a copied snippet doesn't change on `npm run format`.

## Code Review

A review is read-only. It produces findings; it never edits code. Fixes are their own task: plan in plan mode, Rich approves, build, verify, PR.

### Checklist

1. **Style is consistent** with Code Style above. If two files do the same thing two ways and neither is documented, raise it as a decision.
2. **No dead code:** unused imports, components, hooks, files, env vars, commented-out code. The Scaffold elements are exempt (Scaffold elements).
3. **Explicit, then DRY:** extract on the third copy, or the second when the copies could drift.
4. **Comments are necessary and true**, and every file keeps an accurate header comment.
5. **Docs match code:** the architecture tree, `docs/site.md`, Progress, `README.md` and `.env.example` describe what is in the repo.
6. **The integration still matches `docs/cms/`:** run the "Done when" list of `client-website.md` and of each ability doc this site uses against the code.
7. **The Anti-Patterns still hold:** `cmsFetch` only, secrets server-only, no browser fetch or browser email, static pages, no HTML injection (no `eslint-disable` of that rule), the security headers still sent, no empty fields, no hardcoded content, no aesthetic styling.
8. **Every state renders:** for CMS content, nothing returned, optional fields empty, and each content case its ability doc lists; for the contact form, a field missing, a bad email, a send failure and a success; for the accessibility menu, every setting by mouse and by keyboard, on a light and a dark system.
9. **Tooling is clean:** `npm test`, `npm run lint`, `npm run format` (no diff) and `npm run build` pass, with every page static, and the PR's CI (cms and check, which runs lint, the Prettier check, the tests, the build and `npm audit`) is green.

### Output

Findings as a list, most important first. Each has: file and line, checklist item, what's wrong, proposed fix, and type: **bug**, **cleanup** or **doc**. Anything that needs Rich's style or spec call is marked **decision**, with no fix proposed until he decides.

## Unit Tests

Vitest, node environment. `npm test` runs the suite once; `npm run test:watch` while working. A failing test blocks a commit the same as a failing build.

### What is tested

The boundaries, where a mistake breaks the site silently or leaks a secret:

- **`cmsFetch()`:** returns empty when `HEADLESS_CMS_API_URL` is unset, without calling fetch; sends `GET {url}{path}` with `Authorization: Bearer <key>`; passes `next: { tags: ["cms", tag], revalidate: 3600 }`; returns the unwrapped data; returns the `notFound` value on a `404` when one is given, and throws on a `404` when none is; throws on a non-2xx response (`401`, `429`, `500`).
- **Each `getX()`:** one test of its wiring: the path, its tag and its empty value.
- **`getPost()`:** finds the post whose slug the route param names, and returns `null` for one that isn't published.
- **FormattedText:** every row of the rendering examples in `docs/cms/posts.md`.
- **`groupImageRows()`:** 3:4 images pair, never more than two to a row, and an image too wide to share gets its own row, in order.
- **The revalidate route:** `401` with the documented body for a missing header, a wrong secret, and an unset `HEADLESS_CMS_WEBHOOK_SECRET`; `200` and the cms tag expired for the right secret. For the unset-secret case, send a full `Bearer <secret>`, not `"Bearer "` with nothing after it: header values are trimmed, so it arrives as `"Bearer"` and fails on length alone, and the test would pass even with the guard deleted.
- **`sendContactMessage()`:** a filled honeypot answers as sent without calling fetch; refuses a missing field, a bad email or an over-long name or message without calling fetch; reports a failure without calling fetch when `HEADLESS_CMS_API_URL` is unset; sends one request to the CMS's contact route with the key, the CSRF header and the message's fields; maps a 400's `fields` onto the form's fields; reports a failure on any other error or a network failure, without logging the key or the message.
- **The contact form** shows the success modal after a 201, a CMS field message after a 400, and the general failure message otherwise.
- **`buildSitemap()`:** the site's pages alone when there are no posts; each post at its own page after them, in order, dated by its updatedAt.
- **`buildFeed()`:** a valid feed for zero, one and several posts (order kept); the guid is the post's id, not a permalink; characters in a header are escaped; a null header or subHeader is left out; a post without a postDate is dated by its createdAt.
- **`subscribeToNewsletter()`:** a filled honeypot reports success without calling fetch; a bad email is refused without calling fetch; sends one request to the vendor with the email and the visitor's IP; reports a failure when the vendor answers with an error, without logging.
- **A bug that was fixed:** write the failing test first, then fix the code, so it can't come back.

Don't write a test for: static markup, styling, metadata, a constant, or Next.js behaviour itself. Rendering is checked by hand (see Manual testing).

### The pattern every test follows

- **Location and naming:** the test sits next to the file it tests (`cmsFetch.test.js`, `route.test.js`). Shared support lives in `src/test/`. One describe per unit; each it reads as a behaviour sentence: `it("throws when the CMS returns 401")`.
- **Arrange → Act → Assert,** separated by a blank line. One behaviour per test.
- **Test behaviour, not implementation:** assert on what was sent (URL, headers, body, next options) and what came back, or on the route's response, never on internals.
- **Mock only the edges:**
  - The network, through `mockFetch` in `src/test/helpers.js`, which replaces the global fetch. No test calls the real CMS or the real email service.
  - `revalidateTag` from `next/cache` (`vi.mock`), to assert which tag was expired.
  - `server-only`, stubbed in `src/test/setup.js`, because it throws outside a Next.js server build.
  - Env vars with `vi.stubEnv`, never real values. A real key or secret never appears in a test.
  - Nothing else in our own code is mocked.
- **Responses come from the contract:** CMS mock bodies use the shapes and messages in `docs/cms/`, copied word for word.
- **Independent:** mocks and stubbed env vars reset after each test (`vitest.config.mjs`). Tests pass in any order and alone.
- **No snapshots.**
- **Same rules as the rest of the code:** Code Style and Code Review apply to test files too.

### Manual testing

Rendering and the live loop are tested by hand, as the Testing sections of `docs/cms/client-website.md` and each ability doc describe: local rendering against the CMS (production by default; the local backend on port 4000, with a local key and secret, for anything not yet released: `docs/site.md` → Quirks), a static `next build`, and a wrong-secret `401` on the deployed route. The CMS operator then runs the webhook and live-update tests from the backend repo. Before the CMS is wired up, the site still builds and renders with no CMS content, since `cmsFetch()` returns empty while `HEADLESS_CMS_API_URL` is unset.

The contact form and the accessibility menu are checked in the browser on every change to them: a real message arrives, and every menu setting works by keyboard on a light and a dark system.

Content created in the CMS for testing belongs to the CMS database. List everything a test created so Rich can have the backend session delete it.

## Workflow Checklist

- Branch from an up-to-date main
- Check the relevant spec (`docs/cms/client-website.md` plus the ability's doc for anything touching CMS content, and `docs/site.md`)
- Create a plan in plan mode (EnterPlanMode / ExitPlanMode), never as a chat message
- On approval, build
- Checks after building:
  - Self-review the diff against Code Review → Checklist
  - `npm test` green; new or changed boundary code has tests per Unit Tests
  - `npm run lint`, `npm run format` and `npm run build` are clean, and every page builds as static
  - Every CMS call goes through `cmsFetch()`, every contact message through `sendContactMessage()`, and every newsletter signup through `subscribeToNewsletter()`
  - No secret is `NEXT_PUBLIC_`, committed, logged or read in a Client Component
  - No aesthetic styling added
  - Verified in the browser (`npm run dev`, then `next start` after a build)
  - Test content listed for deletion
- Only commit once the code is reviewed and approved and every check is green
- Commit, push and open a PR; the PR's CI (cms and check) must be green, then Rich merges it on GitHub

When Rich says to commit, first update Progress below to describe the state after the PR merges, on the same branch. After a merge Rich runs `/clear`, so the next task starts from this file and `docs/` alone. Anything worth keeping must be written here first.

## Progress

Made from `rmarafioti/frontend_scaffold` (Next 16.4.6, React 19.3.1). Issue #1 (rescoped) filled the template for this site:

- Every template placeholder marker is filled, and `CLAUDE.md`, `docs/site.md` and `README.md` describe this site.
- The posts ability per `docs/cms/posts.md`: `getPosts`, `getPost`, FormattedText, and posts on `/` (newest 3), `/blog` and `/blog/[slug]`, with Open Graph and Twitter metadata per post. Tested against a throwaway mock CMS (rendering, the 404, metadata, revalidation) and locally against the production CMS with Rich's test post (header, subHeader, postDate, two paragraphs and an image).
- Every scaffold element is kept, unrendered where unused; the `featureOne` to `featureThree` pages are deleted.
- The navbar has a Home link on the left, where a logo would go (the logo data and `ResponsiveThemeImage` are kept for one), and Blog and Contact as its section links; on mobile, Home and the menu button.
- Onboarded to client-kit (`docs/site.md` → Quirks): app installed, listed in `clients.json`, dry run matching, auto-merge and the `cms`/`check` ruleset on. Left: `autoMerge: true` in client-kit.
- Issue #5: posts are linked and found by their `slug` (`/blog/test-post-header`; the id URL is a 404). `/feed.xml` (static, teaser items, guid = the post's id) and the footer `NewsletterForm` through `subscribeToNewsletter` to Buttondown (pinned `X-API-Version: 2026-11-10`, double opt-in, a honeypot). The RSS link is in every page's `<head>`, from `FEED_ALTERNATE_TYPES` in `siteMetadata.js`, which the post page repeats since its own `alternates` replaces the layout's. Tested locally against production: a real signup, its confirmation and the subscriber in Buttondown. Left for Rich: write each new-post email in Buttondown by hand, until the RSS-to-email add-on.
- Issue #7: the contact form on `/contact` (in the navbar) sends through the CMS contact route (`docs/cms/contact.md`, backend #126), which saves it and emails Rich through Resend. `sendContactMessage` posts with the existing `HEADLESS_CMS_*` URL and key and `X-CSRF-Protection: 1`; a `contactCode` honeypot is checked first; a 400's field messages show next to their fields (`name` → `full_name`), and 401, 413, 429, other failures and an unset URL show the general error. Name at most 100 characters, message at most 5000. Full name, email and message only: no extras, no photos. EmailJS and its four vars are gone, and the success modal has no photo. Tested by Rich from local dev against production: a real message sent and received.
- Also in #7: the home page lists the newest 3 posts (`LatestPosts.jsx`), with a See all posts link to `/blog`. Hover styles apply only to a real pointer (`@media (hover: hover)`), never on touch screens. Local dev points at the production CMS by default; only something not yet released is tested on the local CMS, with a local key and secret (`docs/site.md` → Quirks; `.env.example` has both blocks).
- `style/production-polish` (no issue, by Rich's call): the site's brutalist design, described in `docs/site.md` → Design. Fonts, palette No. 151 (light) and a near-black dark theme, a fixed navbar with the accessibility button as its last cell, sliding menus, 2px lines, the post lists as rows of cells (`post_list.module.css`), the post page's pacing (`post.module.css`), a lead-in on `/blog`, and the success modal boxed like the menus. All fades are gone, with `FadeInSection` and `useVisibility`. The shared button and link pieces are in `button.module.css`; the template's global `button` rule is gone. Left for Rich to check in production: several posts in the lists, widths between 670 and 760px, and the hover states.
- Font size steps are 16, 18, 20 and 22px, set once in `AppWrapper.jsx` and passed to `AccessMenu.jsx` for its dots.
- `fix/home-link-and-paragraph-lines` (no issue, Rich's fixes after the first real post): Home is highlighted on first load (Vercel's regeneration renders `/` as `/index`, which the navbar now treats as `/`), on mobile too; the mobile menu's links are not highlighted, by Rich's call. A line between post paragraphs, and bold in a post paragraph set as a section title (Space Grotesk, 1.75em), since Rich uses bold only for those; Plex Mono's real italic is loaded. The RM favicon (`icon.svg`, `favicon.ico`, `apple-icon.png`). Share cards, design B, from `_lib/shareCardImage.js`: one per post (header, subHeader) and one for the site, built static with the `cms` tag, used even for a post with images. The empty segment (`--spacer-segment`) between the home page's posts and See all posts, and between posts on `/blog`. All in `docs/site.md` → Design. Left for Rich after deploy: refresh the post's preview in LinkedIn's Post Inspector, and check Home's highlight on the deployed home page after the next CMS change.
- `content/launch-copy-and-projects` (no issue, Rich's launch copy): the site is framed as where people in data and potential employers keep up with Rich, not only a blog. New lead-ins on `/`, `/blog` and `/contact`, and `SITE_DESCRIPTION` is "Projects, posts and what I'm working on in data." (no name, since it is the share card's subtitle under the name). The home page ends with About: Rich's portrait (`public/rich-marafioti.jpg`, `portrait` in `_data/photos.js`) and first paragraph in a row of boxed cells, the other two paragraphs boxed under it; on phones the photo is boxed on top and the text unboxed. A Projects page, `/projects`, in the navbar between Blog and Contact: the projects are the site's own data (`_data/projects.js`), not CMS content, each a cell with its name, description, Built with, and Site (globe), Code (GitHub logo) and Read the post links, each only when set. First project: Curb Mishaps, with no post yet (`postSlug: null`). The Projects lead-in is one sentence until most projects have posts.
- `feat/seo` (no issue, Rich's call before launch): the home page's title is "Rich Marafioti | Analytics Engineer"; every page but a post gets its canonical URL, its own share title and URL, the feed link and the site's share card from `pageMetadata()` (`siteMetadata.js`), which names the share card since a page's own `openGraph` drops the inherited one. `/sitemap.xml` (`buildSitemap.js`, tested; static, refreshed with the `cms` tag) and `/robots.txt`. Microdata, not JSON-LD, by Rich's decision: a Person on `/` and a BlogPosting on each post (docs/site.md → SEO). `SHARE_CARD_SIZE` moved to `siteMetadata.js`. Left for Rich after deploy: check `/` and the post in Google's Rich Results Test, verify the domain in Google Search Console (a TXT record in Namecheap) and submit the sitemap, add richmarafioti.com to his LinkedIn and GitHub and link it from curbmishaps.com, and refresh the post in LinkedIn's Post Inspector before the Wednesday launch post.
- `feat/about-profile-links` (no issue, Rich's call): About ends with GitHub and LinkedIn link cells (`GITHUB_URL` and `LINKEDIN_URL` in `siteMetadata.js`, which `SAME_AS` is built from). About is a CSS grid on desktop (looks as before, the links a row of two cells closing the block); on phones it is plain flow: the photo, then the links as two icon-only squares on its left (labels hidden but read), each three text lines tall so the unboxed bio wraps around them with even 1.5rem gaps. The links come right after the photo in the HTML so the text can wrap them, so a screen reader reaches them before the bio. The bio's first letter is larger and bold (Plex Mono 700, 2.25em) on every screen size. All in `docs/site.md` → Design → About.
- `feat/post-lists` (issues #23 and #10): `- item` lines in a post paragraph render as a bulleted list, with `parseParagraph` and `FormattedText` copied from `docs/cms/posts.md`. `FormattedText` builds the `<p>` and `<ul>` elements, and `PostBody` holds each paragraph's in one `<div>`, so the line between sections never cuts around a list. One blank line around a list, and bold is a section title only where it opens a paragraph (`PostBody`'s `opensWithTitle`); bold anywhere else, bullets included, is plain bold at the text size, by Rich's decision (docs/site.md → Design). `ci.yml` is client-kit's newer template: the `check` job also runs the Prettier check and the build. Left for Rich after deploy: a test post in the portal with a list between two lines of text, a bold bullet and a link bullet, then delete it. Also here: above All posts, every post ends with "Comments or thoughts about this post? Message me", linking to `/contact`. Every post's first letter is larger and bold, as the bio's is (`opening_letter.module.css`, shared by both). And images in posts: one height (smaller on phones), their own shape, never cropped, at most two to a row, one column on phones (docs/site.md → Design → Images in posts); checked with placeholder photos of every shape at desktop, tablet and phone widths, in a throwaway copy outside the repo.
- `feat/security-baseline` (issue #27): the template's security headers, Content Security Policy, raw HTML lint rule, and client-kit's `ci.yml` with the dependency check and pinned actions (Security above). The policy allows nothing beyond the template's. Checked in Chrome on production and dev servers: no policy errors on any page, a post's CMS images load, and Rich's real newsletter signup worked. Left for Rich after deploy: `curl -I https://www.richmarafioti.com` shows the headers.
- Open for Rich: a visual for the project cards. Tried and dropped: the project's share card and two chart screenshots as a tab on the card, and the image in a post-row cell.
- Open for the backend session: bold section titles are styled `<b>`, not real headings, since posts have only paragraphs and images. A heading element would come from client-kit's `posts.md` first.
- Open for the backend session: the architecture tree lists `AGENTS.md`, but `next dev` 16.4.6 did not write one here.

## Plan Authoring

When in plan mode, write the plan to be legible cold, understandable by someone who never saw the conversation that produced it. State what's being built, which files will be touched, and why this approach was chosen. Spell out what "same pattern as before" or "as discussed" means instead of writing it.

## Delegating to Subagents

Use subagents for research, exploration and investigation for a plan, and for completing smaller tasks.
