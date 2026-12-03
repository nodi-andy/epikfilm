# Epik Film

Website of Epik Filmproduktion (German and English).
Astro 7 with the Node adapter: a standalone Node server that runs as a
container on Google Cloud Run.

## Requirements

- Node 22.23.4 or newer (Node 24 recommended). Older versions are rejected by Astro.
- bun is the package manager of the project (`bun.lock`). npm works as well
  for running the site locally; `package-lock.json` is ignored by git.

## Run locally

```
cp .env.example .env
bun install        # or: npm install
bun run build      # or: npm run build
bun run start      # or: npm start
```

The server prints its address, by default http://localhost:4321.
Set `PORT` (and `HOST`) to change it, for example `PORT=8080`.

For development with hot reload use `bun run dev`.

## Settings

| Variable | When | Purpose |
| --- | --- | --- |
| `SITE_URL` | build | Public address. Used for the sitemap and the canonical links of prerendered pages. Required. |
| `PUBLIC_PROJECT_NAME` | build | Project name. Required. |
| `PORT` | runtime | Port to listen on. Cloud Run sets it. |
| `HOST` | runtime | Interface to listen on. The container uses `0.0.0.0`. |

The server needs no secrets and stores no data, so the Cloud Run service
needs no volumes and can scale to any number of instances.

## Container

```
docker build -t epik-film --build-arg SITE_URL=https://epikfilm.com .
docker run --rm -p 8080:8080 epik-film
```

The image builds the site with bun, then runs `node ./dist/server/entry.mjs`
as the unprivileged `node` user on port 8080.

## Deploy to Cloud Run

From this folder (builds the Dockerfile with Cloud Build, then deploys):

```
gcloud run deploy epik-film --source . --region europe-west1 --allow-unauthenticated
```

Or connect the GitHub repository in the Cloud Run console ("Set up continuous
deployment", build type Dockerfile) so that every push to `main` is built and
deployed.

`SITE_URL` is a Docker build arg with the default `https://epikfilm.com`.
Change the default in the `Dockerfile` if the site is published under another
address.

### Domains

Astro only trusts the `Host` header of hosts listed under
`security.allowedDomains` in `astro.config.mjs`: the host of `SITE_URL`,
`*.run.app`, and localhost. Requests for any other host are answered as
`http://localhost`, which shows up in `robots.txt` and the `hreflang` links.
When a custom domain is mapped to the service, either build with that domain
as `SITE_URL` or add it to the list.

## Checks

```
bun run check      # biome, astro check, knip, raw <img> check
bun run smoke      # build, start the server, request the homepage
```

GitHub Actions (`.github/workflows/ci.yml`) runs both and builds the image.
