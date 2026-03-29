export interface Group {
  id: string
  name: string
  color: string
}

export interface User {
    id: string
    name: string
    email: string 
    role: string
    groupId: string | null
    status: 'active' | 'inactive'
    createdAt: string
}

export type SortField = keyof Pick<User, 'name' | 'email' | 'role' | 'status' | 'createdAt'>;
export type SortDirection = 'asc' | 'desc';