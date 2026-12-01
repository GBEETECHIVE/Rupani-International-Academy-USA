# Deploying rupaniacademyusa.com

Every push to `main` builds the static export and syncs it to the live site.
See `.github/workflows/deploy.yml`. You can also run it by hand from the
Actions tab ("Run workflow").

The site is plain HTML/CSS/JS served by Apache on shared cPanel hosting. No
Node process runs on the server, so deployment is just a file sync.

## Required repository secrets

Settings → Secrets and variables → Actions → **New repository secret**.

| Secret | Value |
|---|---|
| `SSH_HOST` | `162.241.253.87` |
| `SSH_USER` | `rupaniac` |
| `SSH_PORT` | `22` |
| `DEPLOY_PATH` | `/home1/rupaniac/public_html/website_94077657` |
| `SSH_PRIVATE_KEY` | The whole deploy key, including the BEGIN/END lines |
| `SSH_KNOWN_HOSTS` | The server's public host key (see below) |

`SSH_KNOWN_HOSTS` pins the server's identity. Without it the deploy would
accept any host presenting itself at that address:

```
162.241.253.87 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDyWkJh9VN04tWVTCIwxZ+UMSWwCIUHBCltazhXJ7KiL
```

The matching public key must also be authorized on the server:
cPanel → SSH Access → Manage SSH Keys → Import Key → paste the **public** key
→ Manage → **Authorize**. It is not enough to import it; it must read
"authorized".

## Why the document root is a hash

`website_94077657` is the folder cPanel generated when the domain was added.
Confirm it any time with:

```bash
ssh rupaniac@162.241.253.87 \
  "uapi DomainInfo single_domain_data domain=rupaniacademyusa.com | grep -i documentroot"
```

The workflow re-checks this before syncing and aborts if it disagrees.
**This matters:** rupaniacademy.org, odysseyschoolsystem.com and
apexwonders.com all live under the same account. A wrong path would overwrite
a different live site.

`rsync --delete` is used so renamed or removed assets do not pile up, with
`.well-known/` and `cgi-bin/` excluded - the first holds the SSL renewal
challenge, the second is cPanel scaffolding. Excluded paths are protected
from deletion.

## Build constraints

`next.config.ts` sets `output: "export"`, which has two consequences worth
knowing before changing config.

**Do not re-enable `cacheComponents` or `partialPrefetching`.** They turn on
Partial Prerendering, which needs a running server, and the build fails with:

```
Invariant: PPR cannot be enabled in export mode
```

They also buy this site nothing: there are no `use cache` directives, no
Suspense boundaries and no server-side fetches to stream. The school interest
form posts directly to formsubmit.co from the browser.

**`images.unoptimized: true` is required**, because a static export has no
image optimizer. Images therefore ship at whatever size they are in
`public/` - resize and convert new ones before committing, or every visitor
downloads the full-resolution file.

Also unsupported by a static export: route handlers, server actions, cookies,
rewrites, redirects, headers, ISR, and dynamic routes without
`generateStaticParams`.

## .htaccess

`public/.htaccess` sets gzip, cache headers and the custom 404. It lives in
`public/` so `next build` copies it into `out/`. Never create it directly in
`out/` - `next build` wipes that directory, so a hand-placed copy disappears
on the next build and the live site silently loses compression.

## If a deploy fails

The workflow fails loudly rather than shipping a broken site:

| Failure | Meaning |
|---|---|
| `out/ was not produced` | `output: "export"` was removed from the config |
| `out/.htaccess missing` | `public/.htaccess` was deleted |
| `DEPLOY_PATH ... cPanel reports ...` | The document root changed; update the secret |
| `Permission denied (publickey)` | The deploy key is no longer authorized in cPanel |
| Live verification failed | Files synced but a route does not serve - check permissions |

A failed build or verification leaves the previous live site untouched.
