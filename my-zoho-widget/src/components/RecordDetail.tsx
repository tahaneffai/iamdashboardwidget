/* Slide-over panel showing a clean label/value layout for the selected record. */
import { useEffect } from 'react'
import { X } from 'lucide-react'
import type { Commande } from '../types/commande'
import type { Precommande } from '../types/precommande'
import { formatLongDate, formatShortDateTime } from '../utils/formatDate'
import { getCommandeContactName, getPrecommandeContactName, normalizeApplications, parseLicences } from '../utils/filters'
import AppPill from './AppPill'
import StatusBadge from './StatusBadge'

export type RecordSelection =
  | { mode: 'precommande'; record: Precommande }
  | { mode: 'commande'; record: Commande }

interface RecordDetailProps {
  selection: RecordSelection | null
  onClose: () => void
}

const renderPlainValue = (value: string | number | undefined): string => {
  if (typeof value === 'number') return String(value)
  if (typeof value === 'string' && value.trim().length > 0) return value
  return 'Non renseigné'
}

const preFields: Array<[string, (record: Precommande) => string | undefined]> = [
  ['Contact', (record) => getPrecommandeContactName(record)],
  ['Courriel', (record) => record.Courriel_de_contact],
  ['Téléphone', (record) => record.Telephone_du_contact],
  ['Catégorie', (record) => record.Categorie_clients],
  ['Application', (record) => record.Type_application],
  ['Secteur', (record) => record.Secteur_d_activite],
  ['Intégration', (record) => record.Besoins_d_integration],
  ['Disponibilité 1', (record) => (record.Disponibilite_1 ? formatShortDateTime(record.Disponibilite_1) : 'Non renseigné')],
  ['Disponibilité 2', (record) => (record.Disponibilite_2 ? formatShortDateTime(record.Disponibilite_2) : 'Non renseigné')],
  ['Enjeu', (record) => record.Principal_enjeu],
  ['Date de soumission', (record) => formatLongDate(record.Added_Time)],
]

const cmdFields: Array<[string, (record: Commande) => string | undefined]> = [
  ['Contact', (record) => getCommandeContactName(record)],
  ['Courriel contact', (record) => record.Email_contact],
  ['Attaché commercial', (record) => record.Nom_Attache_Commercial],
  ['Courriel attaché', (record) => record.Courriel_Attache],
  ['Catégorie', (record) => record.Categorie],
  ['Agence', (record) => record.Agence_commerciale],
  ['Ville', (record) => record.Ville],
  ['Secteur', (record) => record.Secteur_d_activites],
  ['Téléphone', (record) => record.Telephone],
  ['N° client', (record) => record.Numero_Contact_Client],
  ['Registre', (record) => record.Registre_du_commerce],
  ['NCLI', (record) => record.NCLI],
  ['Détails', (record) => record.Details_personnalisation],
  ['Date de commande', (record) => formatLongDate(record.Date_de_commande)],
  ['Mise en service', (record) => formatLongDate(record.Date_mise_en_service)],
  ['Date de soumission', (record) => formatLongDate(record.Added_Time)],
]

export default function RecordDetail({ selection, onClose }: RecordDetailProps) {
  useEffect(() => {
    if (!selection) return undefined

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, selection])

  if (!selection) return null

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer-panel" onClick={(event) => event.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h3 className="drawer-title">{selection.record.Nom_de_l_entreprise}</h3>
            <div className="drawer-subtitle">
              {selection.mode === 'precommande' ? 'Détail de la pré-commande' : 'Détail de la commande'}
            </div>
            <div style={{ marginTop: 10 }}>
              <StatusBadge
                status={selection.mode === 'precommande' ? selection.record.Statut : selection.record.Statut_commande}
                kind={selection.mode === 'precommande' ? 'precommande' : 'commande'}
              />
            </div>
          </div>
          <button className="ghost-button" onClick={onClose} aria-label="Fermer">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-grid">
          {selection.mode === 'precommande'
            ? preFields.map(([label, getter]) => (
                <div className="drawer-field" key={label}>
                  <span className="drawer-label">{label}</span>
                  <div>{renderPlainValue(getter(selection.record))}</div>
                </div>
              ))
            : (
                <>
                  {cmdFields.map(([label, getter]) => (
                    <div className="drawer-field" key={label}>
                      <span className="drawer-label">{label}</span>
                      <div>{renderPlainValue(getter(selection.record))}</div>
                    </div>
                  ))}
                  <div className="drawer-field">
                    <span className="drawer-label">Applications</span>
                    <div className="app-pill-list">
                      {normalizeApplications(selection.record.Application_souhaitee).map((application) => (
                        <AppPill key={application} label={application} />
                      ))}
                    </div>
                  </div>
                  <div className="drawer-field">
                    <span className="drawer-label">Répartition des licences</span>
                    <table className="license-table">
                      <tbody>
                        {Object.entries(parseLicences(selection.record.Nombre_licences)).map(([application, quantity]) => (
                          <tr key={application}>
                            <td>{application}</td>
                            <td>{quantity}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
        </div>
      </aside>
    </div>
  )
}