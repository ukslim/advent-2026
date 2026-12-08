/**
 * Which year's Advent a date belongs to. A season runs from 1 November to the
 * following 31 October, so doors opened last Christmas are forgotten from 1 November.
 */
export function seasonOf(date: Date): number {
  return date.getMonth() >= 10 ? date.getFullYear() : date.getFullYear() - 1;
}
