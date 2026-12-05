# Website analytics playbook

The shared self-hosted Umami instance is where we measure website activity. Each site has a website ID for its own pages and browser events. Use this playbook when onboarding a site, shipping a new funnel, or changing the meaning of an existing event. Copy the [rollout template](analytics-rollout-template.md) into the adopter's repository and fill it in as you work.

## What goes where

| Question | Source | What to count |
|---|---|---|
| How did visitors arrive? | Umami | Landing page, referrer, campaign and entry visits |
| Which pages and actions move visitors toward the offer? | Umami | Ordered session funnels, conversion between two steps and resource use |
| What search demand are we picking up? | The site's Search Console property | Impressions, clicks and queries by canonical page |
| Did the signup, sale or activation actually happen? | The system that performs it | Deduplicated registrations, successful payments or activation records |

Send new browser activity only to Umami. Keep confirmed business records with the system responsible for them. A registration email may report the confirmed count and link to Umami. Keep addresses, email hashes, private records and raw form data out of analytics. Search queries can be compared with conversions at the page level. There is no visitor-level query join.

## 1. Define the decision and the funnel

Write the question before instrumenting. For example, “Do machining shops or freight carriers progress from the workflow guide to the course offer more often?” Record one primary metric, its denominator and the time window. Identify the entry page or audience and what you would change after the result.

Start with two saved funnels if there is an offer. One starts with the content or landing page, and one starts at the offer so it covers direct arrivals. Keep optional tool or download actions beside the main funnel. Require them as a step only if a visitor must take them. Measure each meaningful outcome on its own when a site has several offers.

### Browser event contract, revision 1

| Event | Trigger |
|---|---|
| Native pageview | One eligible, canonical page navigation, including an intentional route change in a single-page app |
| `content_view` | Eligible article or segment landing shown. Required only on pages that feed the content funnel. |
| `resource_click` | Resource link activated. Set `resource` to a documented value such as `worksheet` or `tool`. |
| `tool_completed` | First valid manual run per page view. Exclude samples, invalid input and repeats. |
| `offer_cta_click` | Link or button leading to a named offer activated |
| `offer_view` | Named offer displayed |
| `buy_click` | Buy button opens a dialog or starts checkout. Treat this as purchase intent. |
| `signup_submit` | First locally valid submit for this form instance |
| `signup_accepted` | The server acknowledges the request. Count once per tab and offer where possible. A previous subscriber may receive the same response. |

Reuse these names where their meaning fits. Give another flow a documented prefix if it needs a separate final step, as OpsWorkbox does with `cohort_signup_accepted`. Add one extension for a distinct action only when it answers a question the contract cannot answer. Avoid keeping the same name if the trigger or counting rule changes.

Use controlled values for `page_type`, `entry_type`, `niche`, `offer`, `resource` and `placement`. Record enum values in the site rollout record. Use canonical paths for page breakdowns. When useful, capture the first source observed in the tab as `source` and `campaign`. Label that attribution as first observed in the tab. A missing referrer or tag can mean that the application or browser withheld it. Treat `direct` as “no source signal.”

For external links use lowercase, short campaign labels. For example, `utm_source=newsletter&utm_medium=email&utm_campaign=cnc_rfq_launch&utm_content=worksheet`. Use the same source and medium spelling across campaigns. Use canonical links and existing navigation parameters inside the site so internal clicks preserve the original source.

## 2. Add the site to the shared instance

1. List existing trackers, verified website IDs, hosts, excluded routes, consent rules and delivery systems. Reuse an existing Umami property covering the same public routes. Keep authenticated apps or materially different traffic in a separate property. Record the existing history and timezone.
2. Register a site in the shared instance if a suitable property is missing. Put its script URL, website ID and production host allowlist in the site's configuration. Keep administrator or API credentials in the team's secret store. The browser only needs the public tracker configuration.
3. Load one tracker through the site's shared template. Gate loading and event dispatch according to the site's consent requirements. When consent is required, apply the same gate to optional attribution storage. Verify refusal and withdrawal.
4. Sanitize page and event payloads before sending. Keep canonical paths, the external referrer origin and explicitly allowed UTM labels. Drop private paths, arbitrary queries, fragments, emails and form or tool input. Use `utm_source=test` to suppress the test journey if the adapter supports it. Otherwise isolate developer and CI traffic with a separate test property or intercepted transport.
5. Hook the actual action or server response without blocking links, forms or checkout if Umami is unavailable. Disable any duplicate browser event sender after the site has been verified. Keep historical analytics and record the cutoff date.

The [OpsWorkbox example](experiment-analytics.md) links to the tracker configuration, payload filter and action hooks. Treat those files as a working example for a static site. Sites with client-side routing or different consent behavior need their own adapter.

## 3. Verify and release

| Check | Expected result |
|---|---|
| One tagged external visit and one ordinary visit | One pageview per navigation, correct site and URL, expected source or missing-source label |
| Desktop and mobile paths | Content, resource, CTA and offer events appear in the intended order. Check direct landing on the offer too. |
| Form and checkout outcomes | Invalid input emits no valid-submission event. A rejected request emits no accepted event. Retried requests follow the documented deduplication rule. |
| Navigation and blocking | Links, downloads and forms still work with tracking blocked. Opt-out or declined consent suppresses events as specified for the site. |
| Payload inspection | No personal information, private paths, arbitrary query values or tool inputs. Only the expected site ID and approved event properties. |
| Production readback | Live scripts load, the receiving Umami property records an approved technical probe or naturally occurring traffic, and saved reports use the expected events. Keep probe events outside funnel steps. |

Run the browser checks before release and again against the deployed URL. Intercept forms during analytics tests to avoid creating real registrations. If business endpoints need a live check, use their test partition or fixtures. Record the commit, deployment time, report links and verification result in the rollout record. Verify a complete reporting day before using the data to judge an experiment. If the deployment miscounts or exposes fields, disable the tracker configuration and fix the adapter before collecting more data. Forms and checkout should keep working.

## 4. Review the counts and record a decision

Review the previous seven complete days and the rolling 28 days. Use one timezone and matching windows. Show the count entering each step beside its rate and compare equivalent pages or audiences. Use the same tracking coverage before comparing two variants. Mark missing days or sources as unavailable. Where traffic is sparse, record the observation and wait for more evidence.

- Search impressions with few clicks can justify a title or intent change.
- Visits with few resource activations call for a clearer example, placement or tool experience.
- Useful resource use with few offer visits calls for checking relevance and the next step.
- Offer visits with few Buy clicks call for checking price, audience and the promised outcome.
- Buy clicks with few accepted submissions call for checking mobile layout, form validation and service availability.

Use adjacent step counts from the same funnel to compute conversion. Distinct visits, event activations and saved registrations are different units. For the currently deployed Umami 3.0.3, the native funnel groups by website and Umami session. Its filters apply to the first step, and intermediate actions can occur between steps. Compare a niche using its canonical entry path as the first step. Recheck these details after upgrading Umami.

## Keep this playbook current

The adopter's rollout record owns its URLs, consent policy, event exceptions and results. Update the shared playbook here after a rollout exposes a reusable change. When changing the contract, record the date, old and new meaning, affected sites, and the migration or comparison cutoff. Test on one adopter first and use its verification to update the template. Link each adopter's rollout record from the table when it goes live.

| Site | Status | Handoff |
|---|---|---|
| Public OpsWorkbox | Live since 5 December 2026 | [Site notes and funnels](experiment-analytics.md) |
| DataTalks.Club | Next candidate | Check the existing DataTalks.Club property and Academy setup before extending coverage. |
| AI Shipping Labs | Next candidate | Preserve the site's analytics opt-in and withdrawal behavior. Keep the existing registration and payment records authoritative. |

### Contract history

| Date | Revision | Change |
|---|---|---|
| 2026-12-05 | 1 | Recorded the common browser contract and rollout checks after the OpsWorkbox migration to Umami. |

[Umami event properties](https://docs.umami.is/docs/event-data) · [Umami funnel reports](https://docs.umami.is/docs/funnel) · [Installed funnel implementation](https://github.com/umami-software/umami/blob/v3.0.3/src/queries/sql/reports/getFunnel.ts)
