/* Shared dashboard statistics and UI filter types. */
export interface DashboardStats {
  precommandes: {
    total: number
    byStatus: Record<string, number>
  }
  commandes: {
    total: number
    byStatus: Record<string, number>
  }
  conversionRate: number
  convertedCount: number
  totalLicenses: number
  licensesByApp: Record<string, number>
  appDistribution: Array<{ app: string; count: number; color: string }>
  monthlyTrend: Array<{ month: string; label: string; precommandes: number; commandes: number }>
  categoryBreakdown: {
    precommandes: { gc: number; pme: number }
    commandes: { gc: number; pme: number }
  }
}

export type DateRange = 7 | 30 | 90 | null
