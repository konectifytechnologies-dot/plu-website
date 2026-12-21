import SearchBar from "@/components/Form/SearchBar";
import DeleteItems from "@/components/Form/DeleteItems";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle, } from "@/components/ui/empty";
import { IconListDetails } from '@tabler/icons-react';
import {
  Layers,
  FolderOpen,
} from "lucide-react"
import AddCategoryForm from "./AddCategoryForm";
import ListPagination from "@/components/reusable/listpagination";
import { Skeleton } from "@/components/ui/skeleton";
import { readSessionStorageValue } from "@mantine/hooks";
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";



export default function Categorylist(){
    const {params} = useQueryParams()
    const queryClient = useQueryClient();
    const [ids, setIds] = useState([])
    const url = '/api/v2/delete/categories';
    const value = readSessionStorageValue({ key: `app-data-${params?.siteid}` });
    const appid = value?.app_id ? value?.app_id : params?.app_id
    const query =  ['APP_CATEGORIES', 
            {
                siteid:params?.siteid, 
                page:params?.count ? params?.count : 1, 
                term:params?.search_query ? params?.search_query : null,
                app_id: appid
            }
        ]
    const {data:categories, isPending, isLoading, isError, error} = useQuery({
        queryKey:['APP_CATEGORIES', 
            {
                siteid:params?.siteid, 
                page:params?.count ? params?.count : 1, 
                term:params?.search_query ? params?.search_query : null,
                app_id: appid
            }
        ], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/categories/shop/${params?.siteid}?page=${params?.count || 1}&query=${params?.search_query || null}&app_id=${appid}`)
            return data;
        }, 
        initialData:()=>{
            return queryClient.getQueryData(['APP_CATEGORIES', 
                {
                    siteid:params?.siteid, 
                    page:params?.count ? params?.count : 1, 
                    term:params?.search_query ? params?.search_query : null, 
                    app_id: appid
                }
            ]);
        },
    });
    console.log(categories);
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
                           <Skeleton key={index} className="h-[90px] w-full rounded-xl" />
                    ))}
                </div>
            )}
            {categories && categories.data.length < 1 && (
                <div>
                <Empty className="border border-dashed">
                    <EmptyHeader>
                        <EmptyMedia variant="icon"><IconListDetails  /></EmptyMedia>
                        <EmptyTitle>No Categories Yet</EmptyTitle>
                        <EmptyDescription>
                        You haven&apos;t created any categories yet. Get started by creating
                        your first category.
                        </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent> 
                        <div className="flex gap-2">
                            <AddCategoryForm />
                        </div>
                    </EmptyContent>
                </Empty>
                </div>
            )}
            
            {categories && categories?.data.length >= 1 &&
            <div>
                {ids.length >= 1 && 
                    <div className="flex items-center gap-4 py-4">
                        <p>{ids.length} Selected Categories</p>
                        <DeleteItems btn={true} title="Categories" text="Are you sure you want to delete these categories" setIds={setIds} ids={ids} url={url} />
                    </div>
                }
      
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {categories.data.map((category)=> {
                            const isChecked = ids.includes(category.id)
                            return(
                               <div
                                key={category.id}
                                className="group relative flex flex-col justify-between border rounded-xl bg-card overflow-hidden hover:shadow-md transition-all duration-200"
                                >
                                   
                                    <div>
                                        <div className="relative h-36 w-full bg-muted/30 overflow-hidden border-b">
                                            {category.picture ? (
                                                <img
                                                src={category.picture}
                                                alt={category.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
                                                    <FolderOpen className="h-8 w-8 mb-1" />
                                                    <span className="text-[10px]">No banner uploaded</span>
                                                </div>
                                            )}
                                            <div className="absolute top-2.5 left-2.5 z-10">
                                                <Badge
                                                variant="secondary"
                                                className="bg-background/90 text-foreground backdrop-blur shadow-sm text-[10px] font-semibold gap-1"
                                                >
                                                <Layers className="h-3 w-3 text-primary" />
                                                    {category.products_count} {category.products_count === 1 ? "Product" : "Products"}
                                                </Badge>
                                            </div>
                                        </div>
                                        <div className="p-4 space-y-1.5">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="font-semibold font-figtree text-base text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                                                    {category.name}
                                                    </h3>
                                                </div>
                                                <p className="text-[11px] font-mono text-muted-foreground">/{category.slug}</p>
                                        </div>
                                    </div>
                                    <div className="p-3 border-t bg-muted/10 grid grid-cols-2 gap-2 mt-auto">
                                        <AddCategoryForm initialData={category} />
                                        <DeleteItems btn={true} query={query} title="Categories" text="Are you sure you want to delete this category" ids={[category.id]} url={url} />
                                    </div>
                                </div> 
                            )
                        })}
                    </div>
                {categories?.meta.last_page > 1 && <div className="py-4"><ListPagination totalPages={categories.meta.last_page} /></div>}
            </div>} 
        </> 
    )
}