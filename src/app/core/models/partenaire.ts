import { CommandeUV } from "./commande";

export interface Partenaire {
  id: number;
  nom: string;
  actif: boolean;
  plafond_journalier: number;
  delai_livraison_jours: number;
  created_at: string;

    balance?: {
    balance: number;
  };
  statut?: 'dette' | 'credit' | 'equilibre';

  commandes?: CommandeUV[];
}


export interface PartenaireCreate {
  nom: string;
  plafond_journalier: number;
  delai_livraison_jours: number;
  actif?: boolean;
}
