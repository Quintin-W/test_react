export type UserStatus = 'active' | 'inactive' | 'pending';

export interface User {
  id: number;
  name: string;
  status: UserStatus;
  email: string;
  phone: string;
  role: string;
  department: string;
  city: string;
  joinedAt: string;
}

export interface UserQuery {
  name: string;
  status: UserStatus | 'all';
}

export interface UserListParams {
  query: UserQuery;
  page: number;
  pageSize: number;
}

export interface UserListResult {
  list: User[];
  total: number;
}
