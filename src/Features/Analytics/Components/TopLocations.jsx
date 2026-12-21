import { useQuery } from "@tanstack/react-query"
import {  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle, } from "@/components/ui/card"
import { usePeriodQuery } from "../hooks/usePeriodQuery"
import axios from "@/lib/axios"

export default function TopLocations({url}){
    const {setPeriod, period} = usePeriodQuery()
    const {data:locations, isPending, isLoading, isError, error} = useQuery({
            queryKey:['TRAFFIC_LOCATIONS', {url, period, type:'path'}], 
            queryFn:async()=> {
                const {data} = await axios.get(`/api/v2/page/visits/${url}?type=location&period=${period}`)
                return data;
            },
        });  
    return(
        <>
            
                <>
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Locations</CardTitle>
                            <CardDescription>The top location of website traffic</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {locations && <div>
                                <div className="flex items-center justify-between py-2">
                                    <h6 className="font-text text-sm font-medium text-muted-foreground">Location</h6>
                                    <p className="font-text text-sm font-medium text-muted-foreground">Visitors</p>
                                </div>
                                {locations.map((item, index)=> (
                                    <div key={item.location} className="flex items-center justify-between">
                                        <h6 className="font-text text-primary text-sm">{item.location}</h6>
                                        <p>{item.visits}</p>
                                    </div>
                                ))}
                            </div>}
                        </CardContent>
                    </Card>
                </>
         
        </>
    )
}