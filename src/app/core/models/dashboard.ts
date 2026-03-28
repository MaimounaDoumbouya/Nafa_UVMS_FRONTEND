//Dashboard
export interface DashboardResponse {
  commandes: DashboardCommandes;
  receptions: DashboardReceptions;
  partenaires: DashboardPartenaires;
  deblocage: DashboardDeblocage;
  dernieres_commandes: CommandeUv[];
  dernieres_receptions: ReceptionUv[];
  dettes: DashboardDette[];
  dernier_deblocage_ouvert: DernierDeblocageOuvert;
}

//Commandes
export interface DashboardCommandes {
  total: number;
  somme: number;
  par_statut: CommandesParStatut;
}

export interface CommandesParStatut {
  commande: number;
  recu_partiel: number;
  recu_total: number;
  en_retard: number;
}

//Receptions
export interface DashboardReceptions {
  total: number;
  somme: number;
}

//Partenaires
export interface DashboardPartenaires {
  total: number;
}/* ===== Listes ===== */

//Deblocages
export interface DashboardDeblocage {
  debloque: number;
  utilise: number;
  reste: number;
  historique_7j: DeblocageHistorique[];
}

export interface DernierDeblocageOuvert {
  reste: number;
}


export interface DeblocageHistorique {
  date: string;   /* ===== Listes ===== */
  total: number;
}

//Liste commande
export interface CommandeUv {
  id: number;
  reference: string;
  montant_commande: number;
  uv_commandee: number;
  uv_recue:number;
  reste_uv:number;
  statut: string;
  partenaire?: Partenaire;
  created_at: string;
}

//List reception
export interface ReceptionUv {
  id: number;
  reference: string;
  uv_recue: number;
  commande?: CommandeUv;
  created_at: string;
}

export interface Partenaire {
  id: number;
  nom: string;
}

// Dettes
export interface DashboardDette {
  id: number;
  nom: string;
  dette: number;
}
