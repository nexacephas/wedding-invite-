export function getWeddingInstant(config, time = '00:00') {
  return new Date(`${config.weddingDate}T${time}${config.timezoneOffset}`)
}

export function getConfiguredInstant(value, config) {
  if (/[zZ]|[+-]\d{2}:\d{2}$/.test(value)) {
    return new Date(value)
  }
  return new Date(`${value}${config.timezoneOffset}`)
}

export function getEventTimeState(config, now = new Date(), preview = false) {
  const weddingDayStart = getWeddingInstant(config)
  const unlockAt = new Date(
    weddingDayStart.getTime() - config.unlockHoursBefore * 60 * 60 * 1000,
  )
  const lockAt = new Date(
    weddingDayStart.getTime() + config.lockHoursAfter * 60 * 60 * 1000,
  )

  if (preview) {
    return { status: 'active', preview: true, unlockAt, lockAt }
  }

  const nowTime = now.getTime()
  if (nowTime < unlockAt.getTime()) {
    return { status: 'locked', preview: false, unlockAt, lockAt }
  }
  if (nowTime >= lockAt.getTime()) {
    return { status: 'expired', preview: false, unlockAt, lockAt }
  }
  return { status: 'active', preview: false, unlockAt, lockAt }
}
