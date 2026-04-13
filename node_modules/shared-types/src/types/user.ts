export interface User {
  id: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

export interface UserCreate {
  email: string;
  password: string;
  role?: 'admin' | 'user';
}

export interface UserUpdate {
  email?: string;
  password?: string;
  role?: 'admin' | 'user';
}