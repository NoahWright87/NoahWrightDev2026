/**
 * Pure helpers for the resume timeline: date labels, which jobs and
 * milestones are near a date, and the tabs that list them.
 */

import {
  ENTRIES_NEWEST_FIRST,
  entryEnd,
  jobColorVar,
  markerEntry,
  type ResumeEntry,
  type ResumeMarker,
} from "@/lib/resume";
import type { SlotTab } from "./TabbedSlot";

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatYear(year: number): string {
  /* Decimal years are stored to three places (2025.583 for August), which
     lands a hair under the month boundary. Nudge before flooring, or a dot
     reads as the month before its own date. */
  const months = Math.floor(year * 12 + 0.05);
  return `${MONTHS[((months % 12) + 12) % 12]} ${Math.floor(months / 12)}`;
}

export interface Stop {
  id: string;
  /** The job this stop is about. Its card is on top unless a tab is picked. */
  entry: ResumeEntry;
}

/** One stop per job, newest first. */
export const STOPS: Stop[] = ENTRIES_NEWEST_FIRST.map((entry) => ({ id: entry.id, entry }));

/**
 * How close, in years, the scroll date has to be to a job or a milestone for
 * it to show. Three months either side: a job you are about to reach appears
 * as a tab a little early, and one you have just left lingers briefly, so the
 * reader can click across without scrolling. The same window brings milestone
 * cards in and out.
 */
export const NEARBY_YEARS = 0.25;

/**
 * A milestone in a long job is crossed quickly — the marker covers a five-year
 * job in one screen of scrolling — so three months alone can flash a card past.
 * It also stays up while the scroll is within this fraction of a slice of the
 * point where the marker crosses it.
 */
export const MIN_DWELL = 0.1;

/** Every job running within `NEARBY_YEARS` of a date. */
export function jobsAround(year: number): ResumeEntry[] {
  return ENTRIES_NEWEST_FIRST.filter(
    (e) => year >= e.start - NEARBY_YEARS && year <= entryEnd(e) + NEARBY_YEARS
  );
}

/** A stop's own job first, then anything else around at this date. */
export function entriesFor(stop: Stop, year: number | null): ResumeEntry[] {
  if (year === null) return [stop.entry];
  return [stop.entry, ...jobsAround(year).filter((e) => e.id !== stop.entry.id)];
}

/** Color a milestone by the job it happened during. */
export function milestoneColor(marker: ResumeMarker): string {
  const entry = markerEntry(marker);
  return entry ? jobColorVar(entry) : "var(--primary)";
}

/** Job tabs, ordered by track and then newest first, as the rail reads. */
export function jobTabs(entries: ResumeEntry[]): SlotTab[] {
  return [...entries]
    .sort((a, b) => a.track - b.track || b.start - a.start)
    .map((entry) => ({ id: entry.id, label: entry.role, color: jobColorVar(entry) }));
}

/** Milestone tabs, newest first to match the job tabs. */
export function milestoneTabs(markers: ResumeMarker[]): SlotTab[] {
  return [...markers]
    .sort((a, b) => b.date - a.date)
    .map((marker) => ({
      id: marker.id,
      label: marker.short ?? marker.label,
      color: milestoneColor(marker),
    }));
}
