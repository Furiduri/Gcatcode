// Locale-independent business facts for the GCatcode landing and legal pages.
// Translated copy lives in the dictionaries; these values are injected into it.

// Static websites (ADR-0017): prices are the hours of work at the hourly rate.
const hourlyRateMxn = 500;
const staticBasicPackageHours = 14;
const staticExtraPageAnalysisHours = 1;
const staticExtraPageDevelopmentHours = 1;

export const business = {
  brand: "GCatcode",
  legalName: "Jorge Osvaldo Perez Mendoza",
  location: "Zapopan, Jalisco, México",
  email: "contacto@gcatcode.com",
  phoneDisplay: "+52 (33) 2173 9884",
  // International format without symbols, as wa.me expects it.
  whatsappNumber: "523321739884",
  hourlyRateMxn,
  // The hourly rate covers sessions up to this size; larger groups are quoted (ADR-0004).
  advisoryMaxAttendees: 3,
  freeCallMinutes: 30,
  // Advisory booking rules (ADR-0005).
  depositPercent: 25,
  lateRescheduleTopUpPercent: 50,
  rescheduleNoticeHours: 42,
  maxEarlyReschedules: 4,
  maxLateReschedules: 2,
  noShowRescheduleBusinessDays: 5,
  overtimeGraceMinutes: 25,
  cycleBusinessDays: 10,
  cycleWeeks: 2,
  warrantyDays: 30,
  staticFromMxn: staticBasicPackageHours * hourlyRateMxn,
  staticExtraPageMxn: (staticExtraPageAnalysisHours + staticExtraPageDevelopmentHours) * hourlyRateMxn,
  staticDepositPercent: 50,
  // Project pause and source retention (ADR-0010).
  pauseRetentionMonths: 6,
  cancellationRetentionMonths: 3,
  // Personal data retention (ADR-0013); 5 years matches CFF art. 30.
  leadRetentionMonths: 12,
  clientRetentionYears: 5,
} as const;

// Durations of the terms page. Each locale writes them with their unit
// ("1 hora", "2 horas"), so a new value never leaves a wrong plural.
export const termsDurations = {
  sessionMinimum: { value: 1, unit: "hour" },
  rescheduleWindow: { value: 1, unit: "month" },
  extraPageAnalysis: { value: staticExtraPageAnalysisHours, unit: "hour" },
  extraPageDevelopment: { value: staticExtraPageDevelopmentHours, unit: "hour" },
  materialDeadline: { value: 1, unit: "month" },
  minorChange: { value: 30, unit: "minute" },
  staticMinimum: { value: 1, unit: "week" },
} as const;

// ISO dates of the last revision of each legal page; the pages write them in
// their language.
export const legalLastUpdated = { terms: "2026-10-28", privacy: "2026-12-29" } as const;

// WhatsApp click-to-chat link with a prefilled message.
export function whatsappUrl(message: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const mailtoUrl = `mailto:${business.email}`;

// Values every business dictionary string may reference as `{placeholder}`.
export const businessPlaceholders = {
  brand: business.brand,
  name: business.legalName,
  location: business.location,
  email: business.email,
  phone: business.phoneDisplay,
  rate: business.hourlyRateMxn,
  attendees: business.advisoryMaxAttendees,
  minutes: business.freeCallMinutes,
  deposit: business.depositPercent,
  lateTopUp: business.lateRescheduleTopUpPercent,
  noticeHours: business.rescheduleNoticeHours,
  maxEarlyReschedules: business.maxEarlyReschedules,
  maxLateReschedules: business.maxLateReschedules,
  noShowDays: business.noShowRescheduleBusinessDays,
  graceMinutes: business.overtimeGraceMinutes,
  pauseMonths: business.pauseRetentionMonths,
  retentionMonths: business.cancellationRetentionMonths,
  leadMonths: business.leadRetentionMonths,
  clientYears: business.clientRetentionYears,
  cycleDays: business.cycleBusinessDays,
  cycleWeeks: business.cycleWeeks,
  warrantyDays: business.warrantyDays,
  staticFrom: business.staticFromMxn.toLocaleString("en-US"),
  staticDeposit: business.staticDepositPercent,
  staticExtraPage: business.staticExtraPageMxn.toLocaleString("en-US"),
} as const;
