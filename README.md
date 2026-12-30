# Human in Motion local mirror

This repository contains the locally deployed mirror of `human-in-motion.ai`.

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
