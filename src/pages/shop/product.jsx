import { useMediaQuery } from "@mantine/hooks";
import { Separator } from "@/components/ui/separator";
import Productvariants from "@/Features/Apps/Shop/Products/AddProduct/ProductVariants";
import Notiflix from "notiflix";
import { useState } from "react"; 
import { useQueryClient } from "@tanstack/react-query";
import { IconArrowNarrowLeft, IconPlus, IconPencil} from '@tabler/icons-react';
import {
    SidebarInset,  
    SidebarProvider,
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
 } from "@/components/ui/sidebar"
import ShopSidebar from "@/Features/Apps/Shop/Sidebar/ShopSidebar";
import { Link } from "react-router";
import { Spinner } from "@/components/ui/spinner";
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";
import BackToEditor from "@/components/Layouts/BacktoEditor";
import TourPackageFormFields from "@/Features/Apps/Shop/Products/TourPackageFormFields";
import { Formik, Form } from "formik";
import { SelectSeparator } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import ProductPictures from "@/Features/Apps/Shop/Products/Productpictures";
 

export default function Product(){
    const {params} = useQueryParams()
    const queryClient = useQueryClient()
    const isEditMode = Boolean(params?.product_id)
    const isDesktop =  useMediaQuery('(min-width: 56.25em)');
    const text = isEditMode ? 'Edit Product' : 'Add Product';
    const description = isEditMode ? 'Edit this product' : 'Upload a new Product'
    //const {product,updatePropertyField,addPicture,removePicture, setProduct, removeValue} = useProductEditor();
    const [loading, setLoading] = useState(false);
    const url = `/shop/dashboard?siteid=${params?.siteid}&app_id=${params?.app_id}`;
    const [initialValues, setInitialValues] = useState({ 
            picture: '',
            name: '',
            currency: 'KSh',
            currency_name:'Kenyan Shilling',
            price: '',
            salePrice:'',
            onSale:false,
            start_date: '',
            end_date: '',
            tour_duration: '',
            tour_location: '',
            location: '',
            location_id:'',
            category_id: '',
            category:'',
            subcategory:'',
            subcategory_id:'',
            snippet: '',
            description: '',
            features: [],
            pictures:[],
            price_variants:[],
            tags:[]
    });

    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['SINGLE_PRODUCT', {id:params?.product_id}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/single/product/${params?.product_id}`)
            return data;
        },
        enabled:!!params?.product_id
    });
    useEffect(()=> {
            if( data){
                console.log(data);
                setInitialValues({
                picture: data.picture,
                category: data.product_category,
                category_id: data.categoryID,
                subcategory:data.product_subcategory,
                subcategory_id:data.subcategoryID,
                tour_location: '',
                tour_duration:  '',
                name: data.name,
                description: data.description,
                start_date: '',
                end_date: '',
                //product_features:data.product_options,
                snippet:data.snippet,
                currency_name:data.currency_name,
                currency:data.currency,
                price: data.price,
                salePrice:data.salePrice,
                onSale:data.onSale,
                pictures: data.pictures ? data.pictures : [],
                features:data.product_options,
                price_variants:data.price_variants,
                tags:[],
                })
            }
        },[params?.product_id, data])

    const handleSubmit = async(values, {resetForm})=> {
        try{
            setLoading(true)
            const product = {
                picture:values.picture,
                name:values.name,
                category_id:values.category_id,
                subcategory_id:values.subcategory_id,
                pictures:values.pictures,
                description:values.description,
                snippet:values.snippet,
                price:values.price,
                salePrice:values.salePrice,
                onSale:values.onSale,
                currency_name:values.currency_name,
                currency:values.currency,
                features:values.features,
                price_variants:values.price_variants,
                app_id:params?.app_id
            }
            const url = params?.product_id ? `/api/v2/products/edit/${params?.product_id}` : `/api/v2/products/create/${params?.siteid}`
            const method = params?.product_id ? 'patch' : 'post';
            const {data} = await axios({method, url, data:product})
            console.log(data);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                params?.product_id ? queryClient.invalidateQueries(['SINGLE_PRODUCT', {id:params?.product_id}]) : resetForm();
                setLoading(false)
                //if(params?.package_id){navigate(backUrl);}
            }

        }catch(error){
            console.log(error)
        }
    }


    return( 
        <>
            <SidebarProvider>
            <Sidebar variant="inset"    >
                <SidebarHeader  >
                    <SidebarMenu>
                        <SidebarMenuItem>
                            
                            <SidebarMenuButton size="lg" asChild>
                            <a href="#">
                                <img src="/disqav-main.png" width={200} height={200} alt="Disqav Logo" />
                            </a>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <Separator className="my-3" />
                        <SidebarMenuItem>
                           
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarHeader>
                <SidebarContent>
                    <BackToEditor />
                    <ShopSidebar />
                </SidebarContent>
                <SidebarFooter>

                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                <Formik
                    initialValues={initialValues}
                    onSubmit={handleSubmit}
                    enableReinitialize
                >

                    {({submitForm,values,setFieldValue,touched,handleChange,handleBlur,isSubmitting})=> (
                        <Form>
                            <header className="sticky top-0 z-50 bg-background h-16 border-b px-4"> 
                                <div className="flex flex-1 flex-col gap-4 p-4">
                                    <div className="md:mx-auto md:w-[80%]"> 
                                        <div className="max-w-5xl flex justify-between">
                                            <Link to={url} className="flex items-center gap-2 text-blue-500"><IconArrowNarrowLeft  />Back To Products</Link>
                                            <button className="bg-primary text-white font-figtree py-2 px-8 rounded-md">
                                                {loading ? (
                                                <span className="flex items-center gap-2">
                                                    <span>
                                                    Loading...
                                                    </span>

                                                    <Spinner size="sm" />
                                                </span>
                                                ) : (
                                                <span className="flex items-center gap-2">
                                                    <span>
                                                    {params?.product_id
                                                        ? 'Update Product'
                                                        : 'Add Product'}
                                                    </span>

                                                    {params?.product_id
                                                    ? <IconPencil />
                                                    : <IconPlus />
                                                    }
                                                </span>
                                                )}
                                            </button> 
                                        </div>
                                    </div>
                                </div>  
                            </header>
                            <div className="flex flex-1 flex-col gap-4 p-4 bg-white">
                                <div className="md:mx-auto md:w-[80%]">
                                    <div className="py-4">
                                        <div> 
                                            <h3 className="text-balance font-figtree text-2xl font-semibold text-foreground dark:text-foreground">
                                            Add a New Product
                                            </h3>

                                            <TourPackageFormFields values={values} title="Product" setFieldValue={setFieldValue} handleChange={handleChange} handleBlur={handleBlur} />
                                            <SelectSeparator className="my-3" />
                                            {<Productvariants values={values} setFieldValue={setFieldValue} handleBlur={handleBlur} handleChange={handleChange} />}
                                            <ProductPictures 
                                                values={values}
                                                setFieldValue={setFieldValue}
                                                handleBlur={handleBlur}
                                                handleChange={handleChange}
                                            /> 
                                        </div> 
                                    </div>
                                </div>                    
                            </div>
                        </Form>
                    )}
                
                
                </Formik> 
                
                <div>

                </div>
            </SidebarInset> 
        </SidebarProvider>
            
        </> 
    )
}