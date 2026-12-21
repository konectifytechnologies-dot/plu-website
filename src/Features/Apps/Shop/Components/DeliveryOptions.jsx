import axios from "@/lib/axios"
import { useQuery } from "@tanstack/react-query"
import { Tabs,
  TabsContent,
  TabsList,
  TabsTrigger, } from "@/components/ui/tabs"
import useQueryParams from "@/hooks/useSearchParams"
import { Edit2, Trash2, Plus, Package, MapPin, MoreVertical, DollarSign } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useState } from "react";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AddDelivery from "./AddDelivery";
import DeleteItems from "@/components/Form/DeleteItems";
import { IconMap } from "@tabler/icons-react";

export default function DeliveryOptions(){
    const {params, updateParams} = useQueryParams()
    const tab = params?.delivery_option ? params?.delivery_option : 'delivery';

    return(
        <>
            {<div>
                <div>
                    <h3 className="font-medium text-base py-2 font-bebas text-primary" >Shipping/Delivery Method</h3>
                    
                </div>
                <Tabs  defaultValue={tab} value={tab} onValueChange={(value)=> updateParams({delivery_option:value})} >
                    <TabsList className="border py-6 w-100 bg-[#f0f0f0] px-1">
                        <TabsTrigger value="delivery" className="py-5 flex items-center gap-2 rounded-md px-2 cursor-pointer uppercase">
                            <Package className="stroke-2" />
                            <span className="font-medium text-sm font-figtree">Delivery</span>
                        </TabsTrigger>
                        <TabsTrigger value="pickupstore" className="py-5 flex items-center gap-2 rounded-md px-2 cursor-pointer uppercase">
                            <MapPin className="w-4 h-4 stroke-2" />
                            <span className="font-medium text-sm font-figtree">Pickup</span>
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="delivery">
                        {<Delivery tab={tab} />}
                    </TabsContent>
                    <TabsContent value="pickupstore">
                       <Pickupstore tab={tab} />
                    </TabsContent>
                </Tabs>
            </div>}
        </>
    )
}

export const Delivery = ({tab})=> {
    const {params, updateParams} = useQueryParams()
    const query = ['DELIVERY_LOCATIONS', {id:params?.siteid}]
    const {data:locations, isLoading} = useQuery({
        queryKey:['DELIVERY_LOCATIONS', {id:params?.siteid}],
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/delivery_locations/${params?.siteid}`)
            return data;
        },
        enabled: tab==='delivery'
    })
    
    return(
        <>
        {locations && <div>
            <div className="w-full  space-y-6">
                {locations.length === 0 ? (
                    <Card className="p-12 text-center border-dashed">
                        <CardContent className="space-y-3 pt-6">
                            <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                            <MapPin className="h-6 w-6" />
                            </div>
                            <h3 className="font-semibold text-lg">No delivery locations configured</h3>
                            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                            You haven&apos;t added any delivery zones yet. Create location options for your customers during checkout.
                            </p>
                            <AddDelivery />
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-5">
                        {locations.map((loc)=> {
                            const formattedPrice = parseFloat(loc.delivery_price).toLocaleString('en-US', {minimumFractionDigits: 2,maximumFractionDigits: 2});
                            return(
                                <Card key={loc.id} className="flex flex-col justify-between hover:shadow-md transition-shadow relative group">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between gap-2">
                                            <CardTitle className="text-base font-figtree font-semibold text-foreground line-clamp-2">
                                                {loc.delivery_name}
                                            </CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4 pb-4 flex-1">
                                        <p className="text-sm font-figtree text-muted-foreground leading-relaxed line-clamp-3">
                                            {loc.delivery_description}
                                        </p>
                                    </CardContent>
                                    <CardFooter className="pt-3 border-t border-border/60 flex items-center justify-between bg-muted/20 rounded-b-xl">
                                        <div className="flex items-center gap-1.5 font-bold text-lg text-foreground">
                                            <span className="text-xs text-muted-foreground font-normal">Fee:</span>
                                            <Badge variant="secondary" className="text-sm font-semibold px-2.5 py-0.5">
                                                KES {formattedPrice}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <AddDelivery initialData={loc} />
                                            <DeleteItems btn={true} query={query} title="Delivery Locations" text="Are you sure you want to delete this Delivery Location" ids={[loc.id]} url={`/api/v2/shop/delivery_locations/${loc.id}`} />
                                        </div>
                                    </CardFooter>
                                </Card>
                            )
                        })}
                    </div>
                )
                }
            </div>
        </div>}
        </>
    )
}

export const Pickupstore = ({tab})=> {
    const {params, updateParams} = useQueryParams()
    const query = ['PICKUPSTORES', {id:params?.siteid}]
    const {data:stores, isLoading} = useQuery({
        queryKey:['PICKUPSTORES', {id:params?.siteid}],
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/pickupstores/${params?.siteid}`)
            return data;
        },
        enabled: tab==='pickupstore'
    })
    
    return(
        <>
        {stores && <div>
            <div className="w-full  space-y-6">
                {stores.length === 0 ? (
                    <Card className="p-12 text-center border-dashed">
                        <CardContent className="space-y-3 pt-6">
                            <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                            <MapPin className="h-6 w-6" />
                            </div>
                            <h3 className="font-semibold text-lg">No Pickupstores configured</h3>
                            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                                You haven&apos;t added any pickupstores yet. Create pickupstores for your customers during checkout.
                            </p>
                            
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-5">
                        {stores.map((store)=> {
                            const formattedPrice = parseFloat(store.store_pickup_price).toLocaleString('en-US', {minimumFractionDigits: 2,maximumFractionDigits: 2});
                            return(
                                <Card key={store.id} className="flex flex-col justify-between hover:shadow-md transition-shadow relative group">
                                    <CardHeader className="pb-3">
                                        <div className="flex items-start justify-between gap-2">
                                            <CardTitle className="text-base font-figtree font-semibold text-foreground line-clamp-2">
                                               <span className="block"> {store.store_name}</span>
                                               <span className="flex text-sm text-muted-foreground items-center gap-2"><MapPin />{store.store_location}</span>
                                            </CardTitle>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4 pb-4 flex-1">
                                        <p className="text-sm font-figtree text-muted-foreground leading-relaxed line-clamp-3">
                                            {store.store_description}
                                        </p>
                                    </CardContent>
                                    <CardFooter className="pt-3 border-t border-border/60 flex items-center justify-between bg-muted/20 rounded-b-xl">
                                        <div className="flex items-center gap-1.5 font-bold text-lg text-foreground">
                                            <span className="text-xs text-muted-foreground font-normal">Fee:</span>
                                            <Badge variant="secondary" className="text-sm font-semibold px-2.5 py-0.5">
                                                KES {formattedPrice}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            
                                            <DeleteItems btn={true} query={query} title="PickupStore" text="Are you sure you want to delete this Pickupstore" ids={[store.id]} url={`/api/v2/shop/pickupstore/${store.id}`} />
                                        </div>
                                    </CardFooter>
                                </Card>
                            )
                        })}
                    </div>
                )
                }
            </div>
        </div>}
        </>
    )
}