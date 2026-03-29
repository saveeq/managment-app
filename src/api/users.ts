import type { User, Group } from '@/types'

const BASE = '/api'

export const api = {
    getUsers: async (): Promise<User[]> => 
        fetch(`${BASE}/users`).then(r => r.json()),
    getGroups: async (): Promise<Group[]> =>
        fetch(`${BASE}/groups`).then(r => r.json()),
    createUser: async (user: Omit<User, 'id'>): Promise<User> =>
        fetch(`${BASE}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user),
        }).then(r => r.json()),
    deleteUser: async (id: string): Promise<void> => 
        fetch (`${BASE}/users/${id}`, { method: 'DELETE' }).then(() => undefined),
}