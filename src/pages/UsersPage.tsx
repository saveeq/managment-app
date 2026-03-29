import { useEffect, useCallback } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/Pagination";
import { UserTable } from "@/components/UsersTable";
import { AddUserDialog } from "@/components/AddUserDialog";
import { useUsersTable } from "@/hooks/useUsersTable";
import { useUsersStore } from "@/store/usersStore";

export function UsersPage() {
  const { users, groups, loading, fetchAll, addUser, deleteUser } =
    useUsersStore();

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const {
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
    totalFiltered,
    PAGE_SIZE_OPTIONS,
  } = useUsersTable(users);

  const handleDelete = useCallback(
    (id: string) => {
      deleteUser(id);
    },
    [deleteUser],
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        Загрузка...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Пользователи</h1>
        <AddUserDialog groups={groups} onAdd={addUser} />
      </div>

      <div className="relative max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          className="pl-9"
          placeholder="Поиск по имени, email, должности..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      <UserTable
        users={paginated}
        groups={groups}
        sortField={sortField}
        sortDir={sortDir}
        onSort={toggleSort}
        onDelete={handleDelete}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        pageSize={pageSize}
        totalFiltered={totalFiltered}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
        onPage={setPage}
        onPageSize={handlePageSize}
      />
    </div>
  );
}
