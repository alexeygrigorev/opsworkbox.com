# Analytics for content and offer experiments

Use the shared self-hosted Umami instance. Give each public site its own website ID so pages, sources and conversion definitions can be checked independently. Start with [OpsWorkbox Public](https://umami.169.58.119.163.sslip.io/websites/8cf34c60-fed8-44f6-86da-567efc52756c). The existing OpsWorkbox application property holds sign-in and API activity.

## What to check

| Question | Where to look |
|---|---|
| What people searched for | Google Search Console Performance by canonical page and query. Compare impressions, clicks and CTR for dates with available data. |
| Who lands and where they come from | Umami pages, sources and UTM reports. A source may be unknown if the browser shares neither a referrer nor a campaign tag. |
| Which pages and niches move readers to the offer | Umami Content to course waitlist funnel. For a niche question, clone the funnel and use the exact landing or workflow path as its first step. |
| Where the offer loses people | Umami Course to waitlist funnel. It includes visitors who landed straight on the offer. |
| How many people joined | AWS collector and daily email. Count new email addresses per list and use the collector's distinct email total across lists when reporting people. |

Use the same dates and site when comparing pages. Read the counts next to each rate. On Mondays save the previous seven complete days and the rolling 28 days, in Europe/Berlin. Mark unavailable sources as unavailable. AWS stores waitlist registrations. All new website activity goes to Umami. Historical AWS activity totals cannot reconstruct browser sessions.

## Event contract

| Event | When it fires |
|---|---|
| Native pageview | One canonical public page loads |
| `content_view` | Someone opens an industry landing, workflow, guide, comparison or SYSTEMology page |
| `resource_click` | Someone opens the worksheet preview or activates a workbook download |
| `tool_completed` | First valid manual calculation on the guide view |
| `offer_cta_click` | A content link to the starter course is activated |
| `offer_view` | The starter course page loads |
| `buy_click` | Buy opens the waitlist the first time on that page |
| `signup_submit` | The first locally valid form attempt |
| `signup_accepted` | The collector acknowledges the form. It fires at most once per waitlist per tab when storage is available. |
| `cohort_click` | Someone follows the link to Maven |
| `cohort_signup_submit`, `cohort_signup_accepted` | Submission and acknowledgement on the cohort waitlist |

A successful response includes existing subscribers. Buy clicks express interest. Sales require payment records on sites with actual checkout. Downloads and tool clicks record activation. Manual tool completions exclude sample calculations and invalid inputs.

Events carry the page and entry types, the workflow when known, and the offer or resource when relevant. A shared guide can have `niche=none` while its course CTA carries a specific workflow. The tab's first observed UTM source, then medium, then external referral host supplies the `source` property. A `direct` label means no source signal reached the tracker. Use short lowercase campaign labels on external links, for example `utm_source=newsletter&utm_medium=email&utm_campaign=cnc_rfq_launch&utm_content=worksheet`. Internal links preserve the user's selected workflow in `workflow`, which is removed from the analytics URL.

## Build and read the funnel

Under [OpsWorkbox Public Funnels](https://umami.169.58.119.163.sslip.io/websites/8cf34c60-fed8-44f6-86da-567efc52756c/funnels), choose Event for each step and use 60 minutes between consecutive steps.

1. **Content to course waitlist** uses `content_view → offer_view → buy_click → signup_accepted`. Use resource and CTA events to explain the progression.
2. **Course to waitlist** uses `offer_view → buy_click → signup_submit → signup_accepted`.

The installed Umami 3.0.3 groups by website and Umami session and applies report filters to the first step. Intermediate actions can occur between steps. These reports cannot join activity across devices or properties. One visit can involve several niches. Use the same dates and window for every niche funnel. Compute conversion rates from adjacent counts within a single funnel. Report AWS signup totals separately.

| If you see this | Check next |
|---|---|
| Search impressions rising and few clicks | Read the queries. Test a title and description that match the job people search for. |
| Visits arriving and few resource clicks or completions | Check that the first screen shows what the worksheet or tool does. Test the tool with an example. |
| Resource use with few offer views | Put a relevant course outcome next to the resource and measure the CTA. |
| Offer views with few Buy clicks | Test the specificity of the deliverable, visible price and sample outcome. |
| Buy clicks with few submits or accepted replies | Open the modal on mobile. Check validation, acknowledgement and collector availability. |
| Several relevant searches and consistent progression in one niche | Write the next article for the open query or task and link it to that niche landing. |

Log each test in the build log with the date, page, hypothesis, audience, one primary metric and its denominator, a comparison window and the next change. Give small samples time to accumulate.

## Add another site

1. Inventory its trackers, live metrics and consent behavior. Register a separate website ID in the existing instance, or reuse the verified property that already owns those exact pages. Keep the existing history. Add the tracker once per navigation.
2. Use the event names above for the same visible actions. Keep authoritative signup, payment and activation records in the system that performs each operation.
3. Use a hostname allowlist. Preserve consent behavior. Keep only canonical paths, approved campaign labels and the referrer origin. Block email, arbitrary query values, search text, tokens, form fields and tool values. Suppress synthetic traffic tagged with `utm_source=test` and verify the site-specific opt-out settings.
4. Save the two reports. Use the site's Search Console property for query data. Document the go-live time and source of truth for each metric.
5. Verify in a rendered browser before and after deployment on desktop and mobile. Test repeated, invalid, rejected, already subscribed, offline and blocked-tracker behavior and the consent or opt-out path. Intercept the collector in tests to avoid creating real emails. Send only an explicitly named technical probe when verifying production data ingestion. Then check the matching website in Umami and review a complete day of results before retiring existing counters.

DataTalks.Club already has an analytics configuration for the Academy. Check the property and its coverage first. AI Shipping Labs requires affirmative consent for optional analytics. Preserve its consent checks and keep its existing business records authoritative. The current rollout covers the public OpsWorkbox site.

[Umami event properties](https://docs.umami.is/docs/event-data) · [Umami funnel reports](https://docs.umami.is/docs/funnel) · [Umami 3.0.3 tracker source](https://github.com/umami-software/umami/blob/v3.0.3/src/tracker/index.js)
