import assert from 'node:assert/strict'
import test from 'node:test'
import { getEventTimeState, getWeddingInstant } from './eventTime.js'

const config = {
  weddingDate: '2027-03-20',
  timezoneOffset: '+01:00',
  unlockHoursBefore: 0,
  lockHoursAfter: 36,
}

test('uses the configured timezone offset for the wedding-day boundaries', () => {
  const state = getEventTimeState(config, new Date('2027-03-19T22:59:59Z'))

  assert.equal(state.status, 'locked')
  assert.equal(state.unlockAt.toISOString(), '2027-03-19T23:00:00.000Z')
  assert.equal(state.lockAt.toISOString(), '2027-03-21T11:00:00.000Z')
  assert.equal(getWeddingInstant(config, '11:00').toISOString(), '2027-03-20T10:00:00.000Z')
})

test('opens at unlock and expires at the lock boundary', () => {
  assert.equal(
    getEventTimeState(config, new Date('2027-03-19T23:00:00Z')).status,
    'active',
  )
  assert.equal(
    getEventTimeState(config, new Date('2027-03-21T11:00:00Z')).status,
    'expired',
  )
})

test('preview always unlocks the sections', () => {
  const state = getEventTimeState(config, new Date('2020-01-01T00:00:00Z'), true)

  assert.equal(state.status, 'active')
  assert.equal(state.preview, true)
})
