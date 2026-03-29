import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'

interface Props {
  page: number
  totalPages: number
  pageSize: number
  totalFiltered: number
  pageSizeOptions: number[]
  onPage: (p: number) => void
  onPageSize: (s: number) => void
}

export function Pagination({
  page, totalPages, pageSize, totalFiltered,
  pageSizeOptions, onPage, onPageSize
}: Props) {
  const from = Math.min((page - 1) * pageSize + 1, totalFiltered)
  const to = Math.min(page * pageSize, totalFiltered)

  return (
    <div className="flex items-center justify-between text-sm text-muted-foreground">
      <span>{totalFiltered === 0 ? '0' : `${from}–${to}`} из {totalFiltered}</span>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span>Строк:</span>
          <Select value={String(pageSize)} onValueChange={v => onPageSize(Number(v))}>
            <SelectTrigger className="h-8 w-16">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map(s => (
                <SelectItem key={s} value={String(s)}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8"
            disabled={page === 1} onClick={() => onPage(page - 1)}>
            <ChevronLeft size={16} />
          </Button>
          <span className="px-2">{page} / {totalPages}</span>
          <Button variant="ghost" size="icon" className="h-8 w-8"
            disabled={page === totalPages} onClick={() => onPage(page + 1)}>
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  )
}