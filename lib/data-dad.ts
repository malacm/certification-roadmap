import type { PhaseTier } from './data'

export interface DadPhase {
  id: string
  number: number
  title: string
  timeframe: string
  tier: PhaseTier
  tasks: string[]
}

export const DAD_PHASES: DadPhase[] = [
  {
    id: 'dad-1',
    number: 1,
    title: 'Foundation — Make It Official',
    timeframe: 'Weeks 1–2',
    tier: 'required',
    tasks: [
      'Initiate the TruBlue background check for Mateo on day one — nothing else moves until this clears',
      'Add Mateo as a full-time employee on the LLC / business entity (required for him to hold the DCQ)',
      'Call the business liability insurance agent — add Mateo as a covered worker this week, not next month',
      'Set up a company phone number, a company email, and shop / supply access for Mateo — symbolic but real',
      'Add Mateo to the franchise CRM and scheduling system with full admin access',
      'Tell every client who calls in the first two weeks: "My son Mateo is taking the lead on the field — he\'ll be on every job from here"',
    ],
  },
  {
    id: 'dad-2',
    number: 2,
    title: 'Visible Authority on Site',
    timeframe: 'Weeks 3–8',
    tier: 'recommended',
    tasks: [
      'On every job, introduce Mateo first: "This is the lead — I\'m here to support him." Then act like it',
      'Hand the phone to Mateo when clients call mid-job — let him answer, even if he\'s slower than you',
      'Have Mateo write the post-job notes and the next quote — your handwriting comes off the paper trail',
      'Make personal calls to the top 10 repeat clients announcing Mateo as the field lead going forward',
      'Walk Mateo through the supplier accounts in person — hardware store, lumber yard, paint store, plumbing',
      'Price three real jobs out loud in front of Mateo before he ever quotes one — show your work',
      'Start the sealed-envelope exercise: he writes his quote, you write yours, you compare after the job. Do twenty',
    ],
  },
  {
    id: 'dad-3',
    number: 3,
    title: 'Progressive Field Handoff',
    timeframe: 'Months 2–4',
    tier: 'recommended',
    tasks: [
      "Let Mateo quote and own jobs under $1,500 solo — you don't ride along, you don't see the quote",
      'On larger jobs, ride along but stay quiet — debrief after, never correct during',
      'Hand over the franchise weekly reporting — Mateo files it, you review',
      'Transfer the supplier credit accounts so Mateo can purchase on the business tab',
      'Schedule a weekly Friday debrief — what went well, what went sideways, no judgment, 30 minutes max',
      'Let Mateo handle the first complaint call alone — even if he handles it differently than you would',
      'Sit out one full job per week — pick one, stay home, do not phone-coach',
    ],
  },
  {
    id: 'dad-4',
    number: 4,
    title: 'Step Back from the Job Site',
    timeframe: 'Months 4–6',
    tier: 'recommended',
    tasks: [
      'Hand over the calendar entirely — Mateo schedules, you only get pinged on conflicts',
      'Take a planned week off — somewhere with bad cell service — and let him run it',
      'Let Mateo lead senior-modification jobs solo — only show up if requested',
      'Make Mateo the day-to-day franchise point of contact with TruBlue HQ',
      "Update the business voicemail and signage so Mateo's name leads",
      'Block off one morning a week for sales — even just cold-calling property managers and HOAs',
      'Document the tricks: short videos on the hard stuff (caulking, drywall mud, hanging doors plumb) — one per week',
    ],
  },
  {
    id: 'dad-5',
    number: 5,
    title: 'Grow the Business',
    timeframe: 'Month 6+',
    tier: 'advanced',
    tasks: [
      'Block two mornings a week for sales — property managers, HOAs, senior living facilities, real estate agents',
      'Stand up a simple lead tracker (Google Sheets is fine) — every call, every follow-up, every win/loss reason',
      'Set up a referral program for the top 20 repeat clients — $25 off their next service for any referral that books',
      'Show up at one local networking event a month — Kenosha Chamber, BNI, senior services groups',
      "Refresh TruBlue Kenosha's online presence — Google Business listing, photos from recent jobs, ask happy clients for fresh reviews",
      'Identify one new service line worth adding — commercial property maintenance, multi-unit residential, light remodels',
      "Set the hiring threshold — when Mateo runs solo and the wait list crosses two weeks, hire a second tech",
    ],
  },
]

export type AdviceCategory =
  | 'Trust'
  | 'Pricing'
  | 'Boundaries'
  | 'Knowledge'
  | 'Mistakes'
  | 'Growth'
  | 'Legacy'

export interface AdviceCard {
  id: string
  category: AdviceCategory
  title: string
  body: string
}

export const ADVICE: AdviceCard[] = [
  {
    id: 'advice-correct-in-private',
    category: 'Trust',
    title: "Don't correct him in front of clients. Ever.",
    body: "Clients take their cue from you. If you correct Mateo on a job, they'll never fully trust him — and they'll call you instead for the next ten years. Save it for the drive home. If you can't help yourself, leave the site.",
  },
  {
    id: 'advice-pricing-envelope',
    category: 'Pricing',
    title: 'Pricing is the hardest thing to teach.',
    body: 'It lives in your hands and your gut, not a manual. For the first twenty jobs Mateo quotes, write your number in a sealed envelope before he gives his to the client. Open both after the job is done. He\'ll calibrate inside a quarter.',
  },
  {
    id: 'advice-regulars-call',
    category: 'Trust',
    title: 'The 10-year regulars are the ones who\'ll resist hardest.',
    body: "New clients don't know any different. The regulars who've only called Dad for a decade are the ones who panic. Call the top ten yourself, on the phone, and say it directly: \"Mateo's the field lead now. He'll take just as good care of you. Call him first.\" Anything less and they keep calling you.",
  },
  {
    id: 'advice-doing-to-growing',
    category: 'Boundaries',
    title: 'Your job changes from doing to growing. That\'s harder than it sounds.',
    body: "You've spent twenty years measuring yourself by how much you got done in a day. That metric is gone. The new one has two parts: whether Mateo runs jobs you'd be proud of without you on them, and whether you booked the kind of work that's bigger than what the two of you can run alone. Both feel like doing nothing. Neither is.",
  },
  {
    id: 'advice-hand-videos',
    category: 'Knowledge',
    title: 'Your hands know things your mouth can\'t explain.',
    body: "Caulking corners, feathering drywall mud, hanging a door plumb in an out-of-square frame — you do these without thinking. Mateo won't. Pull out the phone before the tricky part on a job and take a two-minute video. Build a library over six months. It outlives both of you.",
  },
  {
    id: 'advice-cash-reserve',
    category: 'Mistakes',
    title: 'Build a cash reserve for his first big mistake.',
    body: "He's going to bid a job at half the right price, or break a window stepping wrong, or buy the wrong material order. Plan for it financially. Then — harder — absorb it without resentment. If he sees you flinch, he stops taking risks. A handyman who won't take risks doesn't grow.",
  },
  {
    id: 'advice-cold-call',
    category: 'Growth',
    title: 'Cold-calling feels worse than it goes.',
    body: "Block two mornings a week, sit down, dial. Property managers, HOAs, senior living facilities, real estate agents. Twenty calls a week. On average: three pickups, one job. That's how the calendar fills past what you and Mateo can run on your own.",
  },
  {
    id: 'advice-stop-answering',
    category: 'Boundaries',
    title: 'Stop answering the business phone after Month 3.',
    body: 'Forward it to Mateo. If a client gets you anyway, hand it off mid-call. The fastest way to make the handoff real is to make yourself slightly inconvenient to reach.',
  },
  {
    id: 'advice-paperwork-now',
    category: 'Trust',
    title: 'Insurance and franchise paperwork need his name before he swings a hammer solo.',
    body: "This is the one thing that bites months later if you skip it. Call the insurance agent week one. Update the franchise paperwork week two. Don't let it drift past Month 1 — it gets harder to fix the longer it sits.",
  },
  {
    id: 'advice-reframe',
    category: 'Legacy',
    title: "You're not retiring — you're trading the hammer for the phone.",
    body: "You still get to work on what you love: the jobs you pick, with the person you trust most. What changes is what you do with the time you free up. The hammer goes down on most jobs. The phone goes up — sales calls, networking, marketing, scouting bigger contracts. That's the trade, and that's where the next chapter of TruBlue Kenosha comes from.",
  },
  {
    id: 'advice-no-override',
    category: 'Pricing',
    title: "Don't override his quote in front of the client.",
    body: 'If he prices a job lower than you would — keep your mouth shut, do the job, debrief after. Once you override him publicly, every future client conversation has a question mark over his authority. That damage takes a year to repair.',
  },
  {
    id: 'advice-spring-rush',
    category: 'Knowledge',
    title: "Spring is when he'll feel underwater.",
    body: "Wisconsin's outdoor season is short — the spring rush hits like a wall. Plan to be physically available for his first March-April running the calendar, even if it’s just on the phone. Don't take the big trip until May.",
  },
  {
    id: 'advice-bigger-contracts',
    category: 'Growth',
    title: "Your fastest growth isn't more hours — it's bigger contracts.",
    body: "Single-call handyman jobs ceiling at the hours you and Mateo have between you. Property managers, HOAs, and senior living facilities have ten of those a month, every month. One good handshake there is worth fifty cold leads.",
  },
  {
    id: 'advice-dont-undercut',
    category: 'Trust',
    title: 'Mateo running solo is what unlocks your growth. Don\'t undercut it.',
    body: "Every hour you spend on a job he could have run is an hour you didn't spend selling. The math is unforgiving: he runs the jobs, you grow the book. Showing up \"just to help\" on his job sites is the most expensive habit you can keep.",
  },
]

export const ADVICE_COLORS: Record<AdviceCategory, { bg: string; text: string; dot: string }> = {
  Trust: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  Pricing: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  Boundaries: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  Knowledge: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  Mistakes: { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-500' },
  Growth: { bg: 'bg-teal-50', text: 'text-teal-700', dot: 'bg-teal-500' },
  Legacy: { bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-500' },
}

export function totalDadTaskCount(): number {
  return DAD_PHASES.reduce((sum, p) => sum + p.tasks.length, 0)
}

export function dadTaskId(phaseId: string, taskIndex: number): string {
  return `${phaseId}:${taskIndex}`
}
