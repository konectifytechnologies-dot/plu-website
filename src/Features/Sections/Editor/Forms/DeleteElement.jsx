import { removeElement } from "@/db/dbPost"
import { Button } from "@/components/ui/button"
import { IconTrash } from "@tabler/icons-react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useSnapshot } from "valtio"
import { cn } from "@/lib/utils"
import { Trash, Trash2 } from "lucide-react"


export default function DeleteElement({element}){
  const params = useSnapshot(queryParamsStore)
    const {sectionid, selectedelement, subsection} = params?.state;
  
    


     const deleteSelectedElement = async()=> {
          try{
           await removeElement(element.id)
            console.log(data);
    
          }catch(error){
            console.log(error)
          } 
        }
    return(
        <>
            <Button 
            type="button" 
            className="z-50 font-figtree gap-2 cursor-pointer bg-red-600 text-white backdrop-blur-sm shadow-xs hover:text-white  hover:bg-blue-400 transition-all"
            onClick={(e)=> {
              e.stopPropagation();
              deleteSelectedElement()
            }} 
            >
                <Trash2 className="w-4 h-4"  /> Delete
              </Button>
        </>
    )
}