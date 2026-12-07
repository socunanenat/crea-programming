export type UserRole =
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
  description: string;
};
