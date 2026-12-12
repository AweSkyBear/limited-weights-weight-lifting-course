# SPEC — Course site, platform & authoring guide

Scope: everything under `docs/` (the VitePress site) and how lessons are written.
Parent spec: [../SPEC.md](../SPEC.md) — read its sections 5–7 (canonical training rules, nutrition
rules, exercise names) before writing any lesson.

## 1. Platform

* **VitePress 1.6**, `cleanUrls: true`, local search, `srcExclude: ['**/SPEC.md', '**/README.md']`.
* `docs/.vitepress/course.ts` is the **single source of truth** for modules and lessons. Sidebar,
  lesson header, "mark complete", "up next" and the progress dashboard are generated from it.
* Progress is stored in `localStorage` (`mwl-progress-v1`); current workout entries in `mwl-log:<card title>`, finished sessions in `mwl-hist:<card title>`.

### Global components (registered in `theme/index.ts`)

| Component | Purpose |
| --- | --- |
| `<SequencePlayer title :actors :steps />` | Animated, narrated step diagram "video" |
| `<VideoEmbed id title author :start />` | Click-to-load YouTube (youtube-nocookie) |
| `<Quiz :questions />` | Multiple-choice quiz with explanations |
| `<WorkoutCard title note :exercises />` | Printable workout + per-set rep log + session history + rest timer |
| `<NutritionCalculator />` | Calorie / protein / fat / carb ranges + hand portions |
| `<CourseProgress />` | Module dashboard with progress bars |

`LessonMeta` (top) and `LessonFooter` (bottom) are injected automatically — **don't add them**.

## 2. Lesson template (copy this)

Lesson files live at `docs/modules/NN-slug/NN-lesson-slug.md`. Exemplar:
[`modules/01-science/01-light-loads-work.md`](modules/01-science/01-light-loads-work.md).

````md
# Why light loads build muscle

> One-sentence promise: what the learner will be able to do after this lesson.

## Why it matters

Start from a real training situation ("You have two 10 kg dumbbells and 20 goblet squats feel easy…").

## <Concept sections>

Prose + tables + how-tos. Use `::: tip 🏋️ Coach's tip` callouts for practical application.
Use `::: warning` for safety / pitfalls, `::: details` for collapsible extras.

## ▶ Walkthrough

<SequencePlayer
  title="One hard set, step by step"
  :actors="[
    { id: 'you', label: 'You', icon: '🧍' },
    { id: 'brain', label: 'Nervous system', icon: '🧠' },
    { id: 'muscle', label: 'Muscle', icon: '💪' },
  ]"
  :steps="[
    { from: 'you', to: 'brain', label: 'start set: 10 kg goblet squat', say: 'Caption, read aloud.' },
    { from: 'muscle', to: 'brain', label: 'fatigue signal', kind: 'res', say: '...' },
    { label: 'Last 5 reps = the growth zone', over: ['brain', 'muscle'], say: 'Notes span actors.' },
    { from: 'muscle', to: 'muscle', label: 'repair & grow (24–48 h)', say: 'Self-steps show internal work.' },
  ]"
/>

## 🎬 Watch (optional)

<VideoEmbed id="VERIFIED_ID" title="Exact title from YouTube" author="Channel" />

## Common mistakes

## Quiz

<Quiz :questions="[
  { q: 'Question?', options: ['A', 'B', 'C'], answer: 1, explain: 'Why B is right.' },
]" />

## Key takeaways

- 4–6 bullets.
````

### SequencePlayer data format

```ts
actors: { id: string; label: string; icon?: string }[]   // 2–5 actors; labels ≤ 14 chars
steps: {
  from?: string; to?: string   // actor ids (omit both for a note)
  label?: string               // text on the arrow, ≤ 38 chars, monospace
  say: string                  // caption + narration: 1–3 sentences, plain text, spoken aloud
  kind?: 'req' | 'res' | 'event' | 'error' | 'note' | 'self'
        // req=orange solid (default), res=green dashed, event=purple, error=red (mistakes, injury risk)
  over?: string | string[]     // notes: which actor(s) the note box spans (default: all)
}[]
```

Good actor sets for this course: You / Nervous system / Muscle / Recovery; Week 1 / Week 4 / Week 8;
Setup / Lowering / Bottom / Lifting; Plate / Stomach / Muscle; Log / You / Next session.

Rules: 6–14 steps per walkthrough. `say` must be **plain text** (no markdown/HTML — it is read aloud).
Inside the `:steps` / `:questions` / `:exercises` attributes, strings use **single quotes**; **avoid
apostrophes** ("do not" not "don't", "you are" not "you're") or escape them as `\'`. **Never use
double quotes inside an attribute.** No blank lines inside a component tag. Avoid `{{ }}` in prose.
Avoid a bare `<` followed by a letter or digit in prose (write "under 10" or `&lt;`).

### Quiz format

`{ q, options, answer (0-based index), explain }`. 3–5 questions per lesson. Same quoting rules.
Vary the position of the correct answer.

### WorkoutCard format

```md
<WorkoutCard
  title="Module 03 · Lower-body day"
  note="Warm-up: 5 min easy movement, then 2 light ramp-up sets of exercise 1."
  :exercises="[
    { name: 'Bulgarian split squat', sets: 3, reps: '10–15 / leg', rir: '1–2', tempo: '3-1-1', rest: 120, notes: 'Hold both dumbbells; front foot far enough forward' },
    { pair: 'A1', name: 'Single-leg calf raise', sets: 3, reps: '12–20', rir: '0–1', tempo: '2-2-1', rest: 0 },
    { pair: 'A2', name: 'Tibialis raise', sets: 3, reps: '15–25', rest: 90 },
  ]"
/>
```

`rest` is seconds (0/omitted = no timer, e.g. first half of a superset). `title` must be **unique
across the site** (it keys the saved log). `notes` may contain simple inline HTML.

## 3. Curated videos (`<VideoEmbed>`)

* Optional, 0–1 per lesson. **Every ID must pass** `node scripts/verify-videos.mjs <id>` and use the
  exact title/author the script prints. Never guess an ID.
* Prefer evidence-based channels (Jeff Nippard, Renaissance Periodization / Dr Mike Israetel,
  Jeremy Ethier, Stronger By Science, Squat University, Alan Thrall, Mark Rippetoe for technique).
* If no verified video fits, omit the section — the walkthrough is the lesson's video.

## 4. Writing style

* Audience: home trainees with light dumbbells. Second person, direct, concrete, encouraging but honest.
* Short paragraphs. Real numbers (sets, reps, RIR, seconds, kg, grams). Metric first, lb in brackets
  where useful.
* Lesson length: ~1,000–2,000 words of prose (excluding component data).
* Show trade-offs; avoid dogma and bro-science. When citing research, name it plainly
  ("a 2017 meta-analysis by Schoenfeld and colleagues") — no fake precision, no invented studies.
* Every exercise how-to follows: **Targets · Setup · Cues (3–4) · Make it harder · Make it easier ·
  If your weights get heavier**.
* Headings: `#` title once, then `##` / `###`. No emojis in headings except `▶ Walkthrough`,
  `🎬 Watch`.
* Safety: include a short `::: warning` where an exercise or technique carries real risk. Not
  medical advice.

## 5. Module pages

* `index.md` — overview: what you'll learn, why it matters, lesson table with one-liners
  (links like `/modules/03-lower-body/01-squat-patterns`), prerequisites, session teaser.
* `session.md` — the practice session: goal, warm-up, one or more `<WorkoutCard>`s, how to
  choose variations/loads, what to log, how to progress next time, "what you practiced" recap.
  No SequencePlayer/Quiz required there (allowed).
* `SPEC.md` — objectives, lesson table with "must cover" and walkthrough idea.

## 6. Acceptance

`npm run verify:lessons` and `npm run verify:videos` pass; `npm run docs:build` succeeds.
