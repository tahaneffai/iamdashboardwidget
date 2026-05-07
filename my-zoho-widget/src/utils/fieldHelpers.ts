/**
 * Smart field getter — tries multiple possible Zoho field key variations.
 * Zoho Creator link names are unpredictable with accented French characters.
 * This function tries the most likely variations and returns the first match.
 */
export const getField = (record: Record<string, any>, ...possibleKeys: string[]): any => {
  for (const key of possibleKeys) {
    if (record[key] !== undefined && record[key] !== null) {
      return record[key]
    }
  }
  return undefined
}

/**
 * Get display name from a Zoho name field
 * (object with first_name, last_name, zc_display_value — or plain string).
 */
export const getDisplayName = (nameField: any): string => {
  if (!nameField) return ''
  if (typeof nameField === 'string') return nameField.trim()
  if (typeof nameField === 'object') {
    if (nameField.zc_display_value) return String(nameField.zc_display_value).trim()
    const first = nameField.first_name || ''
    const last = nameField.last_name || ''
    return `${first} ${last}`.trim()
  }
  return ''
}

/**
 * Return value as string, or fallback if undefined / null / empty string.
 */
export const safeStr = (value: any, fallback = '—'): string => {
  if (value === undefined || value === null || value === '') return fallback
  if (typeof value === 'string') return value
  return String(value)
}

// ============================================================
// PRÉ-COMMANDE FIELD CANDIDATES
// Ordered by likelihood. Zoho removes accents inconsistently:
//   "intégration" → "int_gration" (dropped the é entirely)
//   "activité"    → "activite"   (replaced é with e)
// ============================================================
export const PRE_FIELDS = {
  entreprise: ['Nom_de_l_entreprise'],
  contact:    ['Nom_complet_du_contact_client', 'Nom_complet_du_contact'],
  email:      ['Courriel_de_contact'],
  phone:      ['Telephone_du_contact'],
  status:     ['Statut', 'Status'],
  secteur:    ['Secteur_d_activite', 'Secteur_d_activit'],
  integration: ['Besoins_d_integration', 'Besoins_d_int_gration'],
  addedTime:  ['Added_Time'],

  // Newly added fields — try multiple key variations
  application: [
    'Type_d_application_logicielle_demandee',
    'Type_d_application_logicielle_demand_e',
    'Type_d_application_logicielle_demand',
    'Type_application',
  ],
  categorie: [
    'Cat_gorie_clients',
    'Categorie_clients',
    'Cat_gorie_clients1',
    'Cat_gorie',
  ],
  dispo1: [
    'Disponibilit_date_et_heure_client_1',
    'Disponibilite_date_et_heure_client_1',
    'Disponibilit_date_et_heure_client_11',
    'Disponibilite_1',
  ],
  dispo2: [
    'Disponibilit_date_et_heure_client_2',
    'Disponibilite_date_et_heure_client_2',
    'Disponibilit_date_et_heure_client_21',
    'Disponibilite_2',
  ],
  taille: ['Taille_de_l_entreprise'],
  enjeu:  ['Principal_enjeu', 'Quel_est_selon_vous_le_principal_enjeu'],
}

// ============================================================
// COMMANDE FIELD CANDIDATES
// ============================================================
export const CMD_FIELDS = {
  entreprise:     ['Nom_de_l_entreprise'],
  contact:        ['Nom_et_Prenom_du_contact_principal'],
  categorie:      ['Categorie', 'Cat_gorie'],
  agence:         ['Agence_commerciale'],
  dateCommande:   ['Date_de_commande'],
  commercialEmail: ['Courriel_de_l_Attach_commercial', 'Courriel_Attache'],
  status:         ['Statut_commande', 'Status'],

  // Newly added fields
  commercialName: [
    'Nom_et_Pr_nom_de_l_Attach_Commercial',
    'Nom_et_Prenom_de_l_Attach_Commercial',
    'Nom_et_Pr_nom_de_l_Attach_commercial',
    'Nom_Attache_Commercial',
  ],
  contactEmail: [
    'Adresse_e_mail_du_contact_principal',
    'Adresse_email_du_contact_principal',
    'Email_contact',
  ],
  phone: [
    'Num_ro_de_t_l_phone',
    'Numero_de_telephone',
    'Telephone',
  ],
  ville:   ['Ville'],
  secteur: ['Secteur_d_activit_s', 'Secteur_d_activites'],
  application: [
    'Application_souhait_e',
    'Application_souhaitee',
  ],
  licences: ['Nombre_de_licences_requises', 'Nombre_licences'],
  personnalisation: [
    'D_tails_de_vos_Besoins_de_personnalisation',
    'Details_personnalisation',
  ],
  dateMiseEnService: [
    'Date_de_mise_en_service_souhait_e',
    'Date_mise_en_service',
  ],
}
