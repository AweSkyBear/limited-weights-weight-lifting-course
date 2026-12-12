# Session: build your own week

> Goal: turn the exercise libraries into **your** training week — split, exercises, rep ranges,
> RIR and sets per muscle — and start training it today with the sample full-body week below.

Time: about 40 minutes to plan (with a notebook or your notes app), then the sample sessions take
45–55 minutes each.

## What you need

- Your baseline numbers from [Session: find your baseline](/modules/01-science/session).
- The libraries open in another tab: [lower body](/modules/03-lower-body/) and
  [upper body](/modules/04-upper-body/), plus the [exercise index](/reference/exercise-index).
- A calendar: which days can you really train for 45–60 minutes?

## Step 1: pick your split

Be honest about your week. The best split is the one you will not skip.

| Days you can train | Split | Sessions |
| --- | --- | --- |
| 4 (for example Mon, Tue, Thu, Fri) | **Upper/Lower** (the main structure) | Upper A, Lower A, Upper B, Lower B |
| 3 (for example Mon, Wed, Fri) | **Full body A/B** | A-B-A one week, B-A-B the next |
| 2 (for example Tue, Sat) | **2-day minimalist** | Full 1, Full 2 |

If you are unsure, start with full body 3×/week. It is forgiving: miss a day and every muscle was
still trained twice.

## Step 2: fill the slots

Each session is a list of **movement slots**. Fill each slot with one exercise from the libraries,
choosing the **rung** where you can do the rep range at the target RIR (your baseline tells you).

### Full body slots (per session)

| Slot | Pattern | Pick one from | Rep range | RIR |
| --- | --- | --- | --- | --- |
| 1 | Squat / lunge (unilateral preferred) | [Squat & lunge patterns](/modules/03-lower-body/01-squat-patterns): Split squat, Bulgarian split squat, Reverse lunge (deficit), Step-up, Goblet squat (heels-elevated) | 10–20 / leg | 1–3 |
| 2 | Horizontal push + pull (superset) | [Push](/modules/04-upper-body/01-push): Push-up ladder, Dumbbell floor press · [Pull](/modules/04-upper-body/02-pull): One-arm dumbbell row, Chest-supported row, Inverted row (table) | 8–20 | 1–2 |
| 3 | Hinge / hamstrings | [Hinge & glutes](/modules/03-lower-body/02-hinge-glutes): Dumbbell Romanian deadlift, Single-leg Romanian deadlift, Single-leg hip thrust · [Hamstrings](/modules/03-lower-body/03-hamstrings-calves): Sliding leg curl | 10–20 | 1–2 |
| 4 | Vertical push or shoulders + pull/arms (superset) | [Shoulders & arms](/modules/04-upper-body/03-shoulders-arms): Dumbbell overhead press, Pike push-up, Lean-away lateral raise · Dumbbell pullover, Rear-delt fly | 8–25 | 0–2 |
| 5 | Arms or calves + core (superset) | Incline curl, Hammer curl, Overhead triceps extension · Single-leg calf raise (deficit) · [Core](/modules/04-upper-body/04-core-carries): Dead bug, Side plank, Suitcase carry | 12–25 | 0–1 |

Workout B uses **different exercises for the same slots**, so across the week you train each
pattern from two angles.

### Upper/Lower slots

| Upper day | Lower day |
| --- | --- |
| A1/A2: horizontal push + horizontal pull | 1: unilateral squat/lunge |
| B1/B2: vertical push + vertical pull or pullover | 2: hinge |
| C1/C2: biceps + triceps | 3A/3B: second quad move + hamstring curl |
| D: side or rear delts | 4A/4B: calves + core |

The [capstone](/modules/08-capstone/) gives you a complete, ready-made upper/lower version.

## Step 3: count sets per muscle

Write down your sessions and count **hard sets** (0–3 RIR) per muscle for the week. Target:
**about 10** for quads, hamstrings/glutes, chest, back and shoulders; **4–6 direct** for biceps,
triceps and calves; a few sets of core.

| Muscle | Session 1 | Session 2 | Session 3 | Week total | Target |
| --- | --- | --- | --- | --- | --- |
| Quads | | | | | ~10 |
| Hamstrings & glutes | | | | | ~10 |
| Chest | | | | | ~10 |
| Back | | | | | ~10 |
| Shoulders | | | | | 6–10 |
| Biceps / triceps | | | | | 4–6 each |
| Calves / core | | | | | 4–6 |

If something is far under, add a set to an existing exercise. If something is over 14 in your first
month, remove a set. Remember the rule from
[lesson 2](/modules/05-programming/02-volume-frequency): later, add **at most ~2 sets per muscle per
week**.

## Step 4: set your progression rule

For every exercise, write three things:

1. **Rep range and RIR** (for example: Split squat, 10–15 / leg, 1–2 RIR).
2. **Next rung** (for example: Bulgarian split squat).
3. **Rung after that** (for example: Bulgarian split squat with 3-s lowering).

Now you never have to think mid-session: when every set reaches the top of the range at the
target RIR, you move to the next rung.

## The sample week: full body A/B

Here is a complete 3-day full-body week built with exactly this worksheet. Run **A on Monday, B on
Wednesday, A on Friday**, then B-A-B the following week. Use it as is, or as a model for your own.

<WorkoutCard
  title="Module 05 · Sample full body A"
  note="Warm-up: 5 min brisk movement, then 2 ramp-up sets of split squats (bodyweight, then one dumbbell). Supersets: do A1, rest about 45 s, do A2, then rest the timer."
  :exercises="[
    { name: 'Split squat', sets: 3, reps: '10–20 / leg', rir: '1–3', tempo: '3-1-1', rest: 120, notes: 'Both dumbbells at your sides. Easier: Goblet squat (heels-elevated). Harder: Bulgarian split squat.' },
    { pair: 'A1', name: 'Push-up ladder', sets: 3, reps: '8–20', rir: '1–2', tempo: '2-0-1', rest: 0, notes: 'Use the rung from your baseline: incline, standard, deficit or feet-elevated.' },
    { pair: 'A2', name: 'One-arm dumbbell row', sets: 3, reps: '10–20 / arm', rir: '1–2', tempo: '2-1-1', rest: 90, notes: 'Free hand on a chair. Full stretch at the bottom, 1-s squeeze at the top.' },
    { name: 'Dumbbell Romanian deadlift', sets: 3, reps: '12–20', rir: '1–2', tempo: '3-1-1', rest: 120, notes: 'Harder: B-stance RDL or Single-leg Romanian deadlift.' },
    { pair: 'B1', name: 'Lean-away lateral raise', sets: 2, reps: '12–25 / arm', rir: '0–1', rest: 0 },
    { pair: 'B2', name: 'Incline curl', sets: 2, reps: '10–20', rir: '0–1', tempo: '2-1-1', rest: 60, notes: 'Lean back on an inclined backrest or a sofa arm.' },
    { pair: 'C1', name: 'Single-leg calf raise (deficit)', sets: 2, reps: '12–20 / leg', rir: '0–1', tempo: '2-2-1', rest: 0, notes: '2-s pause in the bottom stretch.' },
    { pair: 'C2', name: 'Dead bug', sets: 2, reps: '8–12 / side', rir: '2', rest: 60 },
  ]"
/>

<WorkoutCard
  title="Module 05 · Sample full body B"
  note="Warm-up: 5 min brisk movement, then 2 ramp-up sets of reverse lunges (bodyweight). Supersets: do the 1, rest about 45 s, do the 2, then rest the timer."
  :exercises="[
    { name: 'Reverse lunge (deficit)', sets: 3, reps: '10–15 / leg', rir: '1–2', tempo: '2-0-1', rest: 120, notes: 'Front foot on a 5–10 cm step. Start without the deficit if balance is shaky.' },
    { pair: 'A1', name: 'Dumbbell floor press', sets: 3, reps: '10–20', rir: '1–2', tempo: '3-1-1', rest: 0, notes: 'Pause with elbows on the floor. Harder: 1¼ reps on the last set.' },
    { pair: 'A2', name: 'Inverted row (table)', sets: 3, reps: '6–15', rir: '1–2', tempo: '2-1-1', rest: 90, notes: 'Only under a sturdy table. No table: Chest-supported row.' },
    { name: 'Single-leg hip thrust', sets: 3, reps: '10–20 / leg', rir: '1–2', tempo: '2-2-1', rest: 90, notes: 'Shoulders on the sofa edge, dumbbell on the hip. 2-s squeeze at the top.' },
    { pair: 'B1', name: 'Pike push-up', sets: 2, reps: '6–15', rir: '1–2', rest: 0, notes: 'Harder: feet elevated on a chair.' },
    { pair: 'B2', name: 'Dumbbell pullover', sets: 2, reps: '12–20', rir: '1–2', tempo: '3-1-1', rest: 75 },
    { pair: 'C1', name: 'Overhead triceps extension', sets: 2, reps: '12–20', rir: '0–1', rest: 0 },
    { pair: 'C2', name: 'Side plank', sets: 2, reps: '20–40 s / side', rir: '1–2', rest: 60 },
  ]"
/>

### Sets per muscle for the sample week (A-B-A)

| Muscle | A | B | **Week (A-B-A)** |
| --- | --- | --- | --- |
| Quads | 3 | 3 | **9** |
| Hamstrings & glutes | 3 | 3 | **9** (+ lunges) |
| Chest | 3 | 3 | **9** (+ pike push-ups) |
| Back | 3 | 5 | **11** |
| Shoulders | 2 | 2 | **6** (+ presses) |
| Biceps / triceps | 2 / 0 | 0 / 2 | **4 / 2** direct (+ rows, presses) |
| Calves / core | 2 / 2 | 0 / 2 | **4 / 6** |

In the B-A-B week, the numbers shift slightly the other way. Averaged over two weeks, every big
muscle lands at about 9–11 hard sets: right at the starting target.

## What to log

- **Reps for every set** directly in the card (it saves automatically in your browser), plus the
  **variation** in your notebook if you changed rungs.
- A quick **RIR note** on the first set of each exercise ("felt like 2").
- Anything unusual: bad sleep, sore knee, short on time.

## How to progress next time

- **Double progression**: when every set of an exercise hits the top of its range at the target
  RIR, move to the next rung you wrote down in step 4.
- After 3–4 weeks of steady progress and good recovery, **add 1 set** to the first two exercises
  of each session (about +2 sets per muscle per week).
- After 5–8 weeks, or if performance drops two sessions in a row, **deload** as described in
  [lesson 4](/modules/05-programming/04-deloads-plateaus).

## What you practiced

- Choosing a **split** that fits your real week.
- Filling **movement slots** with exercises from the libraries at the right rung.
- **Counting hard sets per muscle** and hitting about 10 to start.
- Writing a **progression rule** (rep range, RIR, next two rungs) for every exercise.
- Running a complete **full-body A/B week** with antagonist supersets in under an hour.

Next: [Flexible Nutrition](/modules/06-nutrition/) — because the plan only works if you eat
enough to grow.
