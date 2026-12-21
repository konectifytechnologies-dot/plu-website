import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command"
import { useDidUpdate, useDisclosure } from "@mantine/hooks"
import { useState, useRef, useEffect} from "react"
import { IconChevronCompactDown, IconChevronCompactUp  } from '@tabler/icons-react';
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { useWebsiteData } from "../../hooks/usePersistentWebsiteData"
import { useQueryClient, useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router";
import axios from "@/lib/axios";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";


export default function WebsiteFonts(){
    const [router] = useSearchParams();
    const template = router.get('template');
    const {store, updateArrayItem} = useWebsiteData();
    const headersFont = store.fonts.find((font) => font.for === "headers") ?? {};
    const textFont = store.fonts.find((font) => font.for === "text") ?? {};
    const fontList = [headersFont, textFont]
    
    const {data:fonts, isPending, isLoading, isError, error} = useQuery({
        queryKey:['TEMPLATE_FONTS', {id:template}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/template/fonts/${template}`)
            return data;
        },
        //enabled:!!template,
                //refetchInterval: intervalMs
    });


        useEffect(()=> {
            if(fonts){
                updateArrayItem('fonts', 'nykKrtAhMk2LnFmlKCZtcA', {font_name:fonts?.fonts.headers})
                updateArrayItem('fonts', 'sBp-nVnqwEK-4sg8xAp7EA', {font_name:fonts?.fonts.text})
                //setFontList([headerFont,textFont])
            } 
        },[fonts]);

     
    return(
        <>
            <div>
                <div className="py-4 text-center">
                    <h2 className="font-text text-4xl font-figtree font-medium">Template Fonts</h2>
                    <p className="mx-auto text-muted-foreground py-2 max-w-2xl font-sans text-base md:text-xl">The template You Selected comes with the following fonts</p>
                </div>
                <Separator className="my-3" />
            </div>
             {isLoading && (
                        <ul>
                            {Array(4)
                                .fill(0)
                                .map((_, index) => (
                                  <li key={index} className="py-2"><Skeleton  className="h-[50px] w-full rounded-md" /></li>
                            ))}
                        </ul>
                    )}
            {fonts && <div className="flex flex-col gap-4 py-4">
                {fontList.map((font, index)=> {
                    const title = font.for === 'headers' ? 'Titles Font' : 'Text Font';
                    const text = font.for === 'headers' ? 'Select a font for your websites titles' : 'Select a font for your websites text and paragraphs'
                    return(
                        <div key={index}>
                            <Label className="flex flex-col gap-2 items-start">
                                <h6 className="font-figtree">{title}</h6>
                                <p className="text-balance font-sans text-sm text-muted-foreground">{text}</p>
                            </Label>
                            <WebsiteFontsDropdown font={font} />
                        </div>
                    )
                })}
            </div>}
        </>
    )
}

function WebsiteFontsDropdown({font}){
    const queryClient = useQueryClient()
    const {  store, updateArrayItem, pushToArray, removeFromArray } = useWebsiteData();
    const [opened, handlers] = useDisclosure(false)
    const [search, setSearch] = useState('')
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
  

    const {data:fonts} = useQuery({
          queryKey:['GLOBAL_FONTS'], 
          queryFn:async()=> {
            const {data} = await axios.get('/api/v2/global/fonts')
            return data;
          },
          initialData:()=>{return queryClient.getQueryData(['GLOBAL_FONTS'])}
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
        const data = updateArrayItem('fonts', font.id, {font_name:item.font_name})
        handlers.toggle()
    }

    return(
        <>
            <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger asChild>
                    <Button variant="outline" size="lg" ref={triggerRef} className="w-full flex items-center justify-between">
                        <span>{font.font_name ?? ''}</span>
                        {opened ? <IconChevronCompactUp stroke={1.2} /> : <IconChevronCompactDown stroke={1.2} />}
                    </Button>
                </PopoverTrigger>
                <PopoverContent style={{ width: triggerWidth }} className="p-0">
                    <Command>
                    {/* Sticky search input */}
                    <CommandInput
                        defaultValue={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search..."
                        className="sticky top-0 bg-white z-10 border-b border-gray-200"
                    />
                    <CommandList>
                        {fonts ? 
                            <>
                            {filteredFonts?.length > 0 ? (
                                filteredFonts?.map((item) => (
                                    <CommandItem
                                        key={item.id}
                                        onSelect={() => handleValueChange(item)}
                                        className="flex flex-col items-start"
                                    >
                                        <span style={{fontFamily:item.font_name}} className="text-primary">{item.font_name}</span>
                                        <span style={{fontFamily:item.font_name}} className="text-sm text-primary">This is a dummy text</span>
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