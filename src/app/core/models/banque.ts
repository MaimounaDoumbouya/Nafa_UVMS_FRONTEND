export interface Banque {
  id: number;
  libelle: string;
  created_at: string;
  updated_at: string;
}

export interface BanqueCreate {
  libelle: string;
}
