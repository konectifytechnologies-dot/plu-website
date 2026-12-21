import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import axios from "@/lib/axios";
import Submitbtn from "@/components/reusable/submitbtn";
import { useState } from "react";
import Notiflix from "notiflix";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { insertSubsection } from "@/db/dbPost";

export default function AddGoogleBadge({section}){
    const param = useSnapshot(queryParamsStore);
    const updateQueryParams = useUpdateQueryParams();
    const {sectionid, siteid, page, sectiontype} = param?.state;
    const [loading, setLoading] = useState(false);

    const Addbadge = async()=> {
        try{
            setLoading(true)
            const params = {section_id:sectionid, page_id:page, name:sectiontype}
            const url = `/api/v2/ratings/subsection/${siteid}`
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
            <Submitbtn text="Add Ratings Badge" type="button" btnfn={Addbadge} loading={loading} />
        </> 
    )
}