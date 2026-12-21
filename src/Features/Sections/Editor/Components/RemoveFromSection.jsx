import { Button } from "@/components/ui/button"
import { IconTrash } from "@tabler/icons-react"
import { useQueryClient } from "@tanstack/react-query"
import Notiflix from "notiflix"
import { useState } from "react"
import { Spinner } from "@/components/ui/spinner"
import axios from "@/lib/axios"
import { updateSectionData } from "@/db/dbPost"

export default function RemoveFromSection({section, id, query}){
    const queryClient = useQueryClient()
    const [loading, setLoading] = useState(false);
    const removeItem = async()=> {
        setLoading(true);
        const ids = section.ids || [];
        const updated = ids.filter(item => item !== id);
        const url = `/api/v2/section/ids/${section.id}`
        const params = {ids:updated.join(',')}
        const {data} = await axios.patch(url, params)
        console.log(data);
        if(data.code === 3){
            setLoading(false)
            Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
        }else{
            const updatedData = {ids: updated}
            await updateSectionData(section.id, updatedData)
            setLoading(false);
            queryClient.invalidateQueries(query)
        }
    }
    return(
        <>
            <Button type="button" size="lg" variant="destructive" className="font-figtree" onClick={removeItem}>
                {loading ? 
                    <span className="flex items-center gap-2">
                        <span className="text-muted-foreground font-text tracking-tight text-sm">Loading...</span>
                        <Spinner size="sm" className="bg-black dark:bg-white" />
                    </span>
                    :
                    <><IconTrash />Remove</>
                }
                
            </Button>
        </>
    )
}