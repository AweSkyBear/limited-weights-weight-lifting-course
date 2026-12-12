# SPEC — Minimal Weights: build muscle & strength with a 2 × 10 kg dumbbell set

> Master specification for the whole course. Every part of the course has its own `SPEC.md`
> (see [Spec index](#spec-index)). When a part's SPEC conflicts with this file, **this file wins**.

## 1. Goal

Take someone who owns a **minimal dumbbell set — typically two adjustable dumbbells that go up to
10 kg each ("10 + 10 kg")** — and make them able to **build visible muscle and real strength as fast
as is realistically possible**, at home, without buying a gym's worth of equipment. The course is
practical first: every module ends in a workout they can do today.

Four pillars, all required:

1. **Exercises** — a library of movements that overload every major muscle with ≤ 10 kg per hand.
2. **Periodization** — how to organise weeks and months so progress keeps coming.
3. **Nutrition** — *flexible*, not strict: ranges, protein, a framework; no meal plans, no forbidden foods.
4. **General tips** — techniques that squeeze maximum stimulus out of light weights, and how the
   approach scales when the weights get heavier.

## 2. Audience & assumptions

| They have / know | They probably don't know (yet) |
| --- | --- |
| 2 adjustable dumbbells (≈ 2–10 kg each), a floor, a chair or couch | That light weights build muscle *if* sets are taken close to failure |
| Some motivation, 30–60 min 3–4× per week | How to make 10 kg hard enough for legs and back |
| Maybe some gym experience, maybe none | What RIR, double progression or a deload is |
| A phone (for the timer and log) | How much protein and how many calories they actually need |

Assume a healthy adult beginner to early-intermediate. Every lesson stays honest about limits:
light-weight training builds muscle about as well as heavy training when effort is high, but
**maximal strength (1-rep max) is specific** and grows less without heavy loads.

## 3. Learning format (per lesson)

Mirrors the Backend Patterns course format:

1. **Why it matters** — the training problem this solves ("goblet squats with 10 kg feel easy…").
2. **Concepts** — short sections, tables, exercise how-tos with cues.
3. **▶ Walkthrough** — `<SequencePlayer>` animated, narrated step diagram (the built-in "video").
4. **🎬 Watch** — optional curated YouTube video, only if its ID is verified (see `docs/SPEC.md`).
5. **🏋️ Coach's tip** callouts — practical application (`::: tip 🏋️ Coach's tip`).
6. **Common mistakes**.
7. **Quiz** — 3–5 questions via `<Quiz>`.
8. **Key takeaways**.

Each module (except 00 and the capstone) ends with a **practice session** (`session.md`) built around
`<WorkoutCard>` (a printable workout + rep log + rest timer). The nutrition module's session uses
`<NutritionCalculator>`.

## 4. Curriculum

The order is deliberate: **why light works → make it hard → what to do (legs, upper) → how to
organise it → how to eat → how to recover and keep progressing → run the full program.**

| # | Module | Practice session |
| --- | --- | --- |
| 00 | Start Here — welcome, kit, mental model | — |
| 01 | Light-Weight Science — light loads, effort/RIR, the overload ladder, strength vs size | Find your baseline |
| 02 | Intensity Techniques — unilateral/leverage, tempo/pauses/1¼, rest-pause/myo/mechanical drops, supersets, lengthened partials | Make 10 kg feel heavy |
| 03 | Exercise Library: Lower Body — squat/lunge, hinge/glutes, hamstrings/calves | Lower-body day |
| 04 | Exercise Library: Upper Body — push, pull, shoulders/arms, core/carries | Upper-body day |
| 05 | Programming & Periodization — session design, volume/frequency/splits, periodization, deloads | Build your own week |
| 06 | Flexible Nutrition — energy balance, protein, flexible framework, supplements | Plan a flexible eating day |
| 07 | Recovery & Long-Term Progress — sleep, tracking, joints/warm-ups, upgrading equipment | Deload & review week |
| 08 | Capstone — the complete 12-week program in 3 phases | (the program itself) |

Plus **Reference**: exercise index, cheat sheets, glossary, further resources.

## 5. Canonical training rules (all lessons must agree with these)

* **Effort**: working sets end at **0–3 RIR** (reps in reserve). Beginners start at 2–3 RIR in week 1–2.
  Isolation and machine-safe moves (curls, raises, push-ups) may go to 0 RIR; big unilateral leg moves
  usually stop at 1–2 RIR for form.
* **Rep range**: anything from **~6 to ~30 reps** builds muscle if close to failure. Default ranges:
  legs/back 10–20 (up to 25–30), upper-body compounds 8–15 (push-ups to ~25), isolation 12–25.
  **Rule of 30**: if you can do more than ~30 reps at 2 RIR, climb the overload ladder to a harder
  variation.
* **Volume**: start at **~10 hard sets per muscle per week**, progress toward **12–20**. Never add
  more than ~2 sets per muscle per week at a time.
* **Frequency**: each muscle **2× per week** (default). Splits: **Full body 3×/week** (A/B alternating)
  or **Upper/Lower 4×/week** (the main program). A 2-day minimalist option exists.
* **Rest**: 1.5–3 min for compounds, 1–2 min for isolation; supersets of non-competing muscles to save time.
* **Progression = double progression + the Overload Ladder.** Pick a rep range; when every set hits
  the top of the range at the target RIR, move up one rung:
  1. **Reps** (within the range)
  2. **Sets** (up to the weekly cap)
  3. **Tempo / pauses** (e.g. 3-s eccentric, 2-s pause in the stretch)
  4. **Range of motion** (deficit, elevation, deeper stretch)
  5. **Leverage / unilateral** (two legs → one leg, incline → flat → decline push-up)
  6. **Load** (both dumbbells in one hand, backpack, heavier plates when bought)
  7. **Density** (same work, less rest) — last resort, sparingly
  Intensity techniques (rest-pause, myo-reps, mechanical drop sets, 1¼ reps, lengthened partials)
  are used **on the last set of an exercise**, not on every set.
* **Deload**: every 5–8 weeks or when performance drops two sessions in a row: same exercises,
  **~half the sets, 3–4 RIR**, one week.
* **Logging**: every session is logged (reps per set). Progress is judged on the log, not on soreness.

## 6. Canonical nutrition rules

* **Calories**: lean gain = maintenance + ~200–350 kcal (aim +0.25–0.5 % bodyweight/week);
  recomp = ~maintenance; fat loss = −15–20 % (−0.5–1 %/week). Adjust by the 2-week average scale
  trend, in steps of ~150–250 kcal.
* **Protein**: **1.6–2.2 g/kg/day** (cutting 1.8–2.4), spread over 3–5 meals of ~0.4 g/kg.
* **Fat** ≥ ~0.6 g/kg; carbs fill the rest. Fibre, fruit, vegetables "most of the time".
* **Flexibility**: 80/20 rule, hand portions as a no-counting option, no forbidden foods, works with
  vegetarian/vegan diets. No meal plans.
* **Supplements**: creatine monohydrate 3–5 g/day, protein powder as food, caffeine optional,
  vitamin D if deficient. Everything else is optional or skip.
* Always: "not medical advice"; people with medical conditions or a history of disordered eating
  should talk to a professional.

## 7. Canonical exercise names (link to these lessons)

| Lesson | Exercises (use these exact names) |
| --- | --- |
| `03-lower-body/01-squat-patterns` | Goblet squat (heels-elevated), Double-dumbbell front squat, Split squat, Bulgarian split squat, Reverse lunge (deficit), Step-up, Cossack squat, Skater squat |
| `03-lower-body/02-hinge-glutes` | Dumbbell Romanian deadlift, Single-leg Romanian deadlift, B-stance RDL, Single-leg hip thrust, Glute bridge, Frog pump |
| `03-lower-body/03-hamstrings-calves` | Sliding leg curl, Nordic curl (assisted), Single-leg calf raise (deficit), Seated calf raise, Tibialis raise |
| `04-upper-body/01-push` | Push-up ladder (incline → standard → deficit → feet-elevated → archer), Dumbbell floor press, Dumbbell bench press, Dumbbell fly, Chair dip, Close-grip push-up |
| `04-upper-body/02-pull` | One-arm dumbbell row, Chest-supported row, Inverted row (table), Pull-up / chin-up (if a bar), Rear-delt fly, Dumbbell pullover |
| `04-upper-body/03-shoulders-arms` | Dumbbell overhead press, Pike push-up, Lean-away lateral raise, Y-raise, Incline curl, Hammer curl, Overhead triceps extension, Dumbbell skull crusher |
| `04-upper-body/04-core-carries` | Suitcase carry, Farmer carry, Dead bug, Hollow hold, Side plank, Dumbbell ab rollout (or towel slide) |

## 8. Repository layout

```
SPEC.md                    ← this file (master spec)
README.md                  ← quick start
package.json               ← site scripts
docs/
  SPEC.md                  ← site/platform spec + authoring guide
  .vitepress/              ← config, course manifest (course.ts), theme & components
  index.md                 ← landing page
  progress.md              ← progress dashboard
  start/                   ← module 00
  modules/NN-slug/         ← SPEC.md, index.md, lessons, session.md
  reference/               ← exercise index, cheat sheets, glossary, resources
scripts/                   ← verify-lessons, verify-videos
.github/workflows/         ← GitHub Pages deploy
```

## 9. Definition of done

- [ ] Every lesson listed in `docs/.vitepress/course.ts` exists and follows the lesson template.
- [ ] Every module has `SPEC.md`, `index.md`, lessons, and (except 00/08) `session.md`.
- [ ] `npm run verify:lessons` and `npm run verify:videos` pass.
- [ ] `npm run docs:build` succeeds with no dead links.

## Spec index

| Part | Spec |
| --- | --- |
| Site / platform / authoring | [docs/SPEC.md](docs/SPEC.md) |
| 00 Start Here | [docs/start/SPEC.md](docs/start/SPEC.md) |
| 01–08 | `docs/modules/NN-*/SPEC.md` |
| Reference | [docs/reference/SPEC.md](docs/reference/SPEC.md) |
