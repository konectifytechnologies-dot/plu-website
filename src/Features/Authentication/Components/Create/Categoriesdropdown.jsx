import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useRef } from "react";
import { useDisclosure } from "@mantine/hooks";
import { IconArrowNarrowRight, IconChevronCompactDown, IconChevronCompactUp  } from '@tabler/icons-react';
import { Skeleton } from "@/components/ui/skeleton";
import { useWebsiteData } from "../../hooks/usePersistentWebsiteData";
import { getWebsiteCategories } from "@/utils/utilFns";



 
export default function Categoriesdropdown(){
    const [open, handlers] = useDisclosure(true)
    const [search, setSearch] = useState("");
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const dropdownRef = useRef(null);
    const buttonRef = useRef(null);
    const {  store, updateField, pushToArray, removeFromArray } = useWebsiteData();

  
   
    

    const {data:industries, isPending, isLoading, isError, error} = useQuery({
        queryKey:['main_categories'], 
        queryFn:getWebsiteCategories
    });



    const categories = industries && industries?.map((item, index)=> {
        return {label:item.name, value:item.id, extra_value:item.services_title}
    })

    const filteredItems = (industries ?? []).filter((item) =>
        search ? item.name.toLowerCase().includes(search.toLowerCase()) : true
    );
    
   
    
    const handleValueChange = (item) => {
        updateField("data.category", item.name)
        updateField('data.categoryid', item.id)
        handlers.toggle()
    };

    useEffect(() => {
        if (triggerRef.current) {
          setTriggerWidth(triggerRef.current.offsetWidth);
        }
    }, []);



    return(
        <>
            {isLoading && (
                <ul className="border border-input rounded-md py-2 px-2">
                    {Array(4)
                        .fill(0)
                        .map((_, index) => (
                        <li key={index} className="py-2"><Skeleton  className="h-[40px] w-full rounded-md" /></li>
                    ))}
                </ul>
            )}
            {industries && 
                <>
                <div className="relative w-full">
                    <button
                        ref={buttonRef}
                        onClick={() => handlers.toggle()}
                        className="w-full px-4 py-2 border rounded-md bg-white flex justify-between items-center"
                    >
                        <span>{store.data.category ?? 'Select Category'}</span>
                        <span className="ml-2">{open ? <IconChevronCompactUp stroke={1.2} /> : <IconChevronCompactDown stroke={1.2} />}</span>
                    </button>

                    {open && !store.data.categoryid &&  (
                        <div
                        ref={dropdownRef}
                        className="absolute mt-1 w-full bg-white border rounded-md shadow-md z-50"
                        >
                        
                        <div className="sticky top-0 bg-white z-10 p-2 border-b">
                            <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search..."
                            className="w-full px-2 py-2 border rounded"
                            />
                        </div>

                        <div className="max-h-60 overflow-y-auto">
                            {filteredItems.length > 0 ? (
                            filteredItems.map(item => (
                                <div
                                key={item.id}
                                onClick={() => handleValueChange(item)}
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                >
                                {item.name}
                                </div>
                            ))
                            ) : (
                            <div className="p-4 text-gray-500">No categories found.</div>
                            )}
                        </div>
                        </div>
                    )}
                </div>
                </>
            } 
            
        </>
    )
}