export interface ModePaiement {
  id: number;
  libelle: string;
  type: 'espece' | 'cheque' | 'virement' | 'autre';
  created_at: string | null;
  updated_at: string | null;
}

export interface ModePaiementCreate {
  libelle: string;
  type: 'espece' | 'cheque' | 'virement' | 'autre';
}
