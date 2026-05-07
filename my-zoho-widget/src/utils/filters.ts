/* Client-side search and filter helpers shared by tables and dashboard stats. */
import type { Commande } from '../types/commande'
import type { Precommande } from '../types/precommande'
import type { DateRange } from '../types/dashboard'
import { parseZohoDate } from './formatDate'
import { getDisplayName, getField, CMD_FIELDS, PRE_FIELDS, safeStr } from './fieldHelpers'

const normalize = (value: string): string => value.trim().toLowerCase()

export const filterByDateRange = <T extends Record<string, any>>(
  records: T[],
  days: number | null,
  dateField = 'Added_Time'
): T[] => {
  if (days === null) return records

  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
  return records.filter((record) => {
    const recordDate = parseZohoDate(record[dateField])
    return recordDate !== null && recordDate >= cutoff
  })
}

export const getPrecommandeContactName = (record: Precommande): string => {
  if (typeof record.Nom_complet_du_contact === 'string') return record.Nom_complet_du_contact.trim()
  return `${record.Nom_complet_du_contact.first_name} ${record.Nom_complet_du_contact.last_name}`.trim()
}

export const getCommandeContactName = (record: Commande): string =>
  `${record.Contact_Prenom} ${record.Contact_Nom}`.trim()

export const applySearchFilter = <T>(records: T[], query: string, mapper: (record: T) => string[]): T[] => {
  const searchTerm = normalize(query)
  if (!searchTerm) return records
  return records.filter((record) => mapper(record).join(' ').toLowerCase().includes(searchTerm))
}

export const applyCategoryFilter = <T>(records: T[], selectedCategory: string, getter: (record: T) => string): T[] => {
  if (!selectedCategory || selectedCategory === 'Tous') return records
  return records.filter((record) => getter(record) === selectedCategory)
}

export const applyStatusFilter = <T>(records: T[], selectedStatus: string, getter: (record: T) => string): T[] => {
  if (!selectedStatus || selectedStatus === 'Tous') return records
  return records.filter((record) => getter(record) === selectedStatus)
}

export const sortByDateDesc = <T>(records: T[], getter: (record: T) => string): T[] => {
  return [...records].sort((left, right) => {
    const leftTime = parseZohoDate(getter(left))?.getTime() ?? 0
    const rightTime = parseZohoDate(getter(right))?.getTime() ?? 0
    return rightTime - leftTime
  })
}

export const filterPrecommandes = (
  records: Precommande[],
  search: string,
  category: string,
  status: string,
  range: DateRange
): Precommande[] => {
  const byDate = filterByDateRange(records, range, 'Added_Time')
  const bySearch = applySearchFilter(byDate, search, (record) => [
    safeStr(getField(record, ...PRE_FIELDS.entreprise), ''),
    getDisplayName(getField(record, ...PRE_FIELDS.contact)),
    safeStr(getField(record, ...PRE_FIELDS.email), ''),
    safeStr(getField(record, ...PRE_FIELDS.phone), ''),
  ])
  const byCategory = applyCategoryFilter(bySearch, category, (record) => safeStr(getField(record, ...PRE_FIELDS.categorie), ''))
  const byStatus = applyStatusFilter(byCategory, status, (record) => record.Statut)
  return sortByDateDesc(byStatus, (record) => record.Added_Time)
}

export const filterCommandes = (
  records: Commande[],
  search: string,
  category: string,
  status: string,
  range: DateRange,
  commercial = 'Tous'
): Commande[] => {
  const byDate = filterByDateRange(records, range, 'Date_de_commande')
  const bySearch = applySearchFilter(byDate, search, (record) => [
    safeStr(getField(record, ...CMD_FIELDS.entreprise), ''),
    getDisplayName(getField(record, ...CMD_FIELDS.contact)),
    safeStr(getField(record, ...CMD_FIELDS.contactEmail), ''),
    safeStr(getField(record, ...CMD_FIELDS.commercialEmail), ''),
    safeStr(getField(record, ...CMD_FIELDS.commercialName), ''),
  ])
  const byCategory = applyCategoryFilter(bySearch, category, (record) => safeStr(getField(record, ...CMD_FIELDS.categorie), ''))
  const byStatus = applyStatusFilter(byCategory, status, (record) => record.Statut_commande)
  const byCommercial = commercial && commercial !== 'Tous'
    ? byStatus.filter((record) => safeStr(getField(record, ...CMD_FIELDS.commercialName), '') === commercial)
    : byStatus
  return sortByDateDesc(byCommercial, (record) => record.Date_de_commande || record.Added_Time)
}

export const parseLicences = (value: Commande['Nombre_licences']): Record<string, number> => {
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value) as Record<string, unknown>
      return Object.fromEntries(
        Object.entries(parsed).map(([key, qty]) => [key, typeof qty === 'number' ? qty : Number(qty) || 0])
      )
    } catch {
      return {}
    }
  }

  return Object.fromEntries(
    Object.entries(value ?? {}).map(([key, qty]) => [key, typeof qty === 'number' ? qty : Number(qty) || 0])
  )
}

export const normalizeApplications = (value: Commande['Application_souhaitee']): string[] => {
  if (Array.isArray(value)) return value.filter(Boolean)
  if (typeof value === 'string' && value.trim().length > 0) {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return []
}

export const getCommandeLicenseTotal = (record: Commande): number => {
  return Object.values(parseLicences(record.Nombre_licences)).reduce((sum, value) => sum + value, 0)
}

