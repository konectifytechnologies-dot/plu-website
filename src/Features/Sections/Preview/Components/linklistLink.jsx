import { db } from "@/db/db";
import { updateElements } from "@/db/dbPost";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { cn } from "@/lib/utils"
import { useSnapshot } from "valtio";
import TextEditorPopup from "../../Editor/Components/TextEditorPopUp";
import LinkSelector from "../../Editor/Components/LinkSelector";

export default function LinklistLink({link, element, sectionid, elementid, styles}){
    const params = useSnapshot(queryParamsStore)
    const { subsection, listItem} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const isActive = listItem === link.id;
    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'element',
          selectedelement:elementid, 
          sectionid,
          subsection,
          //sidebartab:'uploads',
          listItem:link.id,
          //isOpen:true
        });
    }
    return(
        <>
            <li 
                className={cn("hover:p-2 hover:ring-1 hover:ring-blue-300 transition-all ease-in duration-200", isActive && 'ring-1 ring-blue-300 p-2')}
                onClick={(e)=> {
                    e.stopPropagation();
                    handleClick() 
                }}  
            >
                {isActive && 
                    <div className="flex items-center border border-input rounded-md z-30 relative">
                        <TextEditorPopup element={element} />
                        <LinkSelector element={element} />
                    </div> 
                }
                <span style={styles}>{link.text}</span>
            </li>
        </>
    )
}