import type { HibpBreach } from './types'
import { isIndexableCase } from './index-policy'
import { byNewest } from './utils'

/**
 * The paginated archive, year browser, and sitemap share the same indexable
 * case list. The homepage search also includes records marked noindex.
 */

export const ARCHIVE_PAGE_SIZE = 50
export const ARCHIVE_BY_YEAR_PATH = '/archive/by-year/'

/**
 * Deterministic listing order: newest breach date first, then name as a
 * tiebreak so two incidents sharing a date never swap places between builds
 * (a shuffled page would churn canonicals and lastmod for no reason).
 */
export function archiveCases(breaches: HibpBreach[]): HibpBreach[] {
  return breaches.filter(isIndexableCase).sort(byNewest)
}

export function archivePageCount(total: number): number {
  return Math.max(1, Math.ceil(total / ARCHIVE_PAGE_SIZE))
}

/**
 * Page 1 lives at the bare /archive/ so the hub has a single canonical entry
 * point; there is deliberately no /archive/1/.
 */
export function archivePagePath(page: number): string {
  return page <= 1 ? '/archive/' : `/archive/${page}/`
}
