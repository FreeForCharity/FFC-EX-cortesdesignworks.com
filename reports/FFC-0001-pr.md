# Cortes Design Works static conversion

**Draft only. Hold Gate submission.** The normal build produces a Cortes static preview in `out/`. Nine of ten canonical public pages return the expected title and HTTP 200. The public Hub and both of its ID aliases end at a 404. Contact delivery, subscriptions, replies and the dashboard link need owner decisions. Refs [FreeForCharity/FFC-Cloudflare-Automation#1523](https://github.com/FreeForCharity/FFC-Cloudflare-Automation/issues/1523).

## Source and scope

The baseline is the original public WordPress site. This working tree resumes the FFC-0001 capture at `cdc177e9ed4af3fb084ad4fa21348b4a1bc9d3e2`. The December 8 follow-up independently queried the live sitemaps and REST inventory, refetched all 375 source assets and took fresh full-page screenshots. The intended review base is upstream `main` from the `thesammyagent` fork. This handoff describes local changes on top of that commit.

The three sitemaps yield nine distinct canonical routes. Article navigation adds the author archive. The public API lists seven pages, one post, 19 media objects and zero projects. The 15 page/post ID aliases and 19 attachment ID aliases are enumerated with the observed destinations. The 19 media slug routes point to the original JPEGs. Search has its own results template. The live homepage, services, portfolio, testimonials and contact navigation labels retain their order. [Live inventory and redirects](../cortes/evidence/live-inventory.json) · [Route inventory](../cortes/evidence/routes.json) · [Media permalinks](../cortes/evidence/attachments.json) · [Content and navigation digests](../cortes/evidence/content.json).

## Page verification

Each pair below shows the live page on the left and the served static export on the right. Chromium used a fresh context for each viewport and site, with service workers disabled and request interception enabled. The capture scrolls through the page, decodes images, waits for fonts and returns to the top for the full-page image. Each image opens at its original dimensions. All 30 pairs have equal dimensions. The blue cookie notice appears at its viewport position in the full-page captures.

### Home · `/`

Page matches at the three captured sizes. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                         | Preview                                                                        | Capture result      |
| ------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------- |
| Desktop 1440 × 900 | ![Home desktop baseline](../cortes/evidence/full-page/baseline-desktop-home.jpg) | ![Home desktop preview](../cortes/evidence/full-page/preview-desktop-home.jpg) | Matching JPEG bytes |
| Tablet 768 × 1024  | ![Home tablet baseline](../cortes/evidence/full-page/baseline-tablet-home.jpg)   | ![Home tablet preview](../cortes/evidence/full-page/preview-tablet-home.jpg)   | Matching JPEG bytes |
| Mobile 390 × 844   | ![Home mobile baseline](../cortes/evidence/full-page/baseline-mobile-home.jpg)   | ![Home mobile preview](../cortes/evidence/full-page/preview-mobile-home.jpg)   | Matching JPEG bytes |

### Services · `/services/`

Different in the price typography. The displayed prices and layout agree. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                                 | Preview                                                                                | Capture result |
| ------------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------- |
| Desktop 1440 × 900 | ![Services desktop baseline](../cortes/evidence/full-page/baseline-desktop-services.jpg) | ![Services desktop preview](../cortes/evidence/full-page/preview-desktop-services.jpg) | Different      |
| Tablet 768 × 1024  | ![Services tablet baseline](../cortes/evidence/full-page/baseline-tablet-services.jpg)   | ![Services tablet preview](../cortes/evidence/full-page/preview-tablet-services.jpg)   | Different      |
| Mobile 390 × 844   | ![Services mobile baseline](../cortes/evidence/full-page/baseline-mobile-services.jpg)   | ![Services mobile preview](../cortes/evidence/full-page/preview-mobile-services.jpg)   | Different      |

### Portfolio · `/portfolio/`

Different in pixels around a testimonial portrait at desktop size. The portrait, dimensions and surrounding layout agree. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                                   | Preview                                                                                  | Capture result      |
| ------------------ | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | ------------------- |
| Desktop 1440 × 900 | ![Portfolio desktop baseline](../cortes/evidence/full-page/baseline-desktop-portfolio.jpg) | ![Portfolio desktop preview](../cortes/evidence/full-page/preview-desktop-portfolio.jpg) | Different           |
| Tablet 768 × 1024  | ![Portfolio tablet baseline](../cortes/evidence/full-page/baseline-tablet-portfolio.jpg)   | ![Portfolio tablet preview](../cortes/evidence/full-page/preview-tablet-portfolio.jpg)   | Matching JPEG bytes |
| Mobile 390 × 844   | ![Portfolio mobile baseline](../cortes/evidence/full-page/baseline-mobile-portfolio.jpg)   | ![Portfolio mobile preview](../cortes/evidence/full-page/preview-mobile-portfolio.jpg)   | Matching JPEG bytes |

### Testimonials · `/testimonials/`

Page matches at the three captured sizes. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                                         | Preview                                                                                        | Capture result      |
| ------------------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------------- |
| Desktop 1440 × 900 | ![Testimonials desktop baseline](../cortes/evidence/full-page/baseline-desktop-testimonials.jpg) | ![Testimonials desktop preview](../cortes/evidence/full-page/preview-desktop-testimonials.jpg) | Matching JPEG bytes |
| Tablet 768 × 1024  | ![Testimonials tablet baseline](../cortes/evidence/full-page/baseline-tablet-testimonials.jpg)   | ![Testimonials tablet preview](../cortes/evidence/full-page/preview-tablet-testimonials.jpg)   | Matching JPEG bytes |
| Mobile 390 × 844   | ![Testimonials mobile baseline](../cortes/evidence/full-page/baseline-mobile-testimonials.jpg)   | ![Testimonials mobile preview](../cortes/evidence/full-page/preview-mobile-testimonials.jpg)   | Matching JPEG bytes |

### Contact · `/contact/`

Form layout matches. Contact delivery is blocked. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                               | Preview                                                                              | Capture result      |
| ------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------- |
| Desktop 1440 × 900 | ![Contact desktop baseline](../cortes/evidence/full-page/baseline-desktop-contact.jpg) | ![Contact desktop preview](../cortes/evidence/full-page/preview-desktop-contact.jpg) | Matching JPEG bytes |
| Tablet 768 × 1024  | ![Contact tablet baseline](../cortes/evidence/full-page/baseline-tablet-contact.jpg)   | ![Contact tablet preview](../cortes/evidence/full-page/preview-tablet-contact.jpg)   | Matching JPEG bytes |
| Mobile 390 × 844   | ![Contact mobile baseline](../cortes/evidence/full-page/baseline-mobile-contact.jpg)   | ![Contact mobile preview](../cortes/evidence/full-page/preview-mobile-contact.jpg)   | Matching JPEG bytes |

### Hub · `/hub/`

Blocked. The live Hub loads a service shell. The preview displays an HTTP 404.

| Viewport           | Original                                                                       | Preview                                                                      | Capture result |
| ------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | -------------- |
| Desktop 1440 × 900 | ![Hub desktop baseline](../cortes/evidence/full-page/baseline-desktop-hub.jpg) | ![Hub desktop preview](../cortes/evidence/full-page/preview-desktop-hub.jpg) | Blocked        |
| Tablet 768 × 1024  | ![Hub tablet baseline](../cortes/evidence/full-page/baseline-tablet-hub.jpg)   | ![Hub tablet preview](../cortes/evidence/full-page/preview-tablet-hub.jpg)   | Blocked        |
| Mobile 390 × 844   | ![Hub mobile baseline](../cortes/evidence/full-page/baseline-mobile-hub.jpg)   | ![Hub mobile preview](../cortes/evidence/full-page/preview-mobile-hub.jpg)   | Blocked        |

### Sample Page · `/sample-page/`

Page matches. Its dashboard destination is blocked. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                                       | Preview                                                                                      | Capture result      |
| ------------------ | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------- |
| Desktop 1440 × 900 | ![Sample Page desktop baseline](../cortes/evidence/full-page/baseline-desktop-sample-page.jpg) | ![Sample Page desktop preview](../cortes/evidence/full-page/preview-desktop-sample-page.jpg) | Matching JPEG bytes |
| Tablet 768 × 1024  | ![Sample Page tablet baseline](../cortes/evidence/full-page/baseline-tablet-sample-page.jpg)   | ![Sample Page tablet preview](../cortes/evidence/full-page/preview-tablet-sample-page.jpg)   | Matching JPEG bytes |
| Mobile 390 × 844   | ![Sample Page mobile baseline](../cortes/evidence/full-page/baseline-mobile-sample-page.jpg)   | ![Sample Page mobile preview](../cortes/evidence/full-page/preview-mobile-sample-page.jpg)   | Matching JPEG bytes |

### Hello world! · `/2025/03/13/hello-world/`

Page and existing reply match. New replies are blocked. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                                                   | Preview                                                                                                  | Capture result      |
| ------------------ | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------- |
| Desktop 1440 × 900 | ![Hello world! desktop baseline](../cortes/evidence/full-page/baseline-desktop-2025-03-13-hello-world.jpg) | ![Hello world! desktop preview](../cortes/evidence/full-page/preview-desktop-2025-03-13-hello-world.jpg) | Matching JPEG bytes |
| Tablet 768 × 1024  | ![Hello world! tablet baseline](../cortes/evidence/full-page/baseline-tablet-2025-03-13-hello-world.jpg)   | ![Hello world! tablet preview](../cortes/evidence/full-page/preview-tablet-2025-03-13-hello-world.jpg)   | Matching JPEG bytes |
| Mobile 390 × 844   | ![Hello world! mobile baseline](../cortes/evidence/full-page/baseline-mobile-2025-03-13-hello-world.jpg)   | ![Hello world! mobile preview](../cortes/evidence/full-page/preview-mobile-2025-03-13-hello-world.jpg)   | Matching JPEG bytes |

### Category archive · `/category/uncategorized/`

Page matches at the three captured sizes. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                                                       | Preview                                                                                                      | Capture result      |
| ------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------- |
| Desktop 1440 × 900 | ![Category archive desktop baseline](../cortes/evidence/full-page/baseline-desktop-category-uncategorized.jpg) | ![Category archive desktop preview](../cortes/evidence/full-page/preview-desktop-category-uncategorized.jpg) | Matching JPEG bytes |
| Tablet 768 × 1024  | ![Category archive tablet baseline](../cortes/evidence/full-page/baseline-tablet-category-uncategorized.jpg)   | ![Category archive tablet preview](../cortes/evidence/full-page/preview-tablet-category-uncategorized.jpg)   | Matching JPEG bytes |
| Mobile 390 × 844   | ![Category archive mobile baseline](../cortes/evidence/full-page/baseline-mobile-category-uncategorized.jpg)   | ![Category archive mobile preview](../cortes/evidence/full-page/preview-mobile-category-uncategorized.jpg)   | Matching JPEG bytes |

### Author archive · `/author/admin/`

Page matches at the three captured sizes. The shared newsletter requires a delivery destination.

| Viewport           | Original                                                                                           | Preview                                                                                          | Capture result      |
| ------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------- |
| Desktop 1440 × 900 | ![Author archive desktop baseline](../cortes/evidence/full-page/baseline-desktop-author-admin.jpg) | ![Author archive desktop preview](../cortes/evidence/full-page/preview-desktop-author-admin.jpg) | Matching JPEG bytes |
| Tablet 768 × 1024  | ![Author archive tablet baseline](../cortes/evidence/full-page/baseline-tablet-author-admin.jpg)   | ![Author archive tablet preview](../cortes/evidence/full-page/preview-tablet-author-admin.jpg)   | Matching JPEG bytes |
| Mobile 390 × 844   | ![Author archive mobile baseline](../cortes/evidence/full-page/baseline-mobile-author-admin.jpg)   | ![Author archive mobile preview](../cortes/evidence/full-page/preview-mobile-author-admin.jpg)   | Matching JPEG bytes |

## WordPress independence and byte integrity

The clean checkout originally failed integrity verification on seven JavaScript files and one stylesheet. Git had converted source CRLF line endings. The build now retains those live bytes and the asset directory has a scoped Git text-conversion exception. All 375 source URL records matched the freshly fetched bytes, the on-disk files and the HTTP response bodies, across 285 local paths. Original CSS is retained alongside active copies with local URLs. The four static XML sitemaps keep their canonical public URLs and omit the WordPress stylesheet endpoint. The robots file preserves the live response. [Fresh source hashes](../cortes/evidence/live-assets.json) · [Asset manifest](../cortes/evidence/assets.json) · [HTTP hashes, link results and output scan](../cortes/evidence/served-recheck.json).

The HTTP check requested 10 canonical pages, 19 attachment slug routes, 375 asset records and 14 distinct link destinations (including one inspected mailto). Nine pages and all 19 attachment redirects matched. The dashboard link returned 404. The live post declares `wp-comments-post.php` as its form action. The export removes that endpoint. The preview's `form-action 'none'` policy blocks POST delivery. The raw output scan also identifies legacy strings in preserved vendor files and canonical URLs in sitemaps. Browser tests distinguish actual requests from those text matches.

During the 30 preview page visits, only the local server and `secure.gravatar.com` served resources. The interceptor blocks non-GET/HEAD requests, every other external host (including Cortes, its asset CDN and WPMU analytics), and local `wp-admin/`, `wp-json/` and `wp-comments-post.php` requests. No preview request triggered that rule. The only HTTP failures were the three Hub visits. A separate HTTP crawl visited the broken dashboard destination. The live baseline reports include blocked analytics POSTs and source console errors. [Desktop network and DOM](../cortes/evidence/full-page/preview-desktop.json) · [Tablet](../cortes/evidence/full-page/preview-tablet.json) · [Mobile](../cortes/evidence/full-page/preview-mobile.json) · [All baseline and comparison files](../cortes/evidence/full-page/).

## Interactions and destinations

The desktop Services accordion opened on both sites. Cookie dismissal persisted after reload. Searches for `office`, `hello`, `sample` and `zxqxyz` produced the same ordered titles. Arbitrary WordPress search relevance remains unverified. The compact menus opened at tablet and mobile widths and the Services link navigated correctly. The static cookie notice can appear sooner because WordPress defers its initialization. Of the 15 page/post ID visits, two ended on the missing Hub. All 19 attachment ID visits reached an image. No real message, subscription, comment or payment was sent. [Interaction results and all aliases](../cortes/evidence/interaction-recheck.json).

| State              | Original                                                                       | Preview                                                                      |
| ------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Tablet menu        | ![Original tablet menu](../cortes/evidence/full-page/baseline-tablet-menu.png) | ![Preview tablet menu](../cortes/evidence/full-page/preview-tablet-menu.png) |
| Mobile menu        | ![Original mobile menu](../cortes/evidence/full-page/baseline-mobile-menu.png) | ![Preview mobile menu](../cortes/evidence/full-page/preview-mobile-menu.png) |
| Services accordion | ![Original accordion](../cortes/evidence/states/baseline-accordion.png)        | ![Preview accordion](../cortes/evidence/states/preview-accordion.png)        |
| Search opened      | ![Original search](../cortes/evidence/states/baseline-search.png)              | ![Preview search](../cortes/evidence/states/preview-search.png)              |

The public comment links to WordPress.org and Gravatar.com returned 200. Secure Gravatar serves independent avatar images. The Contact page exposes `mailto:hello@divi.com`. It was inspected only. Original empty and fragment-only link targets remain as captured. No donation or payment destination was found in the inspected links and forms.

| Surface    | Observed dependency                                         | Required owner input                                                       |
| ---------- | ----------------------------------------------------------- | -------------------------------------------------------------------------- |
| Contact    | Divi posts to its WordPress contact page                    | Approved independent message-delivery destination                          |
| Newsletter | Divi's Mailchimp integration uses WordPress AJAX            | Public signup URL or approved independent subscription handler             |
| Replies    | The post targets `/wp-comments-post.php`                    | Approved comment service or decision on accepting new replies              |
| Hub        | Public WPMU DEV shell depends on `/wp-json/wpmudev-hub/v1/` | Hosted Hub destination or approval to retire the route and its two aliases |
| Dashboard  | Live `/wp-admin/` redirects to WordPress login              | Approved destination or decision on the Sample Page link                   |

## Reviewer reproduction

Use Node 24 or newer and the pinned pnpm 10.34.5. These commands operate locally. Use separate terminals for the server and checks.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm exec playwright install chromium --only-shell
pnpm run build
pnpm run preview
```

```sh
node scripts/review-cortes.mjs http://127.0.0.1:3000/
node scripts/cortes-interactions.mjs http://127.0.0.1:3000/
node scripts/check-cortes.mjs http://127.0.0.1:3000/
```

Stop the preview before running `pnpm run test:e2e --workers=1 --reporter=line`, which starts its own server. Review the scripts and on-page handlers directly if the aggregate GitHub diff is truncated. [Build](../scripts/build-cortes.mjs) · [Browser review](../scripts/review-cortes.mjs) · [HTTP and output audit](../scripts/check-cortes.mjs) · [Interaction runner](../scripts/cortes-interactions.mjs) · [E2E case](../tests/cortes.spec.mjs) · [Search and navigation](../cortes/site/navigation.js) · [Permalinks](../cortes/site/permalinks.js) · [Consent](../cortes/site/cookie-notice.js).

## Export identity and secondary checks

The verified export contains 384 files. Its tree SHA-256 is `d2029e3696f3e7b777386a8d0163873211e23ab09373fbf1bf54fb0fb4b92183`. From the repository root after building, reproduce it with Python 3.

```python
import hashlib
from pathlib import Path

root = Path("out")
digest = hashlib.sha256()
for file in sorted(root.rglob("*")):
    if file.is_file():
        digest.update(file.relative_to(root).as_posix().encode() + b"\0")
        digest.update(hashlib.sha256(file.read_bytes()).digest())
print(digest.hexdigest())
```

The same export was mounted at `/cortes/` and recrawled. All 375 asset hashes and 19 media-slug destinations matched there too. To reproduce, put a symlink named `cortes` pointing to `out/` in an empty directory, serve that directory with `pnpm exec serve <directory> --symlinks --config "$PWD/cortes/serve.json" -l 8790`, and pass `http://127.0.0.1:8790/cortes/` to the audit and interaction commands. [Subpath crawl](../cortes/evidence/subpath.json) · [Subpath browser interactions](../cortes/evidence/subpath-interactions.json).

WordPress/WPMU analytics loaders were omitted from the static pages. The source's analytics and cookie AJAX POST attempts are visible in the blocked baseline logs. The export retains the local dismissal preference, while analytics collection has no approved replacement. Of the 27 non-Hub initial body-text comparisons, two differed (desktop author archive and tablet category archive). Both have matching full-page captures after image and font loading. The earlier capture also recorded timing differences in cookie-notice text. [Initial and settled comparisons from the ticket capture](../cortes/evidence/browser/settled-copy.json).

To repeat the live inventory, GET the three child sitemaps named by `https://cortesdesignworks.com/sitemap.xml`. Query `/wp-json/wp/v2/{pages,posts,project,media}` with `per_page=100&_fields=id,slug,link,source_url`. The source permits public inventory reads. Compare the resulting links with the navigation and the recorded redirect destinations. To repeat the independent source-byte check, run this from the repository root.

```python
import hashlib
import json
import subprocess
from pathlib import Path

records = json.loads(Path("cortes/evidence/assets.json").read_text())
for record in records:
    data = subprocess.check_output(["curl", "-fsSL", "--max-time", "55", record["source"]])
    if hashlib.sha256(data).hexdigest() != record["sha256"]:
        raise SystemExit("Source changed: " + record["source"])
print(f"{len(records)} source records matched")
```

## Repository verification

The final run passed all 561 Jest tests in 44 suites. Formatting, type checking, lint (two existing image warnings), drift and the normal build passed. The Cortes E2E journey failed on the Hub response and the dashboard link. The local command record includes the failures and the exit-timing regression check. The Cortes E2E suite targets the exported site. The scaffold's footer, policies and GTM suites remain available separately as `pnpm run test:e2e:template` against a template build. The initial Jest run reproduced both timing failures. The revised tests time exit from the printed summary and retry from the actual forced 503, with the whole-process watchdog retained. A separate run with an injected four-second exit delay failed the three-second assertion as expected. [Local check results](../cortes/evidence/repository-recheck.txt).

Keep this draft on hold until the five service and link decisions above are resolved and the HTTP, interaction and browser checks pass on the resulting export.
