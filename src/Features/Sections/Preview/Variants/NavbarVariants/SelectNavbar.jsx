import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { useSnapshot } from "valtio";

export default function SelectNavbar({section, children}){
    const params = useSnapshot(queryParamsStore)
    const {selectedelement, sectionid} = params?.state;
    const updateQueryParams = useUpdateQueryParams();
    const isActive = section.id === sectionid;
    const handleSectionClick = () => {
        updateQueryParams({
            editortab: 'section',
            sectionid: section.id,
            subsection:null,
            selectedelement:null,
        });
    }; 
    return(
        <>
            <div className="hover:ring-1 hover:ring-blue-500" onClick={handleSectionClick}>
                {children}
            </div>
        </>
    )
}