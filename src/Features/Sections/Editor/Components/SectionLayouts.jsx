import { useQuery } from "@tanstack/react-query"
import links from "@/lib/links";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import { IconCheck  } from '@tabler/icons-react';
import axios from "@/lib/axios";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import { updateSectionData } from "@/db/dbPost";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function SectionLayouts(){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, page} = params?.state ?? {};

    
    const section = useLiveQuery(
        async () => {
            if (!sectionid) return null;

            return await db.sections.get(sectionid);
        },
        [sectionid]
    );

   
  
    const {data:variants, isPending, isLoading:loading} = useQuery({
        queryKey:['variants', {id:section?.section_type_id}], 
        queryFn:async()=> {
            const {data}  = await axios.get(`/api/v2/section-type/variants/${section?.section_type_id}`)
            return data;
        }, 
        enabled: !!section
    });

    const handleSelect = async(item)=> {
        const data = {
            variant_id:item.id,
            section_variant:item.name,
        }
       const res = await updateSectionData(section?.id, data)
    }
   
   
    return( 
        <>
            {loading && (
                <div className="grid grid-cols-1 gap-2 px-2">
                    {Array(3)
                        .fill(0)
                        .map((_, index) => (
                        <Card key={index} className="w-full max-w-xs">
                            <CardHeader>
                                <Skeleton className="aspect-video w-full" />
                            </CardHeader>
                            <CardContent>
                                <Skeleton className="h-4 w-2/3" />
                                <Skeleton className="h-4 w-1/2" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
            <ul className="grid grid-cols-1 gap-2 px-2">
               {variants && (
                    <>
                    
                            {variants.map((item)=> {
                                const isActive = item.id === section.variant_id;
                                return(
                                <li 
                                    key={item.id} 
                                    onClick={()=>handleSelect(item)}
                                    className={cn("border relative cursor-pointer border-gray-300 rounded-md p-2  hover:shadow-md", isActive && 'bg-green-100 shadow-lg border border-primary')}
                                >
                                    {isActive && 
                                        <div className="absolute z-10  top-0 right-0 ">
                                           <span className="rounded-full bg-secondary text-sm text-white font-text w-8 h-8 grid place-items-center"> <IconCheck  /></span>
                                        </div>
                                    }
                                    <img
                                        src={links.IMG_URL + item.image}
                                        alt={item.name}
                                        width={300}
                                        height={300}
                                        className="w-full border-input peer-focus-visible:ring-ring/50  relative cursor-pointer overflow-hidden rounded-md border shadow-xs transition-[color,box-shadow] outline-none peer-focus-visible:ring-[3px] peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50"
                                    />
                                    <span className="group peer-data-[state=unchecked]:text-muted-foreground/70 peer-data-[state-checked]:text-blue-900 mt-2 flex flex-col gap-1">
                                        <span className="text-sm font-figtree font-medium">{item.name}</span>
                                    </span>      
                                </li>
                                )
                            })}
                    </>
                )}
            </ul>
        </>
    )
}