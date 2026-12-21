import { useLocation } from "react-router";
import sidebarlinks from "@/Features/Apps/utils/sidebarlinks";
import useQueryParams from "@/hooks/useSearchParams";
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent
 } from "@/components/ui/sidebar"
 import { Link } from "react-router";

const SidebarLinks = ()=>{
    const {params} = useQueryParams();
    const location = useLocation()
    const path = location.pathname;
    const parts = path.split('/')
    const param = parts[1];
    const links = sidebarlinks[param];
    

    return(
        <>
            {links.map((link, index)=> {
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

export default SidebarLinks