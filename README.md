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
| `BOOKING_API_URL` | runtime | Address of the booking backend for the workshop registrations (see below). The container has a default. |

The server needs no secrets and stores no data, so the Cloud Run service
needs no volumes and can scale to any number of instances.

## Pages

News is the start page (`/`, `/en`); `/news` redirects there. The team is a
section of "Über uns" (`/ueber-uns#team`), the member pages stay under
`/team/...`, and `/team` redirects to the section. The menu and its order are
defined in `src/core/nav.ts`.

## Workshops and registration

The Workshops page and the texts of the registration form are in
`src/features/workshops/workshop.ts` (dates, times, both languages).

Each date links to `/workshops/anmeldung/<date>`. Registrations and payments
are not handled by this site: the form talks to `/api/workshops/...`, which
passes the calls on to the booking backend of the EPIK CASTING service
(`BOOKING_API_URL`). That service holds the seats, creates and captures the
PayPal payment and lists the registrations in its backoffice (`/admin`).

- A date on the Workshops page is matched to a date in the backoffice by its
  day. A date that is missing there, or lies in the past, shows "registration
  no longer possible"; one without free seats shows "fully booked".
- The fee and the number of seats come from the backoffice. The time shown on
  this site comes from `workshop.ts`, so keep both in step.
- PayPal credentials are set on the booking backend only. While it has none it
  runs in demo mode: the form shows a notice and a test button instead of
  PayPal, and registrations are confirmed without payment.
- If the backend is not reachable, the registration page says so and names the
  office e-mail address; the rest of the site is unaffected.

To try it locally, start the EPIK CASTING service (`npm start` in its
repository, port 8080) and start this site with
`BOOKING_API_URL=http://localhost:8080`.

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
