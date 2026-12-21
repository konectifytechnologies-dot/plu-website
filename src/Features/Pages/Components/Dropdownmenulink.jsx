import Link from "next/link"
import { useRouter } from "next/router";
import { cn } from "@/lib/utils";

export default function DropdownmenuLink({name, link, icon}){
    const router = useRouter();
    const isLink = (link.includes(router.pathname));
    return(
        <>
             <Link href={link} className={`py-1 px-1 flex items-center gap-3 text-base rounded-lg dark:text-white  group transition-colors duration-300   ${isLink ? 'bg-blue-900 text-white' : 'hover:bg-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                <span 
                    className={cn("text-sm font-text", isLink && 'text-white' )}
                >
                    {icon}
                </span>
                <span className={`text-sm font-medium text-gray-700 ${isLink ? 'text-white' : ''} `}>{name}</span>
            </Link>
        </>
    )
}