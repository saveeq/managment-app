import { memo, useCallback } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { User, Group, SortField, SortDirection } from "@/types";

interface Props {
  users: User[];
  groups: Group[];
  sortField: SortField;
  sortDir: SortDirection;
  onSort: (field: SortField) => void;
  onDelete: (id: string) => void;
}

const COLOR_CLASSES: Record<string, string> = {
  blue: "border-blue-500/40 text-blue-600 dark:text-blue-400",
  green: "border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
  purple: "border-violet-500/40 text-violet-600 dark:text-violet-400",
  orange: "border-orange-500/40 text-orange-600 dark:text-orange-400",
  pink: "border-pink-500/40 text-pink-600 dark:text-pink-400",
};

function SortIcon({
  field,
  sortField,
  sortDir,
}: {
  field: SortField;
  sortField: SortField;
  sortDir: SortDirection;
}) {
  if (field !== sortField)
    return <ArrowUpDown size={14} className="text-muted-foreground" />;
  return sortDir === "asc" ? (
    <ArrowUp size={14} className="text-primary" />
  ) : (
    <ArrowDown size={14} className="text-primary" />
  );
}

const UserRow = memo(function UserRow({
  user,
  groups,
  onDelete,
}: {
  user: User;
  groups: Group[];
  onDelete: (id: string) => void;
}) {
  const group = groups.find((g) => g.id === user.groupId);
  const handleDelete = useCallback(
    () => onDelete(user.id),
    [user.id, onDelete],
  );

  return (
    <TableRow>
      <TableCell className="font-medium truncate max-w-0">
        <span className="block truncate">{user.name}</span>
      </TableCell>
      <TableCell className="text-muted-foreground truncate max-w-0">
        <span className="block truncate">{user.email}</span>
      </TableCell>
      <TableCell className="truncate max-w-0">
        <span className="block truncate">{user.role}</span>
      </TableCell>
      <TableCell>
        <Badge variant={user.status === "active" ? "default" : "secondary"}>
          {user.status === "active" ? "Активен" : "Неактивен"}
        </Badge>
      </TableCell>
      <TableCell className="text-muted-foreground">
        {new Date(user.createdAt).toLocaleDateString("ru-RU")}
      </TableCell>
      <TableCell>
        {group ? (
          <Badge variant="outline" className={COLOR_CLASSES[group.color] ?? ""}>
            {group.name}
          </Badge>
        ) : (
          <span className="text-muted-foreground text-sm">—</span>
        )}
      </TableCell>
      <TableCell>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 size={16} />
        </Button>
      </TableCell>
    </TableRow>
  );
});

export const UserTable = memo(function UserTable({
  users,
  groups,
  sortField,
  sortDir,
  onSort,
  onDelete,
}: Props) {
  return (
    <div className="rounded-lg border overflow-hidden">
      <Table className="table-fixed w-full">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">
              <button
                onClick={() => onSort("name")}
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                Имя
                <SortIcon field="name" sortField={sortField} sortDir={sortDir} />
              </button>
            </TableHead>
            <TableHead className="w-[220px]">
              <button
                onClick={() => onSort("email")}
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                Email
                <SortIcon field="email" sortField={sortField} sortDir={sortDir} />
              </button>
            </TableHead>
            <TableHead className="w-[200px]">
              <button
                onClick={() => onSort("role")}
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                Должность
                <SortIcon field="role" sortField={sortField} sortDir={sortDir} />
              </button>
            </TableHead>
            <TableHead className="w-[120px]">
              <button
                onClick={() => onSort("status")}
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                Статус
                <SortIcon field="status" sortField={sortField} sortDir={sortDir} />
              </button>
            </TableHead>
            <TableHead className="w-[160px]">
              <button
                onClick={() => onSort("createdAt")}
                className="flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                Дата добавления
                <SortIcon field="createdAt" sortField={sortField} sortDir={sortDir} />
              </button>
            </TableHead>
            <TableHead className="w-[140px]">Группа</TableHead>
            <TableHead className="w-[52px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={7}
                className="text-center text-muted-foreground py-12"
              >
                Ничего не найдено
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                groups={groups}
                onDelete={onDelete}
              />
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
});