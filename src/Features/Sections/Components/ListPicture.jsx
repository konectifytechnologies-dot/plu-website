import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { cn } from "@/lib/utils"
import { IconTrash } from "@tabler/icons-react";
import ChangeMediaElement from "../Editor/Components/ChangeMediaElement";
import { useSnapshot } from "valtio";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { updateElements } from "@/db/dbPost";

export default function ListPicture({id, sectionid, elementid,  alt, picture, styles}){
    const params = useSnapshot(queryParamsStore)
    const { subsection, listItem} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const isActive = listItem === id;
    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'media',
          selectedelement:elementid, 
          sectionid,
          subsection,
          //sidebartab:'uploads',
          listItem:id,
          //isOpen:true
        });
    }
    return(
        <>
           
            <div 
                className={cn("hover:p-2 hover:ring-1 hover:ring-blue-300 transition-all ease-in duration-200", isActive && 'ring-1 ring-blue-300 p-2')}
                onClick={(e)=> {
                  e.stopPropagation();
                  handleClick() 
                }}  
            >
                 {isActive && 
                 <div className="flex items-center border border-input rounded-md z-30 relative">
                    
                    <ChangeMediaElement fullwidth={false} /> 
                 </div>
                 }
                <img src={picture} alt={alt} style={styles} />
            </div>
        </>
    )
}

const DeletePicture = ({id}) => {
    const params = useSnapshot(queryParamsStore)
    const {selectedelement, sectionid, subsection, listItem} = params?.state
    const element = useLiveQuery(
        async()=> {
            const element =  await db.elements.get(selectedelement)
            return element
        }, [selectedelement]
    )
    function deleteItemFromList() {
        if (!listItem) return element?.data?.list ?? [];

        return (
            element?.data?.list?.filter(
                item => item.id !== id
            ) ?? []
        );
    }
    const handleDelete = async()=> {
        const list = deleteItemFromList();
        const data = await updateElements(element?.id, 'data', {list})
        console.log(data);
    }
    return(
        <button onClick={handleDelete} className="flex items-center gap-2 bg-destructive font-text text-sm py-1 px-2 rounded-sm text-white"><IconTrash />Delete</button>
    )
}