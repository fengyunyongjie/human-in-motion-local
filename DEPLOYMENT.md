# Deployment Guide

## GitHub Pages

The canonical public deployment is:

<https://fengyunyongjie.github.io/human-in-motion-local/>

The `Deploy site to GitHub Pages` workflow runs on every push to `main` and can
also be started manually. It performs these steps:

1. Installs the Node.js, Python, and Playwright test dependencies.
2. Runs static validation and the browser smoke test.
3. Uploads only `site/human-in-motion.ai/` as the Pages artifact.
4. Publishes the artifact through the GitHub Pages Actions environment.

The site uses relative asset URLs, so it works at the repository subpath used
by project Pages deployments.

## Local Static Server

```bash
./start-local.sh
```

Open <http://127.0.0.1:4173/> and run the validation commands from the README.

## Nginx Container

```bash
docker build -t human-in-motion-local .
docker run --rm -p 8080:80 human-in-motion-local
npm run validate -- --url=http://127.0.0.1:8080/
```

The Nginx configuration keeps HTML revalidating while allowing long-lived
caching for versioned static assets.

## Releases

Release metadata lives in `VERSION` and `CHANGELOG.md`. To publish a new
version, update both files, run the local checks, create an annotated tag, and
push the tag:

```bash
git tag -a v0.2.0 -m "Release v0.2.0"
git push origin main v0.2.0
```

The release workflow reruns validation, builds the production container, and
creates the GitHub Release automatically.
