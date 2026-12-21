import { useDisclosure } from "@mantine/hooks";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { IconChevronCompactDown, IconChevronCompactUp } from "@tabler/icons-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command"
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";

export default function PostCategoriesdropdown(){
    const {params, updateParams} = useQueryParams()
    const [term, setTerm] = useState(null)
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const [opened, handlers] = useDisclosure(false); 
   

    const handleSelect = (category)=> {
        updateParams({
            category:category.name,
            categoryid:category.id
        })
    }
    


    const {data:categories, isPending, isLoading, isError} = useQuery({
        queryKey:['BLOG_CATEGORIES', {id:params?.siteid, type:'blog'}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/feature/categories/${params?.siteid}?type=blog`)
            return data;
        },
    });
    const items = categories?.data;
    useEffect(() => {
        if (triggerRef.current) {
            setTriggerWidth(triggerRef.current.offsetWidth);
        }
    }, []);
    return(
        <>
         <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger ref={triggerRef} asChild>
                    {<Button variant="outline" size="lg"  className="w-full flex items-center justify-between">
                        {params?.category ? params?.category : 'Select Category'}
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
                        className="sticky top-0 bg-white z-10 border-b border-gray-200"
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