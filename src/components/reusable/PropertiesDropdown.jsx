import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useDisclosure } from "@mantine/hooks";
import { Button } from "../ui/button";
import { useState, useEffect, useRef } from "react";
import { Skeleton } from "../ui/skeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command"
import { IconChevronCompactDown } from "@tabler/icons-react";
import axios from "@/lib/axios";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { abbreviateString } from "@/lib/utilFns";

export default function PropertiesDropdown({handleSelect, property = null}){
    const [page, setPage] = useState(1);
    const [query, setQuery] = useState('')
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const [opened, handlers] = useDisclosure(false);


    const {data:properties, isPending, isLoading, isError, error} = useQuery({
            queryKey:['USER_PROPERTIES',  {page, query}], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/properties?page=${page}&term=${query || null}`)
                return data;
            }, 
        });
        useEffect(() => {
                if (triggerRef.current) {
                    setTriggerWidth(triggerRef.current.offsetWidth);
                }
        }, []);
        
    return(
        <>
        <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger ref={triggerRef} asChild>
                    {<Button variant="outline" size="lg"  className="w-full rounded-xl font-figtree flex items-center justify-between">
                        {property ? property : 'Select Property'}
                        {<IconChevronCompactDown stroke={1.2} />} 
                    </Button>}
                </PopoverTrigger>
                <PopoverContent  className="p-0" style={{width:triggerWidth}}>
                    <Command>
                    {/* Sticky search input */}
                    <CommandInput
                        defaultValue={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search..."
                        className="sticky top-0 z-10"
                    />
                    <CommandList>
                        {properties ? 
                            <>
                            {properties?.data.length > 0 ? (
                                properties?.data.map((item) => (
                                    <CommandItem
                                        key={item.id}
                                        onSelect={() => {
                                            handleSelect(item)
                                            handlers.toggle()
                                        }}
                                        className="flex gap-2 py-2 items-center"
                                    >
                                             <Avatar className="bg-primary">
                                                <AvatarImage
                                                    src={item.picture}
                                                    alt="@shadcn"
                                                    className="grayscale"
                                                />
                                                <AvatarFallback className="text-primary font-figtree">
                                                    {abbreviateString(item.name)}
                                                </AvatarFallback>
                                            </Avatar>

                                        <span className="text-primary font-text font-medium">{item.name}</span>
                                    </CommandItem>
                                ))
                                ) : (<div className="p-2 text-gray-500">No results found</div>)}
                            </>
                            :
                            <>
                            {Array(15)
                                .fill(0)
                                .map((_, index) => (
                                    <CommandItem key={index}>
                                        <Skeleton  className="h-4 rounded-none w-full" />
                                    </CommandItem>
                                ))} 
                            </>
                        }
                    </CommandList>
                    </Command>
                </PopoverContent>
            </Popover> 
        </>
    )
}