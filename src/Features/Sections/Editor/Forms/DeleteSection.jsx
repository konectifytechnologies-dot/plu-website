import { Button } from "@/components/ui/button"
import { IconTrash } from "@tabler/icons-react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useSnapshot } from "valtio"
import { removeSection } from "@/db/dbPost"




export default function DeleteSection(){
    const params = useSnapshot(queryParamsStore)
    const {sectionid,  subsection} = params?.state;


    

     const deleteSelectedSection = async()=> {
          try{ 
            const id = subsection ? subsection : sectionid;
            const data = await removeSection(id)
          }catch(error){
            console.log(error) 
          }
        }
    return(
        <>
            <Button type="button" variant="destructive" className="font-figtree" onClick={deleteSelectedSection} ><IconTrash />Delete</Button>
        </>
    )
}