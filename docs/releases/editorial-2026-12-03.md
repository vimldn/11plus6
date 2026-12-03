# Finite editorial queue — 3 December 2026

## Scope and status

Owner approval of 2 December is the sole active programme. Three researched substantive article updates, zero new URLs: queue 20, 51, 76. These consume all three UK-calendar-day slots. No news, catch-up, old candidate or legacy repair batch. Main inspected at add53230edc3c93d8448aab9defc013f040fb843; open draft PR79 concerns the superseded school candidate scope and is untouched. No December queue releases were present. Production verification completed; queue status is published_updated for all three.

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

Published and verified on 3 December 2026. PR82 merged as `6eb30c5e545467af1c84672b12205643c1c4e486`; content commit `fce7a2be47b3ddc16362c9297e6769edd593b658`. Connected GitHub created exact matching file blobs after local Git push failed for missing credentials. No permission bypass. Preview `dpl_2iWLk5rYz1yLDt6w12VVE4sq4J8G` READY and GitHub Vercel status success before merge. Production `dpl_EJvDXiHzTeeEecuFNQfQrU1Z1pU3` READY for that exact merge SHA; GitHub production commit Vercel status success.

Public HTTP check passed: `editorial-live-checks-2026-12-03.json`. Three article canonicals, one H1 each, descriptions, indexable robots, preserved original publication dates, genuine update dates, Article/OG/Twitter images, six WebP assets, reciprocal live `/papers`, `/subjects/maths`, `/schools` links, 261 unique sitemap URLs and original question/answer PDFs. Added article internal targets validated against the generated canonical route inventory or public files. No new URLs or tutor links introduced.

Public browser verification: all three new titles and loaded covers at narrow 390/360 CSS-pixel frame widths, no document horizontal overflow; all eight live maths disclosure controls opened with correct explanations; desktop paper guide rendered at 1348px with no overflow. The dynamic Papers hub-to-guide journey also worked in the built preview. These are responsive browser observations, not physical mobile-device or field CWV results. Temporary QA harness was local only and removed.

Totals: researched 3, drafted 3, production-verified substantive updates 3, new articles 0, shortfall 0. Queue20/51/76 completed; 97 remain pending their research/overlap gates. No additional slots remain on 3 December, including manual runs. No other queue topic was drafted or held in this run. PR79's old school candidate work was skipped, not claimed complete.

No new GSC comparison or URL Inspection outcome is asserted by this publishing release. Sitemap membership is structural evidence only. No indexing, ranking or conversion improvement is claimed.
