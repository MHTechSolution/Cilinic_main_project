import { Link } from "@tanstack/react-router";
import { Bell, Moon, Sun, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useTheme } from "@/hooks/use-theme";
import { useMedicineStore } from "@/lib/store/medicines";
import { getExpiryStatus, getStockStatus } from "@/lib/utils/expiry";
import { useMemo } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/store/auth";
import { formatDate } from "@/lib/utils/format";

export function AppHeader({ title }: { title: string }) {
  const { theme, setTheme } = useTheme();
  const medicines = useMedicineStore((s) => s.medicines);
  const name = useAuthStore((s) => s.name);

  const notifs = useMemo(() => {
    const active = medicines.filter((m) => m.status === "active");
    const expiring = active.filter((m) => getExpiryStatus(m.expiryDate) === "expiring-soon");
    const expired = active.filter((m) => getExpiryStatus(m.expiryDate) === "expired");
    const low = active.filter((m) => getStockStatus(m) === "low" || getStockStatus(m) === "out");
    const recent = [...active]
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
      .slice(0, 3);
    return { expiring, expired, low, recent, total: expiring.length + expired.length + low.length };
  }, [medicines]);

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur">
      <SidebarTrigger />
      <div className="ml-1 flex flex-1 items-center">
        <h1 className="text-base font-semibold">{title}</h1>
      </div>
      <div className="flex items-center gap-1">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {notifs.total > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                  {notifs.total}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="border-b p-3">
              <div className="text-sm font-semibold">Notifications</div>
              <div className="text-xs text-muted-foreground">Latest inventory alerts</div>
            </div>
            <div className="max-h-96 space-y-3 overflow-auto p-3">
              <NotifGroup
                title={`${notifs.expiring.length} Medicine${notifs.expiring.length === 1 ? "" : "s"} Expiring`}
                tone="warning"
                items={notifs.expiring.slice(0, 4).map((m) => ({
                  id: m.id,
                  primary: m.name,
                  secondary: `Expires ${formatDate(m.expiryDate)}`,
                }))}
                href="/medicines?filter=expiring-soon"
              />
              <NotifGroup
                title={`${notifs.low.length} Low Stock`}
                tone="destructive"
                items={notifs.low.slice(0, 4).map((m) => ({
                  id: m.id,
                  primary: m.name,
                  secondary: `${m.quantity} ${m.unit} · min ${m.minStockLevel}`,
                }))}
                href="/medicines?filter=low-stock"
              />
              <NotifGroup
                title={`${notifs.recent.length} Recently Added`}
                tone="primary"
                items={notifs.recent.map((m) => ({
                  id: m.id,
                  primary: m.name,
                  secondary: `Added ${formatDate(m.createdAt)}`,
                }))}
                href="/medicines?filter=newest"
              />
            </div>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Theme">
              <ThemeIcon className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              <Sun className="mr-2 h-4 w-4" /> Light
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              <Moon className="mr-2 h-4 w-4" /> Dark
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              <Monitor className="mr-2 h-4 w-4" /> System
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Avatar className="ml-2 h-8 w-8">
          <AvatarFallback className="bg-primary/10 text-primary text-xs">
            {name
              ? name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")
              : "CM"}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

function NotifGroup({
  title,
  tone,
  items,
  href,
}: {
  title: string;
  tone: "warning" | "destructive" | "primary";
  items: { id: string; primary: string; secondary: string }[];
  href: string;
}) {
  const toneCls =
    tone === "warning"
      ? "bg-warning/15 text-warning-foreground"
      : tone === "destructive"
        ? "bg-destructive/10 text-destructive"
        : "bg-primary/10 text-primary";
  return (
    <div className="rounded-lg border">
      <Link to={href} className="block">
        <div className={`flex items-center justify-between rounded-t-lg px-3 py-2 ${toneCls}`}>
          <span className="text-xs font-semibold">{title}</span>
          <Badge variant="secondary" className="h-5 text-[10px]">
            View
          </Badge>
        </div>
      </Link>
      {items.length === 0 ? (
        <div className="px-3 py-2 text-xs text-muted-foreground">Nothing here.</div>
      ) : (
        <ul className="divide-y">
          {items.map((it) => (
            <li key={it.id} className="px-3 py-2 text-xs">
              <div className="font-medium text-foreground">{it.primary}</div>
              <div className="text-muted-foreground">{it.secondary}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
