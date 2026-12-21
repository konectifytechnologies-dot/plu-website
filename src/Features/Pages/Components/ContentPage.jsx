import { getservice } from "@/utils/utilFns";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import links from "@/utils/globalinks";
import Image from "next/image";
import { Button, Text, Modal, Skeleton, Space} from "@mantine/core";
import EditService from "@/Features/Sections/Editor/Templates/Services/EditService";
import { useDisclosure } from "@mantine/hooks";
import icons from "@/utils/icons";



export default function ContentPage(){
    const router = useRouter();
    const queryClient = useQueryClient()
    const {reference, pagename, pageid} = router.query;
    const [opened, {close, open}] = useDisclosure(false)

    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['single-service', {id:reference}], 
        queryFn:getservice,
        initialData:()=>{
            return queryClient.getQueryData(['single-service,', {id:reference}]);
        }
    });
    
    
    return(
        <>
        {isLoading && 
            <>
                <Space h="md" />
                <Skeleton h={300} />
                <Space h="md" />
                {Array(10)
                    .fill(0)
                    .map((_, index) => (
                        <Skeleton key={index} h={18} mt="sm" animate={true} />
                ))}
            </>
        }
        {data && <div className="my-4">
            <div className="flex items-center justify-between border-b border-slate-200 py-2">
                <div>
                    <h6 className="font-title text-base uppercase">{pagename}</h6>
                    <Text c="dimmed" size="sm">Page Content</Text>
                </div>
                <div className="flex items-center gap-2">
                    <EditService {...data} />
                </div>
            </div>
            <div className="h-[50vh]  relative">
                <div  className="absolute top-0 bottom-0 left-0  right-0  block">
                    
                    <div className='w-full h-full object-cover relative'>
                         <Image 
                            src={links.IMG_URL + data.picture} 
                            alt={data.title} 
                            blurDataURL={links.PLACEHOLDER}
                            placeholder="blur" 
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                            fill 
                            className='object-cover' 
                        />
                        <div className='absolute  top-0 bottom-0 right-0 left-0 bg-slate-700/50'>
                            <div className='flex flex-col justify-center h-48 px-4 md:h-[50vh]'>
                                <span class="text-xs rounded-full text-white px-4 py-1.5 mr-3">{data.subtitle}</span>
                                <h2 className='text-2xl font-extrabold tracking-tight leading-none text-white md:text-3xl lg:text-3xl dark:text-white'>{data.title}</h2>
                                <p class="mb-8 text-lg font-normal text-white py-3 w-96 lg:text-xl dark:text-gray-400">{data.snippet}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="py-3">
                <div className="ql-editor font-text text-sm leading-relaxed text-gray-500" dangerouslySetInnerHTML={{ __html: data.text }} />
            </div>

        </div>}

        </>
    )
}