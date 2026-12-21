import { useDidUpdate, useDisclosure } from "@mantine/hooks";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { IconChevronCompactDown, IconChevronCompactUp } from "@tabler/icons-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command"
import { useWebsiteData } from "../../hooks/usePersistentWebsiteData";
import axios from "@/lib/axios";

export default function WebsiteCategory(){
    const {store, updateField} = useWebsiteData();
    const [term, setTerm] = useState(null)
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const [opened, handlers] = useDisclosure(false); 

   const handleSelect = (item)=> {
        updateField('data.category', item.name)
        updateField('data.categoryid', item.id)
   }


    const {data:categories, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_CATEGORIES'], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/main-categories`)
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
         <div>
            <div className="py-4">
                <h2 className="font-bebas text-primary text-2xl">Industry</h2>
                <h6 className="font-figtree text-base font-medium">Select The Industry Your Business Belongs In</h6>
            </div>
            <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger ref={triggerRef} asChild>
                    {<Button variant="outline" size="lg"  className="w-full flex items-center justify-between">
                        {store.data.category ? store.data.category : 'Select Category'}
                        {<IconChevronCompactDown stroke={1.2} />} 
                    </Button>}
                </PopoverTrigger>
                <PopoverContent  className="p-0" style={{width:triggerWidth}}>
                    <Command>
                    {/* Sticky search input */}
                    <CommandInput
                        defaultValue={term}
                        onChange={(e) => setTerm(e.target.value)}
                        placeholder="Search..."
                        className="sticky top-0 bg-transparent z-10 border-b border-gray-200"
                    />
                    <CommandList>
                        {categories ? 
                            <>
                            {categories?.length > 0 ? (
                                categories?.map((item) => (
                                    <CommandItem
                                        key={item.id}
                                        onSelect={() => {
                                            handleSelect(item)
                                            handlers.toggle()
                                        }}
                                        className="flex flex-col items-start"
                                    >
                                        <span className="text-primary font-figtree font-medium">{item.name}</span>
                                    </CommandItem>
                                ))
                                ) : (<div className="p-2 font-figtree text-gray-500">No results found</div>)}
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
        </div> 
        </>
    )
} 