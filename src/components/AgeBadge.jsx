import { formatAge, getAgeColor } from '../utils/ageUtils'

export default function AgeBadge({ ageHours }) {
  const color = getAgeColor(ageHours)
  return (
    <span
      style={{ backgroundColor: color }}
      className="inline-flex items-center px-2 py-0.5 rounded text-white text-xs font-medium"
    >
      {formatAge(ageHours)}
    </span>
  )
}
