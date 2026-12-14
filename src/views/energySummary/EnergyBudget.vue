<script setup>
import { computed, ref } from 'vue'
import { useI18n } from '../../composables/useI18n.js'
import { forecast } from '../../lib/budget.js'

const props = defineProps({ cost: Number, date: Object, estimated: Boolean })
const { locale } = useI18n()
const dialog = ref(null)
const budget = ref('')
const copy = {
  th: ['งบค่าไฟ','ค่าไฟถึงเมื่อวาน','คาดการณ์สิ้นเดือน','ทดลองตั้งงบรายเดือน (บาท)','เกินงบ','เหลืองบ','งบเฉลี่ยต่อวันตั้งแต่วันนี้','ใช้ค่าเฉลี่ยของวันที่จบแล้ว × จำนวนวันในเดือน คิดเฉพาะ TOU และ Ft จากข้อมูลจำลอง','ข้อมูลยังไม่ครบพอสำหรับคาดการณ์','มีค่าประมาณ','ปิด'],
  en: ['Energy budget','Through yesterday','Month-end forecast','Trial monthly budget (THB)','Over budget','Under budget','Daily allowance from today','Completed-day average × days in month. Simulated TOU and Ft only.','Insufficient data for a forecast','Includes estimates','Close'],
  ja: ['電気料金予算','昨日まで','月末予測','月間予算の試算 (THB)','予算超過','予算残額','今日からの1日あたりの予算','昨日までの日平均 × 月の日数。模擬データのTOUとFtのみ。','予測に必要なデータが不足しています','推定値を含む','閉じる'],
  zh: ['电费预算','截至昨天','月底预测','模拟月度预算 (THB)','超出预算','预算结余','从今天起的日均可用预算','已结束日期的日均费用 × 当月天数。仅含模拟 TOU 和 Ft。','数据不足，无法预测','含估算值','关闭'],
}
const labels = computed(() => copy[locale.value] || copy.en)
const result = computed(() => forecast(props.cost, props.date.y, props.date.m, props.date.d, budget.value))
const money = n => '฿' + Math.abs(n).toLocaleString('en-US', {maximumFractionDigits: 2})
</script>

<template>
  <button type="button" class="btn" @click="dialog.showModal()">{{ labels[0] }}</button>
  <dialog ref="dialog" :aria-label="labels[0]">
    <header><h2>{{ labels[0] }} · {{ date.m }}/{{ date.y }}</h2>
      <button type="button" class="btn" @click="dialog.close()">{{ labels[10] }}</button>
    </header>
    <template v-if="result">
      <div class="metrics">
        <div>{{ labels[1] }}<strong>{{ money(cost) }}</strong></div>
        <div>{{ labels[2] }}<strong>{{ money(result.projected) }}</strong></div>
      </div>
      <label>{{ labels[3] }}
        <input v-model.number="budget" type="number" min="0.01" step="0.01" placeholder="฿" />
      </label>
      <div v-if="result.daily != null" aria-live="polite">
        <progress :value="Math.min(result.projected, budget)" :max="budget" :aria-label="labels[2]"></progress>
        <div class="metrics">
          <div :class="{over:result.gap > 0}">{{ labels[result.gap > 0 ? 4 : 5] }}<strong>{{ money(result.gap) }}</strong></div>
          <div>{{ labels[6] }}<strong>{{ money(result.daily) }}</strong></div>
        </div>
      </div>
      <p>{{ labels[7] }} <b v-if="estimated"> · {{ labels[9] }}</b></p>
    </template>
    <p v-else>{{ labels[8] }}</p>
  </dialog>
</template>

<style scoped>
dialog {margin:auto;width:min(520px,94vw);padding:24px;border:1px solid var(--border);border-radius:18px;background:var(--surface);color:var(--text);white-space:normal;text-align:left}
dialog::backdrop {background:rgb(10 20 35 / 48%)}
header {display:flex;align-items:center;justify-content:space-between;gap:8px}
.metrics {display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:14px;padding:16px;background:var(--surface-2);border-radius:12px;margin:16px 0}
strong {display:block;font-size:1.45em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
input,progress {display:block;width:100%;margin-top:8px;accent-color:var(--accent)}
input {padding:10px;border:1px solid var(--border-strong);border-radius:8px;background:var(--surface)}
.over {color:var(--danger,#da542e)}
p {margin-top:16px;font-size:.92em;opacity:.8}
</style>
