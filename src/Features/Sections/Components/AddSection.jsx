import { useState, useEffect } from "react";
import {useQuery } from "@tanstack/react-query";
import globalLinks from "@/lib/globallinks";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import Notiflix from "notiflix";
import { Spinner } from "@/components/ui/spinner";
import { useSnapshot } from "valtio";
import { Skeleton } from "@/components/ui/skeleton";
import { insertSection } from "@/db/dbPost";
import axios from "@/lib/axios";
import { useLiveQuery } from "dexie-react-hooks";
import { fetchSections } from "@/db/dbPost";

export default function AddSection(){
    const params = useSnapshot(queryParamsStore)
    const {siteid, pagename, sectiontypequery, page} = params?.state
    const [selected, setSelected]= useState(null);
    const updateQueryParams = useUpdateQueryParams();
    const [loading, setLoading] = useState(false);
    
    const {data:sections, isPending, isLoading, isError, error} = useQuery({
      queryKey:['SECTION_TYPES', {belongs_to:'website'}], 
      queryFn:async()=> {
        const {data} = await axios.get(`/api/v2/section-types?for=website`)
        return data;
      }
    });

    const allsections = useLiveQuery(
        () =>fetchSections({queryKey: ['PAGE_SECTIONS',{id:page,website:siteid}]}),[page, siteid]
    );
  

    const filteredsections = sections?.filter((sec) =>
      sectiontypequery
        ? sec.name.toLowerCase().includes(sectiontypequery.toLowerCase())
        : true // include all if query is null/undefined
    );





   const addsection = async(item)=> {
     try{
        setLoading(true) 
        setSelected(item.id)
        const section = {
            page_id:item.name === 'Navbar' || item.name === 'Footer' ? null : page,
            section_type_id:item.id,
            name: item.name === 'Navbar' || item.name === 'Footer' ? item.name : pagename + '-'+ item.name,
        } 
        const url = `/api/v2/section/create/${siteid}`
        const {data} = await axios.post(url, section)
        console.log(data);
        if(data.code === 3){
          setLoading(false)
          setSelected(null)
          Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
        }else{
          setLoading(false) 
          setSelected(null)
          Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
          const newSection = await insertSection(data.data);
          updateQueryParams({ 
              editortab: 'section',
              sectionid: data.data.id,
              subsection:data.data.type === 'Slider' ? data.data.section_subsections[0].id : null,
              selectedelement:null,
              isOpen:false,
              listItem:null,
              sidebartab:null
          });
        }
     }catch(error){
        console.log(error.message)  
     } 
   }
   

    return(
        <>
            
            <Separator className="my-2" />
            {isLoading && (
               <ul>
                {Array(3)
                  .fill(0)
                  .map((_, index) => (
                    <li key={index} className="py-3"><Skeleton  className="h-31.25 w-full rounded-xl" /></li>
                ))}
               </ul>
            )}
            {sections  &&
            <div>
                {filteredsections.map((item, index) => {
                  const isClicked = item.id === selected
                    return(
                        <>
                            <div key={index} onClick={()=>addsection(item)} className={cn("border my-2 cursor-pointer border-gray-300 rounded-sm p-2 hover:border-green-200 hover:shadow-md")}>
                                <img
                                    src={item.picture}
                                    alt={item.name}
                                    className="w-full object-contain border border-green-200 rounded-md"
                                    //width={600}
                                    //height={800}
                                    //className="w-full border-input peer-focus-visible:ring-ring/50  relative cursor-pointer overflow-hidden rounded-md border shadow-xs transition-[color,box-shadow] outline-none peer-focus-visible:ring-[3px] peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50"
                                />
                                {isClicked && loading ? 
                                <div className="flex items-center gap-2">
                                  <Spinner size="sm" className="bg-black dark:bg-white" />
                                  <p className="font-figtree">Adding Section...</p>
                                </div> 
                                :
                                <div className="py-2">
                                    <h6 className="text-base text-primary font-bebas font-medium">{item.name}</h6>
                                    <p className="font-figtree text-sm text-slate-600">{item.description}</p>
                                </div> 

                                }
                            </div>
                        </>
                    )
                })}
            </div>}    

            {loading && (
              <div className="fixed top-0 bottom-0 right-0 left-0 z-50">
                <div className="absolute inset-0 bg-slate-800/70 z-10 " />
                <div className="absolute top-0 right-0 left-0 bottom-0 z-50">
                  <div className="flex items-center flex-col justify-center mx-auto h-screen">
                    <Spinner size="lg" className="bg-white dark:bg-white" />
                    <h6 className="text-white font-medium text-lg font-figtree">Adding a new section</h6>
                  </div>
                </div>
              </div>
            )}
        
        </>
    )
}