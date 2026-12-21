import { SidebarGroup, SidebarGroupLabel,SidebarMenu,SidebarMenuButton,SidebarMenuItem, } from "@/components/ui/sidebar";
import links from "../Utils/sidebarlinks";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useRouter } from "next/router";


export default function DashSidebar(){
    const router = useRouter();
    const path = router.pathname;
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
                                <Link href={item.link}>{item.name}</Link>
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
                                <Link href={item.link}>{item.name}</Link>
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
                                <Link href={item.link}>{item.name}</Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        )
                    })}

                </SidebarMenu>
            </SidebarGroup>
        </>
    )
}

