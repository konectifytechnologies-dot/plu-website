import { queryParamsStore } from "@/stores/queryParamsStore"
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { cn } from "@/lib/utils";
import DeleteSection from "../../Editor/Forms/DeleteSection";
import { useSnapshot } from "valtio";
import { sectionStore } from "@/stores/sectionStore";



export default function ClickSubsection({id, subsectionid, style=null, children}){
    const params = useSnapshot(queryParamsStore)
    const {subsection, sectionid} = params?.state;
    const isEditable = true
    const updateQueryParams = useUpdateQueryParams();
    const isActive = subsectionid === subsection;
    const snap = useSnapshot(sectionStore);
    const sections = snap?.sections || [];
    const section = sections.find((sec) => sec?.id === id);
    const activeSection = subsection && section?.section_subsections && section.section_subsections.find((sec) => sec?.id === subsectionid)


    const handleSectionClick = () => {
        updateQueryParams({
            editortab: 'section',
            sectionid: id,
            subsection:subsectionid,
            selectedelement:null,
            isOpen:false
        });
    };


    return(
        <>
            <div className="w-full py-4" style={style ? style : {}}>
               {isActive && (<DeleteSection section={activeSection} />)}
                <div  
                    className={cn(
                        '',
                        isEditable && 'hover:ring-1 p-2 w-full  hover:ring-blue-500 transition-all duration-200', 
                        isActive && 'ring-1 ring-blue-500'
                    )} 
                    onClick={(e)=> {
                        e.stopPropagation();
                        handleSectionClick()
                    }}
                >
                    {children}
                </div>
            </div>
        </>
    )
}