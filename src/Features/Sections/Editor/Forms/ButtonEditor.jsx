import { ElementFont, ElementPosition,  ElementColors, ElementIcon } from "../Components/ElementEditor";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import { TextSpacing } from "../Components/ElementEditor";
import { Separator } from "@/components/ui/separator";
import { IconLayoutAlignCenterFilled,  IconLayoutAlignRightFilled, IconLayoutAlignLeftFilled, IconMail } from '@tabler/icons-react';
import { cn } from "@/lib/utils";  
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { bulkUpdateElements, updateElements } from "@/db/dbPost";



 

export default function ButtonEditor(){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, subsection, mediaquery, selectedelement} = params?.state
    const activeElement = useLiveQuery(
        async()=> {
            const element =  await db.elements.get(selectedelement)
            return element
        }, [selectedelement]
    )
   
    return(  
        <>
            {activeElement && 
                <div className="px-2">
                    <ButtonStyles element={activeElement} />
                </div>
            }
        </>
    )
}



const ButtonStyles = ({element})=> {
    
    return(
        <>
            <div className="py-2">
                <label className="text-primary font-bebas text-base font-medium">Color</label>
                <Separator className="my-3" /> 
                <ElementColors element={element}  />
            </div>
            <div className="py-4">
                <label className="text-primary font-bebas text-base font-medium">Button Font Family</label>
                <ElementFont element={element} />
            </div>
            <div className="py-4">
                <label className="text-primary font-bebas text-base font-medium">Button Alignment</label>
                <Separator className="my-3" />
                <ElementAlign element={element} />
                <br />
                <h6 className="text-primary font-bebas text-base font-medium">Button Position</h6>
                <ElementPosition element={element} />
                <br />
                <h6 className="text-primary font-bebas text-base font-medium">Button Icon</h6>
                <ElementIcon element={element} />
            </div> 
            <div className="py-4">
                <label className="text-primary font-bebas text-base font-medium">Spacing</label>
                <Separator className="my-3" />
                <TextSpacing element={element} />
            </div> 
            <div>
                <ElementFlexDirection element={element} />
            </div>
            
        </>
    )
}

function ElementFlexDirection({element}){
    const params = useSnapshot(queryParamsStore)
    const {siteid, mediaquery, subsection, sectionid} = params?.state;
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const flexdirection = element?.[param].flexDirection ?? 'row'

    const options = [
        "row",
        "row-reverse",
        "column",
        "column-reverse"
    ];

    const editElement = async(value) => {
        const update = {flexDirection:value}
        const data = subsection ? await bulkUpdateElements(sectionid, null, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 

    return(
        <div className="flex flex-col gap-4">
            <div>
                <div>
                    <label className="text-xs font-bebas text-primary">flexDirection</label>
                    <div className="grid grid-cols-4 gap-1 py-px bg-white-light  rounded-md border border-input">
                        {options.map((style, index)=> {
                            const isActive = flexdirection === style;
                            return(
                                <button 
                                    key={index} 
                                    onClick={()=>editElement(style)}
                                    className={cn("text-xs hover:bg-white transition-all duration-300 font-figtree text-primary rounded-md py-1", isActive && 'bg-green-200 shadow-sm')}
                                >
                                    {style}
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

function ElementAlign({element}){
    const params = useSnapshot(queryParamsStore)
    const {siteid, mediaquery, subsection, sectionid} = params?.state;
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? 'mobileStyles' : 'styles';
    const align = element?.[param].justifyContent ?? 'left'


    const aligns = [
        {
            label:"left",
            icon: IconLayoutAlignLeftFilled 
        },
        {
            label:"center",
            icon:IconLayoutAlignCenterFilled  
        },
        {
            label:"right",
            icon: IconLayoutAlignRightFilled 
        },
        
        
    ]

    const editElement = async(value) => {
        const update = {justifyContent:value}
        const data = subsection ? await bulkUpdateElements(sectionid, null, element.type, param, update) : await updateElements(element.id, param, update)
        console.log(data);
    } 


   
    
    return(
        <> 
            <ul className="grid grid-cols-3 gap-2 px-1 py-0.5 border border-input bg-white-light rounded-md">
                {aligns.map((item, index)=> {
                    const isActive = item.label === align;
                    return(
                    <li key={index}>
                        <button 
                            onClick={()=>editElement(item.label)}
                            className={cn("w-full text-center text-muted-foreground py-2 rounded-md grid place-items-center hover:bg-white transition-all duration-150 hover:shadow-md", isActive && 'bg-green-200 shadow-md text-black')}
                        >
                            <item.icon  size={28}  />
                        </button>
                    </li>
                    )
                })}
            </ul>
        </>
    )
}

