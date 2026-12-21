import { useState } from "react";
import SearchBar from "@/components/Form/SearchBar";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia, 
  EmptyTitle, } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { IconPlus, IconListDetails, IconSearch, IconX } from "@tabler/icons-react";
import { Link } from "react-router";
import { Checkbox } from "@/components/ui/checkbox";
import DeleteItems from "@/components/Form/DeleteItems";
import ListPagination from "@/components/reusable/listpagination";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Pencil,
  Trash2,
  MoreVertical,
  Tag,
  Package,
  ExternalLink,
  Plus,
  Search,
  AlertTriangle,
} from "lucide-react"
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";
import CategoryFilter from "./Categoryfilter";
 
export default function Productlist(){
    const queryClient = useQueryClient();
    const {params, updateParams} = useQueryParams()
    const [ids, setIds] = useState([])
    const [query, setQuery] = useState(params?.search_query ?? '')
    const geturl = `/api/v2/products/shop/${params?.siteid}?page=${params?.count ?? 1}&category=${params?.category ?? null}&query=${params?.search_query ?? null}&app_id=${params?.app_id ?? null}`

    const {data:products, isPending, isLoading, isError, error} = useQuery({
        queryKey:['SHOP_PRODUCTS', 
        {
            id:params?.siteid,
            count:params?.count ?? 1, 
            search:params?.search_query ?? null,
            category: params?.category ?? null,
            app_id:params?.app_id
        }
        ], 
        queryFn:async()=> {
            const {data} = await axios.get(geturl)
            return data;
        },
    });
    const addId = (id, checked) => {
      if(checked){
        setIds(prev => [...prev, id])
      }else{
        setIds((prev) => prev.filter((item) => item !== id))
      }
        //setIds(prev => [...prev, id]);
    };
    const url = '/api/v2/products/delete';

    const handleClearSearch = ()=> {
        setQuery('')
        updateParams({search_query:''})
    }



    return( 
        <>
            <div className="py-4"> 
                <div className="flex items-center gap-4">
                    <SearchBar text="Products" placeholderTitle="Products" />
                    <CategoryFilter />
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
                {products && products.data.length < 1 && (
                    <div>
                    <Empty className="border border-dashed">
                        <EmptyHeader>
                            <EmptyMedia variant="icon"><IconListDetails  /></EmptyMedia>
                            <EmptyTitle>No Products Yet</EmptyTitle>
                            <EmptyDescription>
                            You haven&apos;t created any products yet. Get started by creating
                            your first product.
                            </EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent> 
                            <div className="flex gap-2">
                                <Button variant="button" asChild>
                                    <Link to={`/shop/product?siteid=${params?.siteid}&app_id=${params?.app_id}`} ><IconPlus /> Add Product</Link>
                                </Button>
                            </div>
                        </EmptyContent>
                    </Empty>
                    </div>
                )}
                {products && products?.data.length >= 1 &&
                    <div>
                        {ids.length >= 1 && 
                            <div className="flex items-center gap-4 py-4">
                                <p>{ids.length} Selected Products</p>
                                <DeleteItems btn={true} title="Products" text="Are you sure you want to delete these Products" setIds={setIds} ids={ids} url={url} />
                            </div>
                        }
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {products.data.map((product)=> {
                                const isChecked = ids.includes(product.id)
                                return(
                                    <div
                                        key={product.id}
                                        className="group relative flex flex-col justify-between border rounded-xl bg-card overflow-hidden hover:shadow-md transition-all duration-200"
                                    >
                                      
                                                {product.picture ? (
                                                    <img
                                                        src={product.picture}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
                                                    <Package className="h-8 w-8 mb-1" />
                                                    <span className="text-[10px]">No image uploaded</span>
                                                    </div>
                                                )}
                                            <div className="p-4 space-y-2">
                                                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                                    <Tag className="h-3 w-3" />
                                                    <span>{product.product_category}</span>
                                                </div>
                                                <h3 className="font-semibold text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                                                    {product.name}
                                                </h3>
                                                <div className="flex items-center justify-between pt-1">
                                                    <span className="font-bold text-base text-foreground">
                                                    {product.formatted_price}
                                                    </span>
                                                </div>
                                            </div>
                                        
                                        <div className="p-3 border-t bg-muted/10 grid grid-cols-2 gap-2 mt-auto">
                                            <Button asChild >
                                                <Link to={`/shop/add-product?siteid=${params?.siteid}&app_id=${params?.app_id}&product_id=${product.id}`} ><Pencil /> Edit Product</Link>
                                            </Button>
                                            <DeleteItems btn={true} title="Products" text="Are you sure you want to delete this product" ids={[product.id]} url={url} />
                                        </div>
                                    </div>
                                            )
                                        })}
                            </div>
                            {products?.meta.last_page > 1 && <div className="py-4"><ListPagination totalPages={products.meta.last_page} /></div>}
                    </div>}  
            </div>
        </>
    )
}