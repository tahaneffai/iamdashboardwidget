/* Interactive table for pre-orders with search, category filter, status filter, and paging. */
import { useEffect, useMemo, useState } from 'react'
import { Inbox } from 'lucide-react'
import type { DateRange } from '../types/dashboard'
import type { Precommande } from '../types/precommande'
import { getDisplayName, getField, PRE_FIELDS, safeStr } from '../utils/fieldHelpers'
import { formatDisponibilite, formatRelativeDate } from '../utils/formatDate'
import { getStatusLabel, STATUS_OPTIONS } from '../utils/constants'
import { filterPrecommandes } from '../utils/filters'
import EmptyState from './EmptyState'
import FilterDropdown from './FilterDropdown'
import SearchBar from './SearchBar'
import Skeleton from './Skeleton'
import StatusBadge from './StatusBadge'

interface PrecommandeTableProps {
  records: Precommande[]
  loading: boolean
  dateRange: DateRange
  onSelect: (record: Precommande) => void
}

const APP_COLORS: Record<string, { bg: string; color: string }> = {
  'Zoho CRM':       { bg: 'var(--accent-teal-light)',   color: 'var(--accent-teal)' },
  'Zoho Creator':   { bg: 'var(--accent-purple-light)', color: 'var(--accent-purple)' },
  'Zoho Books':     { bg: 'var(--accent-amber-light)',  color: 'var(--accent-amber)' },
  'Zoho One':       { bg: 'var(--accent-blue-light)',   color: 'var(--accent-blue)' },
  'Zoho Workplace': { bg: 'var(--accent-coral-light)',  color: 'var(--accent-coral)' },
}

export default function PrecommandeTable({
  records,
  loading,
  dateRange,
  onSelect,
}: PrecommandeTableProps) {
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [category, setCategory] = useState('Tous')
  const [status, setStatus] = useState('Tous')
  const [visibleCount, setVisibleCount] = useState(10)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setDebouncedSearch(search), 300)
    return () => window.clearTimeout(timeoutId)
  }, [search])

  useEffect(() => {
    setVisibleCount(10)
  }, [category, dateRange, debouncedSearch, status])

  const filteredRecords = useMemo(
    () => filterPrecommandes(records, debouncedSearch, category, status, dateRange),
    [records, debouncedSearch, category, status, dateRange]
  )
  const categoryOptions = ['Tous', 'Grand compte', 'PME']
  const statusOptions = [...STATUS_OPTIONS.precommande]

  const thead = (
    <thead>
      <tr>
        <th>Entreprise</th>
        <th>Contact Client</th>
        <th>Catégorie</th>
        <th>Application</th>
        <th>Statut</th>
        <th className="col-secteur">Secteur</th>
        <th>Disponibilités</th>
        <th>Date</th>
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
                  <td><Skeleton height="38px" width="160px" /></td>
                  <td><Skeleton height="24px" width="90px" borderRadius="20px" /></td>
                  <td><Skeleton height="24px" width="80px" borderRadius="4px" /></td>
                  <td><Skeleton height="28px" width="108px" borderRadius="999px" /></td>
                  <td className="col-secteur"><Skeleton height="18px" width="88px" /></td>
                  <td><Skeleton height="36px" width="120px" /></td>
                  <td><Skeleton height="18px" width="78px" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : filteredRecords.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="Aucune pré-commande trouvée"
          description="Ajustez vos filtres ou attendez les prochains leads entrants."
        />
      ) : (
        <>
          <div className="table-wrap">
            <table className="data-table">
              {thead}
              <tbody>
                {filteredRecords.slice(0, visibleCount).map((record) => {
                  const cat = safeStr(getField(record, ...PRE_FIELDS.categorie), '')
                  const isGC = cat === 'Grand compte' || cat === 'GC'
                  const app = safeStr(getField(record, ...PRE_FIELDS.application), '')
                  const appStyle = APP_COLORS[app]
                  const d1 = getField(record, ...PRE_FIELDS.dispo1)
                  const d2 = getField(record, ...PRE_FIELDS.dispo2)
                  const phone = safeStr(getField(record, ...PRE_FIELDS.phone), '')
                  const email = safeStr(getField(record, ...PRE_FIELDS.email), '')

                  return (
                    <tr key={record.ID}>
                      {/* Entreprise */}
                      <td>
                        <button className="table-row-button" onClick={() => onSelect(record)}>
                          <div className="table-primary">{safeStr(getField(record, ...PRE_FIELDS.entreprise))}</div>
                        </button>
                      </td>

                      {/* Contact Client */}
                      <td>
                        <div className="table-primary">
                          {getDisplayName(getField(record, ...PRE_FIELDS.contact)) || 'Contact non renseigné'}
                        </div>
                        {email ? <div className="table-secondary">{email}</div> : null}
                        {phone ? <div className="table-secondary">{phone}</div> : null}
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
                        {app ? (
                          <span style={{
                            fontSize: '11px', fontWeight: 500, padding: '2px 8px', borderRadius: '4px',
                            background: appStyle?.bg ?? 'var(--bg-tertiary)',
                            color: appStyle?.color ?? 'var(--text-secondary)',
                          }}>{app.replace('Zoho ', '')}</span>
                        ) : <span className="table-secondary">—</span>}
                      </td>

                      {/* Statut */}
                      <td>
                        <StatusBadge status={record.Statut || getStatusLabel('', 'precommande')} kind="precommande" />
                      </td>

                      {/* Secteur */}
                      <td className="col-secteur">
                        <span className="table-secondary">{safeStr(getField(record, ...PRE_FIELDS.secteur), '—')}</span>
                      </td>

                      {/* Disponibilités */}
                      <td>
                        {d1 || d2 ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            {d1 ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                                <span style={{ width: '16px', height: '16px', borderRadius: '3px', background: 'var(--accent-teal-light)', color: 'var(--accent-teal)', fontSize: '8px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>1</span>
                                {formatDisponibilite(String(d1))}
                              </div>
                            ) : null}
                            {d2 ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                                <span style={{ width: '16px', height: '16px', borderRadius: '3px', background: 'var(--accent-blue-light)', color: 'var(--accent-blue)', fontSize: '8px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>2</span>
                                {formatDisponibilite(String(d2))}
                              </div>
                            ) : null}
                          </div>
                        ) : <span className="table-secondary">—</span>}
                      </td>

                      {/* Date */}
                      <td>
                        <span className="table-secondary">{formatRelativeDate(safeStr(getField(record, ...PRE_FIELDS.addedTime), ''))}</span>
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
