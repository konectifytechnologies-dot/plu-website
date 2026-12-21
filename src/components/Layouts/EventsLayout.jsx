import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {Menu} from "lucide-react";
import { Button } from "@/components/ui/button";
import eventLinks from "@/lib/eventLinks";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useLocation } from "react-router";
import { UserCard } from "../auth/UserCard";
import { cn } from "@/lib/utils";
import useQueryParams from "@/hooks/useSearchParams";
import BackToEditor from "./BacktoEditor";

// Reusable Sidebar Nav Links Component
const NavLinks = ({ onClick }) => {
  const path = useLocation()
  const pathname = path.pathname;
  const {params} = useQueryParams()

  return (
    <nav className="space-y-1 px-3">
      {eventLinks.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.url
        return (
          <NavLink
            key={item.name}
            to={`${item.link}?siteid=${params?.siteid}&app_id=${params?.app_id}`}
            //end={item.link === "/events"}
            onClick={onClick}
            className={cn('flex items-center font-figtree gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors text-muted-foreground hover:bg-muted hover:text-foreground',
              active && 'bg-primary text-primary-foreground shadow-sm'
            )}
          >
            <Icon className="h-4 w-4" />
            {item.name}
          </NavLink>
        );
      })}
    </nav>
  );
};

export default function EventsLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    /* 1. Lock screen height and prevent body scrolling */
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-muted/20">
      
      {/* 2. Fixed Header */}
      <header className="h-16 shrink-0 border-b bg-background z-40 px-4 sm:px-6">
        <div className="flex h-full items-center justify-between">
          {/* Brand & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0 pt-6">
                <div className="px-6 mb-6 flex items-center gap-2">
                  <img src="/disqav-main.png" width={200} height={200} alt="Disqav Logo" />
                </div>
                <NavLinks onClick={() => setMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>

            <Link to="/events" className="flex items-center gap-2 font-bold text-xl">
              <img src="/disqav-main.png" width={200} height={200} alt="Disqav Logo" />
            </Link>
          </div>

          

          {/* User Controls */}
          <div className="flex items-center gap-3">
            <UserCard />
          </div>
        </div>
      </header>

      {/* 3. Main Workspace Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Fixed Desktop Sidebar */}
        <aside className="hidden md:block w-64 border-r bg-background py-6 shrink-0 h-full overflow-y-auto">
          <BackToEditor />
          <NavLinks />
        </aside>

        {/* 4. Independent Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}