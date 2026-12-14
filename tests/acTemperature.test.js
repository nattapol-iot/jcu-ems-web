import test from 'node:test'
import assert from 'node:assert/strict'
import { alignTemperatures, temperatureRows, temperatureStats } from '../src/lib/acTemperature.js'

test('match samples by time, preserve gaps and show newest first in Bangkok', () => {
  const rows = temperatureRows(
    [
      { t: 0, v: 23.1 },
      { t: 60000, v: null },
      { t: 120000, v: 25.3 },
    ],
    [
      { t: 0, v: 23 },
      { t: 120000, v: 26 },
    ],
    [
      { t: 0, v: 0 },
      { t: 120000, v: 1 },
    ],
  )
  assert.deepEqual(
    rows.map((r) => r.delta),
    [-0.7, null, 0.1],
  )
  assert.equal(rows[2].time, '1970-01-01 07:00')
  assert.equal(rows[2].power, 0)
  const stats = temperatureStats(rows)
  assert.equal(stats.count, 2)
  assert.equal(stats.mean.toFixed(1), '24.2')
  assert.equal(stats.max, rows[0])
  assert.equal(stats.min, rows[2])
})
test('no valid temperature does not produce zero degrees', () => {
  assert.equal(temperatureStats([{ room: null }, { room: NaN }]), null)
  assert.equal(temperatureStats([]), null)
  assert.equal(temperatureRows([{ t: 0, v: 22 }], [], [])[0].delta, null)
})

test('compare units on a shared timeline without filling gaps or changing averages', () => {
  const [a, b, c] = alignTemperatures([
    {
      points: [
        { t: 120000, v: 26 },
        { t: 0, v: 22 },
      ],
    },
    {
      points: [
        { t: 60000, v: 25 },
        { t: 120000, v: null },
      ],
    },
    { points: [] },
  ])
  assert.deepEqual(
    a.points.map((p) => p.v),
    [22, null, 26],
  )
  assert.deepEqual(
    b.points.map((p) => p.v),
    [null, 25, null],
  )
  assert.equal(a.stats.mean, 24)
  assert.equal(b.stats.count, 1)
  assert.equal(c.stats, null)
})
