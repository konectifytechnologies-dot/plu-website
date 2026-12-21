import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { queryParamsStore } from "@/stores/queryParamsStore"
import DynamicFooter from "../Variants/Footer/DynamicFooter"
import { cn } from "@/lib/utils"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import DeleteSection from "../../Editor/Forms/DeleteSection"
import { useSnapshot } from "valtio"
import { sectionStore } from "@/stores/sectionStore"

export default function WebsiteFooter({footer}){
    const params = useSnapshot(queryParamsStore)
    const queryClient = useQueryClient()
    const {siteid, sectionid, mediaquery, subsection, selectedelement} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    //const snap = useSnapshot(sectionStore)
    //const sections = snap?.sections || [];
    //const localfooter = sections?.find((sec) => sec?.name === 'Footer');



   const handleSectionClick = () => {
        updateQueryParams({
            editortab: 'section',
            sectionid: footer?.id,
            subsection:null,
            selectedelement:null,
            sidebartab:null
        });
    };
    const isActive = footer?.id === sectionid;
    const hasFooter = footer?.length >= 1;

    return(
        <>
             {isActive && (<DeleteSection section={footer} />)}
            {footer && footer !== undefined && 
            <div id={footer?.id}
            className={cn(
                'hover:ring-1 hover:ring-blue-500 w-full border border-slate-200 h-fit px-1 py-1 cursor-pointer', 
                isActive && 'ring-1 ring-blue-500',
            )} 
            onClick={handleSectionClick}
            >
                <DynamicFooter section={footer} /> 
            </div>}  
        </>
    )
}