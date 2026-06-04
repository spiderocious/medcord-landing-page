/**
 * Single source of truth for all the strings the landing page renders. Editing
 * a value here updates the page, the SEO meta and the structured data in
 * lockstep.
 */
export const SITE = {
  name: 'MedCord',
  productLine: 'MedCord',
  tagline: 'The hospital management platform.',
  hero:
    'A single workspace for patient management, EMR, labs, equipment, and the people who run them. Calm by default. Loud when it matters.',
  description:
    'MedCord is a multi-tenant hospital management platform. One workspace for patient registration, EMR, labs, equipment, staff, and inter-hospital transfers — designed to be calm at the desk and loud only when something is critical.',
  url: 'https://usemedcord.xyz',
  /** Live application — the product is in production. */
  appUrl: 'https://app.usemedcord.xyz/',
  /** Walkthrough recording of the owner/admin overview. */
  demoVideoUrl: 'https://pub-53afe2d11754468183aa3396aabb7d0a.r2.dev/owner-overview.mp4',
  ogImage: '/og.svg',
  twitter: '@MedCord',
} as const;

export const MODULES = [
  {
    id: 'patients',
    number: '01',
    title: 'Patient management',
    body:
      'Registration, ID cards with a globally-unique patient code, check-in by barcode or QR, admission, discharge, and inter-hospital transfer.',
  },
  {
    id: 'emr',
    number: '02',
    title: 'EMR',
    body:
      'Patient chart with persistent banner, vitals, medications with interaction and allergy warnings, history, procedures, immunizations, and documents.',
  },
  {
    id: 'labs',
    number: '03',
    title: 'Labs',
    body:
      'Order entry from any chart, full specimen workflow, critical-value flagging, and provider sign-off in one auditable trail.',
  },
  {
    id: 'staff',
    number: '04',
    title: 'Staff & schedule',
    body:
      'Roles, departments, reporting lines, schedules, on-call, credential expiry, and approval queues for residents and trainees.',
  },
  {
    id: 'assets',
    number: '05',
    title: 'Equipment & assets',
    body:
      'Asset registry with parent-child hierarchies, barcode/QR/RFID labels, location tracking, calibration cycles, and recall logs.',
  },
] as const;

export const PRINCIPLES = [
  {
    title: 'Calm by default.',
    body:
      'Information density without noise. Nothing decorative; nothing flashy. Color carries meaning, never decoration.',
  },
  {
    title: 'Loud only when warranted.',
    body:
      'Allergies, drug interactions, abnormal vitals — the things that hurt people if missed — read as red bands and arterial rules across the chart.',
  },
  {
    title: 'Multi-tenant from day one.',
    body:
      'Each hospital is its own workspace with its own staff, branding, modules and audit trail. Inter-hospital transfers carry the chart with them.',
  },
  {
    title: 'Auditable end-to-end.',
    body:
      'Every action is logged: who, what, when, from where. Logs are immutable, exportable, and required for break-the-glass review.',
  },
] as const;
