
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Users,
  UserRound,
  FileText,
  CreditCard,
  Wrench,
  ChartNoAxesCombined,
  Settings,
  HelpCircle,
  X,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { cn } from "@/lib/utils";

const navigationByRole = {
  agent: [
    { label: "Dashboard", path: "dashboard", icon: LayoutDashboard },
    { label: "Properties", path: "properties", icon: Building2 },
    { label: "Landlords", path: "landlords", icon: UserRound },
    { label: "Tenants", path: "tenants", icon: Users },
    { label: "Payments", path: "payments", icon: CreditCard },
    { label: "Invoices", path: "invoices", icon: FileText },
    { label: "Repairs", path: "repairs", icon: Wrench },
    
  ],
  landlord: [
    { label: "Dashboard", path: "home", icon: LayoutDashboard },
    { label: "My Properties", path: "properties", icon: Building2 },
    { label: "Tenants", path: "tenants", icon: Users },
    { label: "Payments", path: "payments", icon: CreditCard },
    { label: "Invoices", path: "invoices", icon: FileText },
    
  ],
  tenant: [
    { label: "Dashboard", path: "home", icon: LayoutDashboard },
    { label: "My Property", path: "properties", icon: Building2 },
    { label: "My Payments", path: "payments", icon: CreditCard },
    { label: "Invoices", path: "invoices", icon: FileText },
    { label: "Repairs", path: "repairs", icon: Wrench },
  ],
};

export default function NavSidebar({
  mobileOpen = false,
  collapsed = false,
  onClose = () => {},
}) {
    const { role } = useParams();
  const items = navigationByRole[role] ?? [];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex flex-col
        border-r border-white/10 bg-[#071D2B] text-slate-300
        transition-all duration-300 ease-in-out
        w-[270px]
        ${collapsed ? "lg:w-[88px]" : "lg:w-[270px]"}
        ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
    >
      {/* Brand logo */}
      <div className="flex h-[90px] shrink-0 items-center justify-between border-b border-white/10 px-4">
        <NavLink
          to={`/account/${role}/home`}
          onClick={onClose}
          title="PLU Developers"
          className="flex min-w-0 flex-1 items-center"
        >
          <img
            src="/logo.png"
            alt="PLU Developers — Peace, Love, Unity"
            className={cn('h-auto w-[190px]', collapsed && 'w-14')}
            
          />
        </NavLink>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="ml-2 rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
        {!collapsed && (
          <p className="mb-4 px-3 text-[10px] font-bold uppercase font-sans tracking-[0.2em] text-slate-500">
            Workspace
          </p>
        )}

        {items.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={`/account/${role}/${path}`}
            onClick={onClose}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl
              px-3 py-3 text-sm transition-all duration-200
              ${
                isActive
                  ? "bg-[#168FC5] font-semibold text-white shadow-lg shadow-black/10"
                  : "text-slate-300 hover:bg-white/[0.07] hover:text-white"
              }
              ${collapsed ? "justify-center" : ""}`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && !collapsed && (
                  <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#FFC20E]" />
                )}

                <Icon
                  size={19}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  className={`shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-[#45B5E5]"
                  }`}
                />

                {!collapsed && (
                  <span className="truncate font-figtree">{label}</span>
                )}
              </>
            )}
          </NavLink>
        ))}

        {!collapsed && (
          <div className="pt-6">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Preferences
            </p>

            <NavLink
              to={`/account/${role}/settings`}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  isActive
                    ? "bg-[#168FC5] font-semibold text-white"
                    : "text-slate-300 hover:bg-white/[0.07] hover:text-white"
                }`
              }
            >
              <Settings size={19} />
              Settings
            </NavLink>
          </div>
        )}
      </nav>

      {/* Account footer */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <div
          className={`flex items-center gap-3 rounded-xl p-2 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#168FC5]/30 bg-[#168FC5]/15 text-sm font-bold text-[#45B5E5]">
            PL
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                PLU Account
              </p>
              <p className="truncate text-xs capitalize text-slate-400">
                {role} workspace
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
