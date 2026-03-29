import { Outlet, NavLink } from "react-router-dom";
import { Moon, Sun, Users, LayoutGrid, House } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDarkMode } from "@/hooks/useDarkMode";

const links = [
  { to: "/", label: "Главная", icon: House, end: true },
  { to: "/users", label: "Пользователи", icon: Users, end: false },
  { to: "/groups", label: "Группы", icon: LayoutGrid, end: false },
];

export function Layout() {
  const { dark, toggle } = useDarkMode();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-background/95 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <nav className="flex items-center gap-1">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors 
                    ${
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                    }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </nav>

          <Button variant="ghost" size="icon" onClick={toggle}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
