<script setup lang="ts">
/**
 * <WorkoutCard> — a printable workout that doubles as a training log.
 *
 * Usage in markdown:
 *   <WorkoutCard
 *     title="Lower body A"
 *     note="Warm up first: 2 light sets of the first exercise."
 *     :exercises="[
 *       { name: 'Goblet squat', sets: 3, reps: '12–20', rest: 90, tempo: '3-1-1', rir: '1–2', notes: 'Heels elevated' },
 *     ]"
 *   />
 *
 * Reps typed into the log are saved in localStorage per card title. "Finish session" archives
 * them (with the date) into a history and clears the boxes; the last session's reps then show
 * as placeholders, so learners always know what to beat. The rest timer starts from each row's
 * `rest` (seconds).
 */
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'

interface Exercise {
  name: string
  sets: number
  reps: string
  rest?: number // seconds
  tempo?: string // eccentric-pause-concentric, e.g. '3-1-1'
  rir?: string // reps in reserve target, e.g. '0–2'
  notes?: string
  pair?: string // superset label, e.g. 'A1' / 'A2'
}

const props = withDefaults(
  defineProps<{ title: string; exercises: Exercise[]; note?: string; log?: boolean }>(),
  { log: true },
)

const KEY = 'mwl-log:' + props.title
const HKEY = 'mwl-hist:' + props.title
interface Entry {
  date: string
  reps: Record<string, string>
}
const reps = reactive<Record<string, string>>({})
const history = ref<Entry[]>([])
const showHistory = ref(false)
const loaded = ref(false)

onMounted(() => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) Object.assign(reps, JSON.parse(raw))
    const h = localStorage.getItem(HKEY)
    if (h) history.value = JSON.parse(h)
  } catch {
    /* storage unavailable */
  }
  loaded.value = true
})

const last = computed(() => history.value[history.value.length - 1])
function placeholder(ei: number, si: number) {
  const v = last.value?.reps[`${ei}.${si}`]
  return v ? `↻${v}` : `S${si + 1}`
}
function finishSession() {
  const entries = Object.fromEntries(Object.entries(reps).filter(([, v]) => v && v.trim()))
  if (!Object.keys(entries).length) return
  history.value = [...history.value, { date: new Date().toISOString().slice(0, 10), reps: entries }]
  try {
    localStorage.setItem(HKEY, JSON.stringify(history.value))
  } catch {
    /* ignore */
  }
  for (const k of Object.keys(reps)) delete reps[k]
  save()
}
function deleteHistory() {
  if (!confirm('Delete all saved sessions for this workout? This cannot be undone.')) return
  history.value = []
  try {
    localStorage.removeItem(HKEY)
  } catch {
    /* ignore */
  }
}
function setsOf(e: Entry, ei: number, n: number) {
  return Array.from({ length: n }, (_, si) => e.reps[`${ei}.${si}`] || '–').join(' / ')
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(reps))
  } catch {
    /* ignore */
  }
}
function setRep(ei: number, si: number, v: string) {
  reps[`${ei}.${si}`] = v.replace(/[^0-9+/ ]/g, '').slice(0, 6)
  save()
}
function clearLog() {
  if (!confirm('Clear the reps typed for this session?')) return
  for (const k of Object.keys(reps)) delete reps[k]
  save()
}

const totalSets = computed(() => props.exercises.reduce((n, e) => n + e.sets, 0))
const loggedSets = computed(() => Object.values(reps).filter((v) => v && v.trim()).length)

// ---- rest timer ----
const remaining = ref(0)
const timerFor = ref('')
let tick: ReturnType<typeof setInterval> | undefined

function beep() {
  try {
    const Ctx = window.AudioContext || (window as any).webkitAudioContext
    const ctx = new Ctx()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.value = 880
    o.connect(g)
    g.connect(ctx.destination)
    g.gain.setValueAtTime(0.25, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)
    o.start()
    o.stop(ctx.currentTime + 0.6)
  } catch {
    /* no audio */
  }
  if ('vibrate' in navigator) navigator.vibrate?.([200, 100, 200])
}

function startRest(seconds: number, label: string) {
  stopRest()
  remaining.value = seconds
  timerFor.value = label
  tick = setInterval(() => {
    remaining.value--
    if (remaining.value <= 0) {
      stopRest()
      beep()
    }
  }, 1000)
}
function stopRest() {
  if (tick) clearInterval(tick)
  tick = undefined
  remaining.value = 0
}
onBeforeUnmount(stopRest)

const mmss = computed(() => {
  const m = Math.floor(remaining.value / 60)
  const s = remaining.value % 60
  return `${m}:${String(s).padStart(2, '0')}`
})

function fmtRest(s?: number) {
  if (!s) return '—'
  return s >= 60 && s % 60 === 0 ? `${s / 60} min` : s > 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : `${s} s`
}
function printCard() {
  window.print()
}
</script>

<template>
  <section class="wc">
    <header>
      <span class="badge">🏋️ WORKOUT</span>
      <strong class="t">{{ title }}</strong>
      <span class="count" v-if="log && loaded">{{ loggedSets }} / {{ totalSets }} sets logged</span>
    </header>
    <p v-if="note" class="note" v-html="note" />

    <div class="table">
      <table>
        <thead>
          <tr>
            <th>Exercise</th>
            <th>Sets × reps</th>
            <th>Effort</th>
            <th>Tempo</th>
            <th>Rest</th>
            <th v-if="log" class="no-print-col">Log reps per set</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(e, ei) in exercises" :key="ei">
            <td>
              <span v-if="e.pair" class="pair">{{ e.pair }}</span>
              <strong>{{ e.name }}</strong>
              <div v-if="e.notes" class="ex-notes" v-html="e.notes" />
            </td>
            <td class="nowrap">{{ e.sets }} × {{ e.reps }}</td>
            <td class="nowrap">{{ e.rir ? e.rir + ' RIR' : '—' }}</td>
            <td class="nowrap mono">{{ e.tempo ?? '—' }}</td>
            <td class="nowrap">
              <button v-if="e.rest" class="rest" @click="startRest(e.rest!, e.name)" :title="`Start a ${fmtRest(e.rest)} rest timer`">
                ⏱ {{ fmtRest(e.rest) }}
              </button>
              <span v-else>—</span>
            </td>
            <td v-if="log">
              <div class="sets">
                <input
                  v-for="si in e.sets"
                  :key="si"
                  :value="reps[`${ei}.${si - 1}`] ?? ''"
                  @input="setRep(ei, si - 1, ($event.target as HTMLInputElement).value)"
                  inputmode="numeric"
                  :aria-label="`${e.name}, set ${si}, reps done`"
                  :placeholder="placeholder(ei, si - 1)"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="remaining > 0" class="timer" aria-live="polite">
      <span>Rest after <strong>{{ timerFor }}</strong></span>
      <span class="clock">{{ mmss }}</span>
      <button @click="stopRest">Skip</button>
    </div>

    <footer class="no-print">
      <button @click="printCard">🖨 Print</button>
      <template v-if="log">
        <button class="primary" :disabled="!loggedSets" @click="finishSession" title="Save today's reps to the history and clear the boxes">
          ✔ Finish session
        </button>
        <button @click="clearLog">Clear</button>
        <button v-if="history.length" @click="showHistory = !showHistory">
          {{ showHistory ? 'Hide' : 'Show' }} history ({{ history.length }})
        </button>
      </template>
      <span class="hint">Tempo = seconds down – pause – up. RIR = reps left in the tank. Reps are saved in this browser; ↻ shows what you did last time.</span>
    </footer>

    <div v-if="showHistory && history.length" class="history">
      <table>
        <thead>
          <tr>
            <th>Exercise</th>
            <th v-for="(h, hi) in history.slice(-6)" :key="hi" class="nowrap">{{ h.date }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(e, ei) in exercises" :key="ei">
            <td>{{ e.name }}</td>
            <td v-for="(h, hi) in history.slice(-6)" :key="hi" class="nowrap mono">{{ setsOf(h, ei, e.sets) }}</td>
          </tr>
        </tbody>
      </table>
      <button class="del" @click="deleteHistory">Delete history</button>
    </div>
  </section>
</template>

<style scoped>
.wc {
  margin: 24px 0;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}
header {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  padding: 2px 8px;
  border-radius: 999px;
}
.t {
  flex: 1;
}
.count {
  font-size: 13px;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
.note {
  margin: 0 !important;
  padding: 10px 14px;
  font-size: 14px;
  border-bottom: 1px solid var(--vp-c-divider);
}
.table {
  overflow-x: auto;
}
table {
  margin: 0 !important;
  display: table !important;
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
th,
td {
  border: none !important;
  border-bottom: 1px solid var(--vp-c-divider) !important;
  padding: 8px 12px !important;
  vertical-align: top;
  text-align: left;
}
th {
  font-size: 12px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg) !important;
}
tr {
  background: transparent !important;
}
.nowrap {
  white-space: nowrap;
}
.mono {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
}
.pair {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-brand-1);
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 6px;
  padding: 0 5px;
  margin-right: 6px;
}
.ex-notes {
  font-size: 13px;
  color: var(--vp-c-text-2);
  line-height: 1.45;
  margin-top: 2px;
}
.rest {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 2px 8px;
  font-size: 13px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.rest:hover {
  border-color: var(--vp-c-brand-1);
}
.sets {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.sets input {
  width: 44px;
  padding: 3px 4px;
  text-align: center;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
}
.sets input:focus {
  border-color: var(--vp-c-brand-1);
  outline: none;
}
.timer {
  position: sticky;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 14px;
  background: var(--vp-c-brand-soft);
  border-top: 1px solid var(--vp-c-brand-1);
  font-size: 14px;
}
.clock {
  font-size: 22px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  margin-left: auto;
}
.timer button,
footer button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 12px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
}
footer button.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
}
footer button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.history {
  overflow-x: auto;
  border-top: 1px solid var(--vp-c-divider);
  padding-bottom: 8px;
}
.history .del {
  margin: 8px 14px 0;
  font-size: 12px;
  color: var(--vp-c-text-2);
  text-decoration: underline;
}
footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
}
.hint {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
@media print {
  .no-print,
  .rest {
    display: none !important;
  }
  .sets input {
    border: 1px solid #999;
  }
}
</style>
