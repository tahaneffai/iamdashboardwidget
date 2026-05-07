/* Computes KPI cards and application distribution from both datasets. */
import { useMemo } from 'react'
import { COMMANDE_STATUSES, PRECOMMANDE_STATUSES } from '../config/zohoConfig'
import type { Commande } from '../types/commande'
import type { Precommande } from '../types/precommande'
import { APP_SEQUENCE, getStatusLabel, type ZohoAppName } from '../utils/constants'
import { getCommandeLicenseTotal, normalizeApplications } from '../utils/filters'

export interface ApplicationDistributionItem {
  app: ZohoAppName
  count: number
  percentage: number
}

export interface DashboardStats {
  precommandesTotal: number
  commandesTotal: number
  conversionRate: number
  licencesTotales: number
  grandsComptesTotal: number
  distribution: ApplicationDistributionItem[]
  subtitles: {
    precommandes: string
    commandes: string
    conversion: string
    licences: string
  }
}

const initialDistribution = (): Record<ZohoAppName, number> => ({
  'Zoho CRM': 0,
  'Zoho Creator': 0,
  'Zoho Books': 0,
  'Zoho One': 0,
  'Zoho Workplace': 0,
})

export default function useDashboardStats(
  precommandes: Precommande[],
  commandes: Commande[]
): DashboardStats {
  return useMemo(() => {
    const distributionMap = initialDistribution()

    precommandes.forEach((record) => {
      if (record.Type_application in distributionMap) {
        distributionMap[record.Type_application as ZohoAppName] += 1
      }
    })

    commandes.forEach((record) => {
      normalizeApplications(record.Application_souhaitee).forEach((application) => {
        if (application in distributionMap) {
          distributionMap[application as ZohoAppName] += 1
        }
      })
    })

    const distributionTotal = Object.values(distributionMap).reduce((sum, value) => sum + value, 0)
    const grandsComptesTotal =
      precommandes.filter((record) => record.Categorie_clients === 'Grand compte').length +
      commandes.filter((record) => record.Categorie === 'GC').length
    const convertedLabel = getStatusLabel(PRECOMMANDE_STATUSES.CONVERTI, 'precommande').toLowerCase()
    const waitingLabel = getStatusLabel(COMMANDE_STATUSES.EN_ATTENTE, 'commande').toLowerCase()

    return {
      precommandesTotal: precommandes.length,
      commandesTotal: commandes.length,
      conversionRate:
        precommandes.length === 0 ? 0 : Number(((commandes.length / precommandes.length) * 100).toFixed(1)),
      licencesTotales: commandes.reduce((sum, record) => sum + getCommandeLicenseTotal(record), 0),
      grandsComptesTotal,
      distribution: APP_SEQUENCE.map((app) => ({
        app,
        count: distributionMap[app],
        percentage:
          distributionTotal === 0 ? 0 : Number(((distributionMap[app] / distributionTotal) * 100).toFixed(1)),
      })),
      subtitles: {
        precommandes: `${precommandes.length} lead(s) consolidé(s)`,
        commandes: `${commandes.filter((record) => getStatusLabel(record.Statut_commande, 'commande') === COMMANDE_STATUSES.EN_ATTENTE).length} ${waitingLabel}(s)`,
        conversion: `${commandes.length} ${convertedLabel}(s)`,
        licences: `${Object.values(distributionMap).reduce((sum, value) => sum + value, 0)} app(s) demandée(s)`,
      },
    }
  }, [commandes, precommandes])
}