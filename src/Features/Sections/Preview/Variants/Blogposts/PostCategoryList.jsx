import { useQuery } from "@tanstack/react-query"
import axios from "@/lib/axios"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";

export default function PostCategoryList({element}){
    const params = useSnapshot(queryParamsStore)
    const updateQueryParams = useUpdateQueryParams();
    const {siteid, selectedelement} = params?.state;
    const isActive = element && element?.id === selectedelement
    const {data:categories, isPending, isLoading, isError, error} = useQuery({
            queryKey:['ARTICLES_CATEGORIES', {id:siteid}], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/v2/article-categories/${siteid}`)
                return data;
            }
    });
    const handleClick = ()=> { 
        updateQueryParams({
          editortab: 'element',
          selectedelement: element.id, 
          sectionid: element.section_id,
          subsection: null
        });
    } 

    return(
        <>
        {categories && <div className="py-2">
            {isActive && <span className="bg-blue-500 px-1 py-1 font-text text-sm">{element.type}</span>}
              {categories.map((category)=> (
                <ul 
                    //className={cn("bg-transparent hover:ring-1 hover:ring-blue-500 hover:p-2 cursor-grab transition-all ease-in-out delay-150", isActive && 'ring-1 ring-blue-500 p-2 my-3')} 
                    onClick={(e)=> {
                    e.stopPropagation(); 
                    handleClick()
                    }} 
                >
                    <li>{category.name}</li>
                </ul>
              ))}
          </div>}
        </>
    )
}