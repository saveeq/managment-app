import { useMemo, useState } from 'react'
import type { User, SortField, SortDirection } from '@/types'
import { useDebounce } from '@/hooks/useDebounce'

const PAGE_SIZE_OPTIONS = [10, 25, 50]

export function useUsersTable(users: User[]) {
  const [search, setSearch] = useState('')
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortDir, setSortDir] = useState<SortDirection>('asc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const debouncedSearch = useDebounce(search, 300)

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim()
    if (!q) return users
    return users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    )
  }, [users, debouncedSearch])

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = a[sortField] ?? ''
      const bv = b[sortField] ?? ''
      const cmp = av < bv ? -1 : av > bv ? 1 : 0
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [filtered, sortField, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize
    return sorted.slice(start, start + pageSize)
  }, [sorted, page, pageSize])

  function toggleSort(field: SortField) {
    if (field === sortField) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
    setPage(1)
  }

  function handleSearch(value: string) {
    setSearch(value)
    setPage(1)
  }

  function handlePageSize(value: number) {
    setPageSize(value)
    setPage(1)
  }

  return {
    search,
    handleSearch,
    sortField,
    sortDir,
    toggleSort,
    page,
    setPage,
    pageSize,
    handlePageSize,
    paginated,
    totalPages,
    totalFiltered: filtered.length,
    PAGE_SIZE_OPTIONS,
  }
}