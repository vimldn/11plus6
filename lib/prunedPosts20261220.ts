// Posts taken out of Google's index on 20 December 2026.
// Each one had no clicks and under 20 impressions in Search Console between
// 20 September and 18 December 2026, or covers a dated event that has passed.
// Most came from the October to November daily publishing run.
// The pages stay live for readers (noindex, follow) and are left out of the sitemap.
// To bring a post back, delete its slug from this list.

export const PRUNED_POSTS_20261220 = new Set<string>([
  // Daily publishing run, no search demand after six weeks or more
  '11-plus-two-way-tables',
  '11-plus-reported-speech',
  '11-plus-quadrilaterals',
  '11-plus-systematic-listing',
  '11-plus-long-multiplication',
  '11-plus-writers-purpose',
  '11-plus-fact-opinion',
  '11-plus-money-best-value',
  '11-plus-colons-semicolons',
  '11-plus-subject-verb-agreement',
  '11-plus-relative-clauses',
  '11-plus-data-interpretation',
  '11-plus-commas',
  '11-plus-vocabulary-in-context',
  // Dated news and events that have passed
  'skegness-2028-consultation-opens-november-2026',
  'heathfield-year-7-assessment-november-2026',
  'aylesbury-grammar-2028-admissions-consultation',
  'secondary-school-deadline-31-october-2026',
  'churston-november-2026-school-tours',
  'felsted-year-7-taster-days-november-2026',
]);
