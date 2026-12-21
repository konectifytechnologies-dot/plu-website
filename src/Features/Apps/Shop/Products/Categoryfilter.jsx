import useQueryParams from "@/hooks/useSearchParams";
import { Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from "@/components/ui/select";
import axios from "@/lib/axios";
import { readSessionStorageValue } from "@mantine/hooks";
import { useQuery } from "@tanstack/react-query";

export default function CategoryFilter({category=null, setCategory=null}){
    const {params, updateParams} = useQueryParams()
    const value = readSessionStorageValue({ key: `app-data-${params?.siteid}` });
    const appid = value?.app_id ? value?.app_id : params?.app_id
    const categoryValue = category ? category : params?.category
    const {data:categories, isPending, isLoading, isError, error} = useQuery({
        queryKey:['APP_CATEGORIES', 
            {
                siteid:params?.siteid, 
                page:params?.count ? params?.count : 1, 
                term: null,
                app_id: appid ? appid : null
            }
        ], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/categories/shop/${params?.siteid}?page=${params?.count || 1}&query=null&app_id=${appid ? appid : null}`)
            return data;
        }, 
    });

    const updateCategory = (value)=> {
      category ? setCategory(value) : updateParams({category:value})
    }
    
    if(isLoading && !categories) {
        return <div>Loading...</div>
    }
    return(
        <>
            <Select defaultValue={categoryValue} value={categoryValue} onValueChange={(value)=> updateCategory(value)}>
              <SelectTrigger>
                <span className="text-muted-foreground font-figtree text-sm">Filter by Category</span>
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="[&_*[role=option]]:ps-2 [&_*[role=option]]:pe-8 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:end-2">
                <SelectItem value="null" className="font-figtree">All</SelectItem>
                {categories.data.map((item, i) => (
                  <SelectItem key={item.id} value={item.id} className="font-figtree">
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
        </>
    )
}