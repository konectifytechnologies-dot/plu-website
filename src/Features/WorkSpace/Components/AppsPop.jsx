import { DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuLabel,DropdownMenuTrigger, } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { LayoutGrid,LayoutTemplate,NotepadText,Store,Airplay,AppWindow      } from 'lucide-react';
import Link from "next/link";

export default function Apps(){
    const apps = [
        {
            label: 'Blog',
            icon: <LayoutTemplate size={48} className="shrink-0" />,
            link: '/blog'
        },
        {
            label: 'Forms',
            icon: <NotepadText  size={28} className="shrink-0" />,
            link: '/forms'
        },
        {
            label: 'Shop',
            icon: <Store  size={28} className="shrink-0" />,
            link: '/shop'
        },
        {
            label: 'MarketPlace',
            icon: <Airplay  size={28} className="shrink-0" />,
            link: '/marketplace'
        },
        {
            label: 'CMS',
            icon: <AppWindow  size={28} className="shrink-0" />,
            link: '/cms'
        },
    ]
    return(
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        aria-label="Open edit menu"
                    >
                        <LayoutGrid size={38}  aria-hidden="true" />
                        DISQAV Apps
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="pb-2">
                    <DropdownMenuLabel>Apps</DropdownMenuLabel>
                    <div className="grid grid-cols-3 gap-4">
                        {apps.map((app, index)=> (
                            <DropdownMenuItem key={index} asChild >
                                <Link href={app.link} target="_blank" >
                                    {app.icon}
                                   <span>{app.label}</span>
                                </Link>
                            </DropdownMenuItem>
                        ))}
                    </div>
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    )
}