<script setup lang="ts">
/**
 * <NutritionCalculator /> — flexible starting targets (ranges, not prescriptions).
 * Calories from a simple bodyweight multiplier, protein in g/kg, a fat floor, carbs fill the rest,
 * plus hand-portion equivalents for people who do not want to count.
 */
import { computed, ref } from 'vue'

const unit = ref<'kg' | 'lb'>('kg')
const weight = ref<number>(75)
const goal = ref<'gain' | 'recomp' | 'cut'>('gain')
const activity = ref<'low' | 'moderate' | 'high'>('moderate')
const meals = ref(4)

const kg = computed(() => {
  const w = Number(weight.value) || 0
  return unit.value === 'kg' ? w : w * 0.4536
})

// kcal per kg bodyweight for maintenance (rough population averages for people who lift 3-4×/week)
const factor = { low: [28, 31], moderate: [31, 34], high: [34, 38] } as const

const maintenance = computed(() => factor[activity.value].map((f) => Math.round((kg.value * f) / 50) * 50))
const target = computed(() => {
  const [lo, hi] = maintenance.value
  if (goal.value === 'gain') return [lo + 200, hi + 350]
  if (goal.value === 'cut') return [Math.round((lo * 0.8) / 50) * 50, Math.round((hi * 0.85) / 50) * 50]
  return [lo - 100, hi]
})
const protein = computed(() => {
  const [a, b] = goal.value === 'cut' ? [1.8, 2.4] : [1.6, 2.2]
  return [Math.round(kg.value * a), Math.round(kg.value * b)]
})
const perMeal = computed(() => protein.value.map((p) => Math.round(p / meals.value)))
const fat = computed(() => [Math.round(kg.value * 0.6), Math.round(kg.value * 1.0)])
const carbs = computed(() => {
  const lo = Math.max(0, Math.round((target.value[0] - protein.value[1] * 4 - fat.value[1] * 9) / 4))
  const hi = Math.max(0, Math.round((target.value[1] - protein.value[0] * 4 - fat.value[0] * 9) / 4))
  return [lo, hi]
})
// ~25 g protein per palm-sized portion of a protein food
const palms = computed(() => protein.value.map((p) => Math.round(p / 25)))
const weeklyChange = computed(() => {
  if (goal.value === 'gain') return `+${(kg.value * 0.0025).toFixed(2)} to +${(kg.value * 0.005).toFixed(2)} kg per week`
  if (goal.value === 'cut') return `−${(kg.value * 0.005).toFixed(2)} to −${(kg.value * 0.01).toFixed(2)} kg per week`
  return 'roughly stable weight; waist steady or slowly smaller'
})
const r = (a: number[], suffix = '') => `${a[0].toLocaleString()}–${a[1].toLocaleString()}${suffix}`
</script>

<template>
  <section class="nc">
    <header>
      <span class="badge">🍽 CALCULATOR</span>
      <strong>Your flexible starting targets</strong>
    </header>

    <div class="inputs">
      <label>
        Bodyweight
        <span class="row">
          <input type="number" min="30" max="250" v-model.number="weight" />
          <select v-model="unit"><option value="kg">kg</option><option value="lb">lb</option></select>
        </span>
      </label>
      <label>
        Goal
        <select v-model="goal">
          <option value="gain">Lean gain (build muscle)</option>
          <option value="recomp">Recomp (lose fat, gain muscle)</option>
          <option value="cut">Fat loss (keep muscle)</option>
        </select>
      </label>
      <label>
        Daily activity outside training
        <select v-model="activity">
          <option value="low">Low (desk job, &lt; 6k steps)</option>
          <option value="moderate">Moderate (6–10k steps)</option>
          <option value="high">High (on your feet, 10k+ steps)</option>
        </select>
      </label>
      <label>
        Meals per day
        <select v-model.number="meals">
          <option v-for="n in [2, 3, 4, 5]" :key="n" :value="n">{{ n }}</option>
        </select>
      </label>
    </div>

    <div class="out">
      <div class="card main">
        <span class="k">Calories / day</span>
        <span class="v">{{ r(target) }}</span>
        <span class="s">maintenance ≈ {{ r(maintenance) }}</span>
      </div>
      <div class="card main">
        <span class="k">Protein / day</span>
        <span class="v">{{ r(protein, ' g') }}</span>
        <span class="s">≈ {{ r(perMeal, ' g') }} per meal · {{ r(palms) }} palm-sized portions</span>
      </div>
      <div class="card">
        <span class="k">Fat</span>
        <span class="v sm">{{ r(fat, ' g') }}</span>
        <span class="s">keep at least the low end</span>
      </div>
      <div class="card">
        <span class="k">Carbs</span>
        <span class="v sm">{{ r(carbs, ' g') }}</span>
        <span class="s">fills the rest — flexible</span>
      </div>
      <div class="card wide">
        <span class="k">What the scale should do</span>
        <span class="v sm">{{ weeklyChange }}</span>
        <span class="s">Judge by the 2-week average, then nudge calories by ~150–250 a day.</span>
      </div>
    </div>
    <p class="fine">
      These are starting ranges, not rules. Only <strong>calories (via the scale trend)</strong> and
      <strong>protein</strong> really need attention; fat and carbs can float day to day.
    </p>
  </section>
</template>

<style scoped>
.nc {
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  padding: 0 0 6px;
}
header {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  background: #16a34a;
  color: #fff;
  padding: 2px 8px;
  border-radius: 999px;
}
.inputs {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 12px;
  padding: 14px;
}
label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.row {
  display: flex;
  gap: 6px;
}
input,
select {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 5px 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
}
.row input {
  width: 90px;
}
.out {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
  padding: 0 14px;
}
.card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
}
.card.main {
  border-color: var(--vp-c-brand-1);
}
.card.wide {
  grid-column: 1 / -1;
}
.k {
  font-size: 12px;
  color: var(--vp-c-text-2);
  font-weight: 600;
}
.v {
  font-size: 22px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.v.sm {
  font-size: 17px;
}
.s {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}
.fine {
  font-size: 13px;
  color: var(--vp-c-text-2);
  padding: 0 14px;
  margin: 10px 0 !important;
}
</style>
