import { useDidUpdate, useDisclosure } from "@mantine/hooks";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { IconChevronCompactDown, IconChevronCompactUp } from "@tabler/icons-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command"
import { queryParamsStore } from "@/stores/queryParamsStore";
import { readSessionStorageValue } from "@mantine/hooks";
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";

export default function PropertyTypesDropdown({handleSelect, type}){
    const {params} = useQueryParams()
    const queryClient = useQueryClient()
    const [term, setTerm] = useState(null)
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const [opened, handlers] = useDisclosure(false); 
    //const [selected, setSelected] = useState(value);
    const value = readSessionStorageValue({ key: `app-data-${params?.siteid}` });
   


    const {data:types, isPending, isLoading, isError, error} = useQuery({
        queryKey:['PRODUCT_TYPES', {id:params?.siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/product/types/${params?.siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['PRODUCT_TYPES', {id:params?.siteid}]); },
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
                    {<Button variant="outline" size="lg"  className="w-full flex items-center justify-between">
                        {type ? type : 'Select Property Type'}
                        {<IconChevronCompactDown stroke={1.2} />} 
                    </Button>}
                </PopoverTrigger>
                <PopoverContent  className="p-0" style={{width:triggerWidth}}>
                    <Command>
                    <CommandList>
                        {types ? 
                            <>
                            {types.length > 0 ? (
                                types.map((item) => (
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