# Human in Motion local mirror

This repository contains the locally deployed mirror of `human-in-motion.ai`.

## GitHub Pages

The public deployment is available at:

<https://fengyunyongjie.github.io/human-in-motion-local/>

Every push to `main` runs the validation and browser smoke test before the site
is published through GitHub Pages.

## Run locally

```bash
./start-local.sh
```

Then open `http://127.0.0.1:4173/` in a browser. Set `HOST` or `PORT` to use
another bind address or port.

## Validate

Run the static checks:

```bash
npm run validate
```

When the local server is running, include HTTP checks as well:

```bash
npm run validate -- --url=http://127.0.0.1:4173/
```

Run the browser smoke test. It starts a temporary server automatically and
checks the language switcher plus the muscle and skeleton controls:

```bash
python3 -m pip install --requirement requirements-dev.txt
python3 -m playwright install chromium
npm run smoke
```

The validation covers required assets, WebAssembly headers, JSON parsing,
JavaScript syntax, the language selector, the anatomy controls, and the main
application flow.

## Production container

Build and run the static site with Nginx:

```bash
docker build -t human-in-motion-local .
docker run --rm -p 8080:80 human-in-motion-local
```

Then validate the container endpoint:

```bash
npm run validate -- --url=http://127.0.0.1:8080/
```

HTML is served with revalidation, while versioned-style static assets use a
long immutable cache lifetime.

## Releases

The current version is in `VERSION`, with release notes in `CHANGELOG.md`.
See [RELEASE.md](RELEASE.md) for the versioning, validation, tagging, and
GitHub release workflow.

GitHub Actions runs static validation, the browser smoke test, and a Docker
build on every push and pull request. Version tags such as `v0.1.0` trigger
the release workflow after checking that `VERSION` and `CHANGELOG.md` agree.
