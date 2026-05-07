/**
 * Centralized Zoho Creator configuration
 * ⚠️ REPLACE these placeholders with your real Zoho Creator link names
 * To find them: Open Zoho Creator → click Report → URL shows the link name
 * Or: Report → ⋮ menu → Properties → Link Name
 */

// ===== REPORT LINK NAMES =====
// Replace with your real report link names from Zoho Creator
export const REPORTS = {
  PRECOMMANDES: 'Liste_de_pr_commandes_widget', // e.g., "All_Pr_commandes" or "Precommande_Report"
  COMMANDES: 'Liste_commandes_Zoho_apps_widget', // e.g., "All_Commandes" or "Commande_Report"
} as const

// ===== FORM LINK NAMES (for create/update operations) =====
export const FORMS = {
  PRECOMMANDE: 'Liste_de_pr_commandes_widget',
  COMMANDE: 'Liste_commandes_Zoho_apps_widget',
} as const

// ===== FIELD LINK NAMES =====
// Replace with your real field link names if they differ
export const FIELDS = {
  // Pré-commande fields
  PRE: {
    ENTREPRISE: 'Nom_de_l_entreprise',
    CONTACT: 'Nom_complet_du_contact_client',
    TAILLE: 'Taille_de_l_entreprise',
    EMAIL: 'Courriel_de_contact',
    TELEPHONE: 'Telephone_du_contact',
    SECTEUR: 'Secteur_d_activite',
    INTEGRATION: 'Besoins_d_int_gration',
    APPLICATION: 'Type_application',
    CATEGORIE: 'Categorie_clients',
    STATUT: 'Status',
    DISPONIBILITE_1: 'Disponibilite_1',
    DISPONIBILITE_2: 'Disponibilite_2',
    ENJEU: 'Principal_enjeu',
  },
  // Commande fields
  CMD: {
    ATTACHE_NOM: 'Nom_Attache_Commercial',
    DATE_COMMANDE: 'Date_de_commande',
    ATTACHE_EMAIL: 'Courriel_de_l_Attach_commercial',
    CATEGORIE: 'Categorie',
    ENTREPRISE: 'Nom_de_l_entreprise',
    CONTACT_FULL: 'Nom_et_Prenom_du_contact_principal',
    CONTACT_PRENOM: 'Contact_Prenom',
    CONTACT_NOM: 'Contact_Nom',
    AGENCE: 'Agence_commerciale',
    EMAIL: 'Email_contact',
    VILLE: 'Ville',
    SECTEUR: 'Secteur_d_activites',
    TELEPHONE: 'Telephone',
    NUM_CLIENT: 'Numero_Contact_Client',
    REGISTRE: 'Registre_du_commerce',
    NCLI: 'NCLI',
    APPS: 'Application_souhaitee',
    LICENCES: 'Nombre_licences',
    STATUT: 'Status',
    PERSONNALISATION: 'Details_personnalisation',
    DATE_SERVICE: 'Date_mise_en_service',
  },
} as const

// ===== STATUS DEFINITIONS =====
export const PRECOMMANDE_STATUSES = {
  NOUVEAU: 'Reçu',
  EN_COURS: 'En attente',
  QUALIFIE: 'Approuvé',
  CONVERTI: 'Terminé',
  ANNULE: 'Rejeté',
} as const

export const COMMANDE_STATUSES = {
  EN_ATTENTE: 'En attente',
  VALIDEE: 'Approuvé',
  EN_COURS: 'En attente',
  LIVREE: 'Terminé',
  ANNULEE: 'Rejeté',
} as const

// ===== APP DEFINITIONS =====
export const ZOHO_APPS = [
  { key: 'crm', label: 'Zoho CRM', color: '#0F6E56', bgColor: '#E1F5EE' },
  { key: 'creator', label: 'Zoho Creator', color: '#534AB7', bgColor: '#EEEDFE' },
  { key: 'books', label: 'Zoho Books', color: '#BA7517', bgColor: '#FAEEDA' },
  { key: 'one', label: 'Zoho One', color: '#185FA5', bgColor: '#E6F1FB' },
  { key: 'workplace', label: 'Zoho Workplace', color: '#D85A30', bgColor: '#FAECE7' },
] as const

// ===== STATUS COLORS =====
export const STATUS_COLORS: Record<string, { color: string; bg: string; dot: string }> = {
  Reçu: { color: '#185FA5', bg: '#E6F1FB', dot: '#85B7EB' },
  'En attente': { color: '#BA7517', bg: '#FAEEDA', dot: '#EF9F27' },
  Approuvé: { color: '#534AB7', bg: '#EEEDFE', dot: '#AFA9EC' },
  Terminé: { color: '#0F6E56', bg: '#E1F5EE', dot: '#5DCAA5' },
  Rejeté: { color: '#A32D2D', bg: '#FCEBEB', dot: '#F09595' },
  // Legacy aliases still styled during transition
  Nouveau: { color: '#185FA5', bg: '#E6F1FB', dot: '#85B7EB' },
  Qualifié: { color: '#534AB7', bg: '#EEEDFE', dot: '#AFA9EC' },
  Converti: { color: '#0F6E56', bg: '#E1F5EE', dot: '#5DCAA5' },
  Annulé: { color: '#A32D2D', bg: '#FCEBEB', dot: '#F09595' },
  Validée: { color: '#185FA5', bg: '#E6F1FB', dot: '#85B7EB' },
  Livrée: { color: '#0F6E56', bg: '#E1F5EE', dot: '#5DCAA5' },
  Annulée: { color: '#A32D2D', bg: '#FCEBEB', dot: '#F09595' },
  Approved: { color: '#534AB7', bg: '#EEEDFE', dot: '#AFA9EC' },
  Pending: { color: '#BA7517', bg: '#FAEEDA', dot: '#EF9F27' },
  Received: { color: '#185FA5', bg: '#E6F1FB', dot: '#85B7EB' },
  Rejected: { color: '#A32D2D', bg: '#FCEBEB', dot: '#F09595' },
  Completed: { color: '#0F6E56', bg: '#E1F5EE', dot: '#5DCAA5' },
}

// ===== DATE RANGE OPTIONS =====
export const DATE_RANGES = [
  { label: '7 jours', days: 7 },
  { label: '30 jours', days: 30 },
  { label: '90 jours', days: 90 },
  { label: 'Tout', days: null },
] as const
