# OpsWorkbox website

This repository holds the public content for [opsworkbox.com](https://opsworkbox.com/). The authenticated application is intended for [app.opsworkbox.com](https://app.opsworkbox.com/). Its source is in [alexeygrigorev/opsworkbox](https://github.com/alexeygrigorev/opsworkbox).

The site is built with [Rustkyll](https://github.com/alexeygrigorev/rustkyll). The homepage content lives in `index.html`, and the shared page frame lives in `_layouts/default.html`.

## Local preview

```sh
uvx rustkyll==0.5.3 build --source . --destination _site
python -m http.server 8781 --directory _site
```

Open <http://127.0.0.1:8781/>. GitHub Actions checks the Rustkyll release binary's checksum, builds the site on pushes to `main`, and publishes the generated files to GitHub Pages.

The site uses vendored [DAKit 0.2.0](https://github.com/DataTalksClub/dakit/tree/0624340). Its MIT notice and font licenses are in `assets/dakit/`.
