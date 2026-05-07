/* Fetches pre-order records and falls back to realistic mock data in local mode. */
import { useCallback, useEffect, useState } from 'react'
import { FIELDS, PRECOMMANDE_STATUSES, REPORTS } from '../config/zohoConfig'
import { getAllRecords } from '../services/zohoService'
import type { Precommande } from '../types/precommande'
import { getStatusLabel } from '../utils/constants'

interface UsePrecommandesResult {
  data: Precommande[]
  loading: boolean
  error: string | null
  isMock: boolean
  refresh: () => Promise<void>
}

const dayOffset = (daysAgo: number, hour: number): string => {
  const date = new Date()
  date.setDate(date.getDate() - daysAgo)
  date.setHours(hour, 15, 0, 0)
  return date.toISOString()
}

const mockPrecommandes: Precommande[] = [
  {
    ID: '900000000001',
    Nom_de_l_entreprise: 'Groupe Addoha',
    Nom_complet_du_contact: { first_name: 'Youssef', last_name: 'Benali' },
    Taille_de_l_entreprise: '201-500',
    Courriel_de_contact: 'youssef.benali@groupeaddoha.ma',
    Telephone_du_contact: '+212 661 22 45 10',
    Secteur_d_activite: 'Immobilier',
    Besoins_d_integration: 'Oui',
    Type_application: 'Zoho CRM',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.NOUVEAU,
    Disponibilite_1: dayOffset(2, 10),
    Disponibilite_2: dayOffset(1, 15),
    Principal_enjeu: 'Structurer le suivi commercial multi-agences et réduire les délais de relance.',
    Added_Time: dayOffset(3, 9),
  },
  {
    ID: '900000000002',
    Nom_de_l_entreprise: 'Attijariwafa Bank',
    Nom_complet_du_contact: { first_name: 'Sara', last_name: 'Idrissi' },
    Taille_de_l_entreprise: '500+',
    Courriel_de_contact: 'sara.idrissi@attijariwafa.ma',
    Telephone_du_contact: '+212 661 34 88 12',
    Secteur_d_activite: 'Finance',
    Besoins_d_integration: 'Oui',
    Type_application: 'Zoho One',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.NOUVEAU,
    Disponibilite_1: dayOffset(7, 11),
    Disponibilite_2: dayOffset(6, 16),
    Principal_enjeu: 'Centraliser les opérations internes et connecter le CRM au back-office.',
    Added_Time: dayOffset(6, 14),
  },
  {
    ID: '900000000003',
    Nom_de_l_entreprise: 'OCP Group',
    Nom_complet_du_contact: { first_name: 'Karim', last_name: 'Tazi' },
    Taille_de_l_entreprise: '500+',
    Courriel_de_contact: 'karim.tazi@ocpgroup.ma',
    Telephone_du_contact: '+212 661 52 30 77',
    Secteur_d_activite: 'Industrie',
    Besoins_d_integration: 'Non',
    Type_application: 'Zoho Creator',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.NOUVEAU,
    Disponibilite_1: dayOffset(5, 14),
    Disponibilite_2: dayOffset(4, 10),
    Principal_enjeu: 'Construire un portail de demandes internes et automatiser les validations.',
    Added_Time: dayOffset(7, 13),
  },
  {
    ID: '900000000004',
    Nom_de_l_entreprise: 'Inwi',
    Nom_complet_du_contact: { first_name: 'Fatima', last_name: 'Alaoui' },
    Taille_de_l_entreprise: '201-500',
    Courriel_de_contact: 'fatima.alaoui@inwi.ma',
    Telephone_du_contact: '+212 661 63 70 11',
    Secteur_d_activite: 'Télécommunications',
    Besoins_d_integration: 'Oui',
    Type_application: 'Zoho Workplace',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.EN_COURS,
    Disponibilite_1: dayOffset(12, 9),
    Disponibilite_2: dayOffset(10, 13),
    Principal_enjeu: 'Améliorer la collaboration inter-sites et la circulation documentaire.',
    Added_Time: dayOffset(11, 8),
  },
  {
    ID: '900000000005',
    Nom_de_l_entreprise: 'Label\'Vie',
    Nom_complet_du_contact: { first_name: 'Nadia', last_name: 'Berrada' },
    Taille_de_l_entreprise: '51-200',
    Courriel_de_contact: 'nadia.berrada@labelvie.ma',
    Telephone_du_contact: '+212 662 10 44 98',
    Secteur_d_activite: 'Commerce',
    Besoins_d_integration: 'Oui',
    Type_application: 'Zoho Books',
    Categorie_clients: 'PME',
    Statut: PRECOMMANDE_STATUSES.EN_COURS,
    Disponibilite_1: dayOffset(14, 10),
    Disponibilite_2: dayOffset(16, 16),
    Principal_enjeu: 'Uniformiser le suivi financier et les validations comptables multi-entités.',
    Added_Time: dayOffset(15, 11),
  },
  {
    ID: '900000000006',
    Nom_de_l_entreprise: 'Cosumar',
    Nom_complet_du_contact: { first_name: 'Amine', last_name: 'Sbai' },
    Taille_de_l_entreprise: '201-500',
    Courriel_de_contact: 'amine.sbai@cosumar.ma',
    Telephone_du_contact: '+212 662 89 11 32',
    Secteur_d_activite: 'Agroalimentaire',
    Besoins_d_integration: 'Non',
    Type_application: 'Zoho CRM',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.EN_COURS,
    Disponibilite_1: dayOffset(20, 9),
    Disponibilite_2: dayOffset(19, 15),
    Principal_enjeu: 'Améliorer la visibilité sur les leads magasins et le pipeline B2B.',
    Added_Time: dayOffset(21, 12),
  },
  {
    ID: '900000000007',
    Nom_de_l_entreprise: 'Groupe Addoha',
    Nom_complet_du_contact: { first_name: 'Leila', last_name: 'Mansouri' },
    Taille_de_l_entreprise: '201-500',
    Courriel_de_contact: 'leila.mansouri@addoha.ma',
    Telephone_du_contact: '+212 662 23 41 55',
    Secteur_d_activite: 'Immobilier',
    Besoins_d_integration: 'Oui',
    Type_application: 'Zoho Creator',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.QUALIFIE,
    Disponibilite_1: dayOffset(27, 11),
    Disponibilite_2: dayOffset(25, 14),
    Principal_enjeu: 'Créer des workflows internes pour les demandes d\'activation et de support.',
    Added_Time: dayOffset(29, 10),
  },
  {
    ID: '900000000008',
    Nom_de_l_entreprise: 'BMCE Bank',
    Nom_complet_du_contact: { first_name: 'Omar', last_name: 'Cherkaoui' },
    Taille_de_l_entreprise: '201-500',
    Courriel_de_contact: 'omar.cherkaoui@bmcebank.ma',
    Telephone_du_contact: '+212 661 94 73 60',
    Secteur_d_activite: 'Finance',
    Besoins_d_integration: 'Non',
    Type_application: 'Zoho Workplace',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.QUALIFIE,
    Disponibilite_1: dayOffset(32, 13),
    Disponibilite_2: dayOffset(31, 9),
    Principal_enjeu: 'Remplacer des outils disparates par un environnement collaboratif unique.',
    Added_Time: dayOffset(35, 15),
  },
  {
    ID: '900000000009',
    Nom_de_l_entreprise: 'Managem',
    Nom_complet_du_contact: { first_name: 'Salma', last_name: 'El Fassi' },
    Taille_de_l_entreprise: '201-500',
    Courriel_de_contact: 'salma.elfassi@managemgroup.com',
    Telephone_du_contact: '+212 662 67 18 25',
    Secteur_d_activite: 'Industrie',
    Besoins_d_integration: 'Oui',
    Type_application: 'Zoho One',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.CONVERTI,
    Disponibilite_1: dayOffset(41, 10),
    Disponibilite_2: dayOffset(40, 14),
    Principal_enjeu: 'Piloter les demandes internes et centraliser les opérations front-to-back.',
    Added_Time: dayOffset(42, 11),
  },
  {
    ID: '900000000010',
    Nom_de_l_entreprise: 'Lydec',
    Nom_complet_du_contact: { first_name: 'Meryem', last_name: 'Lahlou' },
    Taille_de_l_entreprise: '51-200',
    Courriel_de_contact: 'meryem.lahlou@lydec.ma',
    Telephone_du_contact: '+212 662 11 02 84',
    Secteur_d_activite: 'Énergie',
    Besoins_d_integration: 'Oui',
    Type_application: 'Zoho Books',
    Categorie_clients: 'PME',
    Statut: PRECOMMANDE_STATUSES.CONVERTI,
    Disponibilite_1: dayOffset(57, 16),
    Disponibilite_2: dayOffset(56, 10),
    Principal_enjeu: 'Automatiser la facturation terrain et le suivi des interventions.',
    Added_Time: dayOffset(58, 9),
  },
  {
    ID: '900000000011',
    Nom_de_l_entreprise: 'ONCF',
    Nom_complet_du_contact: { first_name: 'Rachid', last_name: 'El Fassi' },
    Taille_de_l_entreprise: '500+',
    Courriel_de_contact: 'rachid.elfassi@oncf.ma',
    Telephone_du_contact: '+212 662 81 55 20',
    Secteur_d_activite: 'Transport',
    Besoins_d_integration: 'Oui',
    Type_application: 'Zoho Creator',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.CONVERTI,
    Disponibilite_1: dayOffset(72, 9),
    Disponibilite_2: dayOffset(70, 15),
    Principal_enjeu: 'Digitaliser les demandes internes et les flux d\'exploitation.',
    Added_Time: dayOffset(75, 10),
  },
  {
    ID: '900000000012',
    Nom_de_l_entreprise: 'Wafa Assurance',
    Nom_complet_du_contact: { first_name: 'Salma', last_name: 'Benjelloun' },
    Taille_de_l_entreprise: '201-500',
    Courriel_de_contact: 'salma.benjelloun@wafaassurance.ma',
    Telephone_du_contact: '+212 662 77 51 08',
    Secteur_d_activite: 'Assurance',
    Besoins_d_integration: 'Non',
    Type_application: 'Zoho CRM',
    Categorie_clients: 'Grand compte',
    Statut: PRECOMMANDE_STATUSES.ANNULE,
    Disponibilite_1: dayOffset(84, 14),
    Disponibilite_2: dayOffset(82, 11),
    Principal_enjeu: 'Refondre le suivi commercial sans dépendance à des feuilles de calcul.',
    Added_Time: dayOffset(86, 13),
  },
]

const readField = (record: Record<string, unknown>, ...keys: string[]) => {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null) return record[key]
  }
  return undefined
}

const normalizeContact = (contact: unknown): Precommande['Nom_complet_du_contact'] => {
  if (typeof contact === 'string') return contact
  if (typeof contact === 'object' && contact !== null) {
    const firstName = typeof (contact as { first_name?: unknown }).first_name === 'string' ? (contact as { first_name: string }).first_name : ''
    const lastName = typeof (contact as { last_name?: unknown }).last_name === 'string' ? (contact as { last_name: string }).last_name : ''
    return { first_name: firstName, last_name: lastName }
  }
  return ''
}

const normalizePrecommande = (record: Record<string, unknown>): Precommande => {
  const rawStatus = String(readField(record, FIELDS.PRE.STATUT) ?? '').trim()

  return {
    ID: String(record.ID ?? ''),
    Nom_de_l_entreprise: String(readField(record, FIELDS.PRE.ENTREPRISE) ?? ''),
    Nom_complet_du_contact: normalizeContact(
      readField(record, FIELDS.PRE.CONTACT)
    ),
    Taille_de_l_entreprise: String(readField(record, FIELDS.PRE.TAILLE) ?? ''),
    Courriel_de_contact: String(readField(record, FIELDS.PRE.EMAIL) ?? ''),
    Telephone_du_contact: String(readField(record, FIELDS.PRE.TELEPHONE) ?? ''),
    Secteur_d_activite: String(readField(record, FIELDS.PRE.SECTEUR) ?? ''),
    Besoins_d_integration: String(readField(record, FIELDS.PRE.INTEGRATION) ?? ''),
    Type_application: String(readField(record, FIELDS.PRE.APPLICATION) ?? ''),
    Categorie_clients: String(readField(record, FIELDS.PRE.CATEGORIE) ?? ''),
    Statut: getStatusLabel(rawStatus || PRECOMMANDE_STATUSES.NOUVEAU, 'precommande'),
    Disponibilite_1: String(readField(record, FIELDS.PRE.DISPONIBILITE_1) ?? ''),
    Disponibilite_2: String(readField(record, FIELDS.PRE.DISPONIBILITE_2) ?? ''),
    Principal_enjeu: String(readField(record, FIELDS.PRE.ENJEU) ?? ''),
    Added_Time: String(readField(record, 'Added_Time') ?? ''),
    ...record,
  }
}

export default function usePrecommandes(): UsePrecommandesResult {
  const [data, setData] = useState<Precommande[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isMock, setIsMock] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const records = await getAllRecords(REPORTS.PRECOMMANDES)
      setData(records.map(normalizePrecommande))
      setIsMock(false)
    } catch (caughtError) {
      console.warn('Falling back to mock precommandes:', caughtError)
      setData(mockPrecommandes)
      setIsMock(true)
      setError('Mode local actif: affichage des pré-commandes simulées.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return { data, loading, error, isMock, refresh }
}
