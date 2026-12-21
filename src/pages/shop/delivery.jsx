import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import AddDelivery from "@/Features/Apps/Shop/Components/AddDelivery";
import AddPickupStore from "@/Features/Apps/Shop/Components/AddPickupStore";
import DeliveryOptions from "@/Features/Apps/Shop/Components/DeliveryOptions";
import useQueryParams from "@/hooks/useSearchParams";

export default function Delivery(){
    const {params} = useQueryParams()
    const tab = params?.delivery_option ? params?.delivery_option : 'delivery';
    
    return(
        <>
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>
                           <div className="flex items-center gap-2 justify-between">
                                <h6> Delivery Options</h6>
                                {tab === 'delivery' ? <AddDelivery /> : <AddPickupStore /> }
                           </div>
                        </CardTitle>
                        <CardDescription>Add The Delivery Options you offer or store pickup</CardDescription>
                    </CardHeader>
                    <Separator />
                    <CardContent>
                        <DeliveryOptions />
                    </CardContent>
                </Card>
            </div>
        </>
    )
}