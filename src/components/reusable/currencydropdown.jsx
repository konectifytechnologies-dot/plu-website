import { useEffect, useRef, useState } from "react"
import { useDisclosure } from "@mantine/hooks";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command"
import { Skeleton } from "../ui/skeleton";
import { Button } from "../ui/button";
import { IconChevronCompactDown, IconChevronCompactUp } from "@tabler/icons-react";
import axios from "@/lib/axios";


export default function CurrencyDropdown({currency, currency_name, onChange}){
    const [opened, handlers] = useDisclosure(false); 
    const [search, setSearch] = useState('')
    
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);

   
    

    const {data:currencies} = useQuery({
        queryKey:['CURRENCIES'], 
        queryFn:async()=> {
            const {data} = await axios.get('/api/v2/currencies')
            return data;
        },
        //initialData:()=>{return queryClient.getQueryData(['all-fonts']);}
    });


     useEffect(() => {
        if (triggerRef.current) {
            setTriggerWidth(triggerRef.current.offsetWidth);
        }
    }, []);
    
    const filteredCurrencies = currencies?.filter((item) =>
        item.country.toLowerCase().includes(search.toLowerCase())
    );


    return(
        <>
             <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger asChild>
                    <Button variant="outline" size="lg" ref={triggerRef} className="w-full flex items-center justify-between">
                        <span>{currency ? `${currency_name} ${currency}` : 'Select Currency'}</span>
                        {opened ? <IconChevronCompactUp stroke={1.2} /> : <IconChevronCompactDown stroke={1.2} />}
                    </Button>
                </PopoverTrigger>
                <PopoverContent  className="p-0" style={{width:triggerWidth}}>
                    <Command>
                    {/* Sticky search input */}
                    <CommandInput
                        defaultValue={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search..."
                        className="sticky top-0 bg-white z-10 border-b border-gray-200"
                    />
                    <CommandList>
                        {currencies ? 
                            <>
                            {filteredCurrencies?.length > 0 ? (
                                filteredCurrencies?.map((item) => (
                                    <CommandItem
                                        key={item.id}
                                        onSelect={() => {
                                            onChange(item)
                                            handlers.toggle()
                                        }}
                                        className="flex flex-col items-start cursor-pointer"
                                    >
                                        <span style={{fontFamily:item.font_name}} className="text-primary">{item.country}</span>
                                        {<span className="font-medium">{item.currency_name}: {item.symbol}</span>}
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