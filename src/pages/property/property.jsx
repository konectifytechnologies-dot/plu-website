import PropertyOverviewCards from "@/Features/Property/PropertyCards";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import axios from "@/lib/axios";
import Loader from "@/components/reusable/loading";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import PropertyTabs from "@/Features/Property/PropertyTabs";
import UnitList from "@/Features/Property/UnitsList";
import TenantList from "@/Features/Property/TenantList";
import AdditionalCosts from "@/Features/Property/AdditionalCosts";
import WaterReadings from "@/Features/Property/WaterReadings";

export default function SingleProperty(){
    const {id} = useParams();
    const {data:property, isPending, isLoading, isError, error} = useQuery({
        queryKey:['USER_PROPERTY',  {id}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/property/${id}`)
            return data;
        }, 
    });

    if(isLoading){
        return <Loader message="Loading Property" />
    }
    
    return(
        <>
        <section>
            {property && <PropertyOverviewCards property={property} />}
            <div className="space-y-6 py-2">
                <Card>
                    <CardContent>
                            <PropertyTabs
                                units={<UnitList />}
                                tenants={<TenantList />}
                                additionalCosts={<AdditionalCosts />}
                                waterReadings={<WaterReadings />}
                            />
                    </CardContent>
                </Card>
            </div>
        </section> 
        </>
    )
}
