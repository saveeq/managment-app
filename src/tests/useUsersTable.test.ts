import { renderHook, act } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest'
import { useUsersTable } from '@/hooks/useUsersTable'
import type { User } from '@/types'

const mockUsers: User[] = [
  { id: '1', name: 'Антон Иванов', email: 'anton@test.com', role: 'Разработчик', groupId: '1', status: 'active', createdAt: '2023-01-01T00:00:00.000Z' },
  { id: '2', name: 'Белла Смирнова', email: 'bella@test.com', role: 'Менеджер', groupId: null, status: 'inactive', createdAt: '2022-06-15T00:00:00.000Z' },
  { id: '3', name: 'Виктор Козлов', email: 'viktor@test.com', role: 'Аналитик', groupId: '2', status: 'active', createdAt: '2024-03-10T00:00:00.000Z' },
]

describe('useUsersTable', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('возвращает всех пользователей без фильтра', () => {
    const { result } = renderHook(() => useUsersTable(mockUsers))
    expect(result.current.paginated).toHaveLength(3)
    expect(result.current.totalFiltered).toBe(3)
  })

  it('фильтрует по имени после debounce', () => {
    const { result } = renderHook(() => useUsersTable(mockUsers))
    act(() => result.current.handleSearch('антон'))
    act(() => vi.advanceTimersByTime(300))
    expect(result.current.totalFiltered).toBe(1)
    expect(result.current.paginated[0].name).toBe('Антон Иванов')
  })

  it('фильтрует по email', () => {
    const { result } = renderHook(() => useUsersTable(mockUsers))
    act(() => result.current.handleSearch('bella@'))
    act(() => vi.advanceTimersByTime(300))
    expect(result.current.totalFiltered).toBe(1)
  })

  it('сортирует по имени asc по умолчанию', () => {
    const { result } = renderHook(() => useUsersTable(mockUsers))
    const names = result.current.paginated.map(u => u.name)
    expect(names).toEqual([...names].sort())
  })

  it('переключает направление сортировки', () => {
    const { result } = renderHook(() => useUsersTable(mockUsers))
    act(() => result.current.toggleSort('name'))
    expect(result.current.sortDir).toBe('desc')
    act(() => result.current.toggleSort('name'))
    expect(result.current.sortDir).toBe('asc')
  })

  it('меняет поле сортировки', () => {
    const { result } = renderHook(() => useUsersTable(mockUsers))
    act(() => result.current.toggleSort('email'))
    expect(result.current.sortField).toBe('email')
    expect(result.current.sortDir).toBe('asc')
  })

  it('сбрасывает страницу при поиске', () => {
    const { result } = renderHook(() => useUsersTable(mockUsers))
    act(() => result.current.setPage(2))
    act(() => result.current.handleSearch('антон'))
    expect(result.current.page).toBe(1)
  })

  it('пагинация работает корректно', () => {
    const { result } = renderHook(() => useUsersTable(mockUsers))
    act(() => result.current.handlePageSize(2))
    expect(result.current.totalPages).toBe(2)
    expect(result.current.paginated).toHaveLength(2)
    act(() => result.current.setPage(2))
    expect(result.current.paginated).toHaveLength(1)
  })
})