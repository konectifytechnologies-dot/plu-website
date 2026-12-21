import { useEffect, useRef, useState } from "react"
import { useDisclosure } from "@mantine/hooks";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Skeleton } from "../ui/skeleton";
import axios from "@/lib/axios";


export default function Fontdropdown({children, font, setFont=null, handleChange, dummyText=false}){
    const queryClient = useQueryClient();
    const [opened, handlers] = useDisclosure(false); 
    const [search, setSearch] = useState('')
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    

    const {data:fonts, isLoading} = useQuery({
        queryKey:['GLOBAL_FONTS'], 
        queryFn:async()=> {
            const {data} = await axios.get('/api/v2/global/fonts')
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['ALL_FONTS']);}
    });
    
     useEffect(() => {
        if (triggerRef.current) {
            setTriggerWidth(triggerRef.current.offsetWidth);
        }
    }, []);
    
    const filteredFonts = fonts?.filter((font) =>
        font.font_name.toLowerCase().includes(search.toLowerCase())
    );

    const handleValueChange = (item)=> {
        setFont && setFont(item.font_name)
        handleChange(item.font_name)
        handlers.toggle()
    }

    return(
        <>
             <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger asChild>
                    {children}
                    {/*<Button variant="outline" size="lg" ref={triggerRef} className="w-full flex items-center justify-between">
                        <span>{font}</span>
                        {opened ? <IconChevronCompactUp stroke={1.2} /> : <IconChevronCompactDown stroke={1.2} />}
                    </Button>*/}
                </PopoverTrigger>
                <PopoverContent  className="p-0">
                    <Command>
          <CommandInput 
            placeholder="Search fonts"
            defaultValue={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <CommandList>
            {isLoading && (
                <>
                    {Array(10).fill(0).map((_, index)=> (
                        <CommandItem key={index}>
                            <Skeleton  className="h-4 rounded-none w-full" />
                        </CommandItem>
                    ))}
                </>
            )}
            <CommandGroup heading="Fonts">
                {fonts &&
                    <>
                        {filteredFonts?.length > 0 ? (
                            filteredFonts?.map((item) => (
                                <CommandItem
                                    key={item.id}
                                    onSelect={() => handleValueChange(item)}
                                    className="flex flex-col items-start"
                                >
                                        <span style={{fontFamily:item.font_name}} className="text-primary">{item.font_name}</span>
                                        {dummyText && <span style={{fontFamily:item.font_name}} className="font-medium">This is a dummy text</span>}
                                </CommandItem>
                        ))
                        ) : (<CommandEmpty>Browse Fonts</CommandEmpty>)}
                    </>
                }
              </CommandGroup >
          </CommandList>
        </Command>
                </PopoverContent>
            </Popover>

        </>
    )
}