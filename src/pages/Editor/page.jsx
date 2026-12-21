import { useQuery, useQueryClient  } from "@tanstack/react-query"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { getsections } from "@/lib/fetchers"
import { useEffect, useRef } from "react"
import axios from "@/lib/axios"
import { registerFonts } from "@/lib/utilFns"
import DynamicNavbar from "@/Features/Sections/Preview/Components/DynamicNavbar"
import WebsiteFooter from "@/Features/Sections/Preview/Components/Footer"
import { useLiveQuery } from 'dexie-react-hooks';
import { fetchSections } from "@/db/dbPost"
import SingleSection from "@/Features/Sections/Preview/Components/SingleSection"

export default function EditPage(){
    const params = useSnapshot(queryParamsStore)
    const {page, subsection, sectiontype, sectionid, siteid} = params?.state;
    const queryClient = useQueryClient();
    const isSlider = sectiontype === 'ImageSlider' || sectiontype === 'Slider';
    
  

    const {data, isLoading, isError, error } = useQuery({
        queryKey: ['PAGE_SECTIONS', { id: page, website: siteid }],
        queryFn: getsections,
        staleTime: Infinity,
    });

    const sections = useLiveQuery(
        () =>fetchSections({queryKey: ['PAGE_SECTIONS',{id: page,website: siteid}]}),[page, siteid]
    );

    const nav = sections?.find(sec => sec.name === 'Navbar');
    const footer = sections?.find(sec => sec.name === 'Footer');
    const allSections = sections?.filter(sec => sec.name !== 'Footer' && sec.name !== 'Navbar');

    useEffect(() => { 
      if (!sectionid) return;

      if(!subsection && !isSlider){
        const el = document.getElementById(sectionid);
        console.log(el);
        if (el) {
          // Use smooth scroll behavior
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          //window.scrollBy(0, -80);
        }
      }
    }, [sectionid, sections])

    const {data:allFonts} = useQuery({
            queryKey:['GLOBAL_FONTS'], 
            queryFn:async()=> {
                const {data} = await axios.get('/api/v2/global/fonts')
                return data;
            },
            initialData:()=>{return queryClient.getQueryData(['GLOBAL_FONTS']);}
    });
  

  useEffect(() => {

    if (allFonts?.length) {
      registerFonts(allFonts);
    }

  }, [allFonts]);

    return(
        <>
          <div>
              {nav && <DynamicNavbar navbar={nav} />}
                <section>
                  {sections && sections.length > 0 && 
                    <>
                      {allSections.map((section, index)=> (
                        <div  
                          key={index}
                          id={section?.id}
                                                //ref={(el) => (refs.current[section.id] = el)}
                        >
                          
                          {<SingleSection  section={section} />}
                        </div>
                      ))}   
                   </> 
                 }
              </section>
              {footer && <WebsiteFooter footer={footer} />}
          </div>   
        </>
    )
}