import test from 'node:test'
import assert from 'node:assert/strict'
import { alarmDays, rankAlarms } from '../src/lib/alarmTrends.js'

const now = Date.parse('2026-01-02T10:00:00+07:00')
const row = {
  deviceId: 'TH-203',
  key: 'rh',
  id: '1',
  startTs: '2026-01-01T16:59:59Z',
  acked: true,
  active: false,
}
test('Bangkok midnight, empty days, duplicate IDs and future starts', () => {
  const rows = [
    row,
    row,
    { ...row, id: '2', startTs: '2026-01-01T17:00:00Z' },
    { ...row, id: '3', startTs: '2026-01-02T04:00:00Z' },
    { ...row, id: '4', startTs: 'invalid' },
  ]
  assert.deepEqual(
    alarmDays(rows, now, 3).map((d) => d.alarms.length),
    [0, 1, 1],
  )
})
test('rank a repeated condition separately from other devices or conditions', () => {
  const ranks = rankAlarms([
    row,
    { ...row, id: '2', message: 'changed value' },
    { ...row, id: '3', key: 'temp' },
    { ...row, id: '4', deviceId: 'TH-204' },
  ])
  assert.deepEqual(
    ranks.map((r) => [r.count, r.cumulative]),
    [
      [2, 0.5],
      [1, 0.75],
      [1, 1],
    ],
  )
  assert.deepEqual(rankAlarms([]), [])
})
