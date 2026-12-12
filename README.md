# Minimal Weights — build muscle & strength with a 2 × 10 kg dumbbell set

A free, practical course that turns a minimal dumbbell set (two dumbbells up to ~10 kg each) into
real muscle and strength — as fast as is realistically possible.

**9 modules · ~32 lessons · 7 practice sessions · a ready-to-run 12-week program.**
Every lesson combines **text**, an **animated narrated walkthrough** (the course's built-in video),
optional **verified YouTube videos**, a **quiz** and progress tracking. Practice sessions use
**printable workout cards** with a per-set rep log (saved in the browser) and a rest timer.

| # | Module | Practice session |
| --- | --- | --- |
| 00 | Start Here — welcome, your kit, the mental model | — |
| 01 | Light-Weight Science — light loads, effort & RIR, the Overload Ladder, strength vs size | Find your baseline |
| 02 | Intensity Techniques — unilateral & leverage, tempo/pauses/1¼, rest-pause/myo-reps/drop sets, supersets, lengthened partials | Make 10 kg feel heavy |
| 03 | Exercise Library: Lower Body — squat/lunge, hinge/glutes, hamstrings/calves | Lower-body day |
| 04 | Exercise Library: Upper Body — push, pull, shoulders/arms, core/carries | Upper-body day |
| 05 | Programming & Periodization — session design, volume/frequency/splits, periodization, deloads | Build your own week |
| 06 | Flexible Nutrition — energy balance, protein, flexible framework, supplements | Plan a flexible eating day |
| 07 | Recovery & Long-Term Progress — sleep, tracking, joints & warm-ups, upgrading | Deload & review week |
| 08 | Capstone — the 12-week program (Foundation → Accumulation → Intensification) | the program |

## Run the site locally

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

Other scripts: `npm run docs:build`, `npm run docs:preview`, `npm run verify:lessons`
(checks every lesson exists and has its walkthrough, quiz and takeaways), `npm run verify:videos`
(checks every embedded YouTube ID still exists).

## Deploy for free

### GitHub Pages (already wired up)

1. Push this folder to a **public** GitHub repository (branch `main`).
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. [`.github/workflows/deploy-docs.yml`](.github/workflows/deploy-docs.yml) builds
   with the correct base path and publishes to `https://<user>.github.io/<repo>/`.

### Alternatives

* **Cloudflare Pages / Vercel**: build command `npm run docs:build`, output `docs/.vitepress/dist`,
  env `NODE_VERSION=24`.
* **Netlify**: [`netlify.toml`](netlify.toml) is included.

## Specs & contributing

The course is spec-driven, like *Backend Patterns*. Start with [SPEC.md](SPEC.md) (master spec,
curriculum, **canonical training & nutrition rules**, canonical exercise names); each part has its own SPEC:

* Site, components & authoring guide → [docs/SPEC.md](docs/SPEC.md)
* One per module → `docs/start/SPEC.md`, `docs/modules/NN-*/SPEC.md`, `docs/reference/SPEC.md`

The curriculum's single source of truth is [`docs/.vitepress/course.ts`](docs/.vitepress/course.ts).
Interactive components (`<SequencePlayer>`, `<Quiz>`, `<VideoEmbed>`, `<WorkoutCard>`,
`<NutritionCalculator>`, `<CourseProgress>`) live in `docs/.vitepress/theme/components/`.

## Disclaimer & license

Educational content, not medical advice. Course text: CC BY 4.0 · Code: MIT. (Adjust before publishing.)
