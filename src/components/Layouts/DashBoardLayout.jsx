import { useState } from "react"
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  BarChart3,
  Settings,
  TextAlignJustify,
  Search,
  Bell,
  ChevronLeft,
  LogOut,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import BackToEditor from "./BacktoEditor"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Link, Outlet } from "react-router"
import User from "../auth/user"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import shoplinks from "@/lib/shoplinks";
import { Label } from "../ui/label"
import { useLocation } from "react-router"
import useQueryParams from "@/hooks/useSearchParams"
import { Separator } from "../ui/separator"
import { ScrollArea } from "../ui/scroll-area"
import { UserCard } from "../auth/UserCard"
import { WelcomeHeader } from "../editor/WelcomeHeader"

// Navigation items configuration
const navItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "#", active: true },
  { title: "Orders", icon: ShoppingBag, href: "#" },
  { title: "Products", icon: Package, href: "#" },
  { title: "Customers", icon: Users, href: "#" },
  { title: "Analytics", icon: BarChart3, href: "#" },
  { title: "Settings", icon: Settings, href: "#" },
]



export function DashboardLayout() {
  const {params} = useQueryParams()
    const location = useLocation();
    //const {siteid, app_id} = router.query;
    const path = location.pathname;
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex">
      {/* 1. DESKTOP SIDEBAR */}
      <aside
        className={cn(
          "hidden md:flex flex-col border-r bg-card h-full shrink-0 transition-all duration-300 relative",
          isSidebarCollapsed ? "w-16" : "w-64"
        )}
      >
        {/* Brand Logo & Collapse Toggle */}
        <div className="h-16 border-b flex items-center justify-between px-4">
          {!isSidebarCollapsed && (
            <img src="/disqav-main.png" width={200} height={200} alt="Disqav Logo" />
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className={cn("h-8 w-8", isSidebarCollapsed && "mx-auto")}
          >
            <ChevronLeft
              className={cn(
                "h-4 w-4 transition-transform",
                isSidebarCollapsed && "rotate-180"
              )}
            />
          </Button>
        </div>

        {!isSidebarCollapsed && <div className="p-2">
            <BackToEditor />
            <Separator className="my-2" />
        </div>}
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
            {shoplinks.map((link, index)=> {
                return(
                    <div key={link.title} className="py-2">
                        <Label className="uppercase text-xs font-figtree text-muted-foreground py-1">{link.title}</Label>
                        {link.links.map((item, index)=> {
                            const isActive = path.includes(item.link)
                            return(
                                <Link
                                    key={item.label}
                                    to={`${item.link}?siteid=${params?.siteid}&app_id=${params?.app_id}`}
                                    className={cn(
                                        "flex items-center font-figtree gap-3 hover:gap-4 hover:border hover:border-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-all",
                                        isActive &&  "border border-blue-900 bg-blue-50 text-primary shadow-md",
                                        isSidebarCollapsed && "justify-center px-0"
                                    )}
                                    title={isSidebarCollapsed ? item.label : undefined}
                                >
                                    <item.icon stroke={1.2} className="h-5 w-5 shrink-0" />
                                    {!isSidebarCollapsed&& <span>{item.label}</span>}
                                </Link>
                            )
                        })}
                    </div>
                )
            })}

        </nav>
      </aside>

      {/* 2. MAIN CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col h-full min-w-0">
        {/* TOP HEADER */}
       <header className="h-16 border-b bg-card px-4 md:px-6 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile Sheet Trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden flex items-center flex-col gap-1">
                  <TextAlignJustify   />
                  <span className="text-primary font-medium font-figtree">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <SheetHeader className="p-4 border-b text-left">
                  <SheetTitle className="font-bold text-lg text-primary">
                        <img src="/disqav-main.png" width={200} height={200} alt="Disqav Logo" />
                  </SheetTitle>
                </SheetHeader>
                <nav className="grid flex-1 auto-rows-min gap-6 overflow-y-scroll p-2">
                    <ScrollArea className="flex-1 pr-4 mt-4">
                            {shoplinks.map((link, index)=> {
                                return(
                                    <div key={link.title} className="py-2">
                                        <Label className="uppercase text-xs font-figtree text-muted-foreground py-1">{link.title}</Label>
                                        {link.links.map((item, index)=> {
                                            const isActive = path.includes(item.link)
                                            return(
                                                <Link
                                                    key={item.label}
                                                    to={`${item.link}?siteid=${params?.siteid}&app_id=${params?.app_id}`}
                                                    className={cn(
                                                        "flex items-center font-figtree gap-3 hover:gap-4 hover:border hover:border-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-all",
                                                        isActive &&  "border border-blue-900 bg-blue-50 text-primary shadow-md",
                                                        isSidebarCollapsed && "justify-center px-0"
                                                    )}
                                                    title={isSidebarCollapsed ? item.label : undefined}
                                                >
                                                    <item.icon stroke={1.2} className="h-5 w-5 shrink-0" />
                                                    {!isSidebarCollapsed&& <span>{item.label}</span>}
                                                </Link>
                                            )
                                        })}
                                    </div>
                                )
                            })}
                    </ScrollArea>
                </nav>
              </SheetContent>
            </Sheet>

            {/* Global Search Bar */}
            
          </div>

          {/* Header Action Items */}
          <div className="flex items-center gap-2 sm:gap-4">
            <UserCard />
          </div>
        </header>

        {/* PAGE VIEWPORT */}
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden overflow-y-auto">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-muted-foreground">
              <WelcomeHeader />
              <Outlet />
            </div>
        </main>
      </div>
    </div>
  )
}