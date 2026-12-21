
import { useState } from "react";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Maximize2,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";
import { abbreviateString } from "@/lib/utilFns";
import { useQuery } from "@tanstack/react-query";
import { getLoggedInUser, logOut } from "@/lib/auth";

export default function AppNavbar({ onMenuClick, collapsed }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const {data:user, isPending, isLoading, isError, error} = useQuery({
    queryKey:['LOGGED_IN_USER'], 
    queryFn:getLoggedInUser
  });


  return (
    <header
      className={`fixed right-0 top-0 z-30 h-[80px] border-b border-slate-200/80 bg-white/95 backdrop-blur-xl transition-[left] duration-300 ${
        collapsed ? "lg:left-[88px]" : "lg:left-[260px]"
      } left-0`}
    >
      <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left actions */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Toggle sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <Menu className="h-5 w-5" />
          </button>

          <span className="hidden text-sm font-medium text-slate-500 xl:block">
            Property management
          </span>
        </div>

        {/* Search */}
        <div className="relative hidden w-full max-w-[420px] md:block">
          <Search className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search properties, tenants, leases..."
            aria-label="Search properties, tenants, and leases"
            className="h-11 w-full rounded-full border border-slate-200 bg-slate-50/70 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-lime-500 focus:bg-white focus:ring-4 focus:ring-lime-500/10"
          />
        </div>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Fullscreen"
            onClick={() => {
              if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen?.();
              } else {
                document.exitFullscreen?.();
              }
            }}
            className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 sm:flex"
          >
            <Maximize2 className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-lime-500" />
          </button>

          {user && <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((open) => !open)}
              aria-expanded={profileOpen}
              className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3 sm:px-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-white font-figtree">
                {abbreviateString(user.name)}
              </div>
              <div>
                <p className="hidden text-sm text-left font-semibold text-slate-800 sm:block font-figtree">{user.name}</p>
                <span className="hidden text-sm text-left font-semibold text-muted-foreground sm:block font-figtree">
                  {user.role}
                </span>
                
              </div>
              <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-3 w-52 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <UserRound className="h-4 w-4" />
                  My profile
                </button>
                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <Settings className="h-4 w-4" />
                  Account settings
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button
                  type="button"
                  onClick={() => logOut()}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            )}
          </div>}
        </div>
      </div>
    </header>
  );
}
