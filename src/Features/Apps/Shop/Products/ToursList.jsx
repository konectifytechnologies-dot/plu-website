import { useQuery, useQueryClient } from "@tanstack/react-query"
import SearchBar from "@/components/Form/SearchBar";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import {  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle, } from "@/components/ui/empty";
import { IconPlus } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import DeleteItems from "@/components/Form/DeleteItems";
import { useState } from "react";
import { cn } from "@/lib/utils";
import ListPagination from "@/components/reusable/listpagination";
import { IconListDetails } from "@tabler/icons-react";
import axios from "@/lib/axios";
import useQueryParams from "@/hooks/useSearchParams";


export default function ToursList(){
    const {params} = useQueryParams()
    const queryClient = useQueryClient() 
    const [ids, setIds] = useState([]);
    //const {siteid, app_id} = router.query;
     //const {count, search_query} = queryParamsStore.state;
     const addId = (id, checked) => {
      if(checked){
        setIds(prev => [...prev, id])
      }else{
        setIds((prev) => prev.filter((item) => item !== id))
      }
        //setIds(prev => [...prev, id]);
    };
    const url = '/api/v2/products/delete';
    const query = ['WEBSITE_TOURS', 
                    {
                    id:params?.siteid, 
                    page:params?.count ? params?.count : 1, 
                    query:params?.search_query ? params?.search_query : '',
                    app_id:params?.app_id
                    },
                    
                ]
     const {data:tours, isPending, isLoading, isError, error} = useQuery({
                 queryKey:['WEBSITE_TOURS', 
                    {
                    id:params?.siteid, 
                    page:params?.count ? params?.count : 1, 
                    query:params?.search_query ? params?.search_query : '',
                    app_id:params?.app_id
                    },
                    
                ], 
                 queryFn:async()=> {
                    const {data} = await axios.get(`/api/v2/tour/packages/${params?.siteid}?query=${params?.search_query || null}&page=${params?.count || 1}&app_id=${params?.app_id || null}`)
                    return data;
                 },  
                 initialData:()=>{
                     return queryClient.getQueryData(['WEBSITE_TOURS', 
                         {
                            id:params?.siteid, 
                            page:params?.count ? params?.count : 1, 
                            query:params?.search_query ? params?.search_query : '', 
                            app_id:params?.app_id
                        }
                     ]);
                 },
         });

    return(
        <>
         <div>
            <div className="md:flex flex-row items-center justify-between py-4">
                <SearchBar text="Tours" placeholderTitle="Tours" />
            </div>
            {isLoading && (
                <div className="grid grid-cols-1 gap-2">
                    {Array(8)
                        .fill(0)
                        .map((_, index) => (
                            <Skeleton key={index} className="h-22.5 w-full rounded-xl" />
                    ))}
                </div>
            )}
            {tours && tours.data.length < 1 && (
                <div>
                    <Empty className="border border-dashed">
                        <EmptyHeader>
                            <EmptyMedia variant="icon"><IconListDetails  /></EmptyMedia>
                            <EmptyTitle>No Packages Yet</EmptyTitle>
                            <EmptyDescription>You haven&apos;t created any tour packages yet. Get started by creatingyour first package.</EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent> 
                            <div className="flex gap-2">
                                <Button variant="button" asChild>
                                    <Link to={`/tours/add-packages?siteid=${params?.siteid}&app_id=${params?.app_id}`} ><IconPlus /> Add Product</Link>
                                </Button>
                            </div>
                        </EmptyContent>
                    </Empty>
                </div>
            )}
            {tours && tours?.data.length >= 1 &&
                                <div>
                                    {ids.length >= 1 && 
                                        <div className="flex items-center gap-4 py-4">
                                            <p>{ids.length} Selected Packages</p>
                                            <DeleteItems btn={true} title="Products" text="Are you sure you want to delete these Products" setIds={setIds} ids={ids} url={url} />
                                        </div>
                                    }
                                    <div className="grid grid-cols-1 gap-2">
                                        {tours.data.map((product)=> {
                                            const isChecked = ids.includes(product.id)
                                            return(
                                                <div 
                                                    key={product.id} 
                                                    className={cn("flex items-center justify-between w-full gap-2 rounded-md border border-input py-2 px-4 shadow-xs outline-none", isChecked && 'bg-green-200 shadow-md border-primary')}
                                                >
                                                    <button className="gap-2 flex items-center cursor-pointer">
                                                        <Checkbox
                                                            id={product.id}
                                                            checked={isChecked}
                                                            onCheckedChange={(checked) =>
                                                                addId(product.id, checked)
                                                            }
                                                        /> 
                                                        <div className="flex items-center  gap-3">
                                                            <img src={product.picture} alt={product.name} width={150} height={150} className="w-14 h-14 rounded-lg object-cover " />
                                                            <p className="font-sans text-left text-sm text-wrap truncate">{product.name}</p>
                                                        </div>
                                                    </button>
                                                    <div className='flex items-center gap-2'>  
                                                        <Button asChild><Link to={`/tours/add-packages?siteid=${params?.siteid}&app_id=${params?.app_id}&package_id=${product.id}`}>Edit Package</Link></Button>
                                                        <DeleteItems 
                                                        btn={true} 
                                                        title="Products" 
                                                        text="Are you sure you want to delete this product" 
                                                        ids={[product.id]} 
                                                        url={url} 
                                                        query={query}
                                                        />
                                                    </div>
                                                </div>
                                                        )
                                                    })}
                                        </div>
                                        {tours?.meta.last_page > 1 && <div className="py-4"><ListPagination totalPages={tours.meta.last_page} /></div>}
                                </div>}  
         </div>
        </>
    )
}