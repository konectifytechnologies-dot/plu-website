import { Button } from "@/components/ui/button";
import { IconEyeOff } from "@tabler/icons-react"
import Notiflix from "notiflix";
import { useState } from "react";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Spinner } from "@/components/ui/spinner";
import axios from "@/lib/axios";

export default function HidePage({id}){
    const queryClient = useQueryClient();
    const {siteid} = queryParamsStore.state
    const [loading, setLoading] = useState(false);

    const handleDisplay = async()=> {
            try{
                setLoading(true);
                const url = `/api/v2/page/display/${id}?display=false`;
                const {data} = await axios.patch(url)
                console.log(data);
                if(data.code === 3){
                    setLoading(false);
                    Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                }else{
                    setLoading(false);
                    Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                    queryClient.invalidateQueries(['WEBSITE_PAGES', {type:'main_page', belongs_to:'null', id:siteid}])
                }
    
            }catch(error){
                console.log(error.message)
            }
    }
    return(
        <>
            
            <Button type="button" variant="ghost"className="w-full text-left" onClick={handleDisplay} >
                {loading ? <><Spinner size="sm" className="bg-black dark:bg-white" />Loading...</> : <><IconEyeOff />Hide Page</>}
            </Button>
            
        </>
    )
}