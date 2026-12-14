export type UserRole =
  | 'admin'
  | 'coach'
  | 'athlete'
;

export type User = {
  id: number;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
};

export type Workout = {
  id?: number;
  date: string;
  description: string | null;
  results: Result[];
};

export type Result = {
  id?: number;
  createdAt: string;
  editedAt: string;
  description: string | null;
  user: User;
};
