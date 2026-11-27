import { useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation } from "react-router-dom";
import { LayoutDashboard, Boxes, PackagePlus, PackageMinus, AlertTriangle, History, FileText, UserCircle, Menu, X, LogOut, Bell, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { isLow, useStore } from "@/lib/store";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/inventory", label: "Inventory", icon: Boxes },
  { to: "/stock-in", label: "Stock-In", icon: PackagePlus },
  { to: "/stock-out", label: "Stock-Out", icon: PackageMinus },
  { to: "/low-stock", label: "Low-Stock Alerts", icon: AlertTriangle },
  { to: "/transactions", label: "Transaction History", icon: History },
  { to: "/reports", label: "Inventory Reports", icon: FileText },
  { to: "/account", label: "My Account", icon: UserCircle },
];

export function Logo({ dark }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={cn("flex h-10 w-10 items-center justify-center rounded-md border-2 border-dashed", dark ? "border-neutral-500 text-neutral-300" : "border-neutral-500 text-neutral-500")}>
        <Package className="h-5 w-5" />
      </div>
      <div className="leading-tight">
        <div className="text-sm font-extrabold tracking-tight">SupplyTrack</div>
        <div className={cn("text-[11px]", dark ? "text-neutral-400" : "text-neutral-500")}>DLL IT Department</div>
      </div>
    </div>
  );
}

export default function AppLayout() {
  const { user, logout, supplies } = useStore();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  const lowCount = supplies.filter(isLow).length;

  const sidebar = (
    <nav className="flex h-full flex-col bg-neutral-900 text-neutral-200">
      <div className="border-b border-neutral-700 px-5 py-5 text-white"><Logo dark /></div>
      <ul className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn("flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors", isActive ? "bg-white text-neutral-900" : "hover:bg-neutral-800")
              }
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1">{label}</span>
              {to === "/low-stock" && lowCount > 0 && <span className="rounded bg-neutral-600 px-1.5 text-xs font-bold text-white">{lowCount}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
      <button onClick={logout} className="m-3 flex items-center gap-3 rounded-md border border-neutral-700 px-3 py-2.5 text-sm hover:bg-neutral-800">
        <LogOut className="h-4 w-4" /> Log out
      </button>
    </nav>
  );

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative h-full w-64">{sidebar}</div>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b-2 border-neutral-300 bg-white px-4 sm:px-6">
          <button className="rounded-md border-2 border-neutral-300 p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <div className="hidden text-sm font-semibold text-neutral-600 sm:block">Office Supply Monitoring &amp; Inventory Portal</div>
          <div className="ml-auto flex items-center gap-3">
            <Link to="/low-stock" className="relative rounded-md border-2 border-neutral-300 p-2 hover:bg-neutral-100" aria-label="Low-stock alerts">
              <Bell className="h-4 w-4" />
              {lowCount > 0 && <span className="absolute -right-1.5 -top-1.5 rounded-full bg-neutral-900 px-1.5 text-[10px] font-bold text-white">{lowCount}</span>}
            </Link>
            <Link to="/account" className="flex items-center gap-2 rounded-md border-2 border-neutral-300 py-1 pl-1 pr-3 hover:bg-neutral-100">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-300 text-xs font-bold">{user.name[0]}</span>
              <span className="hidden text-sm font-semibold sm:block">{user.name}</span>
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
