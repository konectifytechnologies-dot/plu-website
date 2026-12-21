import { useDidUpdate, useDisclosure } from "@mantine/hooks";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { useState, useEffect, useRef } from "react";
import { IconChevronCompactDown, IconChevronCompactUp } from "@tabler/icons-react";
import { Skeleton } from "../ui/skeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command"
import axios from "@/lib/axios";
import { abbreviateString } from "@/lib/utilFns";

export default function LandlordsDropdown({handleSelect, landlord}){
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const is_active = false;
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const [opened, handlers] = useDisclosure(false); 
    const url = `/api/landlords?page=${page}&query=${query || null}&is_active=${is_active}`
    
    const {data:landlords, isPending, isLoading, isError, error} = useQuery({
            queryKey:['AGENT_LANDLORDS', {query,page,is_active}], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/landlords?page=${page}&query=${query || null}&is_active=${is_active}`)
                return data;
            }, 
        });
    const items = landlords?.data;
    
    useEffect(() => {
        if (triggerRef.current) {
            setTriggerWidth(triggerRef.current.offsetWidth);
        }
    }, []);
    return(
        <>
         <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger ref={triggerRef} asChild>
                    {<Button variant="outline" size="lg"  className="w-full rounded-xl flex items-center justify-between">
                        {landlord ? landlord : 'Select Landlord'}
                        {<IconChevronCompactDown stroke={1.2} />} 
                    </Button>}
                </PopoverTrigger>
                <PopoverContent  className="p-0" style={{width:triggerWidth}}>
                    <Command>
                    {/* Sticky search input */}
                    <CommandInput
                        defaultValue={query}
                        onChange={(e) => setTerm(e.target.value)}
                        placeholder="Search..."
                        className="sticky top-0 z-10"
                    />
                    <CommandList className="py-2">
                        {landlords ? 
                            <>
                            {landlords?.data.length > 0 ? (
                                landlords?.data.map((item) => (
                                    <CommandItem
                                        key={item.id}
                                        onSelect={() => {
                                            handleSelect(item)
                                            handlers.toggle()
                                        }}
                                        className="flex cursor-pointer items-center gap-2"
                                    >
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-white font-figtree">
                                            {abbreviateString(item.name)}
                                        </div>
                                        <span className="text-primary font-figtree font-text font-medium">{item.name}</span>
                                    </CommandItem>
                                ))
                                ) : (<div className="p-2 text-gray-500 font-figtree">No results found</div>)}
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