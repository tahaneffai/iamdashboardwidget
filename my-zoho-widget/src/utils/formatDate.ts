/* French date formatting helpers used across the dashboard UI. */
export const FRENCH_MONTHS_SHORT = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']

const shortDateTimeFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

const shortDateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

const longDateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

export const parseZohoDate = (value?: string | null): Date | null => {
  if (!value) return null
  const direct = new Date(value)
  if (!Number.isNaN(direct.getTime())) return direct

  const sanitized = value
    .replace(/(\d{2})-([A-Za-z]{3})-(\d{4})/, '$1 $2 $3')
    .replace(/\s+/g, ' ')
    .trim()
  const fallback = new Date(sanitized)
  return Number.isNaN(fallback.getTime()) ? null : fallback
}

export const formatShortDate = (value?: string): string => {
  const date = parseZohoDate(value)
  return date ? shortDateFormatter.format(date) : 'Date inconnue'
}

export const formatLongDate = (value?: string): string => {
  const date = parseZohoDate(value)
  return date ? longDateFormatter.format(date) : 'Date inconnue'
}

export const formatShortDateTime = (value?: string): string => {
  const date = parseZohoDate(value)
  return date ? shortDateTimeFormatter.format(date) : 'Indisponible'
}

export const formatRelativeDate = (value?: string): string => {
  const date = parseZohoDate(value)
  if (!date) return 'Date inconnue'

  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startOfTarget = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const diffInDays = Math.round((startOfToday.getTime() - startOfTarget.getTime()) / 86400000)

  if (diffInDays === 0) return "Aujourd'hui"
  if (diffInDays === 1) return 'Hier'
  if (diffInDays > 1 && diffInDays <= 7) return `Il y a ${diffInDays} jours`
  return formatShortDate(value)
}

export const formatMonthLabel = (date: Date): string => FRENCH_MONTHS_SHORT[date.getMonth()]

export const formatDisponibilite = (dateStr?: string): string => {
  if (!dateStr) return '—'
  try {
    // Zoho format: "dd-MMM-yyyy HH:mm:ss" or "dd-MMM-yyyy HH:MM:SS AM/PM"
    const match = dateStr.match(/(\d{1,2})-(\w{3})-(\d{4})\s+(.+)/i)
    if (match) {
      const [, day, month, , time] = match
      const monthMap: Record<string, string> = {
        Jan: 'Jan', Feb: 'Fév', Mar: 'Mar', Apr: 'Avr',
        May: 'Mai', Jun: 'Juin', Jul: 'Juil', Aug: 'Août',
        Sep: 'Sep', Oct: 'Oct', Nov: 'Nov', Dec: 'Déc',
      }
      const cleanTime = time.replace(/:00$/, '').trim()
      return `${day} ${monthMap[month] || month} · ${cleanTime}`
    }
    const date = parseZohoDate(dateStr)
    if (date) {
      return shortDateTimeFormatter.format(date)
    }
    return dateStr
  } catch {
    return dateStr
  }
}

