export interface Deblocage {

  id: number;
  date_deblocage: string;
  montant_total: number;
  reference: string;
  montant_utilise:number;
  montant_restant: number;
  statut: 'ouvert'|'ferme';
  commentaire?: string | null;
  cree_par: number;
  valide: boolean;
  created_at: string;
  updated_at: string;
}

export interface DeblocageCreate {

  date_deblocage: string;
  montant_total: number;
  commentaire?: string;
}
