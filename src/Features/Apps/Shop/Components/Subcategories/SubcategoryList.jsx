import SearchBar from "@/components/Form/SearchBar"
import Addnew from "@/components/reusable/addnew"
import AddSubcategory from "./AddSubcategory"
import { useQueryClient, useQuery } from "@tanstack/react-query"
import { Skeleton } from "@/components/ui/skeleton"
import { useState } from "react"
import DeleteItems from "@/components/Form/DeleteItems"
import ListPagination from "@/components/reusable/listpagination"
import {  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle, } from "@/components/ui/empty";
import { IconListDetails } from '@tabler/icons-react';
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label"
import useQueryParams from "@/hooks/useSearchParams"
import axios from "@/lib/axios"



export default function Subcategorylist(){
    const {params} = useQueryParams()
    const queryClient = useQueryClient();
    //const [category, setCategory] = useQueryState('category')
    //const {siteid, count, search_query} = queryParamsStore.state
    const [ids, setIds] = useState([])
     const url = '/api/shop/delete/subcategories';
    const getUrl = `/api/v2/subcategories/shop/${params?.siteid}$query=${params?.search_query || null}&category=${params?.category || null}&page=${params?.count || 1}`
    const {data:subcategories, isPending, isLoading, isError, error} = useQuery({
            queryKey:['WEBSITE_SUBCATEGORIES',  
                {
                    id:params?.siteid, 
                    page:params?.count ? params?.count : 1, 
                    term:params?.search_query ? params?.search_query : null,
                    category:params?.category ? params?.category : null
                }
            ], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/v2/subcategories/shop/${params?.siteid}?query=${params?.search_query || null}&category=${params?.category || null}&page=${params?.count || 1}`)
                return data;
            }, 
            initialData:()=>{
                return queryClient.getQueryData(['WEBSITE_SUBCATEGORIES', 
                    {
                        id:params?.siteid, 
                        page:params?.count ? params?.count : 1, 
                        term:params?.search_query ? params?.search_query : null,
                        category:params?.category ? params?.category : null
                    }
                ]);
            },
    });
   
    console.log(subcategories);
    const addId = (id, checked) => {
      if(checked){
        setIds(prev => [...prev, id])
      }else{
        setIds((prev) => prev.filter((item) => item !== id))
      }
        //setIds(prev => [...prev, id]);
    };
    return(
        <>
          <div className="md:flex flex-row items-center justify-between py-4">
                <SearchBar text="Categories" placeholderTitle="Categories" />
            </div>
            {isLoading && (
                <div className="grid grid-cols-1 gap-2">
                    {Array(3)
                        .fill(0)
                        .map((_, index) => (
                           <Skeleton key={index} className="h-22.5 w-full rounded-xl" />
                    ))}
                </div>
            )}
            {subcategories && subcategories.data.length < 1 && (
                <div>
                <Empty className="border border-dashed">
                    <EmptyHeader>
                        <EmptyMedia variant="icon"><IconListDetails  /></EmptyMedia>
                        <EmptyTitle>No Sub-Categories Yet</EmptyTitle>
                        <EmptyDescription>
                        You haven&apos;t created any Sub-categories yet. Get started by creating
                        your first category.
                        </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent> 
                        <div className="flex gap-2">
                            <Addnew title="Add Sub-Category" text="Category" ><AddSubcategory /></Addnew>
                        </div>
                    </EmptyContent>
                </Empty>
                </div>
            )}
            
            {subcategories && subcategories?.data.length >= 1 &&
            <div>
                {ids.length >= 1 && 
                    <div className="flex items-center gap-4 py-4">
                        <p>{ids.length} Selected Categories</p>
                        <DeleteItems btn={true} title="Sub-Categories" text="Are you sure you want to delete these Sub-categories" setIds={setIds} ids={ids} url={url} />
                    </div>
                }
      
                    <div className="grid grid-cols-1 gap-2">
                        {subcategories.data.map((category)=> {
                            const isChecked = ids.includes(category.id)
                            return(
                                <div 
                                    key={category.id} 
                                    className={cn("flex items-center justify-between w-full gap-2 rounded-md border border-input py-2 px-4 shadow-xs outline-none", isChecked && 'bg-green-200 shadow-md border-primary')}
                                >
                                    <button className="gap-2 flex items-center cursor-pointer">
                                        <Checkbox
                                            id={category.id}
                                            checked={isChecked}
                                            onCheckedChange={(checked) =>
                                                addId(category.id, checked)
                                            }
                                        /> 
                                        <div className="flex grow items-center gap-3">
                                            <img src={category.picture} alt={category.name} width={150} height={150} className="w-14 h-14 rounded-full object-cover " />
                                            <div className="text-left">
                                                <Label htmlFor={category.id}>{category.name}</Label>
                                                <small className="block text-muted-foreground font-text font-medium">{category.products_count} Products</small>
                                            </div>
                                        </div>
                                    </button>
                                    <div className='flex items-center gap-2'>
                                        <Addnew title="Edit Sub-Category" text="Edit Sub-Category">
                                            <AddSubcategory initialData={category} />
                                        </Addnew>
                                        <DeleteItems btn={true} title="Categories" text="Are you sure you want to delete this category" ids={[category.id]} url={url} />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                {subcategories?.meta.last_page > 1 && <div className="py-4"><ListPagination totalPages={subcategories.meta.last_page} /></div>}
            </div>}  
         
        </>
    )
}