/* Central data engine combining fetch hooks, date filters, and all computed dashboard stats. */
import { useCallback, useMemo } from 'react'
import { COMMANDE_STATUSES, PRECOMMANDE_STATUSES } from '../config/zohoConfig'
import useCommandes from './useCommandes'
import usePrecommandes from './usePrecommandes'
import { computeDashboardStats } from '../utils/chartHelpers'
import { getStatusLabel } from '../utils/constants'
import { filterByDateRange } from '../utils/filters'
import type { DateRange, DashboardStats } from '../types/dashboard'

const ensurePreStatus = (status: string): string => getStatusLabel(status || PRECOMMANDE_STATUSES.NOUVEAU, 'precommande')
const ensureCommandeStatus = (status: string): string => getStatusLabel(status || COMMANDE_STATUSES.EN_ATTENTE, 'commande')

export default function useDashboardData(dateRange: DateRange) {
  const precommandesState = usePrecommandes()
  const commandesState = useCommandes()

  const filteredPre = useMemo(
    () =>
      filterByDateRange(precommandesState.data, dateRange, 'Added_Time').map((record) => ({
        ...record,
        Statut: ensurePreStatus(record.Statut),
      })),
    [dateRange, precommandesState.data]
  )

  const filteredCmd = useMemo(
    () =>
      filterByDateRange(commandesState.data, dateRange, 'Date_de_commande').map((record) => ({
        ...record,
        Statut_commande: ensureCommandeStatus(record.Statut_commande),
      })),
    [commandesState.data, dateRange]
  )

  const stats = useMemo<DashboardStats>(
    () => computeDashboardStats(filteredPre, filteredCmd),
    [filteredCmd, filteredPre]
  )

  const refresh = useCallback(async () => {
    await Promise.all([precommandesState.refresh(), commandesState.refresh()])
  }, [commandesState, precommandesState])

  return {
    stats,
    filteredPre,
    filteredCmd,
    loading: precommandesState.loading || commandesState.loading,
    error: precommandesState.error || commandesState.error,
    isMock: precommandesState.isMock || commandesState.isMock,
    refresh,
  }
}