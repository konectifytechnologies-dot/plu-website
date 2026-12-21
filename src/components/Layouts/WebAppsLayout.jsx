import SidebarLinks from "../aside/SidebarLinks"
import {
    SidebarInset, 
    SidebarProvider,
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarTrigger,
    SidebarMenuButton,
    SidebarMenuItem,
 } from "@/components/ui/sidebar"
import { Separator } from "../ui/separator"
import { Outlet } from "react-router"
import { useLocation } from "react-router"
import BackToEditor from "./BacktoEditor"

export default function WebAppsLayout(){
    const location = useLocation();
    const path = location.pathname;
    const isAddPost = path.includes('add-post')
   

   




    

    return( 
        <>
        <SidebarProvider>
            <Sidebar variant="inset"    >
                <SidebarHeader  >
                    <SidebarMenu>
                        <SidebarMenuItem>
                            
                            <SidebarMenuButton size="lg" asChild>
                            <a href="#">
                                <img src="/disqav-main.png" width={200} height={200} alt="Disqav Logo" />
                            </a>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <Separator className="my-3" />
                        <SidebarMenuItem>
                           
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarHeader>
                <SidebarContent>
                    <BackToEditor />
                    <SidebarLinks />
                </SidebarContent>
                <SidebarFooter>

                </SidebarFooter>
            </Sidebar>
            <SidebarInset> 
                <header className="flex h-16 shrink-0 items-center gap-2 mx-auto w-[80%]">
                    <div className="flex items-center justify-between w-full px-3">
                        <div className="flex items-center gap-2">
                            <SidebarTrigger className="-ml-1" />
                            <Separator
                                orientation="vertical"
                                className="mr-2 data-[orientation=vertical]:h-4"
                            />
                        </div>
                        {isAddPost ? <></> : <></>}
                    </div>
                </header>
                {<section className="flex flex-1 flex-col gap-4 p-4 bg-white">
                    <div className="md:mx-auto md:w-[80%]">
                        <Outlet />
                    </div>
                </section>}
            </SidebarInset>
        </SidebarProvider>

        </>
    ) 
}   

