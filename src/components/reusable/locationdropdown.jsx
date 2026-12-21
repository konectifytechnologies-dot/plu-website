import { Dropdown } from "../ui/dropdown";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { readSessionStorageValue } from "@mantine/hooks";
import NativeSelect from "./nativeselect";
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";

const LocationDropdown = ({value, handleSelect})=> {
    const queryClient = useQueryClient()
    const {params} = useQueryParams()
    const [open, handlers] = useDisclosure(false);
    const isDesktop =  useMediaQuery('(min-width: 56.25em)');
    //const value = readSessionStorageValue({ key: `app-data-${params?.siteid}` });
    //const appid = app_id !== 'undefined' ? app_id : value?.app_id;
    

    const {data:locations, isPending, isLoading, isError, error} = useQuery({
            queryKey:['APP_LOCATIONS', {
                id:params?.siteid, 
                page:params?.count ? params?.count : 1,
                term:params?.search_query ? params?.search_query : null, 
                app_id:params?.app_id
            }], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/v2/website/locations/${params?.siteid}?page=${params?.count || 1}&query=${params?.search_query || null}&app_id=${params?.app_id}`)
                return data;
            },
            initialData:()=>{return queryClient.getQueryData(['APP_LOCATIONS,', {
                    id:params?.siteid, 
                    page:params?.count ? params?.count : 1,
                    term:params?.search_query ? params?.search_query : null, 
                    app_id:params?.app_id
                }]); 
            },
        });
     const items = locations?.data.map((item)=> {
        return {label:item.slug, value:item.id}
    })
    
    return(
        <>
            {isDesktop ? 
            <Dropdown
                items= {items ? items : []}
                isOpen={open}
                selected={value}
                setSelected={(val)=> handleSelect(val)}
                placeholder="Select Location"
                onValueChange={(val)=> handleSelect(val)}
            />
            :
            <NativeSelect 
                items= {items ? items : []} 
                selected={value}
                setSelected={(val)=> handleSelect( val)}
                placeholder="Select Location"
                onValueChange={(val)=> handleSelect(val.value)}
            />}
        </>
    )
}

export default LocationDropdown
