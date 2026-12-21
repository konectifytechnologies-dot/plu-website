import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Link } from "react-router"
import ArticleList from "@/Features/Apps/Blog/Components/ArticleList"
import useQueryParams from "@/hooks/useSearchParams"
import axios from "@/lib/axios"
import { Separator } from "@/components/ui/separator"
import Addnew from "@/components/reusable/addnew"
import AddCategoryForm from "@/Features/Apps/Shop/Categories/AddCategoryForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IconMap, IconListCheck, IconPlus, IconListDetails, IconTag } from "@tabler/icons-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Categorylist from "@/Features/Apps/Shop/Categories/CategoryList"

export default function Articles(){ 
    const {params,updateParams, removeParams,} = useQueryParams();
    const label = params?.label ? params?.label : 'articles';
    const handleUpdateparams = (value)=> {
            const params = {
                label:value,
                count:1,
                search_query:'',
                category:''
            }
            updateParams(params)
        } 
            const cards = [
                {
                    id:2,
                    label:'Categories',
                    icon:IconListCheck,
                    component:AddCategoryForm
                },
                
                {
                    id:3,
                    label:'Articles',
                    icon:IconTag,
                    link:`/blog/add-post?siteid=${params?.siteid}&app_id=${params?.app_id}`,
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
                                                    <CardTitle className="font-figtree uppercase text-primary">{card.label}</CardTitle>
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
                                                <Addnew title={`Add ${card.label}`} text={`Add ${card.label}`}>
                                                    <card.component />
                                                </Addnew>
                                            }
                                        </CardContent>
                        </Card>
                                )
                    })}
            </div>
            <br />
            <Card>
                <CardHeader>
                    <CardTitle className="uppercase font-figtree text-sm">{label}</CardTitle>
                    <CardDescription className="font-figtree text-sm font-medium">Browse your websites {label}</CardDescription>
                </CardHeader> 
                <CardContent> 
                    <Tabs defaultValue={label} value={label} onValueChange={(value)=> handleUpdateparams(value)}>
                        <TabsList className="py-6 px-1">
                            <TabsTrigger value="articles" className="py-4 px-2 cursor-pointer font-figtree font-medium">Articles</TabsTrigger>
                            <TabsTrigger value="categories" className="py-4 px-2 cursor-pointer font-figtree font-medium">Categories</TabsTrigger>
                        </TabsList>
                        <TabsContent value="articles"><ArticleList /></TabsContent>
                        <TabsContent value="categories"><Categorylist /></TabsContent>
                    </Tabs>
                </CardContent> 
            </Card>
        </>
    )
}