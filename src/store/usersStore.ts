import { create } from 'zustand'
import { User, Group } from '@/types'
import { api } from '@/api/users'


interface UsersState {
    users: User[]
    groups: Group[]
    loading: boolean
    fetchAll: () => Promise<void>
    addUser: (user: Omit<User, 'id'>) => Promise<void>
    deleteUser: (id: string) => Promise<void>
}

export const useUsersStore = create<UsersState>((set) => ({
    users: [],
    groups: [],
    loading: false,

    fetchAll: async () => {
        set({ loading: true })
        const [users, groups] = await Promise.all([api.getUsers(), api.getGroups()])
        set({users, groups, loading: false })
    },

    addUser: async (user) => {
        const createdUser = await api.createUser(user)
        set(s => ({users: [...s.users, createdUser]}))
    },

    deleteUser: async (id) => {
        await api.deleteUser(id)
        set(s => ({users: s.users.filter(u => u.id !== id)}))
    }
}))

