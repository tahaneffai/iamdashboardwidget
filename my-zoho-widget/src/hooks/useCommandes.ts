/* Fetches confirmed orders and falls back to realistic mock data in local mode. */
import { useCallback, useEffect, useState } from 'react'
import { COMMANDE_STATUSES, FIELDS, REPORTS } from '../config/zohoConfig'
import { getAllRecords } from '../services/zohoService'
import type { Commande } from '../types/commande'
import { getStatusLabel } from '../utils/constants'

interface UseCommandesResult {
  data: Commande[]
  loading: boolean
  error: string | null
  isMock: boolean
  refresh: () => Promise<void>
}

const dayOffset = (daysAgo: number): string => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  date.setHours(9, 30, 0, 0)
  return date.toISOString()
}

const mockCommandes: Commande[] = [
  {
    ID: '800000000001',
    Nom_Attache_Commercial: 'Hicham El Idrissi',
    Date_de_commande: dayOffset(4),
    Courriel_Attache: 'hicham.elidrissi@bspcorp.ma',
    Categorie: 'GC',
    Nom_de_l_entreprise: 'Attijariwafa Bank',
    Contact_Prenom: 'Sara',
    Contact_Nom: 'Bennani',
    Agence_commerciale: 'Casablanca Centre',
    Email_contact: 's.bennani@attijariwafa.com',
    Ville: 'Casablanca',
    Secteur_d_activites: 'Finance',
    Telephone: '+212 661 27 45 88',
    Numero_Contact_Client: 'CLI-10293',
    Registre_du_commerce: 'RC-445992',
    NCLI: 'NCLI-778812',
    Application_souhaitee: ['Zoho CRM', 'Zoho Creator'],
    Nombre_licences: { CRM: 42, Creator: 15 },
    Statut_commande: COMMANDE_STATUSES.EN_ATTENTE,
    Details_personnalisation: 'Automatisation KYC et circuit de validation des dossiers.',
    Date_mise_en_service: dayOffset(30),
    Added_Time: dayOffset(4),
  },
  {
    ID: '800000000002',
    Nom_Attache_Commercial: 'Mouna El Amrani',
    Date_de_commande: dayOffset(9),
    Courriel_Attache: 'mouna.elamrani@bspcorp.ma',
    Categorie: 'PME/PMI',
    Nom_de_l_entreprise: 'Riad Horizon',
    Contact_Prenom: 'Khalid',
    Contact_Nom: 'Amrani',
    Agence_commerciale: 'Marrakech',
    Email_contact: 'khalid@riadhorizon.ma',
    Ville: 'Marrakech',
    Secteur_d_activites: 'Tourisme',
    Telephone: '+212 661 88 72 11',
    Numero_Contact_Client: 'CLI-20451',
    Registre_du_commerce: 'RC-118234',
    NCLI: 'NCLI-662100',
    Application_souhaitee: ['Zoho Workplace'],
    Nombre_licences: { Workplace: 25 },
    Statut_commande: COMMANDE_STATUSES.EN_ATTENTE,
    Details_personnalisation: 'Migration e-mail et gestion documentaire pour deux établissements.',
    Date_mise_en_service: dayOffset(21),
    Added_Time: dayOffset(9),
  },
  {
    ID: '800000000003',
    Nom_Attache_Commercial: 'Samir Tazi',
    Date_de_commande: dayOffset(17),
    Courriel_Attache: 'samir.tazi@bspcorp.ma',
    Categorie: 'GC',
    Nom_de_l_entreprise: 'OCP Services',
    Contact_Prenom: 'Fatima',
    Contact_Nom: 'Alaoui',
    Agence_commerciale: 'Rabat',
    Email_contact: 'fatima.alaoui@ocpgroup.ma',
    Ville: 'Rabat',
    Secteur_d_activites: 'Industrie',
    Telephone: '+212 662 05 11 75',
    Numero_Contact_Client: 'CLI-55811',
    Registre_du_commerce: 'RC-903313',
    NCLI: 'NCLI-930101',
    Application_souhaitee: ['Zoho One'],
    Nombre_licences: { ZohoOne: 120 },
    Statut_commande: COMMANDE_STATUSES.VALIDEE,
    Details_personnalisation: 'Déploiement global avec accompagnement adoption et intégration SI.',
    Date_mise_en_service: dayOffset(12),
    Added_Time: dayOffset(12),
  },
  {
    ID: '800000000004',
    Nom_Attache_Commercial: 'Nadia El Khatib',
    Date_de_commande: dayOffset(26),
    Courriel_Attache: 'nadia.elkhatib@bspcorp.ma',
    Categorie: 'PME/PMI',
    Nom_de_l_entreprise: 'Studio Tanger Retail',
    Contact_Prenom: 'Yassine',
    Contact_Nom: 'Kabbaj',
    Agence_commerciale: 'Tanger',
    Email_contact: 'y.kabbaj@studiotgr.ma',
    Ville: 'Tanger',
    Secteur_d_activites: 'Commerce',
    Telephone: '+212 662 34 77 15',
    Numero_Contact_Client: 'CLI-45110',
    Registre_du_commerce: 'RC-227612',
    NCLI: 'NCLI-331450',
    Application_souhaitee: ['Zoho Books', 'Zoho CRM'],
    Nombre_licences: { Books: 8, CRM: 6 },
    Statut_commande: COMMANDE_STATUSES.VALIDEE,
    Details_personnalisation: 'Suivi des ventes et rapprochement comptable des points de vente.',
    Date_mise_en_service: dayOffset(14),
    Added_Time: dayOffset(24),
  },
  {
    ID: '800000000005',
    Nom_Attache_Commercial: 'Othmane Chraibi',
    Date_de_commande: dayOffset(38),
    Courriel_Attache: 'othmane.chraibi@bspcorp.ma',
    Categorie: 'GC',
    Nom_de_l_entreprise: 'Maroc Telecom Entreprises',
    Contact_Prenom: 'Imane',
    Contact_Nom: 'Aouad',
    Agence_commerciale: 'Casablanca Nord',
    Email_contact: 'imane.aouad@iam.ma',
    Ville: 'Casablanca',
    Secteur_d_activites: 'Télécommunications',
    Telephone: '+212 662 53 89 44',
    Numero_Contact_Client: 'CLI-77881',
    Registre_du_commerce: 'RC-991102',
    NCLI: 'NCLI-443201',
    Application_souhaitee: ['Zoho Creator', 'Zoho Workplace'],
    Nombre_licences: { Creator: 30, Workplace: 60 },
    Statut_commande: COMMANDE_STATUSES.EN_COURS,
    Details_personnalisation: 'Portail de demandes internes avec messagerie collaborative.',
    Date_mise_en_service: dayOffset(10),
    Added_Time: dayOffset(38),
  },
  {
    ID: '800000000006',
    Nom_Attache_Commercial: 'Meriem Laghzaoui',
    Date_de_commande: dayOffset(51),
    Courriel_Attache: 'meriem.laghzaoui@bspcorp.ma',
    Categorie: 'PME/PMI',
    Nom_de_l_entreprise: 'Fès Industrie Textile',
    Contact_Prenom: 'Hafsa',
    Contact_Nom: 'Naciri',
    Agence_commerciale: 'Fès',
    Email_contact: 'hafsa.naciri@fit.ma',
    Ville: 'Fès',
    Secteur_d_activites: 'Industrie',
    Telephone: '+212 661 16 44 22',
    Numero_Contact_Client: 'CLI-33109',
    Registre_du_commerce: 'RC-451882',
    NCLI: 'NCLI-100811',
    Application_souhaitee: ['Zoho Books'],
    Nombre_licences: { Books: 12 },
    Statut_commande: COMMANDE_STATUSES.EN_COURS,
    Details_personnalisation: 'Structuration du cycle achat-fournisseur et analytique comptable.',
    Date_mise_en_service: dayOffset(20),
    Added_Time: dayOffset(51),
  },
  {
    ID: '800000000007',
    Nom_Attache_Commercial: 'Younes Bakkali',
    Date_de_commande: dayOffset(63),
    Courriel_Attache: 'younes.bakkali@bspcorp.ma',
    Categorie: 'GC',
    Nom_de_l_entreprise: 'Inwi Corporate',
    Contact_Prenom: 'Leila',
    Contact_Nom: 'Mansouri',
    Agence_commerciale: 'Rabat',
    Email_contact: 'leila.mansouri@inwi.ma',
    Ville: 'Rabat',
    Secteur_d_activites: 'Télécommunications',
    Telephone: '+212 662 99 10 60',
    Numero_Contact_Client: 'CLI-55018',
    Registre_du_commerce: 'RC-651002',
    NCLI: 'NCLI-778300',
    Application_souhaitee: ['Zoho CRM', 'Zoho One'],
    Nombre_licences: { CRM: 35, ZohoOne: 80 },
    Statut_commande: COMMANDE_STATUSES.LIVREE,
    Details_personnalisation: 'Unification du pipeline commercial avec reporting multi-direction.',
    Date_mise_en_service: dayOffset(16),
    Added_Time: dayOffset(63),
  },
  {
    ID: '800000000008',
    Nom_Attache_Commercial: 'Amina Chraibi',
    Date_de_commande: dayOffset(82),
    Courriel_Attache: 'amina.chraibi@bspcorp.ma',
    Categorie: 'PME/PMI',
    Nom_de_l_entreprise: 'Oujda Mobility',
    Contact_Prenom: 'Mehdi',
    Contact_Nom: 'Zahir',
    Agence_commerciale: 'Oujda',
    Email_contact: 'mehdi.zahir@oujdamobility.ma',
    Ville: 'Oujda',
    Secteur_d_activites: 'Transport',
    Telephone: '+212 661 10 10 10',
    Numero_Contact_Client: 'CLI-22001',
    Registre_du_commerce: 'RC-22001',
    NCLI: 'NCLI-22001',
    Application_souhaitee: ['Zoho Books'],
    Nombre_licences: { Books: 7 },
    Statut_commande: COMMANDE_STATUSES.ANNULEE,
    Details_personnalisation: 'Suivi simple des ventes et rapprochement financier.',
    Date_mise_en_service: dayOffset(73),
    Added_Time: dayOffset(82),
  },
]

const normalizeStringArray = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === 'string')
  if (typeof value === 'string' && value.length > 0) {
    return value.split(',').map((item) => item.trim())
  }
  return []
}

const normalizeLicences = (value: unknown): Commande['Nombre_licences'] => {
  if (typeof value === 'string') return value
  if (typeof value !== 'object' || value === null) return {}
  const licences = value as Record<string, unknown>
  return Object.fromEntries(
    Object.entries(licences).map(([key, qty]) => [key, typeof qty === 'number' ? qty : Number(qty) || 0])
  )
}

const readField = (record: Record<string, unknown>, ...keys: string[]) => {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) return record[key]
  }
  return undefined
}

const normalizeCommande = (record: Record<string, unknown>): Commande => {
  const principalContact = readField(record, FIELDS.CMD.CONTACT_FULL)
  const contactRecord =
    typeof principalContact === 'object' && principalContact !== null
      ? (principalContact as Record<string, unknown>)
      : null
  const status =
    getStatusLabel(String(readField(record, FIELDS.CMD.STATUT) ?? '').trim() || COMMANDE_STATUSES.EN_ATTENTE, 'commande')

  return {
    ID: String(record.ID ?? ''),
    Nom_Attache_Commercial: String(readField(record, FIELDS.CMD.ATTACHE_NOM) ?? ''),
    Date_de_commande: String(readField(record, FIELDS.CMD.DATE_COMMANDE) ?? ''),
    Courriel_Attache: String(readField(record, FIELDS.CMD.ATTACHE_EMAIL) ?? ''),
    Categorie: String(readField(record, FIELDS.CMD.CATEGORIE) ?? ''),
    Nom_de_l_entreprise: String(readField(record, FIELDS.CMD.ENTREPRISE) ?? ''),
    Contact_Prenom: String(readField(record, FIELDS.CMD.CONTACT_PRENOM) ?? contactRecord?.first_name ?? ''),
    Contact_Nom: String(readField(record, FIELDS.CMD.CONTACT_NOM) ?? contactRecord?.last_name ?? ''),
    Agence_commerciale: String(readField(record, FIELDS.CMD.AGENCE) ?? ''),
    Email_contact: String(readField(record, FIELDS.CMD.EMAIL) ?? ''),
    Ville: String(readField(record, FIELDS.CMD.VILLE) ?? ''),
    Secteur_d_activites: String(readField(record, FIELDS.CMD.SECTEUR) ?? ''),
    Telephone: String(readField(record, FIELDS.CMD.TELEPHONE) ?? ''),
    Numero_Contact_Client: String(readField(record, FIELDS.CMD.NUM_CLIENT) ?? ''),
    Registre_du_commerce: String(readField(record, FIELDS.CMD.REGISTRE) ?? ''),
    NCLI: String(readField(record, FIELDS.CMD.NCLI) ?? ''),
    Application_souhaitee: normalizeStringArray(readField(record, FIELDS.CMD.APPS)),
    Nombre_licences: normalizeLicences(readField(record, FIELDS.CMD.LICENCES)),
    Statut_commande: status,
    Details_personnalisation: String(readField(record, FIELDS.CMD.PERSONNALISATION) ?? ''),
    Date_mise_en_service: String(readField(record, FIELDS.CMD.DATE_SERVICE) ?? ''),
    Added_Time: String(readField(record, 'Added_Time', FIELDS.CMD.DATE_COMMANDE) ?? ''),
    ...record,
  }
}

export default function useCommandes(): UseCommandesResult {
  const [data, setData] = useState<Commande[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isMock, setIsMock] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const records = await getAllRecords(REPORTS.COMMANDES)
      const normalized = records.map(normalizeCommande)

      // TEMPORARY DEBUG — remove after confirming licence field name
      if (normalized.length > 0) {
        const first = normalized[0] as Record<string, unknown>
        console.log('🔍 COMMANDE — looking for LICENSE field:')
        Object.entries(first).forEach(([key, value]) => {
          const k = key.toLowerCase()
          if (k.includes('licen') || k.includes('nombre') || k.includes('qty') || k.includes('quantit')) {
            console.log(`   ✅ "${key}" =`, value)
          }
        })
        console.log('🔍 ALL COMMANDE KEYS:', Object.keys(first))
      }

      setData(normalized)
      setIsMock(false)
    } catch (caughtError) {
      console.warn('Falling back to mock commandes:', caughtError)
      setData(mockCommandes)
      setIsMock(true)
      setError('Mode local actif: affichage des commandes simulées.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return { data, loading, error, isMock, refresh }
}

