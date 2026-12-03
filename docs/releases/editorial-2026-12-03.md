# Finite editorial queue — 3 December 2026

## Scope and status

Owner approval of 2 December is the sole active programme. Three researched substantive article updates, zero new URLs: queue 20, 51, 76. These consume all three UK-calendar-day slots if deployed. No news, catch-up, old candidate or legacy repair batch. Main inspected at add53230edc3c93d8448aab9defc013f040fb843; open draft PR79 concerns the superseded school candidate scope and is untouched. No December queue releases were present. Queue status remains draft until production verification.

## Research and overlap decisions

See `../research/editorial-2026-12-03.md` for dated prewriting search/primary-source evidence, reader benefit, scope, competitor coverage and parent/sibling map. All three approved intents overlap existing published articles; retain their URLs and original publication dates. Lisa is explicitly disclosed as a fictional editorial persona, with no verified former-headteacher claim or personal anecdotes. Article schema credits the site organisation.

- 20: `/blog/best-11-plus-practice-papers-and-past-papers` — paper provenance, companion reading booklet, answer support and download/buy checklist. Parent `/papers`.
- 51: `/blog/common-11-plus-maths-mistakes-to-avoid` — first-wrong-step diagnosis, eight retained original worked examples, fresh ribbon check and a practical review routine. Parent `/subjects/maths`.
- 76: `/blog/what-happens-if-my-child-passes-the-11-plus-but-doesnt-get-a-place` — England grammar qualification versus allocation, local-policy example, explicitly fictional preference scenario and next steps. Parent `/schools`.

## Premerge checks

- `npm run build`: PASS, production generation completed. An initial attempt overlapped a dev preview and failed on shared `.next` files; preview was stopped and the clean subsequent production build passed.
- `PYTHONPATH=/tmp/editorial03-deps python scripts/check-editorial-20261203.py`: PASS; requires BeautifulSoup4. Results: `editorial-build-checks-2026-12-03.json`. Static article HTML, metadata, Article schema, original publication dates, update dates, 261 canonical sitemap URLs, added internal targets, nine independent arithmetic calculations, eight answer disclosures and the original question/worked-answer PDF pair. `/papers` is dynamic: its reciprocal link is source-checked premerge and must be HTTP-checked after deployment.
- Browser preview: narrow frames of 360/390 CSS pixels; no document overflow, loaded individual covers, all eight maths answers expanded and reviewed. This is responsive QA, not real-device/CWV evidence. One redundant heading found and removed before the passing production build.
- Artwork: three inaccessible remote covers replaced with original topic-specific local WebP illustrations, full/600 variants. Provenance in `../artwork/editorial-2026-12-03.json`; inspected visually, no school photography or precise maths diagram. Hero, OG, Twitter and Article schema checked against each cover.
- Official PDFs: all three MTS documents read through web research; direct Python fetch returned 403 (recorded, not passed off as success). The site's own maths questions/answers returned HTTP200 and PDF signatures. Source files remain linked, not rehosted.
- No new public route, tutor restoration, mandatory email or new product setting. Temporary responsive harness excluded from the release.
- No indexing/ranking result inferred from these checks. GSC is not an outcome measure available immediately after publication.

## Deployment

Pending PR, Git-triggered Vercel and public verification. Do not count as published until the closeout record confirms them.
