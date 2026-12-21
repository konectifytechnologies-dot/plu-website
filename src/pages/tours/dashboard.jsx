import useQueryParams from "@/hooks/useSearchParams";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IconMap, IconListCheck, IconPlus, IconListDetails, IconTag } from "@tabler/icons-react";
import AddLocation from "@/Features/Apps/Properties/Components/AddLocation";
import AddCategoryForm from "@/Features/Apps/Shop/Categories/AddCategoryForm";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LocationList from "@/Features/Apps/Properties/Components/LocationList";
import Categorylist from "@/Features/Apps/Shop/Categories/CategoryList";
import ToursList from "@/Features/Apps/Shop/Products/ToursList";
import { Separator } from "@/components/ui/separator";

export default function ToursDashboard(){ 
    const {params,updateParams, removeParams,} = useQueryParams();
    const label = params?.label ? params?.label : 'destinations';
    const handleUpdateparams = (value)=> {
        const params = {
            label:value,
            count:1,
            search_query:''
        }
        updateParams(params)
    } 
        const cards = [
            {
                id:1,
                label:'Destinations',
                icon:IconListDetails,
                component:AddLocation
            },
            {
                id:2,
                label:'Categories',
                icon:IconListCheck,
                component:AddCategoryForm
            },
            
            {
                id:3,
                label:'Tour Packages',
                icon:IconTag,
                link:`/tours/add-packages?siteid=${params?.siteid}&app_id=${params?.app_id}`,
                type:'link'
            }
        ]
    return(
        <>
            <div className="grid grid-cols-3 gap-2">
                {cards.map((card)=> {
                    return(
                        <Card key={card.label} className="w-full border-sky-300 bg-sky-50">
                            <CardHeader className="grow">
                                <div className="gap-4">
                                    <div className="grid place-items-center bg-sky-600 rounded-md w-14 h-14">
                                        <card.icon className="text-white" />
                                    </div>
                                    
                                    <div className="space-y-2 py-1">
                                        <CardTitle>{card.label}</CardTitle>
                                        <CardDescription>This is where the card description is.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <Separator className="my-1" />
                                {card.type === 'link' ?
                                    <Button type="button" asChild>
                                        <Link to={card.link}><IconPlus />Add {card.label}</Link>
                                    </Button>
                                    :
                                    <card.component />
                                }
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
            <br />
            <Card>
                <CardHeader>
                    <CardTitle>Shop {label}</CardTitle>
                    <CardDescription>Browse your shops {label}</CardDescription>
                </CardHeader> 
                <CardContent> 
                    <Tabs defaultValue={label} value={label} onValueChange={(value)=> handleUpdateparams(value)}>
                        <TabsList className="py-6 px-1">
                            <TabsTrigger value="destinations" className="py-4 px-2 cursor-pointer font-figtree font-medium">Destinations</TabsTrigger>
                            <TabsTrigger value="categories" className="py-4 px-2 cursor-pointer font-figtree font-medium">Categories</TabsTrigger>
                            <TabsTrigger value="packages" className="py-4 px-2 cursor-pointer font-figtree font-medium">Tour Packages</TabsTrigger>
                        </TabsList>
                        <TabsContent value="destinations"><LocationList /></TabsContent>
                        <TabsContent value="categories"><Categorylist /></TabsContent>
                        <TabsContent value="packages"><ToursList /></TabsContent>
                    </Tabs>
                </CardContent> 
            </Card>
        </>  
    )
}