import { useQuery } from "@tanstack/react-query"
import {  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle, } from "@/components/ui/card"
import { usePeriodQuery } from "../hooks/usePeriodQuery"
import { getMostViewedPage } from "@/lib/utilFns"
import { cn } from "@/lib/utils"
import axios from "@/lib/axios"




export default function TopPages({url}){
    const {setPeriod, period} = usePeriodQuery()
    const geturl = `/api/v2/page/visits/${url}?type=path&period=${period}`
    const {data:paths, isPending, isLoading, isError, error} = useQuery({
        queryKey:['PAGE_VISITS', {url, period, type:'path'}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/page/visits/${url}?type=path&period=${period}`)
            return data;
        },
    }); 
    const topPage = paths && getMostViewedPage(paths);

    
    return(
        <>
            {paths && (
                <>
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Pages</CardTitle>
                            <CardDescription>The top most visited website pages</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div>
                                <div className="flex items-center justify-between py-2">
                                    <h6 className="font-text text-sm font-medium text-muted-foreground">Page</h6>
                                    <p className="font-text text-sm font-medium text-muted-foreground">Visitors</p>
                                </div>
                                <div className="grid grid-cols-1 gap-2">
                                    {paths.map((item, index)=> {
                                        const isTop = item.path === topPage.path;
                                        return(
                                            <div 
                                                key={item.path} 
                                                className={cn("flex items-center font-text font-medium justify-between bg-white-light border border-input rounded-md py-2 px-4", isTop && 'bg-blue-50 border-blue-600')}
                                            >
                                                <h6 className="font-text text-primary text-sm">{item.path}</h6>
                                                <p>{item.visits}</p>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </>
            )}
        </>
    )
}