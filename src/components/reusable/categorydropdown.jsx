import { useDidUpdate, useDisclosure } from "@mantine/hooks";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { useState, useEffect, useRef } from "react";
import { IconChevronCompactDown, IconChevronCompactUp } from "@tabler/icons-react";
import { Skeleton } from "../ui/skeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command"
import { queryParamsStore } from "@/stores/queryParamsStore";
import { readSessionStorageValue } from "@mantine/hooks";
import axios from "@/lib/axios";
import { useSearchParams } from "react-router";

export default function Categoriesdropdown({handleSelect, value}){
    const [router] = useSearchParams();
    const queryClient = useQueryClient()
    const siteid = router.get('siteid');
    const app_id = router.get('app_id');
    const {count} = queryParamsStore.state
    const [term, setTerm] = useState(null)
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const [opened, handlers] = useDisclosure(false); 
    const [selected, setSelected] = useState(value);
    const app = readSessionStorageValue({ key: `app-data-${siteid}` });


    const {data:categories, isPending, isLoading, isError, error} = useQuery({
        queryKey:['APP_CATEGORIES',  
            {
                siteid, 
                page:count ? count : 1, 
                term,
                app_id:app?.app_id ? app?.app_id : app_id
            }
        ], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/categories/shop/${siteid}?page=${count}&query=${term}&app_id=${app_id}`)
            return data;
        }, 
        initialData:()=>{
            return queryClient.getQueryData(['APP_CATEGORIES,', 
                {
                    siteid, 
                    page:count ? count : 1, 
                    term,
                    app_id,
                    app_id:app?.app_id ? app?.app_id : app_id
                }
            ]);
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
                        {value ? value : 'Select Category'}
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
                            {categories?.data.length > 0 ? (
                                categories?.data.map((item) => (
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