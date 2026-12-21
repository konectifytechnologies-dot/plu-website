import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";
import clsx from "clsx";
import { cn } from "@/lib/utils";
import Pagelist from "@/Features/Pages/Components/PageList";
import SidebarSectionlist from "@/Features/Sections/Components/SidebarSectionList";
import WebsiteBrandEditor from "@/Features/Website-Editor/Components/editor-ui/WebsiteBrandEditor";
import MediaEditor from "@/Features/Website-Editor/Components/editor-ui/MediaEditor";
import WebsiteSettings from "@/Features/Website-Editor/Components/editor-ui/WebsiteSettings";
import Apps from "@/Features/Apps/Components/Apps";
import AddTexts from "@/Features/Sections/Components/AddTexts";
import SectionLayouts from "@/Features/Sections/Editor/Components/SectionLayouts";
import AddElement from "@/Features/Sections/Components/AddElement";
import WebsiteWidgets from "@/Features/Website-Editor/Components/editor-ui/WebsiteWidgets";
import { X } from "lucide-react";
import ListPages from "@/Features/Pages/Components/ListPages";



export default function EditorSidebardynamicMenu(){
    const snap = useSnapshot(queryParamsStore);
    const {siteid, isOpen, sidebartab} = snap?.state
     const updateQueryParams = useUpdateQueryParams();
    const variantComponents = {
        sections: SidebarSectionlist,
        pages: ListPages, 
        brand: WebsiteBrandEditor, 
        uploads:MediaEditor,
        settings:WebsiteSettings,
        apps:Apps,
        text:AddTexts,
        layouts:SectionLayouts,
        elements:AddElement,
        widgets:WebsiteWidgets
    }   

    const handleClose = ()=> {
        updateQueryParams({sidebartab:null, isOpen:false})
    }

    if(sidebartab === null || sidebartab === undefined){
        return (
            <>
                <div
                    className={clsx(
                        //"fixed border-t border-input py-1 left-24 bg-white px-4  z-50 overflow-y-scroll",
                        //"h-[calc(100vh-3.5rem)]",
                        "bg-white",
                        "transform transition-all duration-300 ease-in-out",
                        isOpen || isOpen === 'true' ? "w-80 block" : "w-0 hidden"
                    )}
                >
                    <></>
                </div>
            </>
        )
    }

    const RenderComponent = variantComponents[sidebartab];


    return (
        <>
            <aside
                  className={cn(
                    "absolute left-full  z-100 top-0 h-screen w-95 sm:w-105 bg-card border-r shadow-2xl  flex flex-col transition-all duration-300 ease-in-out animate-in slide-in-from-left-3"
                  )}
                >
                  {/* 1. PANEL HEADER */}
                  <div className="h-14 border-b px-5 flex items-center justify-between shrink-0 bg-card/60 backdrop-blur">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm capitalize text-foreground tracking-tight">
                        {sidebartab}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleClose}
                      className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-accent"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
            
                  <div className="grid flex-1 h-full  px-2 bg-gray-50 py-3 auto-rows-min gap-6 overflow-y-scroll py-4">
                     
                        <RenderComponent />
                      
                  </div>
                 
                </aside>
        </>
    )
}


