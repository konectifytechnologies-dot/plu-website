import { Link } from "react-router"
import { Button } from "../ui/button"
import axios from "@/lib/axios"
import { useQuery } from "@tanstack/react-query"
import useQueryParams from "@/hooks/useSearchParams"
import { ArrowLeft } from 'lucide-react';

export default function BackToEditor(){
    const {params} = useQueryParams();
    const { data:website, isLoading, error } = useQuery({
        queryKey: ["SINGLE_WEBSITE", {id:params?.siteid}],
        queryFn: async()=> {
            const {data} = await axios.get(`/api/v2/single/website/${params?.siteid}`)
            return data;
        }
    });
    const page = website?.pages[0]
    const url = `/editor?siteid=${params?.siteid}&page=${page?.id}&name=${website?.name}&pagename=${page?.name}&editor=true`


    return(
        <>
            <Button className="w-full" asChild>
                <Link to={url}><ArrowLeft />Back To Editor</Link>
            </Button>
        </>
    )
}