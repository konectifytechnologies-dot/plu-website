
import { Button } from "@/components/ui/button"
import BackToEditor from "@/components/Layouts/BacktoEditor";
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
import { Link } from "react-router";
import { useToursEditor } from "@/Features/Apps/Shop/hooks/useToursEditor";
import { useDidUpdate, useDisclosure, useMediaQuery, useSetState } from "@mantine/hooks";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import QuillTextEditor from "@/components/reusable/quilltexteditor";
import { Label } from "@/components/ui/label";
import { nanoid } from "nanoid";
import {  Dialog, 
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog";
import { useEffect } from "react";
import Notiflix from "notiflix";
import { useState } from "react";
import {useQuery, useQueryClient } from "@tanstack/react-query";
import useQueryParams from "@/hooks/useSearchParams";
import SidebarLinks from "@/components/aside/SidebarLinks";
import { Spinner } from "@/components/ui/spinner";
import axios from "@/lib/axios";
import { IconPencil, IconArrowNarrowLeft, IconPlus  } from "@tabler/icons-react";
import { useNavigate } from "react-router";
import { Formik, Form } from "formik";
import TourPackageFormFields from "@/Features/Apps/Shop/Products/TourPackageFormFields";
import { SelectSeparator } from "@/components/ui/select";
import AddProductFeatures from "@/Features/Apps/Shop/Products/product-features";
import AddPriceVariants from "@/Features/Apps/Shop/Products/pricing-variants";
import ProductPictures from "@/Features/Apps/Shop/Products/Productpictures";


export default function AddTourPackage(){
    const {params} = useQueryParams()
    const navigate = useNavigate();
    const queryClient = useQueryClient()
    const isDesktop =  useMediaQuery('(min-width: 56.25em)');
    const [loading, setLoading] = useState(false);
    const btn_text = params?.package_id ? 'Save Changes' : 'Add Package';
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
        snippet: '',
        description: '',
        features: [],
        pictures:[],
        price_variants:[],
        tags:[]
    })
  
   
    const backUrl = `/tours/dashboard?siteid=${params?.siteid}&app_id=${params?.app_id}&label=packages`;
    
    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['TOUR_PACKAGE', {id:params?.package_id}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/single/product/${params?.package_id}`)
            return data;
        },
        enabled:!!params?.package_id
    });

    useEffect(()=> {
        if( data){
            setInitialValues({
            picture: data.picture,
            category: data.product_category,
            category_id: data.categoryID,
            location:data.location,
            location_id:data.location_id,
            tour_location: data.product_location,
            tour_duration: data.additional_data ? data.additional_data.duration : '',
            name: data.name,
            description: data.description,
            start_date:data.additional_data ? data.additional_data.start_date : '',
            end_date:data.additional_data ? data.additional_data.end_date : '',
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
            tags:data.tags,
            })
        }
    },[params?.package_id, data])

    
   

    const handleSubmit = async (values, {resetForm}) => {
        try{
            setLoading(true);
            const product = {
                picture:values.picture,
                name:values.name,
                category_id:values.category_id,
                location_id:values.location_id,
                location:values.tour_location,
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
                tags:values.tags,
                additional_data:{
                    start_date:values.start_date,
                    end_date:values.end_date,
                    start_location:null,
                    end_location:null,
                    duration:values.tour_duration
                },
                app_id:params?.app_id
            }
            const url = params?.package_id ? `/api/v2/tour/package/${params?.package_id}` : `/api/v2/tour/package/${params?.siteid}`
            const method = params?.package_id ? 'patch' : 'post';
            const {data} = await axios({method, url, data:product})
            console.log(data);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                params?.package_id ? queryClient.invalidateQueries(['TOUR_PACKAGE', {id:params?.package_id}]) : resetForm();
                setLoading(false)
                //if(params?.package_id){navigate(backUrl);}
            }
        }catch(error){
            console.log(error);
        }
    };

    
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
                    <SidebarLinks />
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
                                        <Link to={backUrl} className="flex items-center gap-2 text-blue-500"><IconArrowNarrowLeft  />Back To Packages</Link>
                                        <Button
                                            size="lg"
                                            onClick={submitForm}
                                            disabled={isSubmitting}
                                            type="button"
                                        >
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
                                                {params?.package_id
                                                    ? 'Update Package'
                                                    : 'Add Package'}
                                                </span>

                                                {params?.package_id
                                                ? <IconPencil />
                                                : <IconPlus />
                                                }
                                            </span>
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            </div>  
                                
                        </header>
                        <div className="flex flex-1 flex-col gap-4 p-4 bg-white">
                                <div className="md:mx-auto md:w-[80%]">
                                    <div className="py-4">
                                        <div> 
                                            <h3 className="text-balance text-2xl font-semibold text-foreground dark:text-foreground">
                                            Add a Tour Package
                                            </h3>
                                            <p className="text-pretty mt-1 text-sm text-muted-foreground dark:text-muted-foreground">
                                                Add a new tour Package
                                            </p>
                                            <TourPackageFormFields values={values} title="Tour Package" setFieldValue={setFieldValue} handleChange={handleChange} handleBlur={handleBlur} />
                                            <SelectSeparator className="my-3" />
                                            <AddProductFeatures values={values} setFieldValue={setFieldValue} handleBlur={handleBlur} handleChange={handleChange} />
                                            <SelectSeparator className="my-3" />
                                            <AddPriceVariants values={values} setFieldValue={setFieldValue} handleBlur={handleBlur} handleChange={handleChange} />
                                            <SelectSeparator className="my-3" />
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
            </SidebarInset>
        </SidebarProvider>
            

        </>
    )
}

const AddItinerary = ({initialData})=> {
    const isEditMode = Boolean(initialData);
    const [open, handlers] = useDisclosure(false)
    const [item, setItem] = useSetState({
        id:isEditMode ? initialData.id : nanoid(), 
        title: isEditMode ? initialData.title : '', 
        description: isEditMode ? initialData.description : ''
    });

    const {addFeature, updateFeature} = useToursEditor();

    const handleadd = ()=> {
        isEditMode ? updateFeature(initialData.id, item) : addFeature(item);
        !isEditMode && setItem({id:nanoid(), title:'', description:''})
        isEditMode && handlers.toggle()
    }

    const titles = {
        btnTitle: isEditMode ? 'Edit Itinerary' : 'Add Itinerary',
        btnText: isEditMode ? 'Save Changes' : 'Add Itinerary'
    }

    return(
        <>
        <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
                <Button><IconPlus /> {titles.btnTitle}</Button>
            </DialogTrigger>
            <DialogContent className=" w-[85vw] max-w-none px-4 overflow-hidden">
                <DialogHeader>
                <DialogTitle>Add Itinerary</DialogTitle>
                <DialogDescription>
                    Add itinerary to this package
                </DialogDescription>
                </DialogHeader>
                <div className="no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                    <div className="py-4">
                        <div >
                            <Label>Itinerary Title</Label>
                            <Input type="text" value={item.title} onChange={(e)=>setItem({title:e.target.value})} />
                        </div> 
                        <br />
                        <Label>Itinerary Description</Label>
                        <QuillTextEditor  value={item.description} onChange={(value)=> setItem({description:value})} placeholder="Property description" />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" onClick={handleadd} className="w-full">{titles.btnText}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        </>
    )
}


const AddExtras = ({initialData})=> {
    const isEditMode = Boolean(initialData);
    const [open, handlers] = useDisclosure(false)
    const [item, setItem] = useSetState({
        id:isEditMode ? initialData.id : nanoid(), 
        title: isEditMode ? initialData.title : '', 
        price: isEditMode ? initialData.price : ''
    });

    const {addVariant, updateVariants} = useToursEditor();

    const handleadd = ()=> {
        console.log(item);
        isEditMode ? updateVariants(initialData.id, 'price_variants', item) : addVariant(item, 'price_variants');
        !isEditMode && setItem({id:nanoid(), title:'', price:''})
        isEditMode && handlers.toggle()
    }

    const titles = {
        btnTitle: isEditMode ? 'Edit Extra' : 'Add Extras',
        btnText: isEditMode ? 'Save Changes' : 'Add Extra'
    }

    return(
        <>
        <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
                <Button><IconPlus />{titles.btnTitle}</Button>
            </DialogTrigger>
            <DialogContent >
                <DialogHeader>
                <DialogTitle>Add Itinerary</DialogTitle>
                <DialogDescription>
                    Add itinerary to this package
                </DialogDescription>
                </DialogHeader>
                <div className="no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                    <div className="py-4">
                        <div >
                            <Label> Title</Label>
                            <Input type="text" value={item.title} onChange={(e)=>setItem({title:e.target.value})} />
                        </div> 
                        <br />
                        <Label>Cost</Label>
                        <Input type="number" value={item.price} onChange={(e)=> setItem({price:e.target.value})} />
                    </div>
                </div>
                <DialogFooter>
                    <Button 
                        type="button" 
                        onClick={(e)=> {
                            e.stopPropagation();
                            handleadd()
                        }} 
                        className="w-full"
                    >
                        {titles.btnText}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        </>
    )
}