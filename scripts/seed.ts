import { faker } from '@faker-js/faker'
import { writeFileSync, mkdirSync } from 'fs'

const groups = [
  { id: '1', name: 'Руководство', color: 'blue' },
  { id: '2', name: 'Бухгалтерия', color: 'green' },
  { id: '3', name: 'Отдел кадров', color: 'purple' },
  { id: '4', name: 'Разработка', color: 'orange' },
  { id: '5', name: 'Маркетинг', color: 'pink' },
]

const users = Array.from({ length: 60 }, (_, i) => ({
  id: String(i + 1),
  name: faker.person.fullName(),
  email: faker.internet.email().toLowerCase(),
  role: faker.person.jobTitle(),
  groupId: Math.random() > 0.15
    ? groups[Math.floor(Math.random() * groups.length)].id
    : null,
  status: Math.random() > 0.25 ? 'active' : 'inactive',
  createdAt: faker.date.between({
    from: '2022-01-01',
    to: '2024-12-31',
  }).toISOString(),
}))

mkdirSync('server', { recursive: true })

writeFileSync(
  'server/db.json',
  JSON.stringify({ users, groups }, null, 2)
)

console.log(`✅ Seeded ${users.length} users and ${groups.length} groups`)