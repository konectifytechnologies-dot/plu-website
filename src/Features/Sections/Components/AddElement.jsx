import { Label } from "@/components/ui/label";
import { useState } from "react";
import Notiflix from "notiflix";
import { Separator } from "@/components/ui/separator";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { Spinner } from "@/components/ui/spinner";
import { useSnapshot } from "valtio";
import { addElement } from "@/db/dbPost";
import axios from "@/lib/axios";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";

  
 

export default function AddElement(){
    const params = useSnapshot(queryParamsStore)
   const {sectionid, sectiontype, subsection, sidebartab, siteid} = params?.state;
   const [loading, setLoading] = useState(false);
   const [selected, setSelected] = useState(null);
   const updateQueryParams = useUpdateQueryParams(); 
   const isElements = sidebartab === 'elements';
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
            const {data} = await axios.get(`/api/v2/default/elements`)
            return data;
        },
        enabled:!!isElements
    });


   
  const handleAddElement = async(option)=> {
          try{
            setSelected(option.id)
            setLoading(true);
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
                setLoading(false)
            }
          }catch(error){ 
              console.log(error.message)
          }
      }
    return( 
        <>
            <Label className="font-figtree font-medium">Add Element</Label>
            <Separator className="my-3" />
            {isLoading && (
                <div className="grid grid-cols-3 gap-2">
                    {Array(9)
                        .fill(0)
                        .map((_, index) => (
                            <Skeleton key={index} className="h-24 w-full rounded-md" />
                    ))}
                </div>
            )}
            {elements && <div className="grid grid-cols-3 gap-2">
                {elements.map((item)=> (
                    <div key={item.id} className="border h-28 cursor-pointer bg-gray-50 py-4 border-input w-full grid px-2 place-items-center  rounded-lg hover:shadow-lg transition-all ease-in duration-300" onClick={()=>handleAddElement(item)}>
                        <div className="bg-sky-100 border-input rounded-full w-16 h-16 grid place-items-center">
                            <img src={item.picture} className="w-10 h-10" />
                        </div>
                        <label className="font-figtree text-center text-sm font-medium py-2 text-primary">{item.name}</label>
                        {loading && selected === item.id && <p className="flex items-center gap-2"><Spinner size="sm" className="bg-black font-figtree dark:bg-white" />Adding {item.name}...</p>}
                    </div>
                ))}
            </div>}
        </>
    )
}

