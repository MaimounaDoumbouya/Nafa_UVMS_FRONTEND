// src/app/core/models/reception.ts
export interface ReceptionUv {
  id: number;
  reference:string;
  commande_uv_id: number;
  uv_recue: number;
  date_reception: string; 
  type?: 'reception' | 'correction';
  statut?: string;
  cree_par: string;
  created_at: string;
  updated_at: string;

   partenaire?: {
    id: number;
    nom: string;
  };


  commande?: {
    id: number;
    reference: string;
    uv_commandee: number;
    uv_recue: number;
    reste_uv?: number;
    statut: string;
    partenaire?: {
      id: number;
      nom: string;
    }
    deblocage?:{
      id:number
      reference:string
      date_deblocage:string
    }
  };

  createur?: {
    id: number;
    name: string;
  };
}
