import { useEffect,  useState } from "react"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { IconPlus, IconMinus} from "@tabler/icons-react";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useSnapshot } from "valtio";
import { toInt } from "@/lib/utilFns";
import { ElementPosition } from "./ElementEditor";
import { ElementFont, TextSpacing } from "./ElementEditor";
import { Tooltip,
  TooltipContent,
  TooltipTrigger, } from "@/components/ui/tooltip";
import { IconQuestionMark } from '@tabler/icons-react';
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import axios from "@/lib/axios";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { Button } from "@/components/ui/button";
import { bulkUpdateElements, updateElements } from "@/db/dbPost";
import ColorInput from "@/components/ui/colorinput";
 

export default function SectionMediaEditor(){ 
   const params = useSnapshot(queryParamsStore)
   const { selectedelement} = params?.state

   const activeElement = useLiveQuery(
        async()=> {
            const element =  await db.elements.get(selectedelement)
            return element
        }, [selectedelement]
    )
    return( 
        <>

            <div className="px-2 py-4">
                <label className="text-primary text-base font-bebas font-medium">Media Element</label>
                <Separator className="my-3" /> 
                {activeElement && (
                    <>
                        <div className="py-4">
                            <label className="text-primary font-bebas text-base font-medium">Picture Alt Tag</label>
                            <UpdateAltTag element={activeElement} />
                            <br />
                            <UpdateAriaLabel element={activeElement} />
                        </div>
                        <div className="py-3">
                            <h6 className="text-primary text-base font-bebas font-medium">Background Color</h6>
                            <Separator className="my-2" />
                            <ImageBackgroundColor element={activeElement}  />
                        </div>
                        <div className="py-3">
                            <h6 className="text-primary text-base font-bebas font-medium">Size & Spacing</h6>
                            <Separator className="my-2" />
                            <ElementSpacing element={activeElement} />
                        </div>
                        <div className="py-3">
                            <h6 className="text-primary text-base font-bebas font-medium">Element Position</h6>
                            <Separator className="my-2" />
                            <ElementPosition element={activeElement} />
                        </div>

                        <div className="py-3">
                            <h6 className="text-primary text-xs font-bebas font-medium">Link</h6>
                            <Separator className="my-2" />
                            <ElementLink element={activeElement} />
                        </div>

                        {activeElement.data.filetype === 'badge' && <div className="py-3">
                            <h6 className="text-primary text-base font-bebas font-medium">Badge Title</h6>
                            <Separator className="my-2" />
                            <ElementTitle element={activeElement} />
                            <div className="py-2">
                                <Label>Title Font</Label>
                                <ElementFont element={activeElement} />
                            </div>
                            <TextSpacing element={activeElement} />
                        </div>}
                        
                        <div className="py-3">
                            <h6 className="text-primary text-base font-bebas font-medium">Poisition</h6>
                            <Separator className="my-2" />
                            <PicturePosition element={activeElement } />
                        </div> 
                        <div className="py-4">
                            {activeElement.data.filetype === 'picture' && 
                                <>
                                    
                                    {<div>
                                        <h6>Rounded Picture</h6>
                                        <RoundedImage element={activeElement} />
                                    </div>}
                                </>
                            }
                            <br />
                            <h6 className="text-primary text-base font-bebas font-medium">object-Fit</h6>
                            <PictureFit element={activeElement} />
                        </div>
                    </>
                )}
            </div>
        </>
    )
}

function MediaType({element}){
    const params = useSnapshot(queryParamsStore)
    const {subsection, sectionid} = params?.state
    const filetype = element?.data.filetype ?? 'picture'

    const options = [
        {
            label: 'Picture',
            value:'picture',
            description: 'Use this option to display a single image'
        },
        {
            label:'Video',
            value:'video',
            description:'Use this option to display a You Tube Video'
        }
    ]


    const updateType = async(type)=> {
        const update = {filetype:type}
        const data  = await updateElements(element.id, 'data', update)
        console.log(data);
    }  
    

    return(
            <RadioGroup className="gap-2"  value={element.data.filetype} onValueChange={(value)=> updateType(value)}>
                {options.map((option, index)=> {
                    const isActive = option.value === filetype
                    return(
                    <div 
                        key={index}  
                        className={cn('border-input bg-white-light  relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none', isActive && 'bg-green-200 border-primary shadow-md' )}>
                            <RadioGroupItem
                                value={option.value}
                                id={`${option.label}`}
                                aria-describedby={`${option.label}-description`}
                                className="order-1 after:absolute after:inset-0"
                            />
                            <div className="grid grow gap-2">
                                <Label htmlFor={option.label} className="font-sans font-medium">{option.label}</Label>
                                <p className="text-muted-foreground font-figtree text-xs">
                                    {option.description}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </RadioGroup>
    )
}

function RoundedImage({element}){
    const {styles, mobileStyles} = element;
    const params = useSnapshot(queryParamsStore)
    const {subsection, sectionid, mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const [isChecked, setIsChecked] = useState(element[param].rounded ?? false);
   
    
    const rounded = element[param].rounded ?? false;

  

    const handleRounded = async(value) => {

         const update = value
            ? {
                  height: "50",
                  width: "50",
                  borderRadius: "100",
                  rounded: true,
              }
            : {
                  height: "35",
                  width: "100",
                  borderRadius: "1",
                  rounded: false,
              };

        const data = subsection
            ? await bulkUpdateElements(
                  sectionid,
                  null,
                  element.type,
                  param,
                  update
              )
            : await updateElements(element.id, param, update);
      //const data =  subsection ? await bulkUpdateElements(sectionid, null, element.type, param, update) : await updateElements(element.id, param, update)
      console.log(data);
    }





    return(
        <>
            <label className={cn('flex items-center gap-4 rounded-md border border-md py-3 px-2 cursor-pointer', rounded && 'bg-green-200 shadow-md')}>
                <Switch 
                    id={`rounded-${element.id}`} 
                    checked={rounded} 
                    onCheckedChange={()=>handleRounded(!rounded)}  
                />
                <div>
                    <h6 className="font-figtree text-sm font-medium">Make Rounded</h6>
                </div>
            </label>
        </>
    )
}

function UpdateAltTag({element}){
    const [altTag, setTag] = useState(element?.data.alt ?? '')
    const updateAlt = async(value=null)=> {
      const update = {alt: value ? value : altTag}
      const data = await updateElements(element.id, 'data', update)
    }

    return(
        <div>
            <Input 
                type="text" 
                value={altTag} 
                onChange={(e)=>setTag(e.target.value)} 
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        updateAlt(e.target.value);
                    }
                }}
                className="font-figtree"
            />
            
            
            <Button type="button" onClick={()=>updateAlt()} className="font-figtree my-2"><IconPlus />Add Alt Tag</Button>
        </div>
    )
}

export function UpdateAriaLabel({element}){
    const [aria_label, setAriaLabel] = useState(element?.data.aria_label ?? '')

    const updateAlt = async(value=null)=> {
      const update = {aria_label:value ? value : aria_label}
      const data = await updateElements(element.id, 'data', update)
    }

    return(
        <div>
            <p className="flex items-center gap-1">
                <Label className="font-figtree">Aria Label</Label>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <button className="w-6 h-6 grid place-items-center bg-white-light rounded-full"><IconQuestionMark size={16}  /></button>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p className="w-36 font-figtree">Used to describe the picture for people using screen readers and other assistive technologies</p>
                    </TooltipContent>
                </Tooltip>
            </p>
            <Textarea 
                type="text" 
                value={aria_label} 
                onChange={(e)=>setAriaLabel(e.target.value)} 
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        updateAlt(e.target.value);
                    }
                }}
                className="font-figtree"
            />
            <Button type="button" onClick={()=>updateAlt()} className="font-figtree my-2"><IconPlus />Add Aria Label</Button>
        </div>
    )
}



function ImageBackgroundColor({element}){
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const {siteid, sectionid, subsection} = params?.state;
    const backgroundcolor = element?.styles.background ?? 'transparent';


    const {data:colors, isPending:pending, isLoading:loading, isError:onError, error:err} = useQuery({
        queryKey:['WEBSITE_COLORS', {id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/colors/${siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['WEBSITE_COLORS', {id:siteid}]);}
    });

    const editElement = async(value) => {
        const update = {background:value}
        const data = subsection ? await bulkUpdateElements(sectionid, null, element.type, 'styles', update) : await updateElements(element.id, 'styles', update)
  
    } 

    



    return(
        <>
            {colors && <fieldset>
                <div className="grid grid-cols-7 gap-1.5"   >
                    {colors.map((item, index)=> {
                        const isActiveColor = item.hex === backgroundcolor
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
                    <Label>Custom Color</Label>
                    <ColorInput value={backgroundcolor} onChange={(color) => editElement(color)} />
                </div>  
            </fieldset>}
        </>
    )
}


export const ElementLink = ({element})=> {
    const [url, setUrl] = useState(element?.data.link ?? '')

    const editElement = async(value=null) => {
        const update = {link:value ? value : url} 
        const data =  await updateElements(element.id, 'data', update)
    } 

    

    return(
        <>
            <label className="font-figtree">Add a Link URL</label>
            <Input 
                type="text" 
                value={url} 
                onChange={(e)=> setUrl(e.target.value)} 
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        editElement(e.target.value);
                    }
                }}
            />
            <Button type="button" onClick={()=>editElement()} className="my-2 font-figtree"><IconPlus /> Add Url</Button>
        </>
    )
}

const ElementTitle = ({element})=> {
    const [title, setTitle] = useState(element?.data.title ?? '')

    const editElement = async(value=null) => {
        const update = {title:value ? value : title} 
        const data =  await updateElements(element.id, 'data', update)
    } 

    return( 
        <>
            <label className="font-figtree">Add a Title</label>
            <Input 
                type="text" 
                value={url} 
                onChange={(e)=> setTitle(e.target.value)} 
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        editElement(e.target.value);
                    }
                }}
            />
            <Button type="button" onClick={()=>editElement()} className="my-2 font-figtree"><IconPlus /> Add Title</Button>
        </>
    )
}

const ElementSpacing = ({element})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, subsection, sectionid} = params?.state
    const isMobile = mediaquery === 'mobile'
    const hasSize = element?.data.filetype === 'icon' || element.data.filetype === 'logo';
    const isPictureList = element.data.filetype === 'pictureList';
    const param = isMobile ? 'mobileStyles' : 'styles';

        const options = [
                {
                    title:'Padding Bottom-Top',
                    label:'paddingBlock',
                    value: 0,
                    display:true,
                    prop:'px',
                    properties: ['px', 'rem', 'em']
                },
                 {
                    title:'Padding Right-Left',
                    label:'paddingInline',
                    value: 0,
                    display:true,
                    prop:'px',
                    properties: ['px', 'rem', 'em'] 
                },
                {
                    title:'Height',
                    label:'height',
                    value: 0,
                    display:true,
                    prop:'vh',
                    properties: ['px', 'vh', '%']
                },
                {
                    title:'Width',
                    label: 'width',
                    value:0, 
                    display:true,
                    prop:'%',
                    properties: ['px', 'vw', '%']
                },
                {
                    title:'Border Radius',
                    label: 'borderRadius',
                    value:100,
                    display: true,
                    prop:'px',
                    properties: ['px', 'rem', 'em', '%']
                },
                {
                    title:'Size', 
                    label:'size',
                    value:0,
                    display: hasSize,
                    prop:'px',
                    properties: ['px', 'vh', '%']
                },
                {
                    title:'Section Columns',
                    label:'gridTemplateColumns',
                    value: 0,
                    display:isPictureList
                },
                {
                    title:'Columns Gap',
                    label:'gap',
                    value: 0,
                    display:isPictureList,
                    prop:'px',
                    properties: ['px', 'rem',  'em']
                },
        ]
            const editElement = async(update) => {
                const data = subsection ? await bulkUpdateElements(sectionid, null, element.type, param, update) : await updateElements(element.id, param, update)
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
                                        onChange={(e)=> updateValue(option.label, e.currentTarget.valueAsNumber)}
                                        className="w-16 font-figtree text-medium text-center text-sm mx-auto outline-none border-none bg-transparent"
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
                                <div>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}


 

const PicturePosition = ({element})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, sectionid, subsection} = params?.state;
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const position = element?.[param].position ?? 'object-center'

    const editElement = async(value) => {
        const update = {position:value}
        const data = subsection ? await bulkUpdateElements(sectionid, null, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 
   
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
    return(
        <>
            <ul className="grid grid-cols-5 gap-1">
                {options.map((option, index)=> {
                    const isActive = option === position
                    return(
                        <li 
                            key={index} 
                            className={cn("cursor-pointer hover:bg-white hover:shadow", isActive && 'bg-green-200 shadow-md')}
                            onClick={()=>editElement(option.value)}
                        >
                            <img src={element.data.url} className={`w-full h-auto min-h-[6vh] max-h-[6vh] border border-input rounded-md object-cover ${option.title}`} />
                            <p className="text-xs py-2 font-figtree">{option.title}</p>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}

function PictureFit({element}){
    const {mediaquery, subsection, sectionid} = queryParamsStore.state;
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? "mobileStyles" : "styles";
    const objectfit = element?.[param].objectFit ?? 'cover'

    const editElement = async(value) => {
        const update = {objectFit:value}
        const data = subsection ? await bulkUpdateElements(sectionid, null, element.type, param, update) : await updateElements(element.id, param, update)

    } 


    const aligns = ['fill', 'contain', 'cover']

    
    return(
        <>
            <ul className="grid grid-cols-3 gap-1 bg-white-light py-0.5  rounded-sm border border-input my-2">
                {aligns.map((item, index)=> {
                    const isActive = item === objectfit
                    return(
                        <li key={index}>
                            <button 
                                onClick={()=>editElement(item)}
                                className={cn("grid w-full place-items-center border py-1 px-2 border-gray-100 hover:bg-white rounded-sm transition-all duration-200 ", isActive && 'bg-green-200 shadow-md')}
                            >
                                <span className="text-primary font-figtree text-base">{item}</span>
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