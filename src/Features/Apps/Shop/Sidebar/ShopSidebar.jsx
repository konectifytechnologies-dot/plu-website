import { Sidebar, SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail, } from "@/components/ui/sidebar"
//import shoplinks from "../utils/shoplinks";
import shoplinks from "@/lib/shoplinks";
import { Link, useParams } from "react-router";
import useQueryParams from "@/hooks/useSearchParams";
import { useLocation } from "react-router";

export default function ShopSidebar(){
    const {params} = useQueryParams()
    const location = useLocation();
    //const {siteid, app_id} = router.query;
    const path = location.pathname;
    return(
        <>
           {shoplinks.map((link, index)=> {
            return(
                <SidebarGroup key={index}>
                    <SidebarGroupLabel>{link.title}</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {link.links.map((item, index)=> {
                                const isActive = path.includes(item.link)
                                return(
                                    <SidebarMenuItem key={index}>
                                        <SidebarMenuButton asChild isActive={isActive}>
                                            <Link to={`${item.link}?siteid=${params?.siteid}&app_id=${params?.app_id}`} >
                                                <item.icon stroke={1.2} />
                                                <span>{item.label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                )
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            )
           })}
        </>
    )
}