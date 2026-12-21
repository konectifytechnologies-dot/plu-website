import { useState, useRef, useEffect } from "react";
import SingleSection from "../Preview/Components/SingleSection";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { sectionStore } from "@/stores/sectionStore";
import { useSnapshot } from "valtio";
import { useLiveQuery } from "dexie-react-hooks";
import { fetchSections } from "@/db/dbPost";





export default function Sectionlist(){ 
    const params = useSnapshot(queryParamsStore);
    const {page, name, sectionid, sidebartab, siteid} = params?.state
    const refs = useRef({});
    const [list, setList] = useState(null) 
    const snap = useSnapshot(sectionStore)
    //const sections = snap?.sections || [];
    //const localSections = sections?.filter((sec)=> sec?.page_id !== null)

    
    /*useEffect(()=>{
        if(sections.length > 0){
            const list = localSections?.map(item=>{
                return{id:item?.id, name:item?.name}
            })
            setList(list);
        }
    }, [sections]);

   /*useEffect(() => {

    if (!sectionid || localSections.length === 0) return;

    requestAnimationFrame(() => {

        const el = document.getElementById(sectionid);

        console.log(el);

        if (el) {

            el.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });

        }

    });

}, [sectionid, localSections]);*/
    
    return(
        <>
                <section>
                    {sections && sections.length > 0 && 
                        <>
                            {sections.map((section, index)=> (
                               <div  
                                key={index}
                                id={section?.id}
                                //ref={(el) => (refs.current[section.id] = el)}
                               >
                                 <SingleSection  section={section} />
                               </div>
                            ))}   
                        </> 
                    }
                </section>
        </>
    )
}