import { RadioGroupItem, RadioGroup } from "@/components/ui/radio-group"
import { useContext, useEffect, useMemo, useState } from "react"
import { Label } from "@/components/ui/label"
import { Image, SwatchBook } from "lucide-react"
import { cn } from "@/lib/utils"
import ChangeImage from "./ChangeImage"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { IconPlus, IconMinus, IconChevronCompactDown, IconPalette, IconFrameOff, IconSquareDashed,IconFlipHorizontal,IconBaselineDensityLarge,IconMinusVertical, IconPhoto } from "@tabler/icons-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command,CommandList,CommandItem, } from "@/components/ui/command"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useQueryClient, useQuery } from "@tanstack/react-query"
import { useSnapshot } from "valtio"
import { useDisclosure } from "@mantine/hooks"
import { toInt } from "@/lib/utilFns" 
import axios from "@/lib/axios"
import ColorInput from "@/components/ui/colorinput"
import { useLiveQuery } from "dexie-react-hooks"
import { db } from "@/db/db"
import { updateSection, bulkUpdateSubsections } from "@/db/dbPost"
import { ImagePickerModal } from "./ImagePickerModal"





export default function SectionBackground(){
    const params = useSnapshot(queryParamsStore);
    const {sectionid, mediaquery, subsection} = params?.state; 
    const id = subsection ? subsection : sectionid;
    
    const activeSection = useLiveQuery(
        async()=> {
            const sec =  await db.sections.get(id)
            return sec
        }, [id]
    )
     

    return(
        <>
           

            {activeSection &&
             <div className="py-2 px-2">
                <label className="text-primary text-xs  2xl:text-base font-bebas">Background</label>
                <Separator className="my-1" />
                {<div>
                    <SectionBgType section={activeSection} />
                </div>}
                <BackgroundColor  section={activeSection} />
                <div className="py-4 grid grid-cols-4 items-center">
                    <label className="text-primary text-xs  2xl:text-base font-bebas">Opacity</label>
                    <div className="col-span-3"><BackgroundOpacity section={activeSection}  /></div>
                </div>
                {activeSection.styles.type === 'image' && (
                    <>
                        <div>
                            <label className="text-primary text-xs  2xl:text-base font-bebas">Background Image</label>
                            <BackgroundPicture section={activeSection}  />
                        </div>
                        
                        {activeSection.styles.type === 'image' && 
                        <div>
                            <label className="text-primary text-xs  2xl:text-base font-bebas">Image Position</label>
                            <BackgroundImagePosition section={activeSection} />
                        </div>}
                        <div>
                            <label className="text-primary text-xs  2xl:text-base font-bebas">Background Size</label>
                            <BackgroundSize section={activeSection} />
                        </div>
                    </>
                )}
                <div className="py-4">
                    <h6 className="text-primary text-xs  2xl:text-base font-bebas">Spacing</h6>
                    <Separator className="my-2" />
                    <SectionPadding section={activeSection} />
                    
                </div>
                
                <div className="py-3 col-span-2">
                    <h6 className="text-primary text-xs  2xl:text-base font-bebas">Alignment</h6>
                    <Separator className="my-2" />
                    <SectionAlign section={activeSection}  />
                </div>
                
                <div className="py-4">
                    <h6 className="text-primary text-xs  2xl:text-base font-bebas">Size</h6>
                    <Separator className="my-2" />
                    <SectionHeight section={activeSection} />
                    <br />
                    <SectionColumns section={activeSection} />
                    <Separator className="my-2" />
                    {subsection && <GridColumn section={activeSection} />}
                </div>
                
                <div>
                    <h6 className="text-primary text-xs  2xl:text-base font-bebas">Border</h6>
                    <Separator className="my-2" />
                    <SectionBorder section={activeSection} />
                    <br />
                    <BorderColor section={activeSection} />
                    <br />
                    <BorderWidth section={activeSection} />
                </div>

                <div className="py-3 col-span-2">
                    <h6 className="text-primary text-xs  2xl:text-base font-bebas ">Display</h6>
                    <Separator className="my-2" />
                    <SectionDisplay section={activeSection} />
                </div>
                
             
            </div>}
            
        </>
    )
}

function SectionBgType({section}){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, subsection, mediaquery} = params?.state
    const items = [
        {value:'solid', label:'Color', icon:SwatchBook},
        {value:'image', label:'Picture', icon:Image}
    ]

    const type = section?.styles?.type ?? 'solid';
    
    const editSectionStyles = async(value)=> {
        const param = mediaquery === 'mobile' ? 'mobileStyles' : 'styles';
        const update = {type:value}
        const data = subsection ? await bulkUpdateSubsections(sectionid, 'styles', update) : await updateSection(sectionid, 'styles', update);
        console.log(data); 
    } 

    return(
        <>
            <RadioGroup className="grid-cols-1 gap-2 py-3" value={section.styles.type} onValueChange={(value)=> editSectionStyles(value)}>
                    {items.map((item, index)=> {
                        const isActive = item.value === type
                        return(
                            <>
                                <label key={index} className={cn("border-input relative flex flex-col gap-4 rounded-md border p-4 outline-none", isActive && 'border-secondary shadow-md bg-green-200' )}>
                                    <div className="flex items-center justify-between gap-2">
                                        <RadioGroupItem
                                            id={`${index}`}
                                            value={item.value}
                                            className="order-1 after:absolute after:inset-0"
                                        />
                                        <div className="flex items-center gap-2">
                                            <item.icon className="opacity-60" size={16} aria-hidden="true" />
                                            <p className="font-figtree text-xs 2xl:text-sm">{item.label}</p>
                                        </div>
                                    </div>
                                </label>
                            </>
                        )
                    })}
            </RadioGroup>
        </>
    )
}

function BackgroundPicture({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isVideo = section.type && section.type.includes('Video');
    

    const handleSelect = async(img)=> {
        const pic = img.file_path ? img.file_path : img
        const id = subsection ? subsection : sectionid;
        const update = isVideo ? {videourl:pic} : {imgurl:pic}
        const data = await updateSection(id, 'styles',update);


    }

    
    return( 
        <>
             {<ImagePickerModal handleSelect={handleSelect} filetype={isVideo ? 'video' : 'image'}  >
                <Button className="w-full font-figtree text-sm"><IconPhoto /> Change Background {isVideo ? 'video' : 'image' }</Button>
             </ImagePickerModal>}
        </>
    )
}

function BackgroundColor({section}){
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const {siteid, mediaquery, subsection, sectionid} = params.state;

    const backgroundColor = section?.styles?.bg_color ?? '#000000';

    const {data:colors, isPending:pending, isLoading:loading, isError:onError, error:err} = useQuery({
        queryKey:['WEBSITE_COLORS', {id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/colors/${siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['WEBSITE_COLORS', {id:siteid}]);}
    });

    

    const editSectionStyles = async(color) => {
        const update = {bg_color:color}
        console.log(color);
        //const data = subsection ? await bulkUpdateSubsections(sectionid, 'styles', update) : await updateSection(sectionid,  'styles', update)
        const id = subsection ? subsection : sectionid;
        await updateSection(id,  'styles', update)
    } 



   return(
    <>
         {colors && <fieldset>
                        <label className="text-muted-foreground font-figtree text-xs font-medium">Background Color</label>
                        <div className="grid grid-cols-6 gap-2 py-2" >
                            {colors.map((item, index)=> {
                                const isActiveColor = item.hex === backgroundColor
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
                                            className="w-4 h-4 relative flex items-center justify-center"
                                            onClick={() => editSectionStyles(item.hex)}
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
                            <ColorInput value={backgroundColor} onChange={(color) => editSectionStyles(color)} />
                        </div> 
        </fieldset>} 
    </>
   )
}

function SectionDisplay({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile'
    const param = isMobile ? 'mobileStyles' : 'styles';

    const options = [
        {
            title: "Flex Direction",
            label: "flexDirection",
            styles: [
                "row",
                "row-reverse",
                "column",
                "column-reverse"
            ]
        },
        {
            title: "Justify Content",
            label: "justifyContent",
            styles: [
                "normal",
                "start",
                "center",
                "flex-end"
            ]
        }
    ];

    const updateValue = (label, value) => {
        editSectionStyles({[label]: value});
    };

    const editSectionStyles = async(update)=> {
        const data = subsection ? await bulkUpdateSubsections(sectionid, param, update) : await updateSection(sectionid, param, update)
        console.log(data);
        
    }


    


    return(
        <div className="flex flex-col gap-4">
            {options.map((option, index)=> {
                const currentValue = section?.[param]?.[option.label] ?? option.styles[0];
                return(
                    <div key={index}>
                        <div>
                            <label className="text-xs font-figtree text-primary">{option.title}</label>
                            <div className="grid grid-cols-4 gap-1 py-px bg-white-light  rounded-md border border-input">
                                {option.styles.map((style, index)=> {
                                    const isActive = currentValue === style;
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

function SectionColumns({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile'
    const param = isMobile ? "mobileStyles" : "styles";

    const options = [
        {
            title:'Section Columns',
            label:'gridTemplateColumns',
            value: 0,
            display:true,//section.section_subsections.length >= 1
        },
        {
            title:'Columns Gap',
            label:'gap',
            value: 0,
            display:true
        },
        
    ];

    

    const editSectionStyles = async(update)=> {
        const param = isMobile ? 'mobileStyles' : 'styles';
        subsection ? await bulkUpdateSubsections(sectionid, param, update) : await updateSection(sectionid, param, update)
    }


    const updateValue = (label, value)=> {
        const n = toInt(value);
        const update = {[label] : n.toString()}
        editSectionStyles(update)
    }

    const increase = (label, value)=> {
        const n = toInt(value);
        const update = {[label] : (n + 1).toString()}
        editSectionStyles(update)
    }

    const decrease = (label, value)=> { 
        const n = toInt(value);
        const update = {[label] : (n - 1).toString()}
        editSectionStyles(update)
    }

    return(
        <>
            <div className="flex flex-col gap-4">
                {options.map((option, index)=> {
                    if(!option.display){return null}
                    const currentValue = section?.[param]?.[option.label] ?? option.value;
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
                                onChange={(e)=> updateValue(option.label, e.currentTarget.value)}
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

function SectionPadding({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile'
    const param = isMobile ? "mobileStyles" : "styles";

    
    const options  = [
        {
            title:'Padding Top-Bottom',
            label:'paddingBlock',
            value: 0,
            prop: 'px'

        },
        {
            title:'Padding Right-Left',
            label:'paddingInline',
            value: 0,
            prop: 'px'
        },
        {
            title:'Margin Top-Bottom',
            label:'marginBlock',
            value: 0,
            prop: 'px'
        },
        {
            title:'Margin Right-Left',
            label:'marginInline',
            value: 0,
            prop: 'px'
        },
        {
            title:'Border Radius',
            label:'borderRadius',
            value:0,
            prop: 'px'
        }
    ] 

    const editSectionStyles = async(update)=> {
       const param = isMobile ? 'mobileStyles' : 'styles';
       const data = subsection ? await bulkUpdateSubsections(sectionid, param, update) : await updateSection(sectionid, param, update);
       console.log(data);
    }  


    const updateValue = (label, nextValue)=> {
        const n = toInt(nextValue);
        const update = {[label] : n.toString()}
        editSectionStyles(update)
    }

    const increase = (label, value)=> {
        const n = toInt(value);
        const update = {[label] : (Math.max(n + 1)).toString()}
        editSectionStyles(update)
    }

    const decrease = (label, value)=> { 
        const n = toInt(value);
        const update = {[label] : (n - 1).toString()}
        editSectionStyles(update)
    }

    return(
        <>
            <div className="flex flex-col gap-4">
                {options.map((option, index)=> {
                    const currentValue = section?.[param]?.[option.label] ?? option.value;
                    return(
                        <div key={index} className="grid grid-cols-2 items-center">
                            <label className="font-figtree flex flex-col text-xs font-medium text-primary">
                                 {option.title}
                            </label>
                            <div className="flex items-center gap-1">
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
                                        onChange={(e)=> updateValue(option.label, e.currentTarget.value)}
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

                        </div>
                    )
                })}
            </div>

        </>
    )
}

export const GridColumn = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile'
    const [span, setSpan] = useState(1);
    const param = isMobile ? 'mobileStyles' : 'styles'
    const gridColumn = section?.[param].gridColumn
    useEffect(()=> {
        console.log(section.styles.gridColumn )
        if(section.styles.gridColumn){
            const value =  (section.styles.gridColumn ?? 1);
            console.log(value)
            setSpan(value)
        }
    },[section])

    

    const handleEdit = async(number) => {
        const param = isMobile ? 'mobileStyles' : 'styles';
        const id = subsection ? subsection : sectionid;
        const update = {gridColumn:number.toString()}
        await updateSection(id, param, update)
    }

    return(
        <>
            <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-2 items-center">
                            <label className="font-figtree flex flex-col text-xs font-medium text-primary">
                                 Grid Column
                            </label>
                            <div className="flex items-center gap-1">
                                <div className="flex items-center bg-white-light rounded-lg px-3 py-2 w-full shadow-sm">
                                    <button
                                        type="button"
                                        onClick={()=>handleEdit(toInt(gridColumn) - 1)}
                                        disabled={false}
                                        className="grid place-items-center hover:bg-white disabled:opacity-50"
                                    >
                                        <IconMinus size={18} className="text-primary" />
                                    </button>
                    
                                    <input
                                        type="number"
                                        inputMode="numeric"
                                        value={toInt(gridColumn)}
                                        onChange={(e)=> handleEdit(e.currentTarget.valueAsNumber)}
                                        className="w-16 font-text text-medium text-center text-sm mx-auto outline-none border-none bg-transparent"
                                    />
                                    <button
                                        type="button"
                                        onClick={()=>handleEdit(toInt(gridColumn) + 1)}
                                        disabled={false}
                                        className="ml-auto grid place-items-center hover:bg-white disabled:opacity-50"
                                    >
                                        <IconPlus size={18} className="text-primary" />
                                    </button>
                                </div>
                            </div>

                        </div>
                  
            </div>
        </>
    )
}

export const SectionBorder = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const [opened, handlers] = useDisclosure(false);
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';

    
    const sectionBorder = section?.[param].border ?? 'none'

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

    

    const editSection = async(border) => {
        const param = isMobile ? 'mobileStyles' : 'styles';
        const update = {border}
        const id  = subsection ? subsection : sectionid
        const data =  await updateSection(id, param, update)
        handlers.toggle()
    } 

    return(
        <>
            <label className="text-xs font-medium font-figtree text-primary">Add Border</label>
            <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full">{sectionBorder} <IconChevronCompactDown /></Button>
                </PopoverTrigger>
                <PopoverContent  className="p-0">
                    <Command>
                    <CommandList>
                        {options?.map((item) => (
                            <CommandItem
                                key={item.id}
                                onSelect={() => editSection(item.value)}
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

function BorderColor({section}){
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, siteid, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const borderColor = section?.styles.borderColor ?? '#000000'
    
     

    const editColor = async(item)=> {
        const update = {borderColor:item}
        const data =  subsection ? await bulkUpdateSubsections(sectionid, 'styles', update) : await updateSection(sectionid,  'styles', update ) 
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
                                const isActiveColor = item.hex === borderColor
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
                                            onClick={() => editColor(item.hex)}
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
                            <ColorInput value={borderColor} onChange={(color) => editColor(color)} />
                        </div>  
        </fieldset>} 
    </>
   )
}



function BorderWidth({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile'
    const borderWidth = section?.styles.borderWidth ?? '1';

    

    const editSectionStyles = async(size)=> {
        const param = isMobile ? 'mobileStyles' : 'styles';
        subsection ? await bulkUpdateSubsections(sectionid, 'styles',{borderWidth:size})
                    : await updateSection(sectionid, 'styles', {borderWidth:size})
    }


    return(
        <>
            <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-2 items-center">
                            <label className="font-figtree flex flex-col text-xs font-medium text-primary">
                                Border Size
                            </label>
                            <div className="flex items-center bg-white-light rounded-lg px-3 py-2 w-full shadow-sm">
                                <button
                                type="button"
                                onClick={()=>editSectionStyles(toInt(borderWidth) - 1)}
                                disabled={false}
                                className="grid place-items-center hover:bg-white disabled:opacity-50"
                                >
                                <IconMinus size={18} className="text-primary" />
                                </button>
                
                            <input
                                type="number"
                                inputMode="numeric"
                                value={borderWidth}
                                onChange={(e)=> editSectionStyles(e.currentTarget.valueAsNumber)}
                                className="w-16 font-text text-medium text-center text-sm mx-auto outline-none border-none bg-transparent"
                            />
                
                                
                
                            <button
                                type="button"
                                onClick={()=>editSectionStyles(toInt(borderWidth) + 1)}
                                disabled={false}
                                className="ml-auto grid place-items-center hover:bg-white disabled:opacity-50"
                            >
                                <IconPlus size={18} className="text-primary" />
                            </button>
                            </div>
                        </div>
            </div>

        </>
    )
}

function SectionHeight({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';
   
    const options = [
        {
            title:'Height',
            label:'height',
            value: 0
        },
        {
            title:'Width',
            label:'width',
            value: 0
        },
    ]


    const editSectionStyles = async(update)=> {
       const param = isMobile ? 'mobileStyles' : 'styles';
       const data = subsection ? await bulkUpdateSubsections(sectionid, param, update) : await updateSection(sectionid, param, update);
       console.log(data);
    } 


    const updateValue = (label, nextValue)=> {
        const n = toInt(nextValue);
        const update = {[label] : n.toString()}
        editSectionStyles(update) 
    }

    const increase = (label, value)=> {
        const n = toInt(value);
        const update = {[label] : (n + 1).toString()}
        editSectionStyles(update) 
    }

    const decrease = (label, value)=> { 
        const n = toInt(value);
        const update = {[label] : (n - 1).toString()}
        editSectionStyles(update)
    }

   

    return(
        <div className="flex flex-col gap-2">
           {options.map((option, index)=> {
            const currentValue = section?.[param]?.[option.label] ?? option.value;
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
                            onChange={(e) => updateValue(option.label, Number(e.currentTarget.value))}
                            className="w-16 font-text text-medium text-center text-sm mx-auto outline-none border-none bg-transparent"
                        />
            
                            
            
                        <button
                            type="button"
                            onClick={()=> increase(option.label, currentValue)}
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
    )
}

function BackgroundOpacity({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile';


    const editSectionStyles = async(value)=> {
       const update = {opacity:value.toString()}
       const data = subsection ? await bulkUpdateSubsections(sectionid, 'styles' , update) : await updateSection(sectionid, 'styles', update);
    }

    const opacity = section?.styles?.opacity ?? "0.5";
   
    return(
        <>
                <div className="flex items-center justify-between gap-2">
                    <Slider
                        className="grow cursor-pointer"
                        min={0}
                        max={1}
                        step={0.01}
                        value={[Number(opacity)]}
                        onValueChange={([value]) => {
                            editSectionStyles(value)
                        }}
                        aria-label="Background Opacity"
                    />
                    {<div className="flex items-center gap-1">
                        <Input
                           className="h-7 w-12 px-2 py-0"
                           type="text"
                           inputMode="decimal"
                           value={opacity}
                           onChange={(e) => {
                                const value = e.target.value;
                                const num = Number(value);

                                if (value === '' || (!Number.isNaN(num) && num >= 0 && num <= 1)) {
                                    editSectionStyles(num)
                                }
                            }}
                        />
                    </div>}
                </div>
        </>
    )
}




function SectionAlign({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? "mobileStyles" : "styles";
    const alignItems = section?.[param].alignItems ?? 'start';


    const aligns = [
        {
            value:'start',
            icon:'/align-right.svg',
            label: 'Right'
        },
        {
            value:'center',
            icon:'/align-center.svg',
            label: 'Center',
        },
        {
            value:'end', 
            icon: '/align-left.svg',
            label:'Left'  
        },
        {
            value:'stretch',
            icon: '/align-stretch.svg',
            label: 'Stretch'
        }
    ]

    const editSectionStyles = async(value)=> {
       const param = isMobile ? 'mobileStyles' : 'styles';
       const update = {alignItems:value}
       const data = subsection ? await bulkUpdateSubsections(sectionid, param, update) : await updateSection(sectionid, param, update);
       console.log(data);
    } 


 

    return(
        <>
            <ul className="grid grid-cols-4 gap-1 bg-white-light p-0.5  rounded-md border border-input">
                {aligns.map((item, index)=> {
                    const isActive = item.value === alignItems
                    return(
                        <li key={index}>
                            <button 
                                onClick={()=>editSectionStyles(item.value)}
                                className={cn("grid w-full place-items-center border py-1 px-2 border-gray-100 hover:bg-white rounded-md transition-all duration-200 ", isActive && 'bg-green-200 shadow-md')}
                            >
                                <img src={item.icon} alt="" className="w-7" />
                                <span className="text-primary font-figtree text-xs">{item.label}</span>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}







const BackgroundImagePosition = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles'
    const img = section?.styles.imgurl ?? 'https://assets.disqav.com/disqav/placeholder.jpg';
    const position = section?.[param]?.position ?? 'object-center';


    const options = [
        {
            title:'object-top',
            value:'top'
        },
        {
            title:'object-top-right',
            value:'top right',
        },
        {
            title:'object-top-left',
            value:'top left',
        },
        {
            title:'object-left', 
            value:'left'
        },
        {title:'object-center', value:'center' },
        {title:'object-right', value:'right' },
        {title:'object-bottom-left', value:'bottom left'},
        {title:'object-bottom', value:'bottom'},
        {title:'object-bottom-right', value:'bottom right'} 
    ]

    const editSectionStyles = async(pos)=> {
       const param = isMobile ? 'mobileStyles' : 'styles';
       const update = {position:pos}
       const data = subsection ? await bulkUpdateSubsections(sectionid, param, update) : await updateSection(sectionid, param, update);

    } 


    return(
        <>
            <ul className="grid grid-cols-5 gap-1">
                {options.map((option, index)=> {
                    const isActive = option.value === position
                    return(
                    <li 
                        key={index} 
                        className={cn("cursor-pointer hover:bg-white hover:shadow", isActive && 'bg-green-200 shadow-md')}
                        onClick={()=>editSectionStyles(option.value)}
                    >
                        <img src={img} style={{objectFit:'cover', objectPosition:position}} className={`w-full h-auto min-h-[5vh] max-h-[5vh] border border-input rounded-md`} />
                        <p className="text-xs font-figtree py-2">{option.title}</p>
                    </li>
                    )
                })}
            </ul>
        </>
    )
}

function BackgroundSize({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? "mobileStyles" : "styles";

    const backgroundSize = section?.[param]?.backgroundSize ?? 'cover';

    const aligns = ['fill', 'contain', 'cover']

    const editSectionStyles = async(value)=> {
       const param = isMobile ? 'mobileStyles' : 'styles';
       const update = {backgroundSize:value}
       const data = subsection ? await bulkUpdateSubsections(sectionid, param, update) : await updateSection(sectionid, param, update);
       //console.log(data);
    } 
 

    return(
        <>
            <ul className="grid grid-cols-3 bg-white-light p-0.5 gap-2  rounded-md border border-input my-2">
                {aligns.map((item, index)=> {
                    const isActive = item === backgroundSize
                    return(
                        <li key={index}>
                            <button 
                                onClick={()=>editSectionStyles(item)}
                                className={cn("grid w-full place-items-center border py-0.5 px-2 border-gray-100 hover:bg-white rounded-md transition-all duration-200 ", isActive && 'bg-green-200 border-input shadow-md')}
                            >
                                <span className="text-primary font-figtree text-sm">{item}</span>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </>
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