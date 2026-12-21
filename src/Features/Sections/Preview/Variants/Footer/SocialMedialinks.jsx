import { useSearchParams } from "react-router";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";

export default function SocialMediaLinks(){
    const [router] = useSearchParams()
    const queryClient = useQueryClient()
    const siteid = router.get('siteid');
    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_SOCIALMEDIA', {id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/shop/socialmedia/${siteid}`)
            return data;
        },
        initialData:()=>{
            return queryClient.getQueryData(['WEBSITE_SOCIALMEDIA', {id:siteid}]);
        }
    });
    
    return(
        <>
           {/*data && <ul>
                {data.map((item)=> (
                    <li>
                        <Link href={item.link} target="_blank"><Image src={links.IMG_URL + item.logo}  width={20} height={20}/></Link>
                    </li>
                ))}
            </ul>*/}
        </>
    )
}