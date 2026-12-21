import { useQuery } from "@tanstack/react-query"
import {  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle, } from "@/components/ui/card"
import { usePeriodQuery } from "../hooks/usePeriodQuery"


export default function TopProducts({url}){
    const {setPeriod, period} = usePeriodQuery()
    const {data:views, isPending, isLoading, isError, error} = useQuery({
        queryKey:['TOP_PRODUCTS', {url, period, page:1}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/website/products/views/${url}?period=${period}&page=1`)
            return data;
        },
        //refetchInterval: intervalMs
    }); 
    const isEmpty = views?.data?.length < 1;
    return(
        <>
            
                <>
                    {!isEmpty && 
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Products</CardTitle>
                            <CardDescription>The most viewed products (products, properties, packages etc)</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {/*views && <div>
                                <div className="flex items-center justify-between py-2">
                                    <h6 className="font-text text-sm font-medium text-muted-foreground">Product Page</h6>
                                    <p className="font-text text-sm font-medium text-muted-foreground">Visitors</p>
                                </div>
                                {views.map((item, index)=> (
                                    <div key={item.location} className="flex items-center justify-between">
                                        <h6 className="font-text text-primary text-sm">{item.path}</h6>
                                        <p>{item.visits}</p>
                                    </div>
                                ))}
                            </div>*/}
                        </CardContent>
                    </Card>}
                </>
         
        </>
    )
}