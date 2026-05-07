/* Interactive table for confirmed orders with search, filters, and paging. */
import { useEffect, useMemo, useState } from 'react'
import { Layers3 } from 'lucide-react'
import type { Commande } from '../types/commande'
import type { DateRange } from '../types/dashboard'
import { getDisplayName, getField, CMD_FIELDS, safeStr } from '../utils/fieldHelpers'
import { getStatusLabel, STATUS_OPTIONS } from '../utils/constants'
import { filterCommandes } from '../utils/filters'
import { formatShortDate } from '../utils/formatDate'
import EmptyState from './EmptyState'
import FilterDropdown from './FilterDropdown'
import SearchBar from './SearchBar'
import Skeleton from './Skeleton'
import StatusBadge from './StatusBadge'

interface CommandeTableProps {
  records: Commande[]
  loading: boolean
  dateRange: DateRange
  onSelect: (record: Commande) => void
}

const APP_COLORS: Record<string, { bg: string; color: string }> = {
  'Zoho CRM':       { bg: 'var(--accent-teal-light)',   color: 'var(--accent-teal)' },
  'Zoho Creator':   { bg: 'var(--accent-purple-light)', color: 'var(--accent-purple)' },
  'Zoho Books':     { bg: 'var(--accent-amber-light)',  color: 'var(--accent-amber)' },
  'Zoho One':       { bg: 'var(--accent-blue-light)',   color: 'var(--accent-blue)' },
  'Zoho Workplace': { bg: 'var(--accent-coral-light)',  color: 'var(--accent-coral)' },
}

export default function CommandeTable({ records, loading, dateRange, onSelect }: CommandeTableProps) {
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [category, setCategory] = useState('Tous')
  const [status, setStatus] = useState('Tous')
  const [commercial, setCommercial] = useState('Tous')
  const [visibleCount, setVisibleCount] = useState(10)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDebouncedSearch(search), 300)
    return () => window.clearTimeout(timeoutId)
  }, [search])

  useEffect(() => {
    setVisibleCount(10)
  }, [category, commercial, dateRange, debouncedSearch, status])

  const filteredRecords = useMemo(
    () => filterCommandes(records, debouncedSearch, category, status, dateRange, commercial),
    [records, debouncedSearch, category, status, dateRange, commercial]
  )
  const categoryOptions = ['Tous', 'GC', 'PME/PMI']
  const statusOptions = [...STATUS_OPTIONS.commande]
  const commercialOptions = useMemo(() => {
    const names = records
      .map((r) => safeStr(getField(r, ...CMD_FIELDS.commercialName), ''))
      .filter(Boolean)
    return ['Tous', ...Array.from(new Set(names)).sort()]
  }, [records])

  const thead = (
    <thead>
      <tr>
        <th>Entreprise</th>
        <th>Contact Client</th>
        <th>Commercial</th>
        <th>Catégorie</th>
        <th>Application</th>
        <th>Agence</th>
        <th>Date commande</th>
      </tr>
    </thead>
  )

  return (
    <div>
      <div className="table-toolbar">
        <div
          className="table-toolbar__left"
          style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', flex: 1 }}
        >
          <div style={{ flex: 1, minWidth: '200px' }}>
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Rechercher une entreprise, un contact ou un courriel"
            />
          </div>
          <FilterDropdown value={status} options={statusOptions} onChange={setStatus} ariaLabel="Filtrer par statut" />
          <FilterDropdown value={category} options={categoryOptions} onChange={setCategory} ariaLabel="Filtrer par catégorie" />
          <FilterDropdown value={commercial} options={commercialOptions} onChange={setCommercial} ariaLabel="Filtrer par attaché commercial" />
        </div>
        <div className="table-meta">{filteredRecords.length} résultat(s)</div>
      </div>

      {loading ? (
        <div className="table-wrap">
          <table className="data-table">
            {thead}
            <tbody>
              {Array.from({ length: 6 }).map((_, index) => (
                <tr key={index}>
                  <td><Skeleton height="18px" width="120px" /></td>
                  <td><Skeleton height="38px" width="150px" /></td>
                  <td><Skeleton height="18px" width="130px" /></td>
                  <td><Skeleton height="24px" width="80px" borderRadius="20px" /></td>
                  <td><Skeleton height="24px" width="100px" borderRadius="4px" /></td>
                  <td><Skeleton height="18px" width="90px" /></td>
                  <td><Skeleton height="18px" width="90px" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : filteredRecords.length === 0 ? (
        <EmptyState
          icon={Layers3}
          title="Aucune commande trouvée"
          description="Les commandes confirmées apparaîtront ici une fois synchronisées."
        />
      ) : (
        <>
          <div className="table-wrap">
            <table className="data-table">
              {thead}
              <tbody>
                {filteredRecords.slice(0, visibleCount).map((record) => {
                  const cat = safeStr(getField(record, ...CMD_FIELDS.categorie), '')
                  const isGC = cat === 'GC' || cat === 'Grand compte'
                  const rawApps = getField(record, ...CMD_FIELDS.application)
                  const appList: string[] = Array.isArray(rawApps)
                    ? rawApps.filter(Boolean)
                    : rawApps ? [String(rawApps)] : []
                  const commercialName = safeStr(getField(record, ...CMD_FIELDS.commercialName), '')
                  const commercialEmail = safeStr(getField(record, ...CMD_FIELDS.commercialEmail), '')
                  const phone = safeStr(getField(record, ...CMD_FIELDS.phone), '')
                  const contactEmail = safeStr(getField(record, ...CMD_FIELDS.contactEmail), '')

                  return (
                    <tr key={record.ID}>
                      {/* Entreprise */}
                      <td>
                        <button className="table-row-button" onClick={() => onSelect(record)}>
                          <div className="table-primary">{safeStr(getField(record, ...CMD_FIELDS.entreprise))}</div>
                        </button>
                      </td>

                      {/* Contact Client */}
                      <td>
                        <div className="table-primary">
                          {getDisplayName(getField(record, ...CMD_FIELDS.contact)) || 'Contact non renseigné'}
                        </div>
                        {contactEmail ? <div className="table-secondary">{contactEmail}</div> : null}
                        {phone ? <div className="table-secondary">{phone}</div> : null}
                      </td>

                      {/* Commercial */}
                      <td>
                        <div className="table-primary">{commercialName || commercialEmail || '—'}</div>
                        {commercialName && commercialEmail ? (
                          <div className="table-secondary">{commercialEmail}</div>
                        ) : null}
                      </td>

                      {/* Catégorie */}
                      <td>
                        {cat ? (
                          <span style={{
                            fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px',
                            background: isGC ? 'var(--accent-teal-light)' : 'var(--accent-amber-light)',
                            color: isGC ? 'var(--accent-teal)' : 'var(--accent-amber)',
                          }}>{cat}</span>
                        ) : <span className="table-secondary">—</span>}
                      </td>

                      {/* Application */}
                      <td>
                        {appList.length > 0 ? (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                            {appList.map((app, i) => {
                              const c = APP_COLORS[app] ?? { bg: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }
                              return (
                                <span key={i} style={{
                                  fontSize: '10px', fontWeight: 500, padding: '2px 6px',
                                  borderRadius: '3px', background: c.bg, color: c.color,
                                }}>{app.replace('Zoho ', '')}</span>
                              )
                            })}
                          </div>
                        ) : <span className="table-secondary">—</span>}
                      </td>

                      {/* Agence */}
                      <td>
                        <span className="table-secondary">{safeStr(getField(record, ...CMD_FIELDS.agence), '—')}</span>
                      </td>

                      {/* Date commande */}
                      <td>
                        <span className="table-secondary">{formatShortDate(safeStr(getField(record, ...CMD_FIELDS.dateCommande), ''))}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {visibleCount < filteredRecords.length ? (
            <div className="table-footer">
              <button className="ghost-button" onClick={() => setVisibleCount((count) => count + 10)}>
                Voir plus
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}
