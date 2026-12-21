import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import DeleteSection from "../../Editor/Forms/DeleteSection";
import { useSnapshot } from "valtio";
import renderSection from "../renderSection";
import ToggleHide from "../../Editor/Components/ToggleHidesection";
import { Button } from "@/components/ui/button";
import { IconEyeOff } from "@tabler/icons-react";
import AddGoogleBadge from "../../Editor/Components/AddReviewBadge";
import ChangeBackground from "../../Editor/Components/ChangeBackground";



 

export default function SingleSection({section}){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, editor, mediaquery} = params?.state;
    const updateQueryParams = useUpdateQueryParams();
    const isEditable = true;
    const isDisplay = section?.is_display ?? true;
    
   

    if(!section || section === undefined){
        return <div>undefined section</div>
    }
  
    
    const isActive = section.id === sectionid;
    const isSlider =  section.type === 'Slider';
    const handleSectionClick = (id) => {
        if(isSlider || !isEditable){return}
        updateQueryParams({
            editortab: 'section',
            sectionid: id,
            subsection:null,
            selectedelement:null,
            editor:true,
            sectiontype:section.type,
            isOpen:false,
            listItem:null,
            sidebartab:null
        });
    }; 
    
    return(
        <>
            <div>
                {!isDisplay && <Button type="button" disabled><IconEyeOff />Hidden Section</Button>}
                {isActive && <div className="flex items-center gap-2 border bg-white m-1 w-fit border-input rounded-md py-0.5 pr-4 pl-0.5">
                    {!isSlider &&  <DeleteSection section={section} />}
                    <ToggleHide section={section} />
                    {section.type.includes(['Banner']) && <AddGoogleBadge section={section} />}
                </div>
                }
                {<div 
                    onClick={()=>handleSectionClick(section.id)} 
                    className={cn(
                        'mx-auto w-full',
                        isEditable && 'border border-slate-200 h-fit px-1 py-1 cursor-pointer hover:ring-1 hover:ring-blue-500',
                        isActive && !isSlider &&  'ring-1 ring-blue-500',
                        !isDisplay && 'ring-2 ring-red-500 bg-muted-foreground'
                        //!isSlider && 'hover:ring-blue-500 hover:px-2'
                    )}
                >
                    {renderSection(section)}
                </div>}
            </div>

        </> 
    )
}