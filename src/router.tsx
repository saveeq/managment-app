import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { WelcomePage } from '@/pages/WelcomePage'
import { UsersPage } from '@/pages/UsersPage'
import GroupsPage from '@/pages/GroupsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <WelcomePage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'groups', element: <GroupsPage /> },
    ],
  },
])