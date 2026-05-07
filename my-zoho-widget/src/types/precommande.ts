/* Type definition for a Zoho Creator pre-order record. */
export interface Precommande {
  ID: string
  Nom_de_l_entreprise: string
  Nom_complet_du_contact:
    | {
        first_name: string
        last_name: string
      }
    | string
  Taille_de_l_entreprise: string
  Courriel_de_contact: string
  Telephone_du_contact: string
  Secteur_d_activite: string
  Besoins_d_integration: string
  Type_application: string
  Categorie_clients: string
  Statut: string
  Disponibilite_1: string
  Disponibilite_2: string
  Principal_enjeu: string
  Added_Time: string
  [key: string]: any
}
