import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useDisclosure } from "@mantine/hooks";
import { Button } from "../ui/button";
import { useState, useEffect, useRef } from "react";
import { IconChevronCompactDown, IconChevronCompactUp  } from '@tabler/icons-react';
import { IconLink } from '@tabler/icons-react';
import { queryParamsStore } from "@/stores/queryParamsStore";
import axios from "@/lib/axios";



export default function Pagedropdown({page, setPage, type=null, text, setSlug=null}){
    const {siteid, sectionid} = queryParamsStore.state
    const queryClient = useQueryClient();
    const [opened, handlers] = useDisclosure(false);
    const [term, setTerm] = useState("");
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const [selected, setSelected] = useState(page); 
  
    
    

    const {data:pages, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_PAGES', {type:'main_page', belongs_to:'null', id:siteid}],  
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/pages/${siteid}?type=main_page&for=null`)
            return data;
        },
        initialData:()=>{
            return queryClient.getQueryData(['WEBSITE_PAGES', {type:'main_page', belongs_to:'null', id:siteid}]);
        },
        enabled: !!siteid
    }); 


    
    
    const filteredPages = pages?.filter((item) =>
      item.slug.includes(term.toLowerCase())
    ); 
    const hasResults = filteredPages?.length >= 1;

    const handleValueChange = (item) => {
      console.log(item)
      setSelected(item.page_link);
      setPage?.(item);
      setTerm("")
      setSlug && setSlug(item.page_link)
      handlers.toggle() 
    };

   

    useEffect(() => {
        if (triggerRef.current) {
          setTriggerWidth(triggerRef.current.offsetWidth);
        }
      }, []);
 
    return(
        <>
        {<Button type="button" variant="outline" onClick={()=>handlers.toggle()} size="lg"  className="w-full flex items-center justify-between">
                <span className="font-figtree">{page ? page : 'Select Page'}</span>
                {opened ? <IconChevronCompactUp stroke={1.2} /> : <IconChevronCompactDown stroke={1.2} />}
        </Button>}
        {opened && <div className="border border-input h-fit p-2 overflow-y-scroll rounded-md">
            {filteredPages?.length > 0 ? (
                        filteredPages?.map((item, index) => (
                            <button key={index} type="button" 
                                onClick={()=> handleValueChange(item)} 
                                className="flex items-center gap-2 py-1 w-full text-left my-1 px-2 rounded-md border border-slate-400 transition-all duration-200  cursor-pointer hover:bg-white hover:border-green-200 hover:shadow-md"
                            >
                                <IconLink  stroke={1} />
                                <span className="font-figtree text-sm">{item.name}</span>
                            </button>
                        ))
                        ) : 
                        (<div className="p-2 font-figtree text-gray-500">No results found</div>)
            }
        </div>}




        </>
    )
}