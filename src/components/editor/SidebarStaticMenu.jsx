import { Link } from "react-router"
import { Home,ChartNoAxesCombined } from "lucide-react"
import { useSnapshot } from "valtio" 
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { cn } from "@/lib/utils"
import { queryParamsStore } from "@/stores/queryParamsStore"
import staticLinks from './staticlinks';
import EditorSidebardynamicMenu from "./EditorSidebarDynamicMenu"
import PageMetadata from "@/Features/Pages/Components/PageMetadata"

export default function SidebarStaticMenu() {
  const params = useSnapshot(queryParamsStore)
  const {siteid, sidebartab } = params?.state || {};
  const updateQueryParams = useUpdateQueryParams();

  const handleTabClick = (label) => {
    if (sidebartab === label) {
      updateQueryParams({ sidebartab: null, isOpen: false })
    } else {
      updateQueryParams({ sidebartab: label, isOpen: true })
    }
  }

  return (
    <aside className="relative flex h-full z-20 select-none max-h-screen">
      {/* 1. FIXED PRIMARY TOOL STRIP */}
      <div className="w-20 border-r bg-card flex flex-col items-center py-2 px-1.5 h-full shrink-0 overflow-hidden">
        
        {/* Fixed Home Link at Top */}
        <div className="w-full shrink-0">
          <Link
            to="/account"
            className="flex flex-col items-center justify-center w-full py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
            title="Home"
          >
            <Home strokeWidth={1.8} size={18} />
            <span className="font-figtree text-[11px] mt-1 font-medium leading-none">
              Home
            </span>
          </Link>

          <div className="w-full h-[1px] bg-border my-2" />
        </div>

        {/* SCROLLABLE MENU ITEMS AREA */}
        <div className="flex flex-col items-center gap-1.5 w-full flex-1 min-h-0 overflow-y-auto pr-0.5 [scrollbar-width:thin] [scrollbar-color:hsl(var(--muted-foreground)/0.3)_transparent]">
          {staticLinks.btnlinks.map((item) => {
            const isActive = sidebartab === item.label
            const Icon = item.icon

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleTabClick(item.label)}
                className={cn(
                  "flex flex-col cursor-pointer items-center justify-center w-full py-0.5 2xl:py-1 px-1 rounded-lg transition-all duration-200 relative group shrink-0",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
                title={item.name}
              >
                <Icon strokeWidth={1} />
                <span
                  className={cn(
                    "font-figtree text-[10px] 2xl:text-xs text-primary mt-1 leading-tight text-center truncate w-full px-0.5",
                    isActive && "text-primary-foreground"
                  )}
                >
                  {item.name}
                </span>

                {/* Active Indicator Bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
                )}
              </button>
            )
          })}
          <PageMetadata />
          <Link
              to={`/account/analytics?siteid=${siteid}`}
              className="flex flex-col items-center justify-center w-full py-2.5 rounded-lg text-primary hover:text-foreground hover:bg-accent transition-all duration-200"
              title="Analytics"
            >
              <ChartNoAxesCombined strokeWidth={1} />
              <span className="font-figtree text-[10px] 2xl:text-xs  mt-1 leading-none">
                Analytics
              </span>
            </Link>
        </div>
      </div> 

      {/* 2. EXPANDED SHEET WRAPPER PANEL */}
      {sidebartab && (
        <EditorSidebardynamicMenu />
      )}
    </aside>
  )
}