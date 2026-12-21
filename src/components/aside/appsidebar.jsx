import { Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem, } from "../ui/sidebar"
import { Separator } from "../ui/separator"
import BackToEditor from "../Layouts/BacktoEditor"

export function AppSidebar({children, ...props }) {
    return(
        <>
            <Sidebar variant="inset"   {...props} >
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
                    {children}
                </SidebarContent>
                <SidebarFooter>

                </SidebarFooter>
            </Sidebar>
        </>
    )
}