import React, { useState } from 'react';
import {
  LayoutDashboard,
  Table,
  FormInput,
  BellRing,
  File,
  LogIn,
  AlertOctagon,
  Search,
  Plus,
  Maximize2,
  Bell,
  ChevronDown,
  User,
  Settings,
  Lock,
  LogOut,
  Calendar,
  Menu,
  X,
} from 'lucide-react';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll position inside the scrollable container
  const handleScroll = (e) => {
    if (e.currentTarget.scrollTop > 10) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-[#F4F7FB] flex overflow-hidden font-sans text-gray-800">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* FIXED SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#000040] text-white flex flex-col justify-between transform transition-transform duration-300 ease-in-out shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            {/* Logo Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-[#4DB1E2]/10 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-[#4DB1E2] flex items-center justify-center font-bold text-[#000040] text-xs">
                  ★
                </div>
                <span className="font-bold text-lg text-white tracking-wide">
                  Spark Admin
                </span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Menu */}
            <nav className="p-4 space-y-6 text-sm overflow-y-auto max-h-[calc(100vh-8rem)]">
              <div>
                <span className="text-[10px] font-semibold text-[#85CBF6]/60 uppercase tracking-wider block mb-3 px-3">
                  Menu
                </span>
                <a
                  href="#dashboard"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#4DB1E2]/15 text-[#85CBF6] font-medium transition"
                >
                  <LayoutDashboard className="w-4 h-4 text-[#4DB1E2]" />
                  <span>Dashboard</span>
                </a>
              </div>

              <div>
                <span className="text-[10px] font-semibold text-[#85CBF6]/60 uppercase tracking-wider block mb-3 px-3">
                  Components
                </span>
                <div className="space-y-1">
                  <a
                    href="#tables"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition"
                  >
                    <Table className="w-4 h-4 text-gray-400" />
                    <span>Basic Tables</span>
                  </a>
                  <a
                    href="#forms"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition"
                  >
                    <FormInput className="w-4 h-4 text-gray-400" />
                    <span>Forms & Input</span>
                  </a>
                  <a
                    href="#buttons"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition"
                  >
                    <BellRing className="w-4 h-4 text-gray-400" />
                    <span>Buttons & Alerts</span>
                  </a>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-semibold text-[#85CBF6]/60 uppercase tracking-wider block mb-3 px-3">
                  Pages
                </span>
                <div className="space-y-1">
                  <a
                    href="#blank"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition"
                  >
                    <File className="w-4 h-4 text-gray-400" />
                    <span>Blank Page</span>
                  </a>
                  <a
                    href="#login"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition"
                  >
                    <LogIn className="w-4 h-4 text-gray-400" />
                    <span>Login Screen</span>
                  </a>
                  <a
                    href="#error"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition"
                  >
                    <AlertOctagon className="w-4 h-4 text-gray-400" />
                    <span>Error 404</span>
                  </a>
                </div>
              </div>
            </nav>
          </div>

          {/* User Profile Card */}
          <div className="p-4 border-t border-[#4DB1E2]/10 shrink-0">
            <div className="flex items-center gap-3 bg-white/5 p-2.5 rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                alt="User Avatar"
                className="w-9 h-9 rounded-md object-cover"
              />
              <div className="overflow-hidden">
                <h4 className="text-sm font-semibold text-white truncate">Administrator</h4>
                <p className="text-xs text-[#85CBF6]/70 truncate">admin@email.com</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* RIGHT CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        
        {/* FIXED HEADER WITH DYNAMIC GLASSMORPHISM */}
        <header
          className={`h-16 px-4 lg:px-8 flex items-center justify-between shrink-0 z-30 transition-all duration-300 absolute top-0 left-0 right-0 ${
            isScrolled
              ? 'bg-[#F4F7FB]/70 backdrop-blur-md border-b border-white/50 shadow-sm'
              : 'bg-[#F4F7FB] border-b border-transparent'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg text-gray-500 hover:bg-white/50 lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button className="hidden sm:flex items-center gap-2 bg-[#000040] text-white text-xs font-semibold px-3.5 py-2 rounded-lg hover:bg-[#000030] transition shadow-xs">
              <Plus className="w-4 h-4" />
              <span>Create</span>
            </button>
          </div>

          <div className="flex-1 max-w-md mx-4 hidden sm:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search anything in Spark..."
                className="w-full bg-white/80 backdrop-blur-sm text-xs rounded-lg pl-3 pr-9 py-2 text-gray-700 border border-gray-200/60 focus:outline-none focus:border-[#4DB1E2] transition shadow-xs"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-white/50 hidden sm:block">
              <Maximize2 className="w-4 h-4" />
            </button>
            
            <button className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-white/50 relative">
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 bg-[#4DB1E2] rounded-full absolute top-1.5 right-1.5" />
            </button>

            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/50"
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                  alt="User Avatar"
                  className="w-8 h-8 rounded-md object-cover"
                />
                <span className="text-xs font-semibold text-gray-700 hidden md:block">
                  Administrator
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden md:block" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white/90 backdrop-blur-lg rounded-xl shadow-lg border border-gray-100 py-2 z-50 text-xs">
                  <div className="px-4 py-2 border-b border-gray-100 text-[10px] font-bold text-[#4DB1E2] tracking-wider uppercase">
                    Welcome !
                  </div>
                  <a href="#account" className="flex items-center gap-2.5 px-4 py-2 text-gray-700 hover:bg-gray-50">
                    <User className="w-4 h-4 text-gray-400" />
                    <span>My Account</span>
                  </a>
                  <a href="#settings" className="flex items-center gap-2.5 px-4 py-2 text-gray-700 hover:bg-gray-50">
                    <Settings className="w-4 h-4 text-gray-400" />
                    <span>Settings</span>
                  </a>
                  <a href="#lock" className="flex items-center gap-2.5 px-4 py-2 text-gray-700 hover:bg-gray-50">
                    <Lock className="w-4 h-4 text-gray-400" />
                    <span>Lock Screen</span>
                  </a>
                  <div className="border-t border-gray-100 my-1" />
                  <a href="#logout" className="flex items-center gap-2.5 px-4 py-2 text-red-500 hover:bg-red-50">
                    <LogOut className="w-4 h-4 text-red-400" />
                    <span>Logout</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* SCROLLABLE MAIN CONTENT AREA */}
        <div
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto flex flex-col justify-between pt-16"
        >
          <main className="p-4 lg:p-8 space-y-6">
            {/* Dashboard Sub-Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-[#000040]">Dashboard</h1>
                <p className="text-xs text-gray-500">
                  An easy way to manage sales with care and precision.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-gray-200/50 text-xs text-gray-600 shadow-xs self-start sm:self-auto">
                <Calendar className="w-3.5 h-3.5 text-[#4DB1E2]" />
                <span>January 12, 2026</span>
              </div>
            </div>

            {/* EMPTY CONTENT AREA */}
            <div className="min-h-[1200px] border-2 border-dashed border-[#85CBF6]/40 rounded-2xl flex items-center justify-center p-8 text-center bg-white/40">
              {children || (
                <div className="max-w-xs space-y-2">
                  <p className="text-sm font-semibold text-[#000040]">Main Content Slot</p>
                  <p className="text-xs text-gray-400">
                    Scroll down to see the header seamlessly transition into a glassmorphic frosted pane!
                  </p>
                </div>
              )}
            </div>
          </main>

          {/* FOOTER */}
          <footer className="bg-white/60 backdrop-blur-xs border-t border-gray-200/50 py-4 px-4 lg:px-8 text-xs text-gray-400 flex flex-col md:flex-row items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-[#000040]">★ Spark Admin</span>
              <span>© 2026 Made with</span>
              <span className="text-red-400">♥</span>
              <span>by Spark Admin</span>
            </div>

            <div className="flex items-center gap-4 text-gray-500">
              <a href="#overview" className="hover:text-[#4DB1E2]">Overview</a>
              <a href="#statistics" className="hover:text-[#4DB1E2]">Statistics</a>
              <a href="#help" className="hover:text-[#4DB1E2]">Help & Documentation</a>
              <a href="#status" className="hover:text-[#4DB1E2] flex items-center gap-1">
                Status <span className="w-1.5 h-1.5 bg-[#4DB1E2] rounded-full inline-block" />
              </a>
            </div>
          </footer>
        </div>

      </div>
    </div>
  );
}