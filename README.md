# OpsWorkbox website

This repository holds the public content for [opsworkbox.com](https://opsworkbox.com/). The authenticated application is intended for [app.opsworkbox.com](https://app.opsworkbox.com/). Its source is in [alexeygrigorev/opsworkbox](https://github.com/alexeygrigorev/opsworkbox).

The site is built with [Rustkyll](https://github.com/alexeygrigorev/rustkyll). The homepage content lives in `index.html`, and the shared page frame lives in `_layouts/default.html`. Workflow guides, longer guides and comparisons live in the `_workflows/`, `_guides/` and `_compare/` collections. [docs/funnel.md](docs/funnel.md) covers the publishing rule, the course waitlist, attribution, events and the SEO plan.

## Analytics

Use the [shared analytics playbook](docs/analytics-playbook.md) and
[rollout template](docs/analytics-rollout-template.md) to connect another
site to Umami or change the event contract. The [OpsWorkbox implementation
notes](docs/experiment-analytics.md) describe this site's tracking and funnels.

## Local preview

```sh
uvx rustkyll==0.5.3 build --source . --destination _site
python -m http.server 8781 --directory _site
```

Open <http://127.0.0.1:8781/>. GitHub Actions checks the Rustkyll release binary's checksum, builds the site on pushes to `main`, and publishes the generated files to GitHub Pages.

The site uses vendored [DAKit 0.2.0](https://github.com/DataTalksClub/dakit/tree/0624340). Its MIT notice and font licenses are in `assets/dakit/`.
