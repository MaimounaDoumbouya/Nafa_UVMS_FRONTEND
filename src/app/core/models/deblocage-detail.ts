export interface DeblocageDetail {
  id: number;
  deblocage_id: number;
  reference: string;
  montant: number;
  commentaire?: string;
  created_at: string;
  updated_at?: string;


  deblocage?: {
    id: number;
    reference: string;
    montant_restant: number;
  };
}
