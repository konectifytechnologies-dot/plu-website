import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";

export default function WebsiteLogo({element, mainsection=null}){
    const params = useSnapshot(queryParamsStore)
    const updateQueryParams = useUpdateQueryParams();
    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'media',
          selectedelement: element.id, 
          sectionid:mainsection ? mainsection : element.section_id,
          subsection: mainsection ? element.section_id : null,
          sidebartab:'uploads'
        }); 
    }
    return(
        <>
            <div 
                className={cn('hover:ring-1 hover:ring-blue-500')}
                onClick={(e)=> {
                    e.stopPropagation();
                    handleClick()
                }}
            >
                <img src={element.data.url} className="w-[150px]" />
            </div>
        </>
    )
}