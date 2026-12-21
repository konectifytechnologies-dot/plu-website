import Submitbtn from "@/components/reusable/submitbtn"
import Notiflix from "notiflix"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { cloneSubsection } from "@/lib/utilFns"
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams"
import { useState } from "react"
import { insertSubsection } from "@/db/dbPost"
import axios from "@/lib/axios"
import { useSnapshot } from "valtio"




export default function AddSubsection({id, title}){
    const params = useSnapshot(queryParamsStore)
    const {page, sectionid, siteid} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const [loading, setLoading] = useState(false);


    const addSubsection = async()=> {
       try{
            setLoading(true)
            const params = {section_id:id, page_id:page, type:'normal', elements:''}
            const url = `/api/v2/create/subsection/${siteid}`
            const {data} = await axios.post(url, params);
            console.log(data);
           if(data.code === 3){ 
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                const newSection = await insertSubsection(data.data);  
                updateQueryParams({
                    editortab: 'section',
                    selectedelement: null, 
                    subsection: data.data.id 
                }); 
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setLoading(false) 
            }
       }catch(error){
         console.log(error);   
       }
    }

    
    return(
        <>
            <Submitbtn text={`Add new ${title}`} type="button" btnfn={addSubsection} loading={loading} />
        </>
    )
}
