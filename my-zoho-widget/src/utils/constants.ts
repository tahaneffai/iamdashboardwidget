/* Shared dashboard labels, color tokens, field metadata, and canonical status mapping. */
import { COMMANDE_STATUSES, PRECOMMANDE_STATUSES, STATUS_COLORS } from '../config/zohoConfig'
import type { Commande } from '../types/commande'
import type { Precommande } from '../types/precommande'

export const APP_SEQUENCE = [
  'Zoho CRM',
  'Zoho Creator',
  'Zoho Books',
  'Zoho One',
  'Zoho Workplace',
] as const

export type ZohoAppName = (typeof APP_SEQUENCE)[number]

export const APP_CONFIG: Record<
  ZohoAppName,
  { color: string; lightColor: string; shortLabel: string }
> = {
  'Zoho CRM': {
    color: 'var(--accent-teal)',
    lightColor: 'var(--accent-teal-light)',
    shortLabel: 'CRM',
  },
  'Zoho Creator': {
    color: 'var(--accent-purple)',
    lightColor: 'var(--accent-purple-light)',
    shortLabel: 'Creator',
  },
  'Zoho Books': {
    color: 'var(--accent-amber)',
    lightColor: 'var(--accent-amber-light)',
    shortLabel: 'Books',
  },
  'Zoho One': {
    color: 'var(--accent-blue)',
    lightColor: 'var(--accent-blue-light)',
    shortLabel: 'One',
  },
  'Zoho Workplace': {
    color: 'var(--accent-coral)',
    lightColor: 'var(--accent-coral-light)',
    shortLabel: 'Workplace',
  },
}

export const DATE_RANGE_OPTIONS = [
  { label: '7 jours', value: 7 },
  { label: '30 jours', value: 30 },
  { label: '90 jours', value: 90 },
  { label: 'Tout', value: 'all' },
] as const

export type DateRangeValue = (typeof DATE_RANGE_OPTIONS)[number]['value']

export const PRECOMMANDE_CATEGORIES = ['Tous', 'Grand compte', 'PME'] as const
export const COMMANDE_CATEGORIES = ['Tous', 'GC', 'PME/PMI'] as const

export type StatusKind = 'precommande' | 'commande'

export const STATUS_MAP = {
  precommande: {
    [PRECOMMANDE_STATUSES.NOUVEAU]: ['nouveau', 'new', 'received', 'lead', 'reçu', 'recu'],
    [PRECOMMANDE_STATUSES.EN_COURS]: ['en cours', 'in progress', 'processing', 'pending', 'en attente'],
    [PRECOMMANDE_STATUSES.QUALIFIE]: ['qualifié', 'qualifie', 'qualified', 'approved', 'approuvé', 'approuve'],
    [PRECOMMANDE_STATUSES.CONVERTI]: ['converti', 'converted', 'completed', 'terminé', 'termine'],
    [PRECOMMANDE_STATUSES.ANNULE]: ['annulé', 'annule', 'cancelled', 'canceled', 'rejected', 'rejeté', 'rejete'],
  },
  commande: {
    'En attente': ['en attente', 'pending', 'en cours', 'in progress', 'processing', 'received', 'reçu', 'recu'],
    'Approuvé': ['validée', 'validee', 'approved', 'validated', 'approuvé', 'approuve'],
    'Terminé': ['livrée', 'livree', 'delivered', 'completed', 'terminé', 'termine'],
    'Rejeté': ['annulée', 'annulee', 'cancelled', 'canceled', 'rejected', 'rejeté', 'rejete'],
  },
} as const

const DEFAULT_STATUS_STYLE = {
  color: 'var(--text-secondary)',
  bg: 'var(--bg-secondary)',
  dot: 'var(--text-tertiary)',
}

const normalizeStatus = (value: string): string => value.trim().toLowerCase()

const resolveCanonicalStatus = (status: string, kind?: StatusKind): string | null => {
  const normalized = normalizeStatus(status)
  if (!normalized) return null

  const kinds: StatusKind[] = kind ? [kind] : ['precommande', 'commande']

  for (const currentKind of kinds) {
    const entries = Object.entries(STATUS_MAP[currentKind]) as Array<[string, readonly string[]]>
    for (const [label, aliases] of entries) {
      if (normalizeStatus(label) === normalized || aliases.includes(normalized)) {
        return label
      }
    }
  }

  return null
}

export const getStatusLabel = (status: string, kind?: StatusKind): string => {
  const canonical = resolveCanonicalStatus(status, kind)
  if (canonical) return canonical
  return status.trim() || 'Non renseigné'
}

export const getStatusStyle = (status: string, kind?: StatusKind) => {
  const label = getStatusLabel(status, kind)
  return STATUS_COLORS[label] ?? DEFAULT_STATUS_STYLE
}

export const STATUS_OPTIONS = {
  precommande: ['Tous', ...Object.keys(STATUS_MAP.precommande)],
  commande: ['Tous', ...Object.keys(STATUS_MAP.commande)],
} as const

export const PRECOMMANDE_FIELD_LABELS: Record<keyof Precommande, string> = {
  ID: 'Identifiant',
  Statut: 'Statut',
  Nom_de_l_entreprise: "Nom de l'entreprise",
  Nom_complet_du_contact: 'Nom complet du contact',
  Taille_de_l_entreprise: "Taille de l'entreprise",
  Courriel_de_contact: 'Courriel de contact',
  Telephone_du_contact: 'Téléphone du contact',
  Secteur_d_activite: "Secteur d'activité",
  Besoins_d_integration: "Besoins d'intégration",
  Type_application: 'Application demandée',
  Categorie_clients: 'Catégorie client',
  Disponibilite_1: 'Disponibilité 1',
  Disponibilite_2: 'Disponibilité 2',
  Principal_enjeu: 'Principal enjeu',
  Added_Time: 'Date de soumission',
}

export const COMMANDE_FIELD_LABELS: Record<keyof Commande, string> = {
  ID: 'Identifiant',
  Statut_commande: 'Statut',
  Nom_Attache_Commercial: "Attaché commercial",
  Date_de_commande: 'Date de commande',
  Courriel_Attache: "Courriel de l'attaché",
  Categorie: 'Catégorie',
  Nom_de_l_entreprise: "Nom de l'entreprise",
  Contact_Prenom: 'Prénom du contact',
  Contact_Nom: 'Nom du contact',
  Agence_commerciale: 'Agence commerciale',
  Email_contact: 'Adresse e-mail',
  Ville: 'Ville',
  Secteur_d_activites: "Secteur d'activités",
  Telephone: 'Téléphone',
  Numero_Contact_Client: 'Numéro de contact client',
  Registre_du_commerce: 'Registre du commerce',
  NCLI: 'NCLI',
  Application_souhaitee: 'Applications souhaitées',
  Nombre_licences: 'Nombre de licences',
  Details_personnalisation: 'Besoins de personnalisation',
  Date_mise_en_service: 'Date de mise en service',
  Added_Time: 'Date de soumission',
}

export const PRECOMMANDE_REPORT_NAME = 'Liste_de_pr_commandes_widget'
export const COMMANDE_REPORT_NAME = 'Liste_commandes_Zoho_apps_widget'
