import { useState } from "react"
import {
  ChevronDown,
  Play,
  Share2,
  ZoomIn,
  ZoomOut,
  ChartNoAxesCombined,
  Sliders,
  Eye,
} from "lucide-react"
import { Link } from "react-router"
import SectionEditor from "@/Features/Sections/Editor/Components/SectionEditor"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Outlet } from "react-router"
import { QueryParamsSyncer } from "../ui/queryParamSyncer"
import SidebarStaticMenu from "../editor/SidebarStaticMenu"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import ToggleMediaQuery from "@/Features/Sections/Components/ToggleMediaQuery"
import PublishPage from "@/Features/Sections/Components/PublishPage";
import WebsiteView from "@/Features/Sections/Components/WebsiteView";
import WebsiteMetaData from "@/Features/Sections/Components/WebsiteMetaData"


export function ShopEditorLayout({ children }) {
  const params = useSnapshot(queryParamsStore)
  const { mediaquery, siteid } = params?.state;
  const [zoom, setZoom] = useState(100)
  const [deviceView, setDeviceView] = useState("desktop")


  return (
    // 1. ROOT CONTAINER: Locks outer window height and removes document scrollbars
    <div className="h-screen w-screen overflow-hidden bg-background text-foreground flex flex-col select-none">
      
      {/* 2. FIXED STICKY TOP HEADER */}
      <header className="h-16 border-b bg-card px-3 flex items-center justify-between shrink-0">
        {/* Left Section: Branding & Workspace Navigation */}
        <div className="flex items-center gap-3">
            <img src="/disqav-main.png" width={200} height={200} alt="Disqav Logo" />
        </div>

        {/* Center Section: Responsive Viewports & Quick Tools */}
        <div className="flex items-center gap-4">
          <ToggleMediaQuery />
        </div>

        {/* Right Section: Canvas Zoom & Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Canvas Zoom Slider Control */}
          <div className="flex items-center border rounded-md bg-background">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-r-none"
              onClick={() => setZoom((z) => Math.max(25, z - 10))}
            >
              <ZoomOut className="h-3 w-3" />
            </Button>
            <span className="text-[11px] font-mono w-9 text-center">{zoom}%</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-l-none"
              onClick={() => setZoom((z) => Math.min(200, z + 10))}
            >
              <ZoomIn className="h-3 w-3" />
            </Button>
          </div>
          <PublishPage />
          <WebsiteView />
          <WebsiteMetaData />
          
        </div>
      </header>

      {/* 3. MAIN WORKSPACE VIEW (Fixed Left Strip + Expandable Sheet Overlay + Center Viewport + Fixed Right Inspector) */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        
        {/* LEFT COMPONENT: Fixed Primary Strip & Wix Sliding Sub-Panel Sheet */}
        <SidebarStaticMenu />

        {/* CENTER VIEWPORT: Scrollable Studio Canvas Workspace */}
        <main className="flex-1 bg-muted/40 overflow-auto relative p-8 sm:p-12 flex justify-center items-start">
          <div
            style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}
            className="transition-transform duration-75 ease-out"
          >
           
              <div
                className={cn(
                  // Base layout & dynamic spacing
                  'bg-card border rounded-lg p-4 sm:p-6 lg:p-8 2xl:p-12 flex flex-col gap-4 lg:gap-6 transition-all duration-300',
                  
                  // Desktop layout (laptops, 1080p, 4K)
                  mediaquery === 'desktop' && 'w-full max-w-7xl 2xl:max-w-[1800px] min-h-[calc(100vh-4rem)] mx-auto',
                  
                  // Mobile layout
                  mediaquery === 'mobile' && 'w-full max-w-md min-h-screen'
                )}
              >
                <QueryParamsSyncer />
                <Outlet />
          </div>
            
          </div>
        </main>

        {/* RIGHT COMPONENT: Fixed Property Inspector Panel */}
        <aside className="w-72 border-l bg-card flex flex-col shrink-0 z-10 overflow-y-auto">
          <ScrollArea className="flex-1">
           {<SectionEditor />}
          </ScrollArea>
        </aside>

      </div>
    </div>
  )
}