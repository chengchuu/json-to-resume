# Implementation Plan for Merging Project Experience into Work Experience

Use Plan A. Each company manages projects directly through an optional `projects` field. Remove the top-level `projects` field and the separate "Project Experience" section. Personal projects remain under `individualProjects`, and open source contributions remain grouped by repository.

## Design goals

Readers can see employment dates, position, responsibilities, and project results within the same work experience entry. Maintainers only need to edit the corresponding company configuration to reorder or hide a project.

Each project belongs to one company and is displayed in configuration order. Direct nesting eliminates `companyId` and the need for association queries. The tradeoff is one additional level in translation data. When moving a project, move its corresponding translations at the same time. This change does not retain the old configuration read logic.

## Configuration and translations

The following snippets show one company and one project. During the migration, preserve the existing entries, fields, and IDs.

### Chinese source

In [resume.example.js](../src/conf/resume.example.js), continue using the module's `enabled` and `items` structure.

```js
export default {
  companies: {
    enabled: true,
    items: [
      {
        id: "rabbit-tech",
        name: "上海兔飞猛进网络科技有限公司",
        startDate: "2022-06",
        endDate: null,
        position: "初级喂猫师",
        projects: {
          enabled: true,
          items: [
            {
              id: "spring-cat-care",
              name: "春节期间外高桥保税区上门喂猫",
              description: "春节期间为外出的主人照看猫咪。",
              highlights: [
                { id: "visit", text: "每次上门补充猫粮和饮用水，清理猫砂。" },
              ],
            },
          ],
        },
      },
    ],
  },
};
```

Projects require `id` and `name`. Project IDs must be unique within the same company. Different companies can use the same project ID. The `tags`, `products`, `details`, and `highlights` arrays under a project continue to match entries by ID.

Preserve the optional `iconName`, `iconLink`, `description`, and `descriptionHtml` fields. Render ordinary text with Vue interpolation, and render HTML only from trusted rich-text fields. Use `YYYY-MM` dates, and use `endDate: null` for an entry that continues to the present. When dates are omitted, do not display a date column or separator.

### English translations

In [en-US.example.js](../src/i18n/en-US.example.js), look up translations by company, project, and highlight ID in that order. Maintain dates, links, styles, and switches only in the source content.

```js
export default {
  companies: {
    "rabbit-tech": {
      name: "Shanghai Rabbit Tech",
      position: "Junior Cat Sitter",
      projects: {
        "spring-cat-care": {
          name: "Lunar New Year Cat Visits in Waigaoqiao",
          description: "Cared for cats while their owners traveled over Lunar New Year.",
          highlights: {
            visit: { text: "Refilled food and water and cleaned litter boxes on each visit." },
          },
        },
      },
    },
  },
};
```

When a translation is missing, keep the source text. Preserve explicit empty strings as empty values. Only enabled projects and their visible content participate in language availability checks.

## Page and print rendering

The sections appear in this order: personal information, work experience, open source contributions, personal projects, writing and speaking, skills, and additional information. Each section continues to use its existing visibility rules.

Each company retains one timeline node. Display the company name and employment dates first, followed by the department, position, job responsibilities, and product badges. Display projects after the product badges and preserve the existing fonts and colors. Make the project name bold and use a smaller font size than the company name. Place tags directly after the name and align an optional date to the right. Display the description, highlights, details, and related products in that order.

Do not add horizontal lines or repeat the timeline and section title between projects. If no visible projects remain, keep the existing company layout and do not reserve empty space.

### Visibility rules

- When `companies.enabled` is `false`, hide the entire work experience section. When a company's `enabled` is `false`, hide that company and its projects.
- If a company omits `company.projects`, sets `projects.enabled: false`, clears `items`, or disables all projects, display only the company experience.
- Project and child entries are enabled by default. An `enabled: false` field affects both the web page and print output. When a project is disabled, preserve its source text and translation.
- When `hideInPrint: true` is set on a company, hide the entire company and its projects in print. Set this field on a project to hide only that project.

### A4 pagination

The current print styles try to keep an entire experience entry on the same page. After the merge, an entry for a company with many projects might leave a large blank area at the end of a page if the entire company remains nonbreakable.

- When no project is printable, retain the company's existing pagination rules, including cases where every project is hidden only in print.
- When printable projects exist, allow page breaks between projects. Keep the company title, department, position, and responsibilities on the same page where possible. The company-level `allowPrintBreak` setting controls only whether the company description can split across pages.
- By default, keep short projects intact when moving them to a new page. Set `allowPrintBreak: true` on long projects to prioritize pagination between paragraphs or list items. Keep the project title with the beginning of the project body.
- Retain the existing orphan control, `keep-together` behavior, and language selector hiding rules for print. Browsers cannot guarantee that every page break will occur at the end of a sentence, so check the actual PDFs during acceptance testing.

## Implementation steps

### 1. Migrate the example and translations

- [ ] Move `spring-cat-care` and `holiday-dog-walking` under `rabbit-tech`, and move `xinjiang` under `meow-education`. Move the English translations accordingly and preserve all project highlights.
- [ ] Check the example dates. The end date for `xinjiang` is `2022-09`, which is later than the employment end date of `2022-06`. Change the example project end date to `2022-06`. Do not automatically correct dates that users have entered.
- [ ] Remove the top-level `projects` field from both examples. Change only the public examples; users should migrate their personal configurations to the same structure.

### 2. Parse the configuration and render the page

- [ ] Reuse the recursive translation logic in [localize-resume.js](../src/i18n/localize-resume.js). Validate IDs and translate entries before filtering for visibility. Check whether errors for nested projects identify their parent company.
- [ ] Remove top-level project parsing from [resolve-resume.js](../src/utils/resolve-resume.js). For each visible company, generate a `projects` array and reuse the existing entry filtering logic. Return an empty array when no projects are configured, and preserve the input object unchanged.
- [ ] Remove the separate project section from [m-resume.vue](../src/components/m-resume.vue). Remove `sections.projectExperience` from both language dictionaries.
- [ ] Render projects under each company in [m-resume-experience.vue](../src/components/m-resume-experience.vue), and use each project ID as the list key. Reuse the body and badge templates while preserving the repository links and list behavior for open source contributions.
- [ ] Scope project title and pagination styles in [__m-resume.scss](../src/style/__m-resume.scss). Preserve the styles for the other modules.
- [ ] Update the section order, configuration examples, translation paths, and print instructions in [README.md](../README.md) and [AGENTS.md](../AGENTS.md).

### 3. Add regression tests and perform acceptance testing

- [ ] In `test/unit/specs/localize-resume.spec.js`, test duplicate IDs across companies, duplicate IDs within a company, project reordering, translation fallback, and language availability for disabled projects.
- [ ] In `test/unit/specs/m-resume.spec.js`, cover every visibility combination, nested highlight filtering, and print switches. Verify that a company with no projects still renders.
- [ ] In `test/e2e/specs/resume.spec.js`, update section count and order assertions. After switching to Chinese or English, verify that the two companies display 2 and 1 projects, respectively. Confirm that each project appears only once and that open source contributions and personal projects remain separate.
- [ ] Export Chinese and English A4 PDFs separately with independent long-text samples. Check short projects at page ends, long projects across pages, project titles, and the first lines of project bodies. Verify that hidden projects leave no extra blank space.
- [ ] Run the following commands sequentially from the repository root. The two builds share `dist/`, so validate the corresponding output after each build.

```bash
export RESUME_PROFILE=example
npm run lint
npm run test
npm run build
npm run e2e:preview
npm run build:pages
npm run validate:pages
npm run e2e:pages
git diff --check
```

Deliver the configuration, translations, components, and tests together. When rolling back, restore these parts together to avoid the old template reading a new configuration and omitting projects.
