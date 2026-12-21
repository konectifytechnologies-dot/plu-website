import links from "@/lib/links";
import { SidebarGroup, SidebarGroupLabel,SidebarMenu,SidebarMenuButton,SidebarMenuItem,  } from "../ui/sidebar";
import { cn } from "@/lib/utils";
import { Link } from "react-router";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";

export default function DashSidebar(){
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state
    const path = 'home'
    return(
        <>
            <SidebarGroup>
                <SidebarGroupLabel >Menu</SidebarGroupLabel>
                <SidebarMenu>
                    {links.menuLinks.map((item, index)=>{
                        const isActive = path === item.link;
                        return(
                        <SidebarMenuItem key={index}>
                            <SidebarMenuButton className={cn('', isActive && 'bg-white border-l border-primary')}>
                                {item.icon && <item.icon />}
                                <Link to={`${item.link}?siteid=${siteid}`}>{item.name}</Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        )
                    })}
                </SidebarMenu> 
            </SidebarGroup>
            <SidebarGroup>
                <SidebarGroupLabel >Settings</SidebarGroupLabel>
                <SidebarMenu>
                    {links.settingsLinks.map((item, index)=>{
                        const isActive = path === item.link;
                        return(
                        <SidebarMenuItem key={index}>
                            <SidebarMenuButton className={cn('hover:bg-secondary-foreground hover:text-white', isActive && 'bg-secondary-foreground text-white  border-l border-primary')}>
                                {item.icon && <item.icon />}
                                <Link to={item.link}>{item.name}</Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        )
                    })}
                </SidebarMenu>
            </SidebarGroup>
            <SidebarGroup>
                <SidebarGroupLabel >Extras</SidebarGroupLabel>
                <SidebarMenu>
                    {links.extraLinks.map((item, index)=>{
                        const isActive = path === item.link;
                        return(
                        <SidebarMenuItem key={index}>
                            <SidebarMenuButton className={cn('', isActive && 'bg-white-light  border-l border-primary')}>
                                {item.icon && <item.icon />}
                                <Link to={item.link}>{item.name}</Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        )
                    })}

                </SidebarMenu>
            </SidebarGroup>
        </>
    )
}