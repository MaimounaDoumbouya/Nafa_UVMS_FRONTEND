export interface LogAudit {
  id: number;
  user_id: number | null;
  user?: {
    id: number;
    name: string;
  };

  action: string;
  entite: string;
  entite_id: number | null;

  donnees: any;

  ip: string;
  user_agent: string;

  created_at: string;
  updated_at: string;
}
