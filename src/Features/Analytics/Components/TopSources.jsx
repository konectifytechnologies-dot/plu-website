import { useQuery } from "@tanstack/react-query"
import {  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle, } from "@/components/ui/card"
import { usePeriodQuery } from "../hooks/usePeriodQuery"
import axios from "@/lib/axios"

export default function TopSources({url}){
    const {setPeriod, period} = usePeriodQuery()
    const {data:sources, isPending, isLoading, isError, error} = useQuery({
            queryKey:['TRAFFIC_SOURCES', {url, period, type:'path'}], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/v2/page/visits/${url}?type=source&period=${period}`)
                return data;
            },
    }); 
    
    return(
        <>
            {sources && (
                <>
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Sources</CardTitle>
                            <CardDescription>The top sources of website traffic</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div>
                                <div className="flex items-center justify-between py-2">
                                    <h6 className="font-text text-sm font-medium text-muted-foreground">Source</h6>
                                    <p className="font-text text-sm font-medium text-muted-foreground">Visitors</p>
                                </div>
                                {sources.map((item, index)=> (
                                    <div key={item.source} className="flex items-center justify-between">
                                        <h6 className="font-text text-primary text-sm">{item.source}</h6>
                                        <p>{item.visits}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </>
            )}
        </>
    )
}