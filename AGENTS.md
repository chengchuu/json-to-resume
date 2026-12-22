# Repository Guidelines

## Project structure and module organization

This Vue 3 single-page app renders the resume directly. `src/main.js` mounts the layout from `src/components/` and imports `src/style/bootstrap.scss`, the single Sass entry point for Bootstrap 4 and the resume styles. Keep bundled images in `src/assets/img/`.

Select one profile through `RESUME_PROFILE` in the environment or `.env.local` (default `example`). `config/resume-profile.js` maps `@resume` to `src/conf/resume.<profile>.js` and `@resume-zh-CN` and `@resume-en-US` to matching `src/i18n/<locale>.<profile>.js` files. Reject invalid suffixes and missing resumes. Never glob personal data or fall back to another profile. Commit only the example and its translation. Restart Vite after adding or removing profile files.

Configure Autoprefixer in `vite.config.mjs` and lint rules in `eslint.config.js`. Vite copies `public/` into the generated `dist/` directory. Do not edit build output by hand. `build/build.js` handles optional bundle analysis, and `scripts/validate-pages.js` checks the Pages artifact.

## Build, test, and development commands

Use Node.js 22, at least 22.12.0. The project does not declare an `engines` field. GitHub Actions uses `npm install` without dependency caching. Locally, use pnpm for dependency operations with the committed `pnpm-lock.yaml`; run lifecycle scripts through npm. Preserve the lockfile policy and do not add `packageManager`, Corepack, or installer automation.

Keep security overrides in `pnpm-workspace.yaml` and `package.json` in sync so local pnpm installs and npm installs in CI use the same constraints.

- `pnpm install --frozen-lockfile` installs the dependency graph recorded in `pnpm-lock.yaml`.
- `npm run e2e:install` installs the Chromium browser used by end-to-end tests.
- `npm run dev` starts Vite on port 8081 and opens a browser; `PORT` overrides the development port.
- `npm run dev -- --no-open` starts the development server without opening a browser.
- `npm run build` creates a root-path production bundle in `dist/`.
- `npm run build:pages` creates the GitHub Pages bundle with `/json-to-resume/` as its base path.
- `npm run validate:pages` checks the built Pages assets, metadata, `robots.txt`, and `sitemap.xml`; run it after `npm run build:pages`.
- `npm run build -- --report` writes and opens `node_modules/.cache/bundle-report.html`; `CI=true` disables opening it.
- `npm run preview` previews a root-path build; `npm run preview:pages` previews a Pages build.
- `npm run lint` checks JavaScript, Vue components, and `index.html` with ESLint 9.
- `npm run lint:fix` applies supported ESLint fixes.
- `npm run test:node` checks base paths, artifact path traversal, and profile isolation.
- `npm run unit` runs Vitest component tests with jsdom and V8 coverage.
- `npm run e2e` runs the Playwright Chromium suite.
- `npm run test` runs the Node, unit, and end-to-end suites in sequence.
- `npm run e2e:preview` and `npm run e2e:pages` test the corresponding production preview. Build the matching artifact first; both builds overwrite `dist/`, so run them sequentially.

## Coding style and naming conventions

Follow `.editorconfig`: use UTF-8, LF line endings, two-space indentation, a final newline, and no trailing whitespace. JavaScript follows the ESLint flat configuration with double quotes, semicolons, and trailing commas in multiline structures. Vue 3 templates use `eslint-plugin-vue` correctness rules, and `index.html` uses `@html-eslint`. Name Vue components and files in kebab case, following `m-resume.vue`. Use descriptive camelCase names. Keep compatible Options API components and JavaScript; do not introduce a store or TypeScript without a requirement. Node helpers remain CommonJS; Vite, Vitest, and Playwright configurations use `.mjs`. Do not add broad guards or fallback state around guaranteed internal resume data.

## Internationalization

Use Vue I18n in Composition mode with the global `$t` helper in templates. Keep section headings, standard field labels, date formats, and punctuation in the locale dictionaries under `src/i18n/`. Use `labelKey` for standard personal information fields and `label` for custom text.

Use `YYYY-MM` for `startDate` and `endDate`. An explicit `endDate: null` means the entry is ongoing. Omit both fields for undated entries. Keep the example and README aligned with the current schema without maintaining legacy aliases.

Support `zh-CN` and `en-US` in both the template and the example resume. Resolve BCP 47 tags in `src/i18n/index.js` and set the document language to the selected dictionary. Default to `zh-CN`.

Show the language selector at the top right only when at least two languages are available. Count the original and translations with nonblank text matching enabled fields. Keep the order defined by `localeNames` (中文 | English). Render the current language as bold, noninteractive text with `aria-current="true"`, other languages as underlined native buttons, and separators with `aria-hidden="true"`. Hide the entire selector without reserving space in print and PDF output. Switching updates Vue I18n, the rendered resume, document title and HTML language in place. Keep the current selection for printing. Do not persist the choice or change the URL. On reload, use `locale` if available. Otherwise use `defaultLocale` for both the template and the content.

Write original strings in the profile using `defaultLocale` and select the display language with `locale`. Apply sparse translations by stable string ID in `src/i18n/localize-resume.js`. IDs must be unique within each list. Both personal information columns share one ID namespace. Each highlight has an `id` and `text`. Preserve source order, dates, URLs, styling, levels and print flags. Missing translations retain original text. Explicit empty strings stay empty. Warn in development for missing translation files and unknown IDs.

Maintain sentence punctuation in the profile and each translation file. End statements with `。` in Chinese and `.` in English, before any trailing link. Omit final periods from headings, titles, names, tags and link labels. Judge each entry by its meaning, since `name` can also contain a statement. Never append periods in the renderer.

Render ordinary text and `highlights` with Vue interpolation. Only explicit `descriptionHtml` and `valueHtml` fields may contain trusted HTML. Preserve list markup and print pagination. When adding text fields, update the resolver, bilingual example, README, and regression tests.

## Section visibility

Use `{ enabled, items }` for `companies`, `projects`, `openSourceContributions`, `individualProjects`, `writingAndSpeaking`, and `skills`. Use the heading 技术分享 / Writing & Speaking for `writingAndSpeaking`. Keep `personInfo` as `{ enabled, left, right }`. Nested tags, products, details and highlights remain arrays. Render `individualProjects`, `writingAndSpeaking`, `skills`, and `others` in that order. The optional `others` section requires explicit `enabled: true`. All other sections and all items default to enabled. Preserve optional examples and their translations when reorganizing sections. Use `enabled: false` to hide them unless removal is requested. Use a shared custom `others.title` or the localized default heading. Entries support a topic, optional description and optional link. Keep switches in the profile. Translation maps remain keyed directly by ID.

Validate IDs and localize before filtering in `src/utils/resolve-resume.js`. Keep disabled entries available for translation and leave the source unchanged. Use `v-if` to omit disabled or empty sections, including sections with no enabled entries. Keep both personal information columns if either has visible fields. Visibility does not remove private data from bundles. Preserve the separate `hideInPrint` and `allowPrintBreak` rules for visible entries.

Render Personal Projects (个人项目) with the compact Writing & Speaking list. Show only the project name and one link per entry. Translate `name` and `linkContent` by stable `id` and share the source `link` across locales. Omit the timeline, dates, icons and details. Keep each row together in print unless `allowPrintBreak` is true and honor `hideInPrint`.

## Open source contributions

Place the optional `openSourceContributions` section between Project Experience and Personal Projects. Reuse the experience timeline and print rules. Each item represents one GitHub repository (`owner/repo`) with a linked name and a compact `contributions` list. Build links from `type` (`pr` or `issue`) and the positive integer `number`. Translate descriptions by repository and contribution IDs. Omit repositories with no enabled contributions, including from language availability checks. Identify public records as examples once in the profile comment and README. Write each contribution as a concise resume statement without a repeated “示例：” or “Example:” prefix.

Use `.resume-inline-link` for PR and Issue links and for links following text in Personal Projects, Writing & Speaking and Additional Information. Keep the anchor adjacent to the text in the template so its 8px margin supplies the entire gap. Omit brackets and leave no gap when the link is absent. Keep short labels intact and let oversized URLs wrap within the available width. Preserve link colors, underlines and print rules.

## Visual design

Design and verify the resume for desktop browsers and print/PDF output. Mobile support is out of scope unless the user explicitly requests it. Do not add mobile-specific layouts, breakpoints, or tests, or require separate mobile verification.

Preserve the resume's original color palette, visual style, and print pagination rules. Get explicit user approval before changing colors, typography, spacing, or layout, including changes proposed as bug fixes or accessibility improvements.

## Testing guidelines

Vitest discovers `test/unit/specs/**/*.spec.js` and mounts Vue 3 components with Vue Test Utils 2. Coverage includes application JS and Vue files except `main.js`, with LCOV and text reports under `test/unit/coverage/` and no threshold. Node checks live in `test/node/` and browser scenarios in `test/e2e/specs/`; these are excluded from Vitest discovery. Playwright starts the development server by default, or the matching preview for `E2E_MODE=preview` or `pages`. Check direct loading and refresh at the site root, badges, progress accessibility, print visibility, browser errors, and failed local resources. Generated reports are ignored. Vitest and the Playwright development server select the example. Set `RESUME_PROFILE=example` when building for preview tests if a local profile is configured. Before submitting, run lint and all tests, then build and browser-test each production base path sequentially. Run `validate:pages` after the Pages build.

## Framework and build boundaries

Keep Vue and `@vue/compiler-sfc` aligned. The layout imports the resume directly; there is no client-side router or hash redirect. Render the sole page at `/` locally and `/json-to-resume/` on Pages. Preserve port 8081, strict port checks, disabled production source maps, hashed assets under `dist/static/`, and optional bundle analysis outside the deployment artifact. Vite manages shared modules and preserves template whitespace to retain inline spacing. `config/base-path.js` normalizes `BASE_PATH`; root builds use `/`, while Pages builds use `/json-to-resume/`. Use Vite's default modern-browser target; no ES5 or IE compatibility is promised. Do not use `NODE_OPTIONS=--openssl-legacy-provider`.

## GitHub Pages deployment

`.github/workflows/pages.yml` runs on pushes to `main` and manual dispatch. Its build job installs dependencies and Chromium, runs lint and all tests, builds and validates Pages, runs the production Pages browser test, then uploads `dist/`. The separate deploy job publishes only that artifact. Keep the canonical URL, Open Graph URL, JSON-LD URL, `robots.txt`, sitemap, and `SITE_URL` in `scripts/validate-pages.js` aligned with `https://chengchuu.github.io/json-to-resume/`. Do not deploy or change repository Pages settings as routine validation.

## Commit and pull request guidelines

Recent history uses Conventional Commit-style subjects such as `feat(project): ...`, `chore(deps): ...`, and `docs: ...`. Keep the subject concise and imperative; add a scope when it clarifies the affected area. Husky runs lint-staged before commits, and lint-staged applies ESLint fixes without an explicit `git add`. Pull requests should explain the change and verification performed, link relevant issues, and include before-and-after screenshots for visible resume or layout changes. Do not commit generated `dist/` files unless a release workflow explicitly requires them.
