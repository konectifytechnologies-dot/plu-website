import { Outlet, Link } from "react-router-dom";
import { useState } from "react";
import NavSidebar from "./NavSidebar";
import AppNavbar from "./AppNavbar";



export default function AccountLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  
  const toggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileSidebarOpen((open) => !open);
    } else {
      setSidebarCollapsed((collapsed) => !collapsed);
    }
  };

  return (
    <>
       <div className="min-h-screen bg-[#f5f7f6] text-slate-900">
        <NavSidebar
          mobileOpen={mobileSidebarOpen}
          collapsed={sidebarCollapsed}
          onClose={() => setMobileSidebarOpen(false)}
        />
        {mobileSidebarOpen && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
          />
        )}
        <AppNavbar onMenuClick={toggleSidebar} collapsed={sidebarCollapsed}/>
        <main
          className={`min-h-screen pt-[80px] transition-[margin] duration-300 ${
            sidebarCollapsed ? "lg:ml-[88px]" : "lg:ml-[260px]"
          }`}
        >
            <div className="min-h-[calc(100vh-80px)] p-4 sm:p-6 lg:p-8">
              <Outlet />
            </div>
        </main>
       </div>

    </>
  );
}