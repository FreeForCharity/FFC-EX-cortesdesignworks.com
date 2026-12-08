# Cortes Design Works static preview

**FFC-0001 is blocked for Gate submission.** This is a local fidelity preview from the public WordPress site captured December 8, 2026 UTC. The tracking issue identifies the host and the static-conversion scope. Its repository-creation note predates this checkout. [FFC tracking issue 1523](https://github.com/FreeForCharity/FFC-Cloudflare-Automation/issues/1523)

## Run the preview

Use Node 24 or newer and the package manager pinned in the repository. From the repository root on the ticket branch, run

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run build:cortes
pnpm exec serve build --no-clipboard -l tcp://127.0.0.1:8788
```

Open [the review homepage](http://127.0.0.1:8788/cortes/). The dedicated build verifies the captured assets and writes the static files to `build/cortes/`. Relative URLs exercise subpath hosting. The repository's existing `build` command builds the FFC template. Using a separate preview target keeps the incomplete conversion out of its deployment workflow.

In another terminal, run

```sh
pnpm exec playwright install chromium --only-shell
node scripts/review-cortes.mjs http://127.0.0.1:8788/cortes/
node scripts/check-cortes.mjs http://127.0.0.1:8788/cortes/
node scripts/cortes-interactions.mjs http://127.0.0.1:8788/cortes/
```

The browser review records reports and PNGs in `cortes/evidence/browser/`. The two other commands print JSON. The HTTP audit returns a failing exit status for the unresolved routes. The interaction check uses public search terms, opens the Services accordion, dismisses the original cookie notice, and checks query permalink destinations. The review runner uses a fresh Chromium context per viewport and site, disables service workers, intercepts network requests, and blocks non-GET/HEAD traffic. The preview allows local requests and the existing Gravatar images. The single-process launch arguments allow Chromium to run inside the managed macOS workspace.

## Capture and coverage

The public SmartCrawl index lists page, post and category sitemaps. These contain nine unique routes. Public navigation and article links add the author archive. The WordPress inventory returned seven pages, one post, nineteen media items and zero Divi projects. The media slug routes resolve to JPEGs. The five primary navigation labels are Home, Services, Portfolio, Testimonials and Contact, in that order. [Live homepage](https://cortesdesignworks.com/) · [Sitemap index](https://cortesdesignworks.com/sitemap.xml)

To repeat the source inventory and inspect redirect chains, run

```sh
origin=https://cortesdesignworks.com
for route in sitemap.xml page-sitemap.xml post-sitemap.xml category-sitemap.xml; do
  curl -fsSL "$origin/$route"
done
for type in pages posts project media; do
  curl -fsSL "$origin/wp-json/wp/v2/$type?per_page=100&_fields=id,slug,link,source_url"
done
curl -sSL -D - -o /dev/null "$origin/?page_id=72"
curl -sSL -D - -o /dev/null "$origin/?p=1"
curl -sSL -D - -o /dev/null "$origin/?attachment_id=151"
```

The source route inventory includes status, resolved URL, title and SHA-256 of the fetched response. The attachment inventory retains both permalink destinations. Content hashes can change on a fresh request because WordPress emits time-dependent markup. [Routes](evidence/routes.json) · [Attachment permalinks](evidence/attachments.json)

The preview carries copies of the source HTML's public body markup. It omits WordPress discovery links, nonces and analytics loaders. It serves original image, font, script and stylesheet response bytes locally. Active stylesheet copies rebase resource URLs and preserve the cascade order. The original stylesheet bytes remain available for hash comparison. The manifest includes site-owned CDN resources and font variants referenced in the source CSS. The HTTP audit independently hashes the bytes returned from the served preview. [Source manifest](evidence/assets.json) · [HTTP audit](evidence/served.json)

All 375 source records match their HTTP-served SHA-256 values. They occupy 285 distinct local paths. Nine content documents match the original normalized body text and all five header navigation labels and destinations. The archive includes original stylesheets with source URLs in their bytes. Rendered pages use localized stylesheets. [Content and navigation comparison](evidence/content.json)

The original Branda script records cookie-notice dismissal through a WordPress POST. A local handler reads the original public configuration, sets the same preference and session cookies, and dismisses the same banner. The original script is retained in the asset inventory. The browser test checks dismissal, persistence after reload, network attempts and content-security-policy violations.

## Functionality requiring an owner decision

| Surface                    | Observed source behavior                                                                                         | Preview status                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Contact                    | Divi posts to the original contact page                                                                          | Requires an approved independent delivery destination.                                                                        |
| Newsletter                 | Divi names Mailchimp as the provider and configures WordPress AJAX. The form exposes no direct subscription URL. | Requires an approved public signup destination.                                                                               |
| Comments                   | The post sends replies to `/wp-comments-post.php`.                                                               | Existing public comments are retained. New replies require a comment service.                                                 |
| Hub                        | The public `/hub/` shell loads WPMU DEV and configures `/wp-json/wpmudev-hub/v1/`.                               | The route and its ID aliases lead to a 404. An independent hosted destination or an explicit retirement decision is required. |
| Sample Page dashboard link | The page links to `/wp-admin/`.                                                                                  | Its static destination returns a 404. The original link label is retained for review.                                         |

The local preview prevents outgoing form submissions. It retains the captured form controls for layout inspection. No real contact message, subscription, comment or payment was submitted. Placeholder links with empty targets or `#` also occur in the live source. Search uses the captured results layout and public content index. WordPress relevance ordering and advanced search syntax across arbitrary inputs are unverified.

## External destinations

The public comment links to WordPress.org and Gravatar. Author and commenter avatars use `secure.gravatar.com`. The contact page publishes a Cloudflare-obfuscated email address that resolves to a mailto link. These destinations belong to the original public presentation. The live Matomo/WPMU analytics endpoints were observed during baseline capture. The preview omits those loaders. There is no production cutover or approved replacement analytics configuration in this ticket.

## Review artifacts

| Viewport            | Baseline                                                                                                          | Preview                                                                                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Desktop, 1440 × 900 | [Home](evidence/browser/baseline-desktop-home.png) · [Portfolio](evidence/browser/baseline-desktop-portfolio.png) | [Home](evidence/browser/preview-desktop-home.png) · [Portfolio](evidence/browser/preview-desktop-portfolio.png) |
| Tablet, 768 × 1024  | [Home](evidence/browser/baseline-tablet-home.png)                                                                 | [Home](evidence/browser/preview-tablet-home.png)                                                                |
| Mobile, 390 × 844   | [Home](evidence/browser/baseline-mobile-home.png)                                                                 | [Home](evidence/browser/preview-mobile-home.png)                                                                |

The paired browser reports include route status, visible-text digest, link and form destinations, observed hosts, blocked requests and console errors. The screenshots cover the first viewport. The route crawl covers the rest of the page structure and resources observed in those browser sessions. [Browser evidence](evidence/browser/) · [Interaction evidence](evidence/interactions.json)

The four PNG pairs matched pixel for pixel. At all three sizes the preview navigated from Home to Services. The interaction run opened the 3D Visualization accordion, dismissed the cookie notice, confirmed persistence after reload, and returned the same result titles in the same order for four search queries. It recorded zero blocked requests and zero policy violations in the preview. The browser resolved 15 page/post query permalinks and 19 attachment ID permalinks. The two Hub aliases share the Hub failure. [Screenshot comparison](evidence/browser/comparison.json)

The preview can show the cookie banner sooner. WordPress uses Hummingbird to delay its scripts, while the static notice initializes when the document is ready. Nine of the 27 non-Hub viewport/route pairs had different initial visible-text hashes. On a second capture after the load event, three matched exactly and six differed only by the notice text and its Accept label. All nine matched when comparing the surrounding page text. The initial digests remain in the browser reports. [Follow-up comparison](evidence/browser/settled-copy.json)

## Repository checks

Formatting, lint, type checking, drift checking, the Next.js template export and the separate Cortes build passed. Lint reported the two existing image warnings. Jest passed 559 of 561 tests in its serial run. The two process-exit timing assertions also failed in isolation. The template Playwright run passed 24 of 52 tests. Failures included closed browser contexts, test timeouts and visibility assertions. Gate submission remains blocked. [Commands, results and failure names](evidence/repository-checks.txt)

```sh
pnpm run format:check
pnpm run lint
pnpm test --runInBand
pnpm exec tsc --noEmit
pnpm run build
pnpm run test:e2e --workers=1 --reporter=line
pnpm run check:drift
```
