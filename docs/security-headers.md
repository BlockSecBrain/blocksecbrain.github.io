# Production security headers

The site is a static export on GitHub Pages, which cannot set response headers.
Production headers are applied at the edge by **Cloudflare → Rules → Transform
Rules → Modify Response Header**. This file is the authoritative copy.

## Already in place (verified 2026-09-07)

| Header | Value |
|---|---|
| `strict-transport-security` | `max-age=31536000` |
| `x-frame-options` | `DENY` |
| `x-content-type-options` | `nosniff` |
| `referrer-policy` | `strict-origin-when-cross-origin` |
| `permissions-policy` | `camera=(), microphone=(), geolocation=()` |

## To add

### 1. HSTS — add includeSubDomains and preload

```
strict-transport-security: max-age=31536000; includeSubDomains; preload
```

> **Verify first.** `includeSubDomains` will break any subdomain still served
> over plain HTTP. Confirm every subdomain is HTTPS-only before enabling, then
> submit at https://hstspreload.org. Preload is hard to reverse.

### 2. Content-Security-Policy

The app also ships a CSP meta tag (`src/app/layout.tsx`) so the policy holds
even without edge configuration. Set the same policy as a response header —
headers take precedence and can express `frame-ancestors`, which meta cannot.

Roll out as `content-security-policy-report-only` for about a week, watch for
violations, then rename the header to enforce.

```
content-security-policy: default-src 'self'; base-uri 'self'; object-src 'none'; form-action 'self'; frame-src 'none'; frame-ancestors 'none'; img-src 'self' data:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self' https://form-handler.thelinuxr00tking.workers.dev https://dns.google https://cloudflare-dns.com https://rdap.org https://ipwho.is https://ipapi.co https://internetdb.shodan.io https://archive.org https://web.archive.org https://crt.sh https://api.allorigins.win https://corsproxy.io
```

**Why `script-src 'unsafe-inline'`:** Next.js static export emits inline
bootstrap scripts whose hashes change every build, and a static export has no
request cycle in which to mint a nonce. The other directives still carry real
weight. Removing `'unsafe-inline'` requires either a build step that computes
per-build script hashes, or moving off static export.

**Shortening `connect-src`:** most of that list exists only for the OSINT
console's third-party data sources. Proxying those through a first-party
Worker would reduce the whole tail to your own origin — worth doing for the
privacy reason anyway, since visitor queries currently reach those services.

### 3. Cross-origin isolation (optional hardening)

```
cross-origin-opener-policy: same-origin
cross-origin-resource-policy: same-origin
```

`cross-origin-resource-policy: same-origin` will stop other sites hotlinking
assets such as `og-hero.png`. If social previews stop rendering, relax that one
to `cross-origin`.

### 4. Note on `access-control-allow-origin: *`

GitHub Pages sets this on HTML responses. Low impact here — the site is fully
public, sets no cookies, and has no authenticated area — so there is nothing
for a cross-origin reader to gain. Left as-is deliberately.

## Verifying

```bash
curl -sI https://blocksecbrain.com | grep -iE \
  'content-security-policy|strict-transport|x-frame|x-content-type|referrer-policy|permissions-policy'
```
