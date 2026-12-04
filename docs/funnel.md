# Content site and course funnel

How the public guides, the course waitlist and the Maven cohort page fit
together, and what has to be true before a page goes live.

## Routes

| Route | Source | Primary action |
|---|---|---|
| `/workflows/` | `workflows/index.html` | none (list of guides, grouped by `group`, A–Z) |
| `/workflows/<slug>/` | `_workflows/<slug>.md`, layout `workflow` | Preview the course exercise → `/course/?workflow=<slug>` |
| `/course/` | `course/index.html` | Notify me (waitlist `starter_course`) |
| `/cohort/` | `cohort/index.html` | Notify me (waitlist `maven_cohort`); secondary link to the Maven program |
| `/guides/`, `/guides/<slug>/` | `_guides/*.md`, layout `editorial` | none |
| `/compare/`, `/compare/<slug>/` | `_compare/*.md`, layout `editorial` | none |

Navigation shows Workflows, Guides and Comparisons only when their collection
has pages, so no link points at an empty index. An empty index page is also
`noindex`.

## Publishing rule

Only reviewed pages go into `_workflows/`, `_guides/` and `_compare/`. Before
committing one, run:

```sh
scripts/content-gate.sh _workflows/<slug>.md
```

The gate checks mechanical Stylint. It also scores the body, meta
description, lead and the description with the lead against 0.18 using
the pinned Stylint model. It runs locally with the Stylint and PyYAML
environment. Review any extra copy added by the layout in the rendered page
before releasing a guide.

When the first page of a collection ships, delete the `sitemap: false` line
from that collection's index (`workflows/index.html`, `guides/index.html` or
`compare/index.html`). While a collection is empty its index is `noindex` and
stays out of the sitemap. Drafts stay outside the repository. A small approved slice is fine:
indexes, the course workflow picker and the sitemap list only what exists.

### Front matter

```yaml
title: Short, specific title
description: One or two sentences; used for the meta description and the index row.
group: Finance          # workflows only; index task group
niche: month-end-close  # workflows only; defaults to the file name
worksheet_file: /assets/worksheets/month-end-close.xlsx  # optional, ungated download
worksheet:              # optional; rendered as a checklist
  - Step written as an instruction.
author: Alexey Grigorev # guides/compare: Article JSON-LD is emitted only when author and date are both set
date: 2026-12-03
last_modified_at: 2026-12-10
sources:                # optional; rendered as a Sources list
  - title: Book or page title
    url: https://example.com/
    note: chapter 3
```

## Direct links by workflow

Use `/course/?workflow=<id>` with an ID from `_data/course_workflows.yml`
for a campaign link. The visitor sees the preselected job and can choose
“Not sure yet” before saving. Unknown IDs are ignored. Published guides
still appear in the selector and keep the same links. The canonical course
URL stays `/course/`. A campaign link can record demand before its guide
is published.

## Lead capture

Leads go to the first-party collector in `DataTalksClub/aws-infra`
(`sandbox/opsworkbox`, contract v1). Configure it in `_data/lead_api.yml`:

- `base_url` empty: `/course/` and `/cohort/` show static prelaunch text, no
  form, and the site sends no events.
- `base_url` set to the HTTPS API base: the form posts to `<base_url>/signup`
  and funnel events go to `<base_url>/event`. Non-HTTPS values are ignored.

A lead exists only when `/signup` answers `200 {"ok":true}`. Opening a page,
clicking a button or pressing Notify me is not a lead. Retries reuse the same
`event_id`; the collector deduplicates by lowercased email per list.

Without JavaScript the form stays hidden and the page says the form needs
JavaScript. Waiting, invalid input, offline, rate-limited and server-error
states are shown next to the button. A timeout, network failure or 5xx says
the save could not be confirmed (it may have happened) and keeps retry
enabled; the retry reuses the `event_id`, so it cannot create a second lead.

## Attribution

`assets/funnel-actions.js` keeps two records in `sessionStorage` (cleared when the tab
closes; no cookies):

- first touch: entry path, external referrer origin (`https://host/`, never the
  path or query), UTM source/medium/campaign/content/term;
- last touch: UTM values from the most recent page opened with UTM parameters.

Internal links carry no UTM parameters. Both records are sent with `/signup`
and `/event` in the contract's `first_touch` / top-level fields. The collector
derives the channel.

## Events

| Event | When | Collector action |
|---|---|---|
| `workflow_guide_view` | a workflow guide loads | `guide_view` |
| `worksheet_download_click` | a guide's Excel download link is clicked | `worksheet_download_click` |
| `course_preview_click` | the guide's primary button is clicked | `course_preview_click` |
| `course_preview_view` | `/course/` loads (`niche` from a matching published guide or campaign job) | `course_preview_view` |
| `maven_cohort_click` | the Maven program link is clicked | `maven_cohort_click` |

The worksheet event records an activation of the download link. The browser
downloads the workbook directly, regardless of tracking availability.

Umami is optional. Fill `_data/analytics.yml` with the script URL and a
dedicated OpsWorkbox website ID; until then no Umami script loads. Umami
properties are `niche`, `intent`, `touch` (entry page type) and `channel`.

## SEO

Technical:

- Every page is static HTML from Rustkyll; nothing important is rendered by JavaScript.
- Canonical URL is the final trailing-slash URL on `https://opsworkbox.com`.
  It only becomes valid for visitors once GitHub Pages serves a certificate
  for the apex (see the status note in the intake).
- `sitemap.xml` is generated by Rustkyll from pages and collections, so it
  lists exactly the published routes; `404.html` is excluded with `sitemap: false`.
- `robots.txt` allows everything and points to the sitemap.
- JSON-LD: `BreadcrumbList` on guide, comparison and workflow pages;
  `Article` only when `author` and `date` are set. No `Course`, `Offer`,
  price or rating markup: there is no price, date or review to describe.
- One `h1` per page, short `h2` sections, descriptive link text, meta
  description from front matter, Open Graph title/description/url.

Content:

- One workflow guide per niche, written for the person who runs that job,
  each with an ungated worksheet and one link to the course preview.
- Guides on documenting work (why to write it down, choosing the first
  workflow, capturing how work actually happens) link to the relevant
  workflow guides and to each other.
- Comparisons ("OpsWorkbox vs X") use the same structure: who each tool is
  for, a feature table with only verifiable facts and their sources, where
  each one is the better choice, and the date the facts were checked.
- Book and course references appear as a Sources list on the page that uses them.

### Search discovery after deployment

The sitemap lists canonical, indexable pages. To request recrawls in Bing and
other IndexNow participants, send only the new or changed public HTTPS URLs
after verifying each one is live. The site's public ownership key is
`indexnow.txt`. Here's a submission for the two waitlists:

```sh
key=$(cat indexnow.txt)
jq -n --arg key "$key" '{
  host: "opsworkbox.com",
  key: $key,
  keyLocation: "https://opsworkbox.com/indexnow.txt",
  urlList: ["https://opsworkbox.com/course/", "https://opsworkbox.com/cohort/"]
}' | curl --fail-with-body --show-error --silent -o /dev/null -w '%{http_code}\n' \
  -H 'Content-Type: application/json; charset=utf-8' --data-binary @- \
  https://www.bing.com/indexnow
```

Record the response. HTTP 200 confirms receipt. HTTP 202 confirms receipt
with key verification pending. Check actual index coverage separately.
Google Search Console uses its own sitemap and URL Inspection reports.
[Official IndexNow documentation](https://www.indexnow.org/documentation)

### Browser tool measurement

The first wave adds checks for CNC quote intake, marine warranty credits and food supplier documents.
The article and Excel file work without JavaScript. After an edit, the first completed manual
check on each guide page view can emit `workflow_tool_completed` through the same anonymous collector.
Sample runs, missing required values and repeats on the same page view do not add a count.
The event includes the existing page and channel attribution and the workflow slug.
Tool inputs and results stay in the browser.

The sandbox collector and report in `DataTalksClub/aws-infra` must recognize
`workflow_tool_completed` before deploying the client. The daily email adds counts by niche and
acquisition channel when there are tool events. Use the existing test campaign convention to
check the collection path without including those events in the daily report.

### Article actions

Each article has one named next action with context from its own example.
Its destination is keyed to the workflow from that article, including on
the documentation and comparison pages. The link still works without
JavaScript. The same `course_preview_click` counter uses the workflow
on the link when the article does not have a workflow of its own.

The 15 workflow guides keep a separate ungated Excel action. The course
page shows a shortcut to enrollment registration before the longer explanation.
