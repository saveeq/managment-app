import { useState, useCallback } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { User, Group } from "@/types";

interface Props {
  groups: Group[];
  onAdd: (user: Omit<User, "id">) => Promise<void>;
}

const EMPTY = {
  name: "",
  email: "",
  role: "",
  groupId: "",
  status: "active" as const,
};

export function AddUserDialog({ groups, onAdd }: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);

  const set = useCallback((key: keyof typeof EMPTY, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
  }, []);

  async function handleSubmit() {
    if (!form.name || !form.email || !form.role) return;
    setLoading(true);
    await onAdd({
      ...form,
      // Стало
      groupId:
        form.groupId === "none" || form.groupId === "" ? null : form.groupId,
      createdAt: new Date().toISOString(),
    });
    setLoading(false);
    setOpen(false);
    setForm(EMPTY);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2">
          <Plus size={16} /> Добавить
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Новый пользователь</DialogTitle>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <Input
            placeholder="Имя *"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
          />
          <Input
            placeholder="Email *"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
          />
          <Input
            placeholder="Должность *"
            value={form.role}
            onChange={(e) => set("role", e.target.value)}
          />

          <Select value={form.groupId} onValueChange={(v) => set("groupId", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Группа (необязательно)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">Без группы</SelectItem>
              {groups.map((g) => (
                <SelectItem key={g.id} value={g.id}>
                  {g.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={form.status}
            onValueChange={(v) => set("status", v as User["status"])}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Активен</SelectItem>
              <SelectItem value="inactive">Неактивен</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Отмена
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading || !form.name || !form.email || !form.role}
          >
            {loading ? "Сохранение..." : "Добавить"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
