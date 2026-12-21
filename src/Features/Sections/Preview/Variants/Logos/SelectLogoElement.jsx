import { queryParamsStore } from "@/stores/queryParamsStore"
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { cn } from "@/lib/utils";
import DeleteElement from "@/Features/Sections/Editor/Forms/DeleteElement";


export default function SelectLogoElement({element, mainsection=null, children}){
    const {selectedelement} = queryParamsStore.state
    const updateQueryParams = useUpdateQueryParams();
    const isActive = element.id === selectedelement
    const handleClick = ()=> { 
            updateQueryParams({
              editortab: 'logolist',
              selectedelement: element.id, 
              sectionid:mainsection ? mainsection : element.section_id,
              subsection : mainsection ? element.section_id : null
            }); 
            
            //setElement(element)*/ 
    }

    return(
        <>
            {isActive && (
                <DeleteElement element={element} />
            )}
            <div 
                className={cn("hover:ring-1 hover:p-2 hover:ring-blue-500", isActive && 'ring-1 ring-blue-500 p-2')} 
                onClick={(e)=> {
                    e.stopPropagation();
                    handleClick()
                }} 
            >
                {children} 
            </div>
        </>
    )
}