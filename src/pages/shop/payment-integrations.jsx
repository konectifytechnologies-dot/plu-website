import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Separator } from "@/components/ui/separator";
import AddPaymentIntegrationDialog from "@/Features/Apps/Shop/Components/AddPaymentIntegration";
import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";
import useQueryParams from "@/hooks/useSearchParams";
import { cn } from '@/lib/utils';
import PaymentIntegrationToggle from '@/Features/Apps/Shop/Components/PaymentIntegrationToggle';
import ChangeSecretKey from '@/Features/Apps/Shop/Components/UpdateSecretKey';
import { MapPin } from 'lucide-react';

export default function PaymentIntegrations(){
    const {params, updateParams} = useQueryParams()
    const query = ['PAYMENT_METHODS', {id:params?.siteid}]
    const {data:methods, isLoading} = useQuery({
        queryKey:['PAYMENT_METHODS', {id:params?.siteid}],
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/shop/payment_methods/${params?.siteid}`)
            return data;
        },
    })
    console.log(methods);
    
    return(
        <>
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>
                           <div className="flex items-center gap-2 justify-between">
                                <h6> Payment Methods</h6>
                                <AddPaymentIntegrationDialog />
                           </div>
                        </CardTitle>
                        <CardDescription>Select The Payment Methods You want to Use on your website</CardDescription>
                    </CardHeader>
                    <Separator />
                    <CardContent>
                       {methods && <div>
                        <div className="w-full  space-y-6">
                            {methods.length === 0 ? (
                                <Card className="p-12 text-center border-dashed">
                                    <CardContent className="space-y-3 pt-6">
                                        <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                                        <MapPin className="h-6 w-6" />
                                        </div>
                                        <h3 className="font-semibold text-lg">No Payment Method</h3>
                                        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                                            You haven&apos;t added any Payment Methods yet. Add Your First Payment Method.
                                        </p>
                                        <AddPaymentIntegrationDialog />
                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="grid grid-cols-1  gap-5">
                                    {methods.map((method)=> {
                                        return(
                                            <Card key={method.id} className={cn("flex flex-col justify-between bg-green-100 border border-green-600 hover:shadow-md transition-shadow relative group", !method.active && 'bg-gray-50 border-none')}>
                                                <CardContent className="space-y-4 pb-4 flex-1">
                                                    <div className='flex items-center gap-2 justify-between'>
                                                        <div>
                                                            <h6 className={cn("font-medium text-primary font-bebas text-base", !method.active && 'text-muted-foreground')}> {method.name}</h6>
                                                            <p className="text-sm font-figtree text-muted-foreground leading-relaxed line-clamp-3">
                                                                {method.description}
                                                            </p>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <AddPaymentIntegrationDialog initialData={method} />
                                                            <PaymentIntegrationToggle method={method} />
                                                            <ChangeSecretKey method={method} />
                                                            {/*<DeleteItems btn={true} query={query} title="PickupStore" text="Are you sure you want to delete this Pickupstore" ids={[store.id]} url={`/api/v2/shop/pickupstore/${store.id}`} />*/}
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        )
                                    })}
                                </div>
                                    )
                                    }
                                </div>
                            </div>}
                    </CardContent>
                </Card>
            </div>
        </>
    )
}