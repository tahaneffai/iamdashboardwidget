/* Data aggregation helpers used by KPI cards and chart components. */
import { ZOHO_APPS } from '../config/zohoConfig'
import type { Commande } from '../types/commande'
import type { DashboardStats } from '../types/dashboard'
import type { Precommande } from '../types/precommande'
import { formatMonthLabel, parseZohoDate } from './formatDate'
import { COMMANDE_STATUSES, PRECOMMANDE_STATUSES } from '../config/zohoConfig'
import { getStatusLabel } from './constants'
import { normalizeApplications, parseLicences } from './filters'
import { getField, PRE_FIELDS, safeStr } from './fieldHelpers'

export const countByField = <T extends Record<string, any>>(records: T[], field: string, fallback: string) => {
  return records.reduce<Record<string, number>>((accumulator, record) => {
    const key = String(record[field] || fallback)
    accumulator[key] = (accumulator[key] || 0) + 1
    return accumulator
  }, {})
}

export const computeAppDistribution = (precommandes: Precommande[], commandes: Commande[]) => {
  const appMap = new Map<string, { app: string; count: number; color: string }>(
    ZOHO_APPS.map((app) => [app.label, { app: app.label, count: 0, color: app.color }])
  )

  precommandes.forEach((record) => {
    const app = safeStr(getField(record, ...PRE_FIELDS.application), '')
    const current = appMap.get(app)
    if (current) current.count += 1
  })

  commandes.forEach((record) => {
    normalizeApplications(record.Application_souhaitee).forEach((app) => {
      const current = appMap.get(app)
      if (current) current.count += 1
    })
  })

  return Array.from(appMap.values()).filter((item) => item.count > 0)
}

export const computeLicensesByApp = (commandes: Commande[]) => {
  return commandes.reduce<Record<string, number>>((accumulator, record) => {
    const parsed = parseLicences(record.Nombre_licences)
    Object.entries(parsed).forEach(([key, value]) => {
      accumulator[key] = (accumulator[key] || 0) + value
    })
    return accumulator
  }, {})
}

export const groupByMonth = (records: Record<string, any>[], dateField: string) => {
  const now = new Date()
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1)
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    return { key, label: formatMonthLabel(date) }
  })

  const counts = months.reduce<Record<string, number>>((accumulator, month) => {
    accumulator[month.key] = 0
    return accumulator
  }, {})

  records.forEach((record) => {
    const date = parseZohoDate(record[dateField])
    if (!date) return
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    if (key in counts) counts[key] += 1
  })

  return months.map((month) => ({ month: month.key, label: month.label, count: counts[month.key] || 0 }))
}

export const computeCategoryBreakdown = (precommandes: Precommande[], commandes: Commande[]) => ({
  precommandes: {
    gc: precommandes.filter((record) => {
      const cat = safeStr(getField(record, ...PRE_FIELDS.categorie), '')
      return cat === 'Grand compte' || cat === 'GC'
    }).length,
    pme: precommandes.filter((record) => {
      const cat = safeStr(getField(record, ...PRE_FIELDS.categorie), '')
      return cat !== 'Grand compte' && cat !== 'GC'
    }).length,
  },
  commandes: {
    gc: commandes.filter((record) => record.Categorie === 'GC').length,
    pme: commandes.filter((record) => record.Categorie !== 'GC').length,
  },
})

export const computeDashboardStats = (
  precommandes: Precommande[],
  commandes: Commande[]
): DashboardStats => {
  const preByStatus = countByField(precommandes, 'Statut', getStatusLabel(PRECOMMANDE_STATUSES.NOUVEAU, 'precommande'))
  const cmdByStatus = countByField(commandes, 'Statut_commande', getStatusLabel(COMMANDE_STATUSES.EN_ATTENTE, 'commande'))
  const convertedCount = commandes.length
  const licensesByApp = computeLicensesByApp(commandes)
  const totalLicenses = Object.values(licensesByApp).reduce((sum, value) => sum + value, 0)
  const preMonths = groupByMonth(precommandes as Record<string, any>[], 'Added_Time')
  const cmdMonths = groupByMonth(commandes as Record<string, any>[], 'Date_de_commande')

  return {
    precommandes: {
      total: precommandes.length,
      byStatus: preByStatus,
    },
    commandes: {
      total: commandes.length,
      byStatus: cmdByStatus,
    },
    conversionRate:
      precommandes.length === 0 ? 0 : Number(((commandes.length / precommandes.length) * 100).toFixed(1)),
    convertedCount,
    totalLicenses,
    licensesByApp,
    appDistribution: computeAppDistribution(precommandes, commandes),
    monthlyTrend: preMonths.map((month, index) => ({
      month: month.month,
      label: month.label,
      precommandes: month.count,
      commandes: cmdMonths[index]?.count || 0,
    })),
    categoryBreakdown: computeCategoryBreakdown(precommandes, commandes),
  }
}
