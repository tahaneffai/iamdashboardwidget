/* Type definition for a Zoho Creator confirmed order record. */
export interface Commande {
  ID: string
  Nom_Attache_Commercial: string
  Date_de_commande: string
  Courriel_Attache: string
  Categorie: string
  Nom_de_l_entreprise: string
  Contact_Prenom: string
  Contact_Nom: string
  Agence_commerciale: string
  Email_contact: string
  Ville: string
  Secteur_d_activites: string
  Telephone: string
  Numero_Contact_Client: string
  Registre_du_commerce: string
  NCLI: string
  Application_souhaitee: string | string[]
  Nombre_licences: Record<string, number> | string
  Statut_commande: string
  Details_personnalisation: string
  Date_mise_en_service: string
  Added_Time: string
  [key: string]: any
}

