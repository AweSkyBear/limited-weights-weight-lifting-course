# Weeks 1–4: Foundation

> After this phase you will know every movement in the program, have found the right rung for each
> exercise, and have four weeks of logs showing double progression working.

## Why it matters

The first month decides whether the next two work. Most home programs fail in week 2 or 3: the
trainee starts with too many sets, goes to failure on unfamiliar movements, is sore for five days,
and quietly stops. Or they start too easy, never learn what 1 RIR feels like, and twelve weeks
later look the same.

Phase 1 avoids both. Volume is **moderate (about 10 hard sets per muscle per week)**, effort builds
from **2–3 RIR to 1–2 RIR**, and your one job is to **learn the movements and beat your log a
little every session**. You will still grow: for a beginner, 10 hard sets per muscle is plenty.

## The phase at a glance

| | Phase 1 |
| --- | --- |
| **Weeks** | 1–4 |
| **Schedule** | Mon Upper A · Tue Lower A · Thu Upper B · Fri Lower B |
| **Volume** | ~10 hard sets per big muscle per week; 4 direct sets for biceps and triceps |
| **Effort** | Weeks 1–2: 2–3 RIR on everything. Weeks 3–4: 1–2 RIR on compounds, 0–1 RIR on isolation |
| **Tempo** | Controlled: 2–3 s lowering on every rep |
| **Techniques** | None yet. Clean reps only |
| **Session length** | 45–55 min with antagonist supersets |

## Progression rules for Phase 1

You use **double progression** on every exercise:

1. Each exercise has a rep range, for example **10–20 per leg**.
2. Every session, try to do **more reps** than last time at the same RIR, on any set.
3. When **every set** reaches the top of the range at the target RIR, **climb one rung** next
   session (harder variation, slower tempo, a pause or a deficit). Reps drop back toward the
   bottom of the range.
4. If you are **below the bottom** of the range at the target RIR, the rung is too hard: step back
   one rung.

In Phase 1, you **do not add sets**. That lever is saved for Phase 2.

::: tip 🏋️ Coach's tip
In weeks 1–2, end each first set and ask: "If someone paid me, how many more clean reps could I
do?" Write the answer in your log. By week 3 your guesses will be much more accurate, and 1–2 RIR
will actually mean 1–2 RIR.
:::

## Week by week

| Week | Effort | What to do | Check at the end of the week |
| --- | --- | --- | --- |
| **1** | 2–3 RIR | Learn every movement. Use the starting rungs from your baseline. Film one set of split squats and push-ups | Any exercise past ~30 reps? Climb a rung. Any below the range? Step down |
| **2** | 2–3 RIR | Same rungs (or corrected ones). Add 1–2 reps per set where possible | Soreness mild by the next session? Good |
| **3** | 1–2 RIR (isolation 0–1) | Effort up. Expect more reps than week 2 on most exercises | Which exercises hit the top of the range on every set? Mark them |
| **4** | 1–2 RIR (isolation 0–1) | Climb a rung on every marked exercise. Keep pushing reps on the rest | Write next rungs for Phase 2 (see next page) |

There is **no deload after week 4**. Phase 1 is moderate enough that you carry straight into
Phase 2. The deload comes in week 9.

## How to run the supersets

Pairs are labelled **A1/A2, B1/B2…** on the cards:

1. Do a set of the **1** exercise.
2. Rest about **45 seconds** (the card has no timer here).
3. Do a set of the **2** exercise.
4. Start the card's **rest timer** (60–120 s), then repeat.

Unilateral exercises: do all reps on the weaker leg or arm first, then match them on the other side
without resting in between.

## The workouts

### Monday · Upper A

<WorkoutCard
  title="Phase 1 · Upper A"
  note="Warm-up: 5 min brisk movement, arm circles, then 1 easy set each of push-ups and rows. Weeks 1–2: 2–3 RIR on everything. Weeks 3–4: 1–2 RIR compounds, 0–1 isolation."
  :exercises="[
    { pair: 'A1', name: 'Push-up ladder', sets: 3, reps: '8–20', rir: '1–3', tempo: '2-0-1', rest: 0, notes: 'Rung from your baseline: incline, standard or deficit. Over 20 reps at target RIR: next rung.' },
    { pair: 'A2', name: 'One-arm dumbbell row', sets: 3, reps: '10–20 / arm', rir: '1–3', tempo: '2-1-1', rest: 90, notes: 'Hand on a chair. Easier: lighter plates. Harder: 2-s squeeze at the top, 3-s lowering.' },
    { pair: 'B1', name: 'Dumbbell overhead press', sets: 3, reps: '8–15', rir: '1–3', tempo: '2-0-1', rest: 0, notes: 'Seated or standing, ribs down. Too easy with 2 x 10 kg: 3-s lowering.' },
    { pair: 'B2', name: 'Dumbbell pullover', sets: 2, reps: '12–20', rir: '1–3', tempo: '3-1-1', rest: 90, notes: 'One dumbbell, both hands. Feel the stretch in the lats, stop before the lower back arches.' },
    { pair: 'C1', name: 'Incline curl', sets: 2, reps: '10–20', rir: '0–2', tempo: '2-1-1', rest: 0, notes: 'Easier: standing curl. Harder: 3-s lowering.' },
    { pair: 'C2', name: 'Overhead triceps extension', sets: 2, reps: '12–20', rir: '0–2', tempo: '2-1-1', rest: 60, notes: 'One dumbbell, both hands, deep stretch behind the head.' },
    { name: 'Lean-away lateral raise', sets: 2, reps: '12–25 / arm', rir: '0–2', rest: 60, notes: 'Hold a door frame and lean away. Easier: normal lateral raise.' },
  ]"
/>

### Tuesday · Lower A

<WorkoutCard
  title="Phase 1 · Lower A"
  note="Warm-up: 5 min brisk movement, 10 bodyweight split squats per leg, 10 hip hinges. Rest after both legs, not between them."
  :exercises="[
    { name: 'Split squat', sets: 3, reps: '10–20 / leg', rir: '1–3', tempo: '3-1-1', rest: 120, notes: 'Both dumbbells at your sides. Easier: one dumbbell. Harder: Bulgarian split squat.' },
    { name: 'Dumbbell Romanian deadlift', sets: 3, reps: '12–20', rir: '1–3', tempo: '3-1-1', rest: 120, notes: 'Hips back, soft knees, dumbbells close to the legs. Harder: B-stance RDL.' },
    { pair: 'A1', name: 'Goblet squat (heels-elevated)', sets: 2, reps: '15–25', rir: '1–3', tempo: '3-0-1', rest: 0, notes: 'Heels on a book or plate. Over 25 reps: add a 2-s pause at the bottom.' },
    { pair: 'A2', name: 'Sliding leg curl', sets: 2, reps: '8–15', rir: '1–3', tempo: '3-0-1', rest: 90, notes: 'Towel or sliders on a smooth floor. Easier: lower only, walk feet back in.' },
    { pair: 'B1', name: 'Single-leg calf raise (deficit)', sets: 3, reps: '12–20 / leg', rir: '0–2', tempo: '2-2-1', rest: 0, notes: 'Ball of the foot on a step, 2-s pause at the bottom stretch. Hold a dumbbell when it gets easy.' },
    { pair: 'B2', name: 'Dead bug', sets: 2, reps: '8–12 / side', rir: '2', tempo: '2-1-2', rest: 60, notes: 'Lower back pressed into the floor the whole time.' },
  ]"
/>

### Thursday · Upper B

<WorkoutCard
  title="Phase 1 · Upper B"
  note="Warm-up: 5 min brisk movement, band or arm swings, 1 easy set of floor press and rows. Same RIR targets as Upper A."
  :exercises="[
    { pair: 'A1', name: 'Dumbbell floor press', sets: 3, reps: '10–20', rir: '1–3', tempo: '3-1-1', rest: 0, notes: 'Elbows touch the floor for a 1-s pause. Have a bench? Dumbbell bench press instead.' },
    { pair: 'A2', name: 'Chest-supported row', sets: 3, reps: '10–20', rir: '1–3', tempo: '2-1-2', rest: 90, notes: 'Chest on an inclined backrest or a pillow on a chair. Squeeze for 1 s at the top.' },
    { pair: 'B1', name: 'Pike push-up', sets: 2, reps: '6–15', rir: '1–3', tempo: '2-0-1', rest: 0, notes: 'Hips high, head travels in front of the hands. Easier: hands on a chair.' },
    { pair: 'B2', name: 'Inverted row (table)', sets: 2, reps: '6–15', rir: '1–3', tempo: '2-1-1', rest: 90, notes: 'Only under a sturdy table. Easier: knees bent. No table or bar: extra set of One-arm dumbbell row. Have a bar: Pull-up / chin-up.' },
    { pair: 'C1', name: 'Dumbbell fly', sets: 2, reps: '12–20', rir: '1–2', tempo: '3-1-1', rest: 0, notes: 'On the floor or a bench; slight elbow bend, stop at a comfortable stretch.' },
    { pair: 'C2', name: 'Rear-delt fly', sets: 2, reps: '15–25', rir: '0–2', rest: 60, notes: 'Hinge forward or lie chest-down on an incline.' },
    { pair: 'D1', name: 'Hammer curl', sets: 2, reps: '10–20', rir: '0–2', tempo: '2-0-2', rest: 0 },
    { pair: 'D2', name: 'Dumbbell skull crusher', sets: 2, reps: '12–20', rir: '0–2', tempo: '3-0-1', rest: 60, notes: 'Lower toward the forehead or behind the head; elbows stay pointing up.' },
  ]"
/>

### Friday · Lower B

<WorkoutCard
  title="Phase 1 · Lower B"
  note="Warm-up: 5 min brisk movement, 10 bodyweight reverse lunges per leg, 10 glute bridges. Rest after both legs."
  :exercises="[
    { name: 'Reverse lunge (deficit)', sets: 3, reps: '10–15 / leg', rir: '1–3', tempo: '2-0-1', rest: 120, notes: 'Front foot on a 5–10 cm step. Start from the floor (no deficit) if balance is shaky.' },
    { name: 'Single-leg Romanian deadlift', sets: 3, reps: '10–15 / leg', rir: '1–3', tempo: '3-1-1', rest: 90, notes: 'Light fingertip on a wall for balance is fine. Easier: B-stance RDL.' },
    { pair: 'A1', name: 'Step-up', sets: 2, reps: '10–15 / leg', rir: '1–3', tempo: '2-0-1', rest: 0, notes: 'Knee-height chair or step; push through the front heel, do not jump off the back foot.' },
    { pair: 'A2', name: 'Single-leg hip thrust', sets: 2, reps: '12–20 / leg', rir: '1–2', tempo: '2-2-1', rest: 90, notes: 'Shoulders on the sofa edge, dumbbell on the working hip, 2-s squeeze. Easier: Glute bridge.' },
    { pair: 'B1', name: 'Seated calf raise', sets: 3, reps: '15–25', rir: '0–2', tempo: '2-2-1', rest: 0, notes: 'Dumbbells on the knees, balls of the feet on a book.' },
    { pair: 'B2', name: 'Side plank', sets: 2, reps: '20–40 s / side', rir: '2', rest: 60 },
  ]"
/>

## Sets per muscle in Phase 1

| Muscle | Upper A | Lower A | Upper B | Lower B | **Week** |
| --- | --- | --- | --- | --- | --- |
| Quads | — | 5 | — | 5 | **10** |
| Hamstrings & glutes | — | 5 | — | 5 | **10** (+ lunges) |
| Chest | 3 | — | 5 | — | **8** (+ pike push-ups) |
| Back | 5 | — | 5 | — | **10** |
| Shoulders (front, side, rear) | 5 | — | 4 | — | **9** |
| Biceps / triceps (direct) | 2 / 2 | — | 2 / 2 | — | **4 / 4** (+ rows, presses) |
| Calves | — | 3 | — | 3 | **6** |
| Core | — | 2 | — | 2 | **4** |

## 3-day full-body alternative

Train **Monday, Wednesday, Friday**: A-B-A in odd weeks, B-A-B in even weeks. Same rules, rep
ranges and RIR as the cards above. Do supersets as marked.

| Full body A | Sets × reps | Full body B | Sets × reps |
| --- | --- | --- | --- |
| Split squat | 3 × 10–20 / leg | Reverse lunge (deficit) | 3 × 10–15 / leg |
| A1 Push-up ladder | 3 × 8–20 | A1 Dumbbell floor press | 3 × 10–20 |
| A2 One-arm dumbbell row | 3 × 10–20 / arm | A2 Chest-supported row | 3 × 10–20 |
| Dumbbell Romanian deadlift | 3 × 12–20 | Single-leg hip thrust | 3 × 12–20 / leg |
| B1 Dumbbell overhead press | 2 × 8–15 | B1 Lean-away lateral raise | 2 × 12–25 / arm |
| B2 Incline curl | 2 × 10–20 | B2 Overhead triceps extension | 2 × 12–20 |
| C1 Single-leg calf raise (deficit) | 2 × 12–20 / leg | C1 Seated calf raise | 2 × 15–25 |
| C2 Dead bug | 2 × 8–12 / side | C2 Side plank | 2 × 20–40 s / side |

This gives about 9 hard sets per big muscle per week in an A-B-A week, right on the Phase 1 target.

## ▶ Walkthrough

<SequencePlayer
  title="Four weeks of double progression on one exercise"
  :actors="[
    { id: 'w1', label: 'Week 1', icon: '1️⃣' },
    { id: 'w2', label: 'Week 2', icon: '2️⃣' },
    { id: 'w3', label: 'Week 3', icon: '3️⃣' },
    { id: 'w4', label: 'Week 4', icon: '4️⃣' },
  ]"
  :steps="[
    { from: 'w1', to: 'w1', label: 'Split squat 2 x 10 kg: 13, 12, 12', say: 'Week one: split squats holding both dumbbells. You stop each set with two to three reps left and log thirteen, twelve and twelve per leg.' },
    { label: 'Range 10-20 per leg: room to grow', over: ['w1', 'w2'], say: 'Your range is ten to twenty reps per leg, so you are on the right rung with plenty of room to progress.' },
    { from: 'w1', to: 'w2', label: 'same rung, beat the log', say: 'Week two uses the same rung and the same effort. The only goal is to beat last week, even by one rep.' },
    { from: 'w2', to: 'w2', label: '15, 14, 13 at 2-3 RIR', kind: 'res', say: 'You log fifteen, fourteen and thirteen. Much of this early jump is your nervous system learning the movement.' },
    { from: 'w2', to: 'w3', label: 'effort up: 1-2 RIR', say: 'In week three the effort target moves to one to two reps in reserve. The last reps are slow and hard.' },
    { from: 'w3', to: 'w3', label: '20, 19, 18', kind: 'res', say: 'You log twenty, nineteen and eighteen. The first set hit the top of the range, but not every set did yet.' },
    { from: 'w3', to: 'w3', label: 'jump to BSS after one set hits 20', kind: 'error', say: 'A common mistake is changing the exercise as soon as one set hits the top. Wait until every set gets there.' },
    { from: 'w3', to: 'w4', label: 'Monday: 20, 20, 20 at 1-2 RIR', say: 'Early in week four every set reaches twenty at the target effort. Double progression says climb a rung.' },
    { from: 'w4', to: 'w4', label: 'next session: BSS 11, 10, 10', kind: 'event', say: 'Next session you move to the Bulgarian split squat with both dumbbells. Reps fall to about ten, back at the bottom of the range.' },
    { label: 'Same dumbbells, harder exercise, ready for Phase 2', over: ['w1', 'w2', 'w3', 'w4'], say: 'Four weeks in, the weights have not changed, but the exercise is much harder. That is the engine of the whole program.' },
  ]"
/>

## Common mistakes

- **Going to failure in week 1.** New movements plus maximal effort equals huge soreness and sloppy
  form. Weeks 1–2 are 2–3 RIR, on purpose.
- **Keeping a rung that is far too easy.** If you do 35 goblet squats at "2 RIR", the set is not
  working. Respect the Rule of 30 and move up a rung in week 1, not week 4.
- **Adding sets because Phase 1 feels easy.** The volume is moderate by design. Put the extra
  energy into reps and effort; sets go up in Phase 2.
- **Rushing the unilateral work.** Rest after both legs, not between them, and let the lowering take
  3 seconds.
- **Not writing down variations.** Reps without the rung are meaningless when you look back. Note
  every change.
- **Changing rungs after one good set.** Climb only when **every** set reaches the top of the range
  at the target RIR.

## Quiz

<Quiz :questions="[
  { q: 'What is the effort target in weeks 1-2 of Phase 1?', options: ['0 RIR on every set', '2-3 reps in reserve on everything', '5-6 reps in reserve', 'Whatever feels fun'], answer: 1, explain: 'You are learning the movements and calibrating effort, so you stop 2 to 3 reps short. Weeks 3-4 move to 1-2 RIR.' },
  { q: 'Your split squats are 20, 20, 20 per leg at 1-2 RIR on a 10-20 range. What next?', options: ['Add a fourth set', 'Keep doing 20s', 'Climb a rung, for example to the Bulgarian split squat', 'Rest less between sets'], answer: 2, explain: 'Every set hit the top of the range at the target effort, so double progression says climb a rung. Sets are added in Phase 2.' },
  { q: 'About how many hard sets per big muscle per week does Phase 1 use?', options: ['About 4', 'About 10', 'About 20', 'About 30'], answer: 1, explain: 'Phase 1 uses about 10 hard sets per big muscle per week, the course starting volume.' },
  { q: 'When is the first deload in this program?', options: ['After week 4', 'Week 9, after Phase 2', 'Every second week', 'There is none'], answer: 1, explain: 'Phase 1 is moderate, so you carry straight into Phase 2. The deload is in week 9, unless performance drops two sessions in a row earlier.' },
  { q: 'How do you run an A1/A2 superset?', options: ['Both exercises at once', 'A1, rest about 45 s, A2, then the rest timer, repeat', 'All sets of A1, then all sets of A2', 'A1 and A2 with no rest at all'], answer: 1, explain: 'Alternate the two antagonist exercises with a short break, then rest the full timer before the next round.' },
]" />

## Key takeaways

- Phase 1 = **weeks 1–4**, Upper/Lower 4×/week, **~10 hard sets per big muscle**.
- Effort ramps from **2–3 RIR (weeks 1–2)** to **1–2 RIR (weeks 3–4)**; isolation may reach 0–1.
- **Double progression**: add reps; when every set hits the top at the target RIR, climb a rung.
- **No new sets, no techniques yet**: master the movements and the log.
- Fix rungs early with the **Rule of 30**; write down every variation.
- Next: [Weeks 5–8: Accumulation](/modules/08-capstone/02-phase-2).
