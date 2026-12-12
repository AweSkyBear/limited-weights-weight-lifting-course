// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('index' = overview page, 'session' = practice session)
  title: string
  minutes: number // estimated reading + walkthrough time (sessions: training time)
}

export interface Module {
  id: string // '01'
  title: string
  base: string // url base, e.g. '/modules/01-science/'
  summary: string
  session?: boolean // module ends with a practice session (`session.md`)
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'How the course works, your kit, and the muscle-building mental model.',
    lessons: [
      { slug: 'index', title: 'Welcome & how to use this course', minutes: 8 },
      { slug: 'kit', title: 'Your kit: making the most of 2 × 10 kg', minutes: 12 },
      { slug: 'mental-model', title: 'The muscle-building mental model', minutes: 15 },
    ],
  },
  {
    id: '01',
    title: 'Light-Weight Science',
    base: '/modules/01-science/',
    summary: 'Why 10 kg dumbbells can build real muscle and strength, and the one thing that makes it work: effort.',
    session: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-light-loads-work', title: 'Why light loads build muscle', minutes: 15 },
      { slug: '02-effort-rir', title: 'Effort, failure & reps in reserve', minutes: 15 },
      { slug: '03-overload-ladder', title: 'Progressive overload without more plates', minutes: 18 },
      { slug: '04-strength-vs-size', title: 'Strength vs size with light weights', minutes: 14 },
      { slug: 'session', title: 'Session: find your baseline', minutes: 45 },
    ],
  },
  {
    id: '02',
    title: 'Intensity Techniques',
    base: '/modules/02-intensity/',
    summary: 'The toolbox that makes 10 kg feel like 40: leverage, tempo, pauses, rest-pause, supersets.',
    session: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-unilateral-leverage', title: 'Unilateral work & leverage', minutes: 15 },
      { slug: '02-tempo-pauses', title: 'Tempo, pauses & 1¼ reps', minutes: 14 },
      { slug: '03-rest-pause-myo-drops', title: 'Rest-pause, myo-reps & mechanical drop sets', minutes: 16 },
      { slug: '04-supersets-pre-exhaust', title: 'Supersets, pre-exhaust & density', minutes: 14 },
      { slug: '05-lengthened-partials', title: 'Stretch focus & lengthened partials', minutes: 12 },
      { slug: 'session', title: 'Session: make 10 kg feel heavy', minutes: 50 },
    ],
  },
  {
    id: '03',
    title: 'Exercise Library: Lower Body',
    base: '/modules/03-lower-body/',
    summary: 'Squat, hinge, hamstring and calf patterns that overload legs with dumbbells you can lift one-handed.',
    session: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-squat-patterns', title: 'Squat & lunge patterns', minutes: 18 },
      { slug: '02-hinge-glutes', title: 'Hinge & glute patterns', minutes: 16 },
      { slug: '03-hamstrings-calves', title: 'Hamstrings, calves & knees', minutes: 14 },
      { slug: 'session', title: 'Session: lower-body day', minutes: 50 },
    ],
  },
  {
    id: '04',
    title: 'Exercise Library: Upper Body',
    base: '/modules/04-upper-body/',
    summary: 'Push, pull, arms, shoulders and core: where light dumbbells and bodyweight shine.',
    session: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-push', title: 'Push: chest & triceps', minutes: 18 },
      { slug: '02-pull', title: 'Pull: back & biceps', minutes: 18 },
      { slug: '03-shoulders-arms', title: 'Shoulders & arms', minutes: 14 },
      { slug: '04-core-carries', title: 'Core & loaded carries', minutes: 12 },
      { slug: 'session', title: 'Session: upper-body day', minutes: 50 },
    ],
  },
  {
    id: '05',
    title: 'Programming & Periodization',
    base: '/modules/05-programming/',
    summary: 'Volume, frequency, splits, double progression and phases: turning exercises into a plan.',
    session: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-session-design', title: 'Designing a session', minutes: 15 },
      { slug: '02-volume-frequency', title: 'Volume, frequency & weekly splits', minutes: 16 },
      { slug: '03-periodization', title: 'Periodization for minimal equipment', minutes: 20 },
      { slug: '04-deloads-plateaus', title: 'Deloads, plateaus & autoregulation', minutes: 14 },
      { slug: 'session', title: 'Session: build your own week', minutes: 40 },
    ],
  },
  {
    id: '06',
    title: 'Flexible Nutrition',
    base: '/modules/06-nutrition/',
    summary: 'Eat to grow without meal plans: energy balance, protein, a flexible framework and the few supplements that work.',
    session: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-energy-balance', title: 'Energy balance: bulk, recomp or cut', minutes: 15 },
      { slug: '02-protein', title: 'Protein made simple', minutes: 14 },
      { slug: '03-flexible-framework', title: 'The flexible eating framework', minutes: 16 },
      { slug: '04-supplements', title: 'Supplements worth your money', minutes: 10 },
      { slug: 'session', title: 'Session: plan a flexible eating day', minutes: 30 },
    ],
  },
  {
    id: '07',
    title: 'Recovery & Long-Term Progress',
    base: '/modules/07-recovery/',
    summary: 'Sleep, tracking, joint care, and what to buy when 10 kg is no longer enough.',
    session: true,
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-sleep-stress', title: 'Sleep, stress & recovery', minutes: 12 },
      { slug: '02-tracking', title: 'Tracking progress that matters', minutes: 12 },
      { slug: '03-joints-warmups', title: 'Warm-ups, soreness & joint care', minutes: 14 },
      { slug: '04-upgrading', title: 'Upgrading: when and what to buy next', minutes: 14 },
      { slug: 'session', title: 'Session: deload & review week', minutes: 35 },
    ],
  },
  {
    id: '08',
    title: 'Capstone: The 12-Week Program',
    base: '/modules/08-capstone/',
    summary: 'A complete, ready-to-run 12-week plan that uses everything you learned.',
    lessons: [
      { slug: 'index', title: 'Program overview & setup', minutes: 8 },
      { slug: '01-phase-1', title: 'Weeks 1–4: Foundation', minutes: 15 },
      { slug: '02-phase-2', title: 'Weeks 5–8: Accumulation', minutes: 15 },
      { slug: '03-phase-3', title: 'Weeks 9–12: Intensification & test', minutes: 15 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'exercise-index', title: 'Exercise index' },
    { slug: 'cheatsheets', title: 'Cheat sheets' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'resources', title: 'Further resources' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)
