import { CommandeUv } from "./dashboard";

export interface Partenaire {
  id: number;
  nom: string;
  actif: boolean;
  plafond_journalier: number;
  delai_livraison_jours: number;
  created_at: string;

  
  dette?: number;
  commandes?: CommandeUv[];
}


export interface PartenaireCreate {
  nom: string;
  plafond_journalier: number;
  delai_livraison_jours: number;
  actif?: boolean;
}
