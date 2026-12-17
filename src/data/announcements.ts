// Locale-independent announcement data. Copy lives in the dictionaries under
// `announcements.<id>`. An announcement is shown until `endsAt` (exclusive), an
// ISO 8601 instant with an explicit offset so the cut-off does not depend on the
// build machine's time zone. The site is static: the build skips expired
// announcements, and the banner also hides itself on the client so a build made
// before `endsAt` stops showing it once the date has passed.
export interface AnnouncementData {
  href: string;
  endsAt: string;
}

export const announcements = {
  giftTree: {
    href: "https://gift-tree.gcatcode.com/",
    // Visible through December 28, 2026, Guadalajara time (UTC-6).
    endsAt: "2026-12-29T00:00:00-06:00",
  },
} satisfies Record<string, AnnouncementData>;

export type AnnouncementId = keyof typeof announcements;

export const isAnnouncementActive = (announcement: AnnouncementData, now: Date): boolean =>
  now.getTime() < Date.parse(announcement.endsAt);

// The first active announcement, in declaration order, or undefined.
export const findActiveAnnouncement = (
  now: Date,
  entries: Record<string, AnnouncementData> = announcements,
): AnnouncementId | undefined =>
  (Object.keys(entries) as AnnouncementId[]).find((id) => isAnnouncementActive(entries[id], now));
