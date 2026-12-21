import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useState } from "react";
import Notiflix from "notiflix";
import { addElement } from "@/db/dbPost";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { Spinner } from "@/components/ui/spinner";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";


export default function AddTexts(){
    const params = useSnapshot(queryParamsStore);
    const {sectionid, sectiontype, sidebartab, subsection, siteid} = params?.state;
    const [selected, setSelected] = useState(null)
    const [loading, setLoading] = useState(false)
    const updateQueryParams = useUpdateQueryParams();

    const isElements = sidebartab === 'text';
    const isImageSlider = sectiontype === 'ImageSlider';
    const section_id = isImageSlider ? sectionid : (subsection ? subsection : sectionid)


    const activeSection = useLiveQuery(
        async () => {
            if (!sectionid) return null;

            return await db.sections.get(section_id);
        },
        [section_id]
    );
    
 
    const {data:elements, isLoading} = useQuery({
        queryKey:['ELEMENTS'], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/default/textelements`)
            return data;
        },
        enabled:!!isElements
    });


    const handleAddElement = async(option)=> {
        try{
            setSelected(option.id)
            const params = {
                shop_id:siteid,
                element_id:option.id,
                section_type:activeSection?.type ?? ''
            }
            const url = `/api/v2/section/element/${activeSection?.id}`;
            const {data} = await axios.post(url, params);
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                setSelected(null)
            }else{
                const newElement = await addElement(data.data);
                updateQueryParams({ 
                    editortab: 'element',
                    selectedelement:data.data.id, 
                });
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setSelected(null)
            }
        }catch(error){
            console.log(error.message)
        }
    } 

  

   
    
    return(
        <>
            <div>
                <h2 className="font-medium text-primary font-figtree">Select Text Style</h2>
                {isLoading && (
                    <div className="flex flex-col gap-1 py-2">
                        {Array(3)
                            .fill(0)
                            .map((_, index) => (
                                <Skeleton key={index} className="h-24 w-full rounded-md" />
                        ))}
                    </div>
                )}
                {elements && <div className="flex flex-col gap-1 py-2">

                    {elements.map((option, index)=> {
                        const isActive = option.id === selected;
                        
                        return(
                            <div key={elements.id} className="w-full">
                                <button  
                                    className="border w-full cursor-pointer text-left border-input bg-white py-4 px-2 rounded-xl hover:bg-white-light hover:border-secondary hover:bg-green-200 hover:shadow-md"
                                    onClick={()=>handleAddElement(option)}
                                >
                                    <div className="grid grid-cols-1 gap-2">
                                        <div className="bg-sky-100 border-input rounded-full w-16 h-16 grid place-items-center">
                                            <img src={option.picture} className="w-10 h-10" />
                                        </div>
                                        <div>
                                            <h6 className="font-figtree text-lg font-medium">{option.name}</h6>
                                            <p className="font-figtree text-sm font-medium">{option.data.text}</p>
                                        </div>
                                    </div>
                                    {isActive && <><Spinner size="sm" className="bg-black dark:bg-white" />Adding {option.name}...</>}
                                </button>
                            </div>
                        )
                    })}
                </div>}
            </div> 
        </>
    )
}