
import { Popover, PopoverContent,PopoverTrigger } from "@/components/ui/popover";
import { ChevronDown } from 'lucide-react';
import { useMediaQuery } from "@mantine/hooks";
import { cn } from "@/lib/utils";

export default function Dropdownpage({activePage, title, slug, subpages, font, textColor, hoverColor}){
    const matches = useMediaQuery('(min-width: 56.25em)');


    return(
        <>
            {matches ? <Popover>
                <PopoverTrigger asChild className="p-0">
                    <a href="#"   className={cn('text-sm font-medium flex items-center gap-1' )}>
                        <span>{title}</span>
                        <ChevronDown strokeWidth={1} size="16" />
                    </a>
                </PopoverTrigger>
                    <PopoverContent className="w-80">
                        <ul>
                        {subpages && subpages.map((page)=>(
                            <li key={page.id}>
                                <a style={{fontFamily:`${font.text}`}} href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700">{page.title}</a>
                            </li>
                        ))}
                        </ul>
                    </PopoverContent>
            </Popover> : 
                <details className="group [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer items-center justify-between text-xl font-semibold">
                        <span  className={cn('text-sm font-medium')}>{title}</span>

                        <span className="shrink-0 transition duration-300 group-open:-rotate-180">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="size-5"
                            viewBox="0 0 20 20"
                            fill={textColor}
                        >
                            <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                            />
                        </svg>
                        </span>
                    </summary>
                    <ul className="mt-2 space-y-1 px-4">
                        {subpages && subpages.map((page)=>(
                            <li key={page.id}>
                                <a style={{color:textColor, fontFamily:`${font}`}} href="#" className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700">{page.title}</a>
                            </li>
                        ))}
                    </ul>
                </details>
            }
        </>
    )
}