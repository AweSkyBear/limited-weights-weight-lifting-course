# Welcome & how to use this course

> You have two light dumbbells and limited time. This course shows you how to turn them into real
> muscle and strength, as fast as is realistically possible, without a gym.

## Who this is for

You own a **minimal dumbbell set** — typically two adjustable dumbbells that go up to about
**10 kg each** ("10 + 10 kg") — and you want to build muscle and get stronger at home. Maybe you
have never trained, maybe you used to go to a gym. You have 30–60 minutes, three or four times a
week.

The course does not assume any experience. It does assume you are willing to **train hard**: light
weights only work when the sets are genuinely difficult, and most of this course is about how to
make that happen safely.

## What you will be able to do

By the end of the course you will be able to:

- **Explain why light weights build muscle** and judge your effort on every set with *reps in
  reserve*.
- **Make 10 kg feel heavy** with unilateral work, leverage, tempo, pauses, rest-pause, myo-reps,
  drop sets, supersets and lengthened partials.
- **Choose the right exercise for every muscle** from a library of lower- and upper-body
  movements, at the right difficulty for you.
- **Plan your training** — sets, reps, frequency, splits, progression, phases and deloads.
- **Eat to grow without a strict diet**: a calorie range, a protein target and a flexible framework.
- **Keep progressing for years**: recovery, tracking, joint care, and what to buy when 10 kg is no
  longer enough.

Everything comes together in the **12-week program**: a complete Upper/Lower plan you can start
right after the baseline test in Module 01.

## How every lesson works

Each lesson follows the same rhythm, so you always know where you are:

| Part | What it is |
| --- | --- |
| **Why it matters** | The training problem the lesson solves. |
| **Concepts** | Short sections with real numbers. Look for the 🏋️ *Coach's tip* callouts: they turn ideas into something you do in your next session. |
| **▶ Walkthrough** | An animated, narrated step diagram: the course's built-in video. Step through at your own pace, or press play and turn on 🔊 narration. |
| **🎬 Watch** | An optional technique video, where a good one exists. Every video ID is checked so it actually exists. |
| **Common mistakes** | The mistakes everybody makes once. Make them here instead of under the dumbbell. |
| **Quiz** | 3–5 questions with explanations. |
| **Key takeaways** | The lesson on a sticky note. |

At the bottom of every lesson you can **mark it complete**. Progress is stored only in your browser
(`localStorage`): no account, no tracking, works offline. Your dashboard lives at
[Your progress](/progress).

Each module ends with a **practice session**: a real workout on a printable card. Type the reps you
did into each set box and they are saved in your browser, so next week you know exactly what to
beat. Tap the ⏱ button on a row to start its rest timer.

### Try the walkthrough player

This is what a walkthrough looks like. Press **Next** (or play) to step through it.

<SequencePlayer
  title="How a walkthrough works"
  :actors="[
    { id: 'you', label: 'You', icon: '🧍' },
    { id: 'course', label: 'This course', icon: '📚' },
  ]"
  :steps="[
    { from: 'you', to: 'course', label: 'press Next', say: 'This is a walkthrough. Each step draws one arrow and shows a caption like this one.' },
    { from: 'course', to: 'you', label: 'one idea per step', kind: 'res', say: 'Responses are drawn as green dashed arrows. Actions are solid.' },
    { label: 'Notes span actors', over: ['you', 'course'], say: 'Notes like this one describe something that involves several actors at once.' },
    { from: 'you', to: 'you', label: 'mistake to avoid', kind: 'error', say: 'Red arrows show mistakes or injury risks, so you can recognise them before they happen to you.' },
    { from: 'you', to: 'you', label: 'turn on narration', say: 'Turn on narration and your browser reads every caption aloud, so you can listen while you stretch.' },
  ]"
/>

### Try a workout card

<WorkoutCard
  title="Welcome · Try the card"
  note="A tiny sample. Type the reps you did into the boxes; they stay in this browser."
  :exercises="[
    { name: 'Push-up (any variation)', sets: 2, reps: '5–20', rir: '2–3', tempo: '2-0-1', rest: 90, notes: 'Hands on a table or the floor' },
    { name: 'Goblet squat', sets: 2, reps: '10–20', rir: '2–3', tempo: '3-0-1', rest: 90, notes: 'Hold one dumbbell against your chest' },
  ]"
/>

### Try a quiz

<Quiz :questions="[
  { q: 'Where are your course progress and workout logs stored?', options: ['On a course server, linked to your email', 'In your browser localStorage', 'In a cookie sent to GitHub'], answer: 1, explain: 'Everything lives only in your browser. Clearing site data resets it, and nothing is sent anywhere.' },
  { q: 'What makes light weights work for building muscle?', options: ['Doing them every day', 'Taking each working set close to failure', 'Moving as fast as possible', 'Only doing very high reps'], answer: 1, explain: 'Effort is the deciding factor. Module 01 explains why, and how to judge it.' },
]" />

## The course map

<CourseProgress compact />

The order is deliberate: **why light works → make it hard → what to do (legs, upper body) → how to
organise it → how to eat → how to recover and keep progressing → run the full program.**

## Suggested schedule

| Pace | Plan |
| --- | --- |
| **Train-first** (recommended) | Read Module 00 and 01, do the baseline session, then start the 12-week program. Read one lesson on each rest day; you will finish the course around week 5. |
| **Study-first** | One module per week, doing each module's practice session, then the 12-week program. |
| **Minimum path** | 00 → 01 (baseline) → 08 Phase 1. Add the rest as questions come up. |

::: warning Before you start
This course is educational, not medical advice. If you have an injury, a heart or blood-pressure
condition, are pregnant, or have a history of disordered eating, check with a qualified
professional first. Stop any exercise that causes sharp or joint pain (as opposed to muscular
effort) — Module 07 explains the difference.
:::

## Before your first session

1. Read [Your kit: making the most of 2 × 10 kg](/start/kit) — five minutes of setup saves weeks.
2. Read [The muscle-building mental model](/start/mental-model): the map every module hangs off.
3. Start [Module 01: Light-Weight Science](/modules/01-science/) and do the baseline session.

Ready? Let's [look at your kit](/start/kit).
