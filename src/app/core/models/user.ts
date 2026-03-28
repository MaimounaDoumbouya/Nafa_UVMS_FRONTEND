
export interface Role {
  id: number;
  name: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  actif: boolean;
  roles: Role[];

  created_at: string;
  updated_at: string;
}

// Pour création
export interface UserCreate {
  name: string;
  email: string;
  password: string;
  role: string;
  actif?: boolean;
 
}

// Pour modification
export interface UserUpdate {
  name?: string;
  email?: string;
  role?: string;
  actif?: boolean;
}
