<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { IconCheck, IconChevronLeft, IconChevronRight, IconDownload, IconInfo, IconX } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'

const emit = defineEmits(['close'])
const { locale } = useI18n()
const router = useRouter()
const closeButton = ref(null)
const current = ref(0)
const completed = ref([])

const copy = {
  th: {
    title: 'คู่มือการใช้งาน',
    subtitle: 'เรียนรู้จากหน้าจอจริงทีละขั้น',
    progress: 'ความคืบหน้า',
    open: 'เปิดหน้าจอนี้',
    done: 'ทำขั้นตอนนี้แล้ว',
    doneLabel: 'เสร็จแล้ว',
    previous: 'ก่อนหน้า',
    next: 'ถัดไป',
    downloads: 'ดาวน์โหลดคู่มือ PDF',
    download: 'ดาวน์โหลด',
    close: 'ปิดคู่มือ',
    languages: { th: 'ภาษาไทย', en: 'English', ja: '日本語' },
    steps: [
      ['ภาพรวมระบบ', 'ดูสถานะ Alarm, พลังงาน และการเชื่อมต่อจากหน้าเดียว', 'ลองเลือกการ์ดสถานะเพื่อเปิดรายละเอียด'],
      ['สรุปพลังงาน', 'ดูพลังงาน ค่าไฟ และยอดคาดการณ์สิ้นเดือน', 'ลองสลับ วันนี้/เดือน และเปิดงบค่าไฟ'],
      ['ศูนย์แจ้งเตือน', 'ตรวจ Severity, สถานะการรับทราบ และเวลาเกิดเหตุ', 'ลองกรองรายการตามระดับความรุนแรง'],
      ['แผนผังโรงงาน', 'ติดตามอุปกรณ์และพื้นที่จากแผนผัง', 'ลองเลือกอุปกรณ์บนแผนผังเพื่อดูค่าปัจจุบัน'],
      ['แนวโน้มข้อมูล', 'เปรียบเทียบค่าจากมิเตอร์และอุปกรณ์ตามช่วงเวลา', 'ลองเปลี่ยนช่วงเวลาและเลื่อนดูกราฟ'],
    ],
  },
  en: {
    title: 'User guide',
    subtitle: 'Learn on the live screens, one step at a time',
    progress: 'Progress',
    open: 'Open this screen',
    done: 'I completed this step',
    doneLabel: 'Completed',
    previous: 'Previous',
    next: 'Next',
    downloads: 'Download PDF manuals',
    download: 'Download',
    close: 'Close guide',
    languages: { th: 'ภาษาไทย', en: 'English', ja: '日本語' },
    steps: [
      [
        'System overview',
        'Review alarms, energy and connectivity in one place.',
        'Try selecting a status card to open its details.',
      ],
      [
        'Energy summary',
        'Review energy, cost and the month-end projection.',
        'Try switching Today/Month and opening Energy budget.',
      ],
      [
        'Alarm center',
        'Review severity, acknowledgement and event time.',
        'Try filtering the list by severity.',
      ],
      [
        'Factory plan',
        'Monitor equipment and areas on the factory plan.',
        'Try selecting a device to view its current readings.',
      ],
      [
        'Data trends',
        'Compare meter and equipment values over time.',
        'Try changing the time range and inspecting the chart.',
      ],
    ],
  },
  ja: {
    title: 'ユーザーガイド',
    subtitle: '実際の画面で順番に操作を学びます',
    progress: '進捗',
    open: 'この画面を開く',
    done: 'この手順を完了',
    doneLabel: '完了',
    previous: '前へ',
    next: '次へ',
    downloads: 'PDFマニュアルをダウンロード',
    download: 'ダウンロード',
    close: 'ガイドを閉じる',
    languages: { th: 'ภาษาไทย', en: 'English', ja: '日本語' },
    steps: [
      [
        'システム概要',
        'アラーム、エネルギー、接続状態を一画面で確認します。',
        'ステータスカードを選択して詳細を開いてください。',
      ],
      [
        'エネルギー概要',
        '使用量、料金、月末予測を確認します。',
        '今日／月を切り替え、電気料金予算を開いてください。',
      ],
      ['アラームセンター', '重要度、確認状態、発生時刻を確認します。', '重要度で一覧を絞り込んでください。'],
      [
        '工場レイアウト',
        'レイアウト上で設備とエリアを監視します。',
        '設備を選択して現在値を確認してください。',
      ],
      [
        'データトレンド',
        'メーターと設備の値を時系列で比較します。',
        '期間を変更してグラフを確認してください。',
      ],
    ],
  },
}

const paths = [
  '/monitoring/overview',
  '/analytics/energy-summary',
  '/monitoring/alarm-center',
  '/monitoring/floor-plan',
  '/analytics/trend',
]
const progressKey = 'jcu-web:guide:v1'
try {
  const saved = JSON.parse(sessionStorage.getItem(progressKey))
  if (paths[saved?.current]) current.value = saved.current
  if (Array.isArray(saved?.completed))
    completed.value = paths.map((_, i) => i).filter((i) => saved.completed.includes(i))
} catch {
  /* Storage may be disabled. */
}
watch([current, completed], () => {
  try {
    sessionStorage.setItem(
      progressKey,
      JSON.stringify({ current: current.value, completed: completed.value }),
    )
  } catch {
    /* The guide still works without storage. */
  }
})
const manualFiles = { th: 'JCU-EMS-th.pdf', en: 'JCU-EMS-en.pdf', ja: 'JCU-EMS-ja.pdf' }
const text = computed(() => copy[locale.value] || copy.en)
const step = computed(() => text.value.steps[current.value])
const percent = computed(() => Math.round((completed.value.length / paths.length) * 100))

function manualUrl(code) {
  return `${import.meta.env.BASE_URL}manuals/${manualFiles[code]}`
}
async function openStep() {
  await router.push(paths[current.value])
  emit('close')
}
function markDone() {
  if (!completed.value.includes(current.value)) completed.value = [...completed.value, current.value]
  if (current.value < paths.length - 1) current.value += 1
}
function onKeydown(event) {
  if (event.key === 'Escape') emit('close')
}
onMounted(async () => {
  window.addEventListener('keydown', onKeydown)
  await nextTick()
  closeButton.value?.focus()
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <aside class="guide-panel" role="dialog" aria-modal="false" aria-labelledby="guide-title">
      <header class="guide-head">
        <span class="guide-icon"><IconInfo class="ic" aria-hidden="true" /></span>
        <div>
          <h2 id="guide-title">{{ text.title }}</h2>
          <p>{{ text.subtitle }}</p>
        </div>
        <button
          ref="closeButton"
          type="button"
          class="icon-btn"
          :aria-label="text.close"
          @click="$emit('close')"
        >
          <IconX class="ic" aria-hidden="true" />
        </button>
      </header>

      <div class="guide-body">
        <div class="guide-progress">
          <span>{{ text.progress }}</span><b>{{ completed.length }}/{{ paths.length }}</b>
          <progress :value="completed.length" :max="paths.length">{{ percent }}%</progress>
        </div>

        <nav class="guide-dots" :aria-label="text.progress">
          <button
            v-for="(_, index) in paths"
            :key="index"
            type="button"
            :class="{ active: index === current, complete: completed.includes(index) }"
            :aria-current="index === current ? 'step' : undefined"
            :aria-label="`${index + 1}. ${text.steps[index][0]}`"
            @click="current = index"
          >
            <IconCheck v-if="completed.includes(index)" class="ic" aria-hidden="true" />
            <span v-else>{{ index + 1 }}</span>
          </button>
        </nav>

        <section class="guide-step" aria-live="polite">
          <small>{{ current + 1 }} / {{ paths.length }}</small>
          <h3>{{ step[0] }}</h3>
          <p>{{ step[1] }}</p>
          <div class="guide-task">{{ step[2] }}</div>
          <button type="button" class="btn btn-primary guide-open" @click="openStep">
            {{ text.open }} <IconChevronRight class="ic ic-sm" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="btn guide-done"
            :disabled="completed.includes(current)"
            @click="markDone"
          >
            <IconCheck class="ic ic-sm" aria-hidden="true" />
            {{ completed.includes(current) ? text.doneLabel : text.done }}
          </button>
        </section>

        <div class="guide-nav">
          <button type="button" class="btn btn-sm" :disabled="current === 0" @click="current--">
            <IconChevronLeft class="ic ic-sm" aria-hidden="true" />{{ text.previous }}
          </button>
          <button
            type="button"
            class="btn btn-sm"
            :disabled="current === paths.length - 1"
            @click="current++"
          >
            {{ text.next }}<IconChevronRight class="ic ic-sm" aria-hidden="true" />
          </button>
        </div>

        <section class="guide-manuals">
          <h3>{{ text.downloads }}</h3>
          <a
            v-for="code in ['th', 'en', 'ja']"
            :key="code"
            class="guide-manual"
            :href="manualUrl(code)"
            download
          >
            <span
              ><b>{{ text.languages[code] }}</b
              ><small>PDF</small></span
            >
            <span class="guide-download"
              ><IconDownload class="ic ic-sm" aria-hidden="true" />{{ text.download }}</span
            >
          </a>
        </section>
      </div>
    </aside>
  </Teleport>
</template>

<style scoped>
.guide-panel {
  position: fixed;
  z-index: 1000;
  top: 64px;
  right: 12px;
  width: min(390px, calc(100vw - 24px));
  max-height: calc(100vh - 76px);
  overflow: auto;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 18px 60px rgb(0 0 0/0.2);
}
.guide-head {
  position: sticky;
  z-index: 1;
  top: 0;
  display: grid;
  grid-template-columns: 40px 1fr auto;
  gap: 10px;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
}
.guide-head h2,
.guide-head p,
.guide-step h3,
.guide-step p,
.guide-manuals h3 {
  margin: 0;
}
.guide-head h2 {
  font-size: 17px;
}
.guide-head p {
  margin-top: 2px;
  color: var(--text-3);
  font-size: 12px;
}
.guide-icon {
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: 11px;
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: var(--accent);
}
.guide-body {
  padding: 16px;
}
.guide-progress {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px;
  color: var(--text-3);
  font-size: 12px;
}
.guide-progress b {
  color: var(--text);
}
.guide-progress progress {
  grid-column: 1/-1;
  width: 100%;
  height: 6px;
  accent-color: var(--accent);
}
.guide-dots {
  display: flex;
  justify-content: space-between;
  margin: 14px 0;
}
.guide-dots button {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  background: var(--surface);
  color: var(--text-3);
  font-size: 12px;
}
.guide-dots button.active {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.guide-dots button.complete {
  border-color: var(--accent);
  background: var(--accent);
  color: #fff;
}
.guide-dots .ic {
  width: 14px;
}
.guide-step {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface-2);
}
.guide-step small {
  color: var(--accent);
  font-weight: 700;
}
.guide-step h3 {
  margin-top: 5px;
  font-size: 18px;
}
.guide-step p {
  margin-top: 7px;
  color: var(--text-2);
  font-size: 13px;
}
.guide-task {
  margin: 12px 0;
  padding: 10px 12px;
  border-left: 3px solid var(--accent);
  border-radius: 6px;
  background: var(--surface);
  font-size: 13px;
}
.guide-open,
.guide-done {
  justify-content: center;
  width: 100%;
}
.guide-done {
  margin-top: 8px;
}
.guide-nav {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}
.guide-manuals {
  margin-top: 18px;
}
.guide-manuals h3 {
  margin-bottom: 8px;
  font-size: 14px;
}
.guide-manual {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-top: 1px solid var(--border);
  color: inherit;
  text-decoration: none;
}
.guide-manual span:first-child {
  display: flex;
  align-items: center;
  gap: 8px;
}
.guide-manual small {
  padding: 2px 5px;
  border-radius: 4px;
  background: var(--surface-3);
  color: var(--text-3);
  font-size: 10px;
}
.guide-download {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
}
@media (max-width: 640px) {
  .guide-panel {
    top: 58px;
    right: 6px;
    width: calc(100vw - 12px);
    max-height: calc(100vh - 64px);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .guide-panel {
    animation: guide-in 0.18s ease-out;
  }
  @keyframes guide-in {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }
  }
}
</style>
