export const COSTS = {
  certsOnly: '~$838',
  fullTrack: '~$4,388',
  fivetwenty9: '~$2,690',
  timeToReady: '~10–12 wks',
}

export type Tier = 'required' | 'recommended' | 'advanced'
export type PhaseTier = Tier | 'gateway'
export type Format = 'Online' | 'In-Person' | 'Employer-run'

export interface Cert {
  id: string
  tier: Tier
  name: string
  cost: string
  formats: Format[]
  timing: string
  description: string
  provider: string
  link: string
  renewalNote?: string
}

export const CERTS: Cert[] = [
  {
    id: 'background',
    tier: 'required',
    name: 'TruBlue Background Check',
    cost: '~$0',
    formats: ['Employer-run'],
    timing: 'Week 1 — Do First',
    description:
      'All TruBlue Tru-Pro® Technicians require a background check — a franchise requirement, not a state one. The franchise owner initiates this. Do it day one so nothing else gets held up waiting on clearance.',
    provider: 'Initiated by franchise owner',
    link: 'https://trubluefranchise.com',
  },
  {
    id: 'dcq',
    tier: 'required',
    name: 'Wisconsin Dwelling Contractor Qualifier (DCQ)',
    cost: '~$145',
    formats: ['Online'],
    timing: 'Weeks 1–4',
    description:
      "The foundational Wisconsin license for any job over $1,000 or requiring a building permit. Complete a 12-hour DSPS-approved course online — no exam, course completion is the qualifier. Apply to DSPS afterward ($45 fee). Must be listed as a full-time employee of TruBlue Kenosha's business entity to hold this under the existing license.",
    provider: 'WI Contractors Institute ($99 course) + DSPS ($45 fee)',
    link: 'https://wicontractorinstitute.com/state-requirements/dwelling-contractor/',
  },
  {
    id: 'lead',
    tier: 'required',
    name: 'Wisconsin Lead Renovator Certification',
    cost: '~$350',
    formats: ['In-Person'],
    timing: 'Month 2',
    description:
      'Required for any work in homes built before 1978 — roughly half of Kenosha-area homes qualify. Wisconsin runs its own program via the Dept of Health Services, not the EPA directly. Critical: online training is not accepted in Wisconsin under any circumstances. Includes exam ($50) and certification fee ($125).',
    provider: 'WI Dept of Health Services — find approved trainers list',
    link: 'https://www.dhs.wisconsin.gov/regulations/lead/renovator.htm',
    renewalNote: 'Renews every 3 years (in-person refresher)',
  },
  {
    id: 'osha',
    tier: 'recommended',
    name: 'OSHA 10-Hour Construction Safety',
    cost: '~$59',
    formats: ['Online'],
    timing: 'Weeks 1–2',
    description:
      'The standard site supervisor safety credential. Covers fall protection, PPE, electrical hazards, and OSHA standards. Issues an official DOL card. Not federally required but expected by property managers and commercial clients. Run simultaneously with the DCQ course — both are online and self-paced.',
    provider: '360training / OSHA Outreach Courses',
    link: 'https://www.oshaoutreachcourses.com/osha-10-hour-construction',
  },
  {
    id: 'shss',
    tier: 'recommended',
    name: 'Senior Home Safety Specialist (SHSS)',
    cost: '~$197',
    formats: ['Online'],
    timing: 'Month 2',
    description:
      "Age Safe America's flagship cert — the same one dad already holds, and what backs TruBlue's entire senior services revenue line. Covers fall prevention, home safety assessments, and aging-in-place modifications. Two certified people on senior jobs builds significant client trust and protects the business if dad steps back.",
    provider: 'Age Safe America',
    link: 'https://agesafeamerica.com/certifications/',
    renewalNote: '$97/year annual renewal',
  },
  {
    id: 'grabbar',
    tier: 'recommended',
    name: 'Grab Bar Installation Training',
    cost: '~$47',
    formats: ['Online'],
    timing: 'Month 2 — Same week as SHSS',
    description:
      "Age Safe America specialty course covering proper grab bar selection, wall anchor types, placement standards, and installation technique — one of TruBlue Kenosha's most frequent senior modification jobs. Take this the same week as SHSS since they're tightly paired skills.",
    provider: 'Age Safe America — specialty courses',
    link: 'https://agesafeamerica.com/',
  },
  {
    id: 'cpr',
    tier: 'recommended',
    name: 'CPR / First Aid — Heartsaver',
    cost: '~$40',
    formats: ['In-Person'],
    timing: 'Month 2–3',
    description:
      "When you're regularly in homes with elderly clients, this matters — and families notice. Red Cross Heartsaver covers CPR, AED use, and first aid response. Schedule it after the Lead Renovator in-person class so you're already in the rhythm of completing field requirements.",
    provider: 'American Red Cross — find Kenosha-area classes',
    link: 'https://www.redcross.org/take-a-class',
    renewalNote: 'Renews every 2 years',
  },
  {
    id: 'caps',
    tier: 'advanced',
    name: 'CAPS — Certified Aging-in-Place Specialist',
    cost: '~$850',
    formats: ['In-Person'],
    timing: 'Month 6+ Target',
    description:
      "NAHB's nationally recognized credential for designing and building aging-in-place modifications. Where SHSS certifies you to assess, CAPS certifies you to scope, design, and build. Significantly expands what TruBlue Kenosha can bid — especially larger bath and accessibility remodels that currently go to competitors.",
    provider: 'National Association of Home Builders (NAHB)',
    link: 'https://www.nahb.org/education/designations-and-certifications/certified-aging-in-place-specialist-caps',
  },
]

export interface CostTableRow {
  item: string
  tier: Tier
  format: string
  cost: string
  note: string
}

export const COST_TABLE_ROWS: CostTableRow[] = [
  { item: 'TruBlue Background Check', tier: 'required', format: 'Employer-run', cost: '~$0', note: 'Covered by franchise' },
  { item: 'WI DCQ License (course + DSPS fee)', tier: 'required', format: 'Online', cost: '~$145', note: '$99 course + $45 DSPS application' },
  { item: 'WI Lead Renovator Certification', tier: 'required', format: 'In-Person', cost: '~$350', note: 'Course + $50 exam + $125 cert fee' },
  { item: 'OSHA 10-Hour Construction', tier: 'recommended', format: 'Online', cost: '~$59', note: 'Official DOL card included' },
  { item: 'SHSS — Senior Home Safety Specialist', tier: 'recommended', format: 'Online', cost: '~$197', note: '$97/yr annual renewal after first year' },
  { item: 'Grab Bar Installation Training', tier: 'recommended', format: 'Online', cost: '~$47', note: 'Age Safe America specialty course' },
  { item: 'CPR / First Aid (Heartsaver)', tier: 'recommended', format: 'In-Person', cost: '~$40', note: 'Renews every 2 years' },
  { item: 'CAPS — Aging-in-Place Specialist', tier: 'advanced', format: 'In-Person', cost: '~$850', note: '3-day NAHB course, 6-month target' },
]

export interface GatewayCourse {
  id: string
  courseNum: string
  credits: number
  name: string
  description: string
  cost: string
  note?: string
}

export const GATEWAY_COURSES: GatewayCourse[] = [
  {
    id: 'wood',
    courseNum: '475-308',
    credits: 3,
    name: 'Fundamentals of Wood Construction',
    description:
      'Hand and power tools, fastener selection, construction safety basics. The foundation for every job type TruBlue runs — start here before the others.',
    cost: '~$560',
    note: 'Take this first',
  },
  {
    id: 'exterior',
    courseNum: '475-306',
    credits: 3,
    name: 'Exterior Trim — Decks, Doors & Windows',
    description:
      "Roof coverings, windows, skylights, doors, and full deck construction and repair. Directly maps to TruBlue's Deck Building & Repair service line.",
    cost: '~$560',
  },
  {
    id: 'interior-trim',
    courseNum: '475-310',
    credits: 3,
    name: 'Interior Finish Trim',
    description:
      "Door installation, trim work, counters, and countertop installation. Covers the interior side of TruBlue's kitchen and bath service jobs.",
    cost: '~$560',
  },
  {
    id: 'coverings',
    courseNum: '475-311',
    credits: 3,
    name: 'Interior Coverings',
    description:
      'Drywall installation and finishing, floor finishing, ceiling tiles, interior stairs, and handrail installation. Rounds out the full interior repair toolkit.',
    cost: '~$560',
  },
]

export interface Phase {
  id: string
  number: number
  title: string
  timeframe: string
  tier: PhaseTier
  tasks: string[]
}

export const PHASES: Phase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Foundation & Enrollment',
    timeframe: 'Weeks 1–2',
    tier: 'required',
    tasks: [
      'Dad initiates TruBlue background check — do this day one, everything waits on this',
      "Get added as full-time employee on TruBlue Kenosha's business entity (required for DCQ)",
      'Enroll in WI DCQ 12-hour course online — WI Contractors Institute ($99) or RocketCert',
      'Enroll in OSHA 10-Hour Construction online — run concurrently with DCQ, both self-paced',
      'Start full-time job site shadowing with dad — attend every job, all service types, no exceptions',
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Core Licensing',
    timeframe: 'Weeks 3–4',
    tier: 'required',
    tasks: [
      'Complete DCQ 12-hour course — download and save certificate of completion',
      'Submit DSPS application + $45 fee online via the LicensE portal at dsps.wi.gov',
      'Complete OSHA 10 — official DOL card mails within ~2 weeks of completion',
      'Continue shadowing — start handling direct client communication on-site with dad present',
      'Shadow estimating sessions — learn how dad prices jobs, ask questions on every quote',
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Safety & Senior Certifications',
    timeframe: 'Month 2',
    tier: 'recommended',
    tasks: [
      'Find WI DHS-approved Lead Renovator trainer and schedule in-person course (dhs.wisconsin.gov)',
      'Complete WI Lead Renovator in-person course — exam on-site, submit cert paperwork',
      'Complete SHSS online (5 hours) via Age Safe America — agesafeamerica.com/certifications',
      'Complete Grab Bar Installation specialty course (Age Safe America) — same week as SHSS',
      'Schedule Red Cross Heartsaver CPR/First Aid in-person class',
      'Begin running senior modification jobs with dad on-site as backup',
    ],
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Trade Skills — Gateway & Online',
    timeframe: 'Months 3–6',
    tier: 'gateway',
    tasks: [
      'Apply to Gateway Technical College — enroll part-time for next available semester (gtc.edu)',
      'Enroll: Fundamentals of Wood Construction (475-308) — start here first',
      "Enroll: Exterior Trim & Decks (475-306) — directly maps to TruBlue's deck service line",
      'Enroll: Interior Finish Trim (475-310) and Interior Coverings (475-311) in same or next semester',
      'Supplement with Udemy: tile installation + bath remodel courses (~$15–25 each on sale)',
      'Subscribe to This Old House on YouTube — covers every TruBlue service type',
      'Apply 529 funds toward Gateway tuition billing — confirm with plan administrator',
      'Begin running lower-complexity jobs independently — dad available by phone, not on-site',
    ],
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'Advanced Credentials & Renewals',
    timeframe: 'Month 6+',
    tier: 'advanced',
    tasks: [
      'Register for CAPS (NAHB) 3-day course — target 6–12 months once running all jobs solo',
      'SHSS annual renewal — $97 online refresher (set a calendar reminder)',
      'DCQ renewal — 12 hrs continuing education required at renewal time',
      'CPR / First Aid renewal every 2 years',
      'WI Lead Renovator renewal every 3 years — in-person refresher required',
    ],
  },
]

export interface Resource {
  category: string
  name: string
  desc: string
  url: string
}

export const RESOURCES: Resource[] = [
  { category: 'Licensing — DCQ', name: 'WI Contractors Institute', desc: '$99 DSPS-approved 12-hour DCQ course, online self-paced', url: 'https://wicontractorinstitute.com/state-requirements/dwelling-contractor/' },
  { category: 'Licensing — DCQ (Alt)', name: 'RocketCert — WI DCQ', desc: 'Alternative DSPS-approved provider for the qualifier course', url: 'https://rocketcert.com/construction/wisconsin/dwelling-contractor-license' },
  { category: 'Licensing — DSPS', name: 'Wisconsin DSPS', desc: 'Official state portal — Dwelling Contractor Qualifier application', url: 'https://dsps.wi.gov' },
  { category: 'Lead Safety', name: 'WI Lead Renovator (DHS)', desc: 'Find approved in-person trainers near Kenosha — Wisconsin runs its own program', url: 'https://www.dhs.wisconsin.gov/regulations/lead/renovator.htm' },
  { category: 'Construction Safety', name: 'OSHA 10-Hour Online', desc: 'Online, ~$59, official DOL card mailed within 2 weeks', url: 'https://www.oshaoutreachcourses.com/osha-10-hour-construction' },
  { category: 'Senior Safety', name: 'Age Safe America', desc: 'SHSS certification (~$197) + Grab Bar Installation specialty course (~$47)', url: 'https://agesafeamerica.com/certifications/' },
  { category: 'First Aid', name: 'American Red Cross', desc: 'Heartsaver CPR/First Aid — find in-person classes near Kenosha, WI', url: 'https://www.redcross.org/take-a-class' },
  { category: 'Trade Skills — Local', name: 'Gateway Technical College', desc: 'Building Trades – Carpentry, Kenosha campus, part-time + 529-eligible', url: 'https://www.gtc.edu/programs/technical-diplomas/building-trades-carpentry' },
  { category: 'Trade Skills — Online', name: 'Udemy Trade Courses', desc: 'Tile, bath, kitchen remodel courses — ~$15–25 each during regular sales', url: 'https://www.udemy.com/courses/search/?q=tile+installation+home+repair' },
  { category: 'Trade Skills — Online', name: 'Penn Foster Construction', desc: 'Self-paced diploma covering drywall, framing, flooring, and stairs', url: 'https://www.pennfoster.edu/programs/trades/construction-trades-career-diploma' },
  { category: 'Free Resource', name: 'This Old House — YouTube', desc: 'Industry standard for residential repair — covers every TruBlue service', url: 'https://www.youtube.com/@thisoldhouse' },
  { category: 'Advanced', name: 'CAPS — NAHB', desc: 'Certified Aging-in-Place Specialist — 3-day course, target 6-month mark', url: 'https://www.nahb.org/education/designations-and-certifications/certified-aging-in-place-specialist-caps' },
]

export const TIER_COLORS: Record<PhaseTier, { bg: string; text: string; ring: string; solid: string; border: string }> = {
  required: { bg: 'bg-red-50', text: 'text-red-700', ring: 'ring-red-200', solid: 'bg-red-500', border: 'border-red-500' },
  recommended: { bg: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-200', solid: 'bg-blue-500', border: 'border-blue-500' },
  advanced: { bg: 'bg-purple-50', text: 'text-purple-700', ring: 'ring-purple-200', solid: 'bg-purple-500', border: 'border-purple-500' },
  gateway: { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200', solid: 'bg-emerald-500', border: 'border-emerald-500' },
}

export const TIER_LABEL: Record<PhaseTier, string> = {
  required: 'Required',
  recommended: 'Recommended',
  advanced: 'Advanced',
  gateway: 'Gateway',
}

export interface Milestone {
  id: string
  label: string
  sub: string
  blurb: string
  phaseIds: string[]
  tier: PhaseTier
}

export const MILESTONES: Milestone[] = [
  {
    id: 'job-ready',
    label: 'Job-Ready',
    sub: 'Weeks 1–4',
    blurb: 'Required licensing in hand. Can run basic jobs with dad on site.',
    phaseIds: ['phase-1', 'phase-2'],
    tier: 'required',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    sub: 'Months 2–6',
    blurb: 'Specialty certs + Gateway trade skills. Running jobs solo.',
    phaseIds: ['phase-3', 'phase-4'],
    tier: 'recommended',
  },
  {
    id: 'continued',
    label: 'Continued',
    sub: 'Month 6+',
    blurb: 'CAPS designation, deeper specialization, and renewals.',
    phaseIds: ['phase-5'],
    tier: 'advanced',
  },
]

export interface EnrollStep {
  title: string
  body: string
  link?: { label: string; url: string }
}

export const GATEWAY_ENROLL_STEPS: EnrollStep[] = [
  {
    title: 'Apply to Gateway',
    body: 'One-time online application — takes about 15 minutes. Pick "Building Trades — Carpentry" as the program of interest. There\'s no entrance exam for technical diploma programs.',
    link: { label: 'gtc.edu', url: 'https://www.gtc.edu' },
  },
  {
    title: 'Meet with an academic advisor',
    body: 'Free, about 30 minutes — in person at the Kenosha campus or virtual. They confirm which sections fit your job-site schedule and walk through the 529 billing process. Mention 529 funds up front.',
    link: { label: 'Find advising on gtc.edu', url: 'https://www.gtc.edu' },
  },
  {
    title: 'Register for each course by course number',
    body: 'Use the four course numbers above (475-308, 475-306, 475-310, 475-311). Start with 475-308 (Fundamentals of Wood Construction). Register one or two per semester so job-site work continues in parallel.',
  },
  {
    title: 'Pay tuition with 529 funds',
    body: "Call your 529 plan administrator before paying out-of-pocket. Gateway is an accredited public institution — tuition and required fees qualify. Most plans pay the school directly so you don't have to front the money and reimburse.",
  },
]

export function totalTaskCount(): number {
  return PHASES.reduce((sum, phase) => sum + phase.tasks.length, 0)
}

export function taskId(phaseId: string, taskIndex: number): string {
  return `${phaseId}:${taskIndex}`
}
