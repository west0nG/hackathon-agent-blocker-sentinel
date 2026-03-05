export function computeAgeHours(detectedAt) {
  return (Date.now() - new Date(detectedAt).getTime()) / 3_600_000
}

export function formatAge(ageHours) {
  if (ageHours < 1) return '< 1h'
  if (ageHours < 24) return `${Math.floor(ageHours)}h`
  const days = Math.floor(ageHours / 24)
  const hours = Math.floor(ageHours % 24)
  return hours > 0 ? `${days}d ${hours}h` : `${days}d`
}

export function getAgeColor(ageHours) {
  if (ageHours < 24) return '#059669'
  if (ageHours <= 48) return '#D97706'
  return '#DC2626'
}
