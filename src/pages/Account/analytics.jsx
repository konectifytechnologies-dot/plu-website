import { Separator } from "@/components/ui/separator"
import Googleanalytics from "@/Features/Website-Editor/Components/editor-ui/GoogleAnalytics"
import { useQuery } from "@tanstack/react-query"
import { queryParamsStore } from "@/stores/queryParamsStore"
import AnalyticsHeader from "@/Features/Analytics/Components/AnalyticsHeader"
import TopSources from "@/Features/Analytics/Components/TopSources"
import TopPages from "@/Features/Analytics/Components/TopPages"
import TopLocations from "@/Features/Analytics/Components/TopLocations"
import TopProducts from "@/Features/Analytics/Components/TopProducts"
import AnalyticsChart from "@/Features/Analytics/Components/AnalyticsChart"
import axios from "@/lib/axios"
import { useSnapshot } from "valtio" 
import { GoogleAnalyticsDialog } from "@/Features/Website-Editor/Components/editor-ui/AddGoogleAnalyticsCode"
import { GoogleAnalyticsBanner } from "@/Features/Website-Editor/Components/editor-ui/GoogleAnalyticsBanner"


export default function Analytics(){
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state;
    const {data:website, isPending, isLoading, isError, error} = useQuery({
        queryKey:['SINGLE_WEBSITE', {id:siteid}], 
        queryFn:async()=>{
            const {data} = await axios.get(`/api/v2/single/website/${siteid}`)
            return data;
        },
            //refetchInterval: intervalMs
    }); 
    
    const url = website?.weburl ? website.weburl : website?.url.replace(/^https?:\/\//, '')
    const google = website && website.widgets.find((widg) => widg.name === 'Google-Analytics');
    console.log(google);
    return(
        <>
            <section>
                <GoogleAnalyticsBanner google={google} />
                <Separator className="my-3" />
                <div className="flex justify-between items-center">
                    <h2 className="font-title text-base text-primary font-bold">Website Analytics</h2>
                    {!google && <GoogleAnalyticsDialog />}
                </div>
                <Separator className="my-3" />
                {website && (
                    <>
                        <AnalyticsHeader url={url} />
                        <div className="py-4">
                            <AnalyticsChart url={url} />
                        </div>
                        {<div className="grid py-4 grid-cols-1 md:grid-cols-2 gap-2">
                            <div><TopSources url={url} /></div>
                            <div><TopPages url={url} /></div>
                            <div><TopLocations url={url} /></div>
                            <div><TopProducts url={url} /></div>
                        </div>}
                    </>
                )}
            </section>
        </>
    )
}