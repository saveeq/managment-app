import { useNavigate } from 'react-router-dom'
import { Users, LayoutGrid, ArrowRight } from 'lucide-react'

const cards = [
  {
    to: '/users',
    icon: Users,
    title: 'Пользователи',
    description: 'Просматривайте, ищите, добавляйте и удаляйте пользователей',
  },
  {
    to: '/groups',
    icon: LayoutGrid,
    title: 'Группы',
    description: 'Обзор групп и распределения сотрудников по отделам',
  },
]

export function WelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-10">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">
          Управление персоналом
        </h1>
        <p className="text-muted-foreground text-lg max-w-md">
          Единое место для работы с сотрудниками и отделами компании
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
        {cards.map(({ to, icon: Icon, title, description }) => (
          <button
            key={to}
            onClick={() => navigate(to)}
            className="group flex flex-col items-start gap-3 p-6 rounded-xl border bg-card
              text-left transition-all hover:shadow-md hover:border-primary/50 hover:-translate-y-0.5"
          >
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Icon size={22} />
            </div>
            <div>
              <div className="font-semibold">{title}</div>
              <div className="text-sm text-muted-foreground mt-1">{description}</div>
            </div>
            <ArrowRight
              size={16}
              className="text-muted-foreground mt-auto transition-transform group-hover:translate-x-1"
            />
          </button>
        ))}
      </div>
    </div>
  )
}