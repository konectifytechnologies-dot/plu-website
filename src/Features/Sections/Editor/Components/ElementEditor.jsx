import {  useState, useEffect} from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { IconAlignLeft, IconAlignRight, IconAlignBoxCenterMiddle, IconClearFormatting, IconItalic, IconLetterF, IconAlignBoxLeftStretch, IconLetterCaseUpper, IconBoldOff,  IconH1, IconH6,IconLetterCaseLower, IconChevronCompactDown, IconFrameOff, IconSquareDashed,IconFlipHorizontal,IconBaselineDensityLarge,IconMinusVertical,  IconAlignCenter , IconAlignJustified, IconPlus, IconMinus, IconBold, IconH2, IconH3, IconH4, IconH5 } from '@tabler/icons-react';
import { queryParamsStore } from "@/stores/queryParamsStore"
import { Separator } from "@/components/ui/separator";
import { useQueryClient, useQuery } from "@tanstack/react-query"
import Fontdropdown from "@/components/reusable/fontsdropdown";
import { useDisclosure } from "@mantine/hooks"
import { useSnapshot } from "valtio"
import { toInt } from "@/lib/utilFns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandInput,CommandList,CommandItem, } from "@/components/ui/command";
import IconPicker from "@/components/reusable/icon-picker";
import axios from "@/lib/axios";
import { Label } from "@/components/ui/label";
import ColorInput from "@/components/ui/colorinput";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { bulkUpdateElements, updateElements } from "@/db/dbPost";
import { ElementLink } from "./SectionMediaEditor";


 

export default function ElementEditor(){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, mediaquery, subsection, selectedelement} = params?.state
   
    const activeElement = useLiveQuery(
        async()=> {
            const element =  await db.elements.get(selectedelement)
            return element
        }, [selectedelement]
    )

   
    
    const options = [{label:'Text Color', value:'color'}, {label:'Text Background', value:'background'}]
    return(
        <>
            <div className="px-2 py-2">
                <label className="text-primary font-bebas text-base font-medium">Color</label>
                <Separator className="my-3" /> 
                {activeElement && (
                    <div>
                        <ElementColors element={activeElement} />
                        <div className="py-2">
                            <label className="text-primary text-base font-bebas  font-medium">Text Font</label>
                            <ElementFont element={activeElement} />
                        </div>
                        <div className="py-2">
                            <label className="text-primary text-base font-bebas font-medium">Text Style</label>
                           <div className="block w-full"> <TextStyle element={activeElement} /></div>
                        </div>
                        <div className="py-2">
                            <label className="text-primary text-base font-bebas font-medium">Link URL</label>
                           <div className="block w-full"> <ElementLink element={activeElement} /></div>
                        </div>
                        <div className="py-4">
                            <h6 className="text-primary text-base font-bebas  font-medium">Spacing</h6>
                            <Separator className="my-2" />
                            <div className="py-2">
                                <TextSpacing element={activeElement} />
                            </div>
                            <div className="py-4">
                                <ElementIcon element={activeElement} />
                            </div>
                            <div>
                                <ElementDisplay element={activeElement} />
                            </div> 


                        </div>
                        {activeElement.type === 'text' && 
                            <>
                                <div>
                                    <h6 className="text-primary text-base font-bebas  font-medium">Font Styles</h6>
                                    <Separator className="my-2" />
                                    <div>
                                        <FontStyle element={activeElement} />
                                    </div>
                                </div>
                                <div className="py-4">
                                    <h6 className="text-primary text-xs font-figtree  font-medium">Alignment</h6>
                                    <Separator className="my-2" />
                                    <ElementAlign element={activeElement} />
                                    <br />
                                    <h6 className="text-primary text-xs font-figtree font-medium">Element Position</h6>
                                    <ElementPosition element={activeElement} />
                                </div>
                            </>
                        } 
                        <div>
                            <h6 className="text-primary  font-bebas text-base font-medium">Border</h6>
                            <Separator className="my-2" />
                            <ElementBorder element={activeElement} />

                            <br />
                            <BorderColor element={activeElement} />

                           
                            <div className="py-4">
                                <BorderSize element={activeElement} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
} 





export function ElementColors({element}){
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, subsection, siteid, selectedelement, sectionid} = params?.state
    const isText = element.type === 'text';
    const textStyle = isText ? element?.data.style : null;
    console.log(subsection);
    
    const options = [
        { 
            title:'Text Color',
            label:'color',
            value: '#000000',
        },
        {
            title:'Background Color',
            label:'background',
            value: 'transparent',
        },

    ]

    


    const {data:colors, isPending:pending, isLoading:loading, isError:onError, error:err} = useQuery({
        queryKey:['WEBSITE_COLORS', {id:siteid}], 
        queryFn: async()=> {
            const {data} = await axios.get(`/api/v2/colors/${siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['WEBSITE_COLORS', {id:siteid}]);}
    }); 


    const editElement = async(update) => {
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, 'styles', update) : await updateElements(element.id, 'styles', update)
        console.log(data);
    } 

    const updateValue = (label, value)=> {
        const update = {[label] : value}
        
        editElement(update) 
    }
   
    return(
        <>
        {colors && 
            <>
                {options.map((option, index)=> {
                    const currentValue = element?.styles?.[option.label] ?? option.value;
                    return(
                        <div key={index} className="py-2">
                            <label className="text-muted-foreground text-xs font-medium">{option.title}</label>
                                <fieldset>
                                    <div className="grid grid-cols-7 gap-1.5 py-1">
                                        {colors.map((item, index)=> {
                                            const isActiveColor = item.hex === currentValue
                                           
                                            return(
                                                <label 
                                                    key={item.id} 
                                                    style={item.hex === 'transparent' ? transparentStyle : {background:item.hex}}
                                                    className={cn(
                                                        "border cursor-pointer rounded-full grid place-items-center w-8 h-8",
                                                        isActiveColor ? "ring-2 ring-offset-2 ring-secondary shadow-md" : "border-input"
                                                    )}
                                                >
                                                    <button
                                                        className="w-6 h-6 relative flex items-center justify-center"
                                                        onClick={() => updateValue(option.label, item.hex)} 
                                                    >
                                                        {isActiveColor && (
                                                            <div className="absolute inset-0 flex items-center justify-center">
                                                                <div className="w-4 h-4 bg-white/80 rounded-full flex items-center justify-center">
                                                                    <svg
                                                                        xmlns="http://www.w3.org/2000/svg"
                                                                        className="h-3 w-3 text-black"
                                                                        fill="none"
                                                                        viewBox="0 0 24 24"
                                                                        stroke="currentColor"
                                                                        strokeWidth={3}
                                                                    >
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                    </svg>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </button>
                                                </label>
                                            )
                                        })}
                                    </div> 
                            </fieldset>
                            <div className="py-4">
                                <Label>Custom Color</Label>
                                <ColorInput value={currentValue} onChange={(color) => updateValue(option.label, color)} />
                            </div> 
                        </div>
                    )
                })}
            </>
        }
        </>
    )
}

export function ElementFont({element}){
    const params = useSnapshot(queryParamsStore)
    const {subsection, sectionid} = params?.state;
    const isText = element.type === 'text';
    const textStyle = isText ? element?.data.style : null;
   
    const editElement = async(font) => {
        const update = {fontFamily:font}
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, 'styles', update) : await updateElements(element.id, 'styles', update)
        console.log(data);
    } 

 
    return(
        <>
       
        <Fontdropdown font={element.styles.fontFamily || 'Select a Font'}  handleChange={editElement} dummyText={true}>
            <Button variant="outline" size="lg"  className="w-full flex items-center justify-between">
                <span>{element.styles.fontFamily || 'Select a Font'}</span>
                {<IconChevronCompactDown stroke={1.2} />}
            </Button>
        </Fontdropdown> 
        </>
    )
}

export const TextStyle = ({element})=> {
    const {mediaquery, subsection, sectionid} = queryParamsStore.state
    const [opened, handlers] = useDisclosure(false);
    const options = [
        {
            label:'H1',
            value:'h1',
            icon: IconH1 
        },
        {
            label:'H2',
            value:'h2',
            icon: IconH2, 
        },
        {
            label:'H3',
            value:'h3',
            icon: IconH3, 
        },
        {
            label:'H4',
            value:'h4',
            icon: IconH4, 
        },
         {
            label:'H5',
            value:'h5',
            icon: IconH5, 
        },
         {
            label:'H6',
            value:'h6',
            icon: IconH6, 
        },
        {
            label:'Paragraph',
            value:'p',
            icon: IconLetterCaseLower
        }
    ]
   
    const editElement = async(value) => {
        const update = {style:value}
        const data =  await updateElements(element.id, 'data', update)
        handlers.toggle()
        console.log(data);
    } 


    return(
        <>
            <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full font-figtree">{element.data.style} <IconChevronCompactDown /></Button>
                </PopoverTrigger>
                <PopoverContent  className="p-0">
                    <Command>
                    <CommandList>
                        {options?.map((item) => (
                            <CommandItem
                                key={item.id}
                                onSelect={() => editElement(item.value)}
                                className="flex items-center cursor-pointer"
                            >
                                <item.icon stroke={1.2} />
                                <span  className="text-primary font-figtree ">{item.label}</span>
                            </CommandItem>
                        ))}
                    </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </>
    )
} 

export function TextSpacing({element}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, subsection, sectionid} = params?.state
    const isMobile = mediaquery === 'mobile'
    const isText = element.type === 'text';
    const isList = element.type === 'list' || element.type === 'socialmediaicons' || element.type === 'iconList'
    const param = isMobile ? 'mobileStyles' : 'styles';
    const textStyle = isText ? element?.data.style : null;

    const options = [
            {
                title:'Font Size',
                label:'fontSize',
                value: 0,
                display:true,
            },
            {
                title:'Padding Top-Bottom',
                label:'paddingBlock',
                value: 0,
                display:true,
            },
            {
                title:'Padding Right-Left',
                label:'paddingInline',
                value: 0,
                display:true,
            },
            {
                title:'Margin Top-Bottom',
                label:'marginBlock',
                value: 0,
                display:true,
            },
            {
                title:'Leter Spacing',
                label: 'letterSpacing',
                value:0,
                display:true,
            }, 
            {
                title:'Line Height',
                label: 'lineHeight',
                value:100,
                display:element.type === 'text',
            },
            {
                title:'Width',
                label:'width',
                value:100,
                display:true
            },
            {
                title: 'Border Radius',
                label: 'borderRadius',
                value:0,
                display: true
            },
            {
                title: 'Grid Columns',
                label: 'gridTemplateColumns',
                value:0,
                display:true
            },

            {
                title: 'Columns Gap',
                label: 'gap',
                value:0,
                display: true
            }
    ]
    
    const editElement = async(update) => {
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 

    
        const updateValue = (label, nextValue)=> {
            const n = toInt(nextValue);
            const update = {[label] : n.toString()}
            editElement(update)
        }
    
        const increase = (label, value)=> {
            const n = toInt(value);
            const update = {[label] : (n + 1).toString()}
            editElement(update)
        }
    
        const decrease = (label, value)=> { 
            const n = toInt(value);
            const update = {[label] : (n - 1).toString()}
            editElement(update)
        }
    return(
        <>
            <div className="flex flex-col gap-4">
                {options.map((option, index)=> {
                    if(!option.display){return <></>}
                    const currentValue = element?.[param]?.[option.label] ?? option.value;
                    return(
                        <div key={index} className="grid grid-cols-2 items-center">
                            <label className="font-figtree flex flex-col text-xs font-medium text-primary">
                                 {option.title}
                            </label>
                            <div className="flex items-center bg-white-light rounded-lg px-3 py-2 w-full shadow-sm">
                                <button
                                type="button"
                                onClick={()=>decrease(option.label, currentValue)}
                                disabled={false}
                                className="grid place-items-center hover:bg-white disabled:opacity-50"
                                >
                                <IconMinus size={18} className="text-primary" />
                                </button>
                
                            <input
                                type="number"
                                inputMode="numeric"
                                value={currentValue}
                                onChange={(e)=> updateValue(option.label, e.currentTarget.valueAsNumber)}
                                className="w-16 font-text text-medium text-center text-sm mx-auto outline-none border-none bg-transparent"
                            />
                
                                
                
                            <button
                                type="button"
                                onClick={()=>increase(option.label, currentValue)}
                                disabled={false}
                                className="ml-auto grid place-items-center hover:bg-white disabled:opacity-50"
                            >
                                <IconPlus size={18} className="text-primary" />
                            </button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}

function ElementDisplay({element}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, subsection, sectionid} = params?.state
    const isMobile = mediaquery === 'mobile'
    const isText = element.type === 'text';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const textStyle = isText ? element?.data.style : null;
    const options = [
        {
            title:'Flex Direction',
            label:'flexDirection',
            value: 'row',
            styles: ['row', 'row-reverse', 'column', 'column-reverse']
            
        },
        
    ]

    const editElement = async(update) => {
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 
   
    const updateValue = (label, value)=> {
        const update = {[label] : value}
        editElement(update) 
    }


    return(
        <div className="flex flex-col gap-4">
            {options.map((option, index)=> {
                const currentValue = element?.[param]?.[option.label] ?? option.value;
                return(
                    <div key={index}>
                        <div>
                            <label className="text-xs font-figtree text-primary">{option.title}</label>
                            <div className="grid grid-cols-4 gap-1 p-px bg-white-light  rounded-md border border-input">
                                {option.styles.map((style, index)=> {
                                    const isActive = style === currentValue
                                    return(
                                        <button 
                                            key={index} 
                                            onClick={()=>updateValue(option.label, style)}
                                            className={cn("text-xs hover:bg-white transition-all duration-300 font-figtree text-primary rounded-md py-1", isActive && 'bg-green-200 shadow-sm')}
                                        >
                                            {style}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export function ElementIcon({element}){
    const params = useSnapshot(queryParamsStore)

    
    const editIcon = async(icon)=> {
      const data =  await updateElements(element.id, 'data', {icon})
      console.log(data);
    }
    return(
        <>
            <IconPicker setIcon={(item)=>editIcon(item)} icon={element.icon} />
        </>
    )
}

export function FontStyle({element}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, subsection, sectionid} = params?.state
    const isMobile = mediaquery === 'mobile'
    const isText = element.type === 'text';
    const isList = element.type === 'list' || element.type === 'socialmediaicons'
    const param = isMobile ? 'mobileStyles' : 'styles';
    const textStyle = isText ? element?.data.style : null;

    const options = [
            {
                title:'Text Transform',
                label:'textTransform',
                value: 'none',
                options: [{label:'none', icon:IconLetterCaseLower}, {label:'uppercase', icon:IconLetterCaseUpper}]
            },
            {
                title:'Font Styling',
                label:'fontStyle',
                value:'normal' ,
                options: [{label:'normal', icon:IconClearFormatting }, {label:'italic', icon:IconItalic}, {label:'oblique', icon:IconItalic}]
            },
            {
                title:'Font Weight',
                label:'fontWeight',
                value: 'normal',
                options: [{label:'normal', icon:IconBoldOff}, {label:'bold', icon:IconBold}, {label:'lighter', icon:IconLetterF }]
            },
    ];
    
    const editElement = async(label, value) => {
        const update = {[label] : value}
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 

    
    return(
        <>
            <div className="flex flex-col gap-4">
                {options.map((option, index)=> {
                    const cols = option.options.length;
                    const currentValue = element?.[param]?.[option.label] ?? option.value;
                    return(
                        <div key={index} className="grid grid-cols-1">
                            <label className="font-figtree flex flex-col text-xs font-medium text-primary">
                                 {option.title}
                            </label>
                            <ul className={`grid grid-cols-${cols.toString()} p-0.5 gap-2 border border-input bg-white-light rounded-md px-2`}>
                                {option.options.map((item, index)=> {
                                    const isActive = currentValue === item.label
                                    return(
                                    <li key={index}>
                                        <button 
                                            onClick={()=>editElement(option.label, item.label)}
                                            className={cn("w-full flex items-center gap-2 py-0.5 px-2 rounded-md bg-gray-50 hover:bg-white hover:px-1 hover:rounded-md transition-all duration-150 hover:shadow-md", isActive && 'bg-green-200 shadow-md text-black')}
                                        >
                                            <item.icon    />
                                            <span className="font-figtree text-sm">{item.label}</span>
                                        </button>
                                    </li>
                                    )
                                })}
                            </ul>
                        </div>
                    )
                })}
            </div>
        </>
    )
}



export function ElementPosition({element}){
    const params = useSnapshot(queryParamsStore)
    const {siteid, mediaquery, subsection, sectionid} = params?.state;
    const isMobile = mediaquery === 'mobile';
    const isText = element.type === 'text';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const margininline = element?.[param].marginInline ?? 'initial'
    const textStyle = isText ? element?.data.style : null;

    const options = [
        {
            label:'Right',
            value:'initial',
            icon: IconAlignBoxLeftStretch 
        },
        {
            label:'Center',
            value:'auto',
            icon:IconAlignBoxCenterMiddle 
        }
    ]

    const editElement = async(value) => {
        const update = {marginInline : value}
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 


    return(
        <>
            <ul className="grid grid-cols-2 gap-2 px-1 py-0.5 border border-input bg-white-light rounded-md">
                {options.map((item, index)=> {
                    //const marginInline = mediaquery === 'mobile' ? element.mobileStyles.marginInline ?? 'initial' : element.styles.marginInline ?? 'initial';
                    const isActive = item.value === margininline;
                    return(
                    <li key={index}>
                        <button 
                            onClick={()=>editElement(item.value)}
                            className={cn("w-full text-center cursor-pointer text-muted-foreground p-1 rounded-sm grid place-items-center hover:bg-white transition-all duration-150 hover:shadow-md", isActive && 'bg-green-200 shadow-md text-black')}
                        >
                            <p className="flex items-center gap-2">
                                <item.icon  size={18}  />
                                <span className="font-figtree text-sm">{item.label}</span>
                            </p>
                        </button>
                    </li>
                    )
                })}
            </ul>

        </>
    )
}





export function ElementAlign({element}){
    const params = useSnapshot(queryParamsStore)
    const {siteid, mediaquery, subsection, sectionid} = params?.state;
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const isText = element.type === 'text';
    const textalighn = element?.[param]?.textAlign ?? 'left'
    const textStyle = isText ? element?.data.style : null;

    const aligns = [
        {
            label:"left",
            icon: IconAlignLeft 
        },
        {
            label:"center",
            icon:IconAlignCenter 
        },
        {
            label:"right",
            icon: IconAlignRight 
        },
        {
            label:"justify",
            icon: IconAlignJustified 
        }
        
    ]

    const editElement = async(value) => {
        const update = {textAlign : value}
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 


   
    
    return(
        <> 
            <ul className="grid grid-cols-4 gap-2 px-1 py-0.5 border border-input bg-white-light rounded-sm">
                {aligns.map((item, index)=> {
                    //const textalign = mediaquery === 'mobile' ? element.mobileStyles.textAlign || 'left' : element.styles.textAlign || 'left';
                    const isActive = item.label === textalighn;
                    return(
                    <li key={index}>
                        <button 
                            onClick={()=>editElement(item.label)}
                            className={cn("w-full text-center text-muted-foreground py-2 rounded-sm grid place-items-center hover:bg-white transition-all duration-150 hover:shadow-md", isActive && 'bg-green-200 shadow-md text-black')}
                        >
                            <item.icon  size={18}  />
                        </button>
                    </li>
                    )
                })}
            </ul>
        </>
    )
}


export const ElementBorder = ({element})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, subsection, sectionid} = params?.state
    const [opened, handlers] = useDisclosure(false);
    const isMobile = mediaquery === 'mobile';
    const [value, setValue] = useState('none')
    const isText = element.type === 'text';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const border = element?.[param]?.border ?? 'none';
    const textStyle = isText ? element?.data.style : null;

    

    const options = [
        {
            label: 'No Border',
            value:'none',
            icon: IconFrameOff
        },
        {
            label:'Full Border',
            value:'border',
            icon: IconSquareDashed  
        },
        {
            label:'Border Top',
            value:'borderTop',
            icon: IconFlipHorizontal , 
        },
        {
            label:'Border Bottom',
            value:'borderBottom',
            icon: IconBaselineDensityLarge 
        },
        {
            label: 'Border Right',
            value:'borderRight',
            icon: IconMinusVertical 
        },
        {
            label: 'Border Left',
            value:'borderLeft',
            icon: IconMinusVertical
        }
    ]
    const editElement = async(value) => {
        const update = {border : value}
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, param, update) : await updateElements(element.id, param, update)
        handlers.toggle()
        console.log(data);
    } 

    return(
        <>
            <label className="text-xs font-medium font-figtree text-primary">Add Border</label>
            <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full font-figtree">{border} <IconChevronCompactDown /></Button>
                </PopoverTrigger>
                <PopoverContent  className="p-0">
                    <Command>
                    <CommandList>
                        {options?.map((item) => (
                            <CommandItem
                                key={item.id}
                                onSelect={() => editElement(item.value)}
                                className="flex items-center cursor-pointer"
                            >
                                <item.icon stroke={1.2} />
                                <span  className="text-primary font-figtree ">{item.label}</span>
                            </CommandItem>
                        ))}
                    </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </>
    )
} 

function BorderColor({element}){
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const {siteid, mediaquery, subsection, sectionid} = params?.state;
    const isText = element.type === 'text';
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const bordercolor = element?.styles.borderColor ?? '#000000';
    const textStyle = isText ? element?.data.style : null;

    const editElement = async(value) => {
        const update = {borderColor : value}
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 


    const {data:colors, isPending:pending, isLoading:loading, isError:onError, error:err} = useQuery({
        queryKey:['WEBSITE_COLORS', {id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/colors/${siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['WEBSITE_COLORS', {id:siteid}]);}
    });

   return(
    <>
         {colors && <fieldset className="py-4">
                        <label className="text-primary font-figtree text-xs font-medium">Border Color</label>
                        <div className="grid grid-cols-6 gap-2 py-2" >
                            {colors.map((item, index)=> {
                                const isActiveColor = item.hex === bordercolor
                                return(
                                <label 
                                    key={item.id} 
                                    style= {{background:item.hex}}
                                    className={cn(
                                        "border cursor-pointer rounded-full grid place-items-center w-8 h-8",
                                        isActiveColor ? "ring-2 ring-offset-2 ring-secondary shadow-md" : "border-input"
                                    )}
                                >
                                        <button
                                            className="w-4 h-4 relative flex items-center justify-center"
                                            onClick={() => editElement(item.hex)}
                                        >
                                            {isActiveColor && (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <div className="w-4 h-4 bg-white/80 rounded-full flex items-center justify-center">
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            className="h-3 w-3 text-black"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                            stroke="currentColor"
                                                            strokeWidth={3}
                                                        >
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    </div>
                                                </div>
                                            )}
                                        </button>
                                </label>
                                )
                            })}
                        </div>
                        <div className="py-4">
                            <Label className="font-figtree text-sm">Custom Color</Label>
                            <ColorInput value={bordercolor} onChange={(color) => editElement(color)} />
                        </div> 
        </fieldset>} 
    </>
   )
}

function BorderSize ({element}) {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, subsection, sectionid} = params?.state
    const isMobile = mediaquery === 'mobile';
    const [value, setValue] = useState(1)
    const isText = element.type === 'text';
    const bordersize = element?.styles.borderSize ?? '0';
    const textStyle = isText ? element?.data.style : null;

    const editElement = async(value) => {
        const update = {borderSize:value.toString()}
        const data = subsection ? await bulkUpdateElements(sectionid, textStyle, element.type, 'styles', update) : await updateElements(element.id, 'styles', update)
        console.log(data);
    } 
    
    return(
        <div  className="grid grid-cols-2 items-center">
            <label className="font-figtree flex flex-col text-xs font-medium text-primary">
                Border Size
            </label>
            <div className="flex items-center bg-white-light rounded-lg px-3 py-2 w-full shadow-sm">
                    <button
                        type="button"
                        onClick={()=>editElement(toInt(bordersize) - 1)}
                        disabled={bordersize === 0}
                        className="grid place-items-center hover:bg-white disabled:opacity-50"
                    >
                    <IconMinus size={18} className="text-primary" />
                    </button>
                
                    <input
                        type="number"
                        inputMode="numeric"
                        value={bordersize}
                        onChange={(e)=> editElement(e.currentTarget.valueAsNumber)}
                        className="w-16 font-text text-medium text-center text-sm mx-auto outline-none border-none bg-transparent"
                    />
                
                                
                
                    <button
                        type="button"
                        onClick={()=>editElement(toInt(bordersize) + 1)}
                        disabled={false}
                        className="ml-auto grid place-items-center hover:bg-white disabled:opacity-50"
                    >
                        <IconPlus size={18} className="text-primary" />
                    </button>
                </div>
        </div>
    )
}




const transparentStyle = {
    backgroundImage: `
      linear-gradient(45deg, #ccc 25%, transparent 25%),
      linear-gradient(-45deg, #ccc 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #ccc 75%),
      linear-gradient(-45deg, transparent 75%, #ccc 75%)
    `,
    backgroundSize: '20px 20px',
    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
};




