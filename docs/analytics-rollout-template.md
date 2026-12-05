# Analytics rollout for <site>

Copy this file to the site's repository for each new rollout. Replace the placeholders and remove unused rows. Link the finished record from the [shared playbook](https://github.com/alexeygrigorev/opsworkbox.com/blob/main/docs/analytics-playbook.md).

## Scope and ownership

| Field | Value |
|---|---|
| Owner and review date | |
| Site, canonical hosts and route scope | |
| Umami website ID, dashboard and installed tracker version | |
| Search Console property, if relevant | |
| Existing trackers, coverage and duplicate sender cutoff | |
| Consent behavior, opt-out and excluded paths | |
| Source of confirmed signups, purchases or activations | |
| Timezone and first complete reporting day | |

## Measurement plan

- **Decision** — What will we change if we see the result?
- **Audience and entry path** —
- **Hypothesis** —
- **Primary metric, numerator and denominator** —
- **Comparison group and window** —
- **Saved report links** —

| Event | Page or component | Trigger | Required properties and allowed values | Counting or deduplication rule |
|---|---|---|---|---|
| Native pageview | | | | |
| <event> | | | | |

Record a tagged external URL used for QA, which pages suppress test hits, and how the adapter strips private URL data. Keep credentials and test addresses out of this record.

## Release evidence

| Check | Result or evidence link |
|---|---|
| Desktop and mobile event order before and after deployment | |
| Direct offer entry, campaign, referrer and one pageview per navigation | |
| Invalid form, failed response, repeat and successful acknowledgement | |
| Blocked analytics, opt-out and consent behavior | |
| Sanitized payload and property readback | |
| Commit, live URL and deployment date/time | |
| Rollback switch and business flow smoke test | |
| First complete reporting day checked | |

## Review

| Review date | Date range | Entry count | Outcome count | Rate | Decision and next change |
|---|---|---|---|---|---|
| | | | | | |

Record any reusable contract or rollout changes in the shared playbook. Document the cutoff when a trigger, deduplication rule or metric meaning changes.
