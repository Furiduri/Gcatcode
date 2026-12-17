import { describe, expect, it } from "vitest";
import { announcements, findActiveAnnouncement, isAnnouncementActive } from "../src/data/announcements";

describe("isAnnouncementActive", () => {
  const giftTree = announcements.giftTree;

  it("is active on the last day, late in the evening in Guadalajara", () => {
    expect(isAnnouncementActive(giftTree, new Date("2026-12-28T23:59:59-06:00"))).toBe(true);
  });

  it("is inactive from December 29 in Guadalajara", () => {
    expect(isAnnouncementActive(giftTree, new Date("2026-12-29T00:00:00-06:00"))).toBe(false);
  });

  it("uses the explicit offset, not UTC midnight", () => {
    // 2026-12-29 03:00 UTC is still December 28 in Guadalajara.
    expect(isAnnouncementActive(giftTree, new Date("2026-12-29T03:00:00Z"))).toBe(true);
  });

  it("every endsAt is a valid instant with an explicit offset", () => {
    for (const { endsAt } of Object.values(announcements)) {
      expect(Number.isNaN(Date.parse(endsAt))).toBe(false);
      expect(endsAt).toMatch(/(Z|[+-]\d{2}:\d{2})$/);
    }
  });
});

describe("findActiveAnnouncement", () => {
  const entries = {
    first: { href: "https://example.com/1", endsAt: "2026-12-10T00:00:00-06:00" },
    second: { href: "https://example.com/2", endsAt: "2026-12-20T00:00:00-06:00" },
  };

  it("returns the first active announcement in declaration order", () => {
    expect(findActiveAnnouncement(new Date("2026-12-01T00:00:00-06:00"), entries)).toBe("first");
    expect(findActiveAnnouncement(new Date("2026-12-15T00:00:00-06:00"), entries)).toBe("second");
  });

  it("returns undefined when every announcement has expired", () => {
    expect(findActiveAnnouncement(new Date("2026-12-21T00:00:00-06:00"), entries)).toBeUndefined();
  });
});
