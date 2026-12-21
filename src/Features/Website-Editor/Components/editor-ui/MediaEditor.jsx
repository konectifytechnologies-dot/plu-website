import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { Skeleton } from "@/components/ui/skeleton";
import FileDropZone from "@/components/reusable/filedropzone";
import { useSnapshot } from "valtio";
import { IconAlignBoxRightBottom, IconFileTypePdf, IconPhoto } from '@tabler/icons-react';
import {  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger, } from "@/components/ui/tabs";
import axios from "@/lib/axios";
import { useEffect, useState } from "react";
import { useDidUpdate } from "@mantine/hooks";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";


export default function MediaEditor(){
    const queryClient = useQueryClient();
    const params = useSnapshot(queryParamsStore)
    const {sectionid, siteid, subsection, listItem, filetype, selectedelement} = params?.state 
    const [tab, setTab] = useState('image')
    const url = `/api/v2/website/images/${siteid}?filetype=${filetype}`
    const {data:files, isLoading} = useQuery({
            queryKey:['WEBSITE_FILES', {id:siteid, filetype}], 
            queryFn:async()=> {
               const {data} = await axios.get(url)
               return data;
            },
            initialData:()=>{
                  return queryClient.getQueryData(['WEBSITE_FILES', {id:siteid, filetype}]);
            }
    });

    

    return( 
        <>
            <div>
                {/*<ImageDropdzone />*/} <FileDropZone />
                <Separator className="my-3" />
                {isLoading && ( 
                    <ul className="grid grid-cols-2 gap-2">
                        {Array(15)
                            .fill(0)
                            .map((_, index) => (
                                <li key={index}>
                                    <Skeleton className="h-full w-62.5 rounded-xl" />
                                </li>
                        ))}
                    </ul>
                )}
                <div>
                    {files && (
                        <ul className="grid grid-cols-2 gap-2">
                            {files.map((img)=> (
                                <li key={img.id} onClick={()=>editElement(img.file_path)} className="cursor-pointer">
                                    <img src={img.file_path} width={400} height={400} alt="Image" className="w-full rounded-md"/>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </> 
    )
}