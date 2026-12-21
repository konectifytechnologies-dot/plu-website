
import { IconListDetails, IconMap, IconListCheck, IconArchive, IconTag, IconPlus } from '@tabler/icons-react';
import AddCategoryForm from "@/Features/Apps/Shop/Categories/AddCategoryForm";
import AddSubcategory from "@/Features/Apps/Shop/Components/Subcategories/AddSubcategory";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from 'react-router';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Productlist from "@/Features/Apps/Shop/Products/ProductList";
import Categorylist from "@/Features/Apps/Shop/Categories/CategoryList";
import Subcategorylist from "@/Features/Apps/Shop/Components/Subcategories/SubcategoryList";
import useQueryParams from "@/hooks/useSearchParams";
import UpcomingOrdersView from '@/Features/Apps/Shop/Components/UpcomingOrdersView';

export default function Shop(){
    const {params,updateParams, removeParams,} = useQueryParams();
    const label = params?.label ? params?.label : 'orders';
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
            label:'Categories',
            description:'Add new Categories',
            icon:IconListDetails,
            component:AddCategoryForm
        },
        {
            id:2,
            label:'Subcategories',
            description:"Add a new Subcategory",
            icon:IconMap,
            component:AddSubcategory
        },
        {
            id:4,
            label:'Products',
            description:'Add new products',
            icon:IconTag,
            link:`/shop/add-product?siteid=${params?.siteid}&app_id=${params?.app_id}`,
            type:'link'
        }
    ]
    return(
        <>  
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {cards.map((card)=> {
                    return(
                        <Card key={card.label} className="w-full bg-card">
                            <CardHeader className="grow relative">
                                <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
                                <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
                                <div className="flex items-center gap-4">
                                <div className="grid place-items-center bg-sky-600 rounded-full w-14 h-14">
                                    <card.icon className="text-white" />
                                </div>
                                <div className="space-y-2">
                                    <CardTitle className="text-2xl md:text-3xl font-bold tracking-tight text-foreground font-figtree">{card.label}</CardTitle>
                                    <CardDescription className="font-figtree font-medium">{card.description}</CardDescription>
                                </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {card.type === 'link' ?
                                    <Button type="button" className="font-figtree" asChild>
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
            <br/>
             <Card>
                <CardHeader>
                    <CardTitle>Shop {label}</CardTitle>
                    <CardDescription>Browse your shops {label}</CardDescription>
                </CardHeader> 
                <CardContent>
                    <Tabs defaultValue={label} value={label} onValueChange={(value)=> handleUpdateparams(value)}>
                        <TabsList className="py-6 px-2">
                            <TabsTrigger className="font-figtree py-4 px-2 rounded-sm cursor-pointer" value="orders">Orders</TabsTrigger>
                            <TabsTrigger className="font-figtree py-4 px-2 rounded-sm cursor-pointer" value="products">Products</TabsTrigger>
                            <TabsTrigger className="font-figtree py-4 px-2 rounded-sm cursor-pointer" value="categories">Categories</TabsTrigger>
                        </TabsList> 
                        <TabsContent value="orders"><UpcomingOrdersView /></TabsContent>
                        <TabsContent value="products"><Productlist /></TabsContent>
                        <TabsContent value="categories"><Categorylist /></TabsContent>
                        
                    </Tabs>
                </CardContent> 
            </Card> 
        </>
    )
}