export interface CommandeUV {
  id: number;
  reference: string,
  deblocage_id: number;
  partenaire_id: number;
  mode_paiement_id: number;
  banque_id?: number;
  montant_commande: number;
  uv_commandee: number;
  uv_recue: number;
  reste_uv: number
  statut: 'commandee' | 'recue_partiellement' | 'recue_totalement' | 'en_retard';
  created_at: string;
  partenaire: { id: number; nom: string };
  deblocage?: { id: number; reference: string };
  mode_paiement?: { id: number; libelle: string,type:string };
  banque?: { id: number; libelle: string, };
  details?: { id: number;reference: string; uv_commandee: number; montant_commande: number; created_at: string;}[];
  receptions?: { id: number; uv_recue: number; date_reception: string,createur?:{id:number,name:string} }[];
}

export interface CommandeUVCreate {
  deblocage_id: number;
  partenaire_id: number;
  mode_paiement_id: number;
  banque_id?: number;
  montant_commande: number;
  uv_commandee: number;
}
