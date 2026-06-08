export interface DashboardBalance {
  partenaire: {
    id: number;
    nom: string;
  };
  balance: number;
  statut: string;
}

export interface DashboardStats {
  total_balance_jour: number;
  total_commandes_jour: number;
  total_receptions_jour: number;
  total_partenaires: number;
}

export interface DashboardCommande {
  id: number;
  reference: string;
  partenaire: {
    nom: string;
  };
  uv_commandee: number;
  created_at: string;
  updated_ad: string
}

export interface DashboardReception {
  id: number;
  reference: string;
  partenaire: {
    nom: string;
  };
  uv_recue: number;
  date_reception: string;
}

export interface DashboardResponse {
  stats: DashboardStats;
  balances: DashboardBalance[];
  commandes_recentes: DashboardCommande[];
  receptions_recentes: DashboardReception[];
}