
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
import { IconPhotoFilled, IconClick } from "@tabler/icons-react";
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage";
import { useToursEditor } from "@/Features/Apps/Shop/hooks/useToursEditor";
import { useDisclosure, useMediaQuery, useSetState } from "@mantine/hooks";
import { Separator } from "@/components/ui/separator";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import CurrencyDropdown from "@/components/reusable/currencydropdown";
import DatePicker from "@/components/reusable/date-picker";
import LocationDropdown from "@/components/reusable/locationdropdown";
import Categoriesdropdown from "@/components/reusable/categorydropdown";
import TextInput from "@/components/ui/textinput";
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
import { Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle, } from "@/components/ui/empty";
  import { IconFolderCode } from "@tabler/icons-react"
import { TagInput } from "@/components/reusable/taginput";
import { IconPlus, IconPhotoEdit, IconArrowNarrowLeft, IconTrash } from "@tabler/icons-react";
import {  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger, } from "@/components/ui/accordion";
import Notiflix from "notiflix";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import useQueryParams from "@/hooks/useSearchParams";
import SidebarLinks from "@/components/aside/SidebarLinks";
import { Spinner } from "@/components/ui/spinner";
import axios from "@/lib/axios";
import { IconPencil } from "@tabler/icons-react";
import he from 'he'
import { useNavigate } from "react-router";

export default function AddTours(){
    const {params} = useQueryParams()
    const navigate = useNavigate();
    const queryClient = useQueryClient()
    const isDesktop =  useMediaQuery('(min-width: 56.25em)');
    const [loading, setLoading] = useState(false);
    const {product,addItinerary, removeValue, updatePropertyField,updateAdditionalData, removeItinerary, addPicture,removePicture, setProduct} = useToursEditor();
    const btn_text = params?.package_id ? 'Save Changes' : 'Add Package';
   
    const backUrl = `/tours/dashboard?siteid=${params?.siteid}&app_id=${params?.app_id}&label=packages`;
    const handleSetFile = (file)=> {
        const pic = file.file_path ? file.file_path : file
        updatePropertyField('picture', pic)
    }

    const handleAddtext = (value)=> {
        const cleanedtext = he.decode(value)
        updatePropertyField('description', cleanedtext)
    }
    const handleAddPackage = async()=> {
        setLoading(true);
        const url = params?.package_id ? `/api/v2/tour/package/${params?.package_id}` : `/api/v2/tour/package/${params?.siteid}`
        const method = params?.package_id ? 'patch' : 'post';
        console.log(product)
        const {data} = await axios({method, url, data:product})
        if(data.code === 3){
            setLoading(false);
            Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
        }else{ 
            setLoading(false)
            Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
            removeValue()
            if(!params?.package_id){
                        setProduct({
                        picture: null, 
                        category: '',
                        category_id: null,
                        location:'',
                        location_id:null,
                        product_location: '',
                        name: '',
                        description: '',
                        snippet:'',
                        currency_name:'Kenyan Shilling',
                        currency:'Ksh',
                        price: '',
                        pictures: [],
                        features:[],
                        price_variants:[],
                        tags:[],
                        app_id:params?.app_id,
                        additional_data: {
                            start_date:null,
                            end_date:null,
                            start_location:null,
                            end_location:null,
                            duration:null
                        }
                    }) 
                    }
                    if(params?.package_id){
                        console.log(params?.package_id)
                        removeValue()
                        navigate(backUrl);
                        //queryClient.invalidateQueries('TOUR_PACKAGE', {id:params?.package_id})
                        //router.push(`/property/listing?siteid=${siteid}&app_id=${appid}`)
                    }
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
                    <SidebarLinks />
                </SidebarContent>
                <SidebarFooter>

                </SidebarFooter>
            </Sidebar>
            <SidebarInset>
                        <header className="sticky top-0 z-50 bg-background h-16 border-b px-4"> 
                             <div className="flex flex-1 flex-col gap-4 p-4">
                                <div className="md:mx-auto md:w-[80%]"> 
                                    <div className="max-w-5xl flex justify-between">
                                        <Link to={backUrl} className="flex items-center gap-2 text-blue-500"><IconArrowNarrowLeft  />Back To Packages</Link>
                                        <Button size="lg" onClick={handleAddPackage}>
                                            {loading ? 
                                                <span className="flex items-center gap-2">
                                                    <span className="text-white font-text tracking-tight text-sm">Loading...</span>
                                                    <Spinner size="sm" className="bg-white dark:bg-white" />
                                                </span>: 
                                                <span className="flex items-center gap-2">
                                                    <span>{btn_text}</span>
                                                    <span>{params?.package_id ? <IconPencil /> : <IconPlus />}</span>
                                                </span>
                                            }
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
                            <form action="">
                                {product.picture ? 
                                    <div className="relative h-[40vh] w-full">
                                        <div className="absolute top-6 z-10 right-0 mx-4"><Button type="button" onClick={()=> updatePropertyField('picture', null)}><IconPhotoEdit />Change Image</Button></div>
                                        <img src={product.picture} fill className="w-full h-full object-cover rounded-lg" alt="Article Cover Image"/>
                                    </div>
                                        :
                                    <ChangeImage handleSelect={(file)=> handleSetFile(file)}>
                                        <div className="flex cursor-pointer flex-col gap-2 border border-dashed rounded-xl bg-white-light py-4 md:py-8 border-input">
                                            <div className="flex flex-col items-center justify-center px-4 py-6 text-center">
                                                <IconPhotoFilled size={isDesktop ? 100 : 40}  className="opacity-60" />
                                                <p className="mb-1.5 text-sm font-medium">Select A Picture</p>
                                                <p className="text-muted-foreground text-xs">SVG, PNG, JPEG, JPG or GIF (max. 4 MB)</p>
                                                <p className="flex items-center gap-2 border border-primary rounded-full py-2 px-8 font-text font-medium my-4 hover:bg-white transition-all duration-200">
                                                    <IconClick /> <span>Select Picture</span>
                                                </p>
                                            </div>
                                        </div>
                                    </ChangeImage>
                                }
                                <Field className="py-3">
                                    <FieldLabel>Package Name</FieldLabel>
                                    <Input 
                                        type="text" 
                                        value={product.name}
                                        onChange={(e)=> updatePropertyField('name',e.target.value)}
                                    />
                                </Field>
                                <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6">
                                    <div className="col-span-full sm:col-span-3">
                                        <Field className="gap-2" >
                                            <FieldLabel>Select Currency</FieldLabel>
                                            <CurrencyDropdown 
                                                currency={product.currency} 
                                                currency_name={product.currency_name}
                                                onChange={(item)=> {
                                                    updatePropertyField('currency', item.symbol)
                                                    updatePropertyField('currency_name', item.currency_name)
                                                }} 
                                            />
                                        </Field>
                                    </div>
                                    <div className="col-span-full sm:col-span-3">
                                        <Field className="gap-2" >
                                            <FieldLabel>Package Price</FieldLabel>
                                            <Input type="text" value={product.price} placeholder="e.g 1000" onChange={(e)=> updatePropertyField('price', e.target.value)} />
                                        </Field>
                                    </div>
                                 </div> 
                                 <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6 py-4">
                                    <div className="col-span-full sm:col-span-3">
                                        <Field className="gap-2" >
                                            <FieldLabel>Start Date</FieldLabel>
                                            {<DatePicker value={product.additional_data.start_date} onChange={(value)=> updateAdditionalData('start_date', value)} />}
                                        </Field>
                                    </div>
                                    <div className="col-span-full sm:col-span-3">
                                        <Field className="gap-2" >
                                            <FieldLabel>End Date</FieldLabel>
                                            {<DatePicker value={product.additional_data.end_date} onChange={(value)=> updateAdditionalData('end_date', value)} />}
                                        </Field>
                                    </div>
                                 </div>

                                 <Field className="gap-2" >
                                    <FieldLabel>Tour/Event Duration</FieldLabel>
                                    <Input type="text" placeholder="e.g 1 Day, 2 Days, 6 Days etc" value={product.additional_data.duration} onChange={(e)=> updateAdditionalData('duration', e.target.value)} />
                                </Field>
                                <br />
                                <Field className="gap-2" >
                                    <FieldLabel>Tour Location</FieldLabel>
                                    <Input type="text" placeholder="e.g Nairobi, Lamu, Nanyuki etc" value={product.product_location} onChange={(e)=> updatePropertyField('product_location', e.target.value)} />
                                </Field>
                                 <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6 py-4">
                                    <div className="col-span-full sm:col-span-3">
                                        <Field className="gap-2" >
                                            <FieldLabel>Destination</FieldLabel>
                                            <LocationDropdown values={product} setFilters={updatePropertyField} />
                                        </Field> 
                                    </div>
                                    <div className="col-span-full sm:col-span-3">
                                        <Field className="gap-2" >
                                            <FieldLabel>Select Category</FieldLabel>
                                            <Categoriesdropdown 
                                                value={product.category} 
                                                handleSelect={(item)=> {
                                                    updatePropertyField('category_id', item.id)
                                                    updatePropertyField('category', item.name)
                                                }} 
                                            />
                                        </Field>
                                    </div>
                                 </div>
                                 <div>
                                    <Label>Package Snippet (A small description about this package)</Label>
                                    <TextInput maxLength="155" value={product.snippet} setValue={(newValue)=> updatePropertyField('snippet', newValue)} />
                                 </div>
                                 <div className="py-4">
                                    <Label>Detailed Package Description</Label>
                                    <QuillTextEditor  value={product.description} onChange={(value) => handleAddtext(value)} placeholder="Property description" />
                                  </div>
                                  <br />
                                  <div className="flex items-center gap-2 justify-between">
                                    <h6>Package Itinerary</h6>
                                    <AddItinerary />
                                  </div>
                                  <Separator className="my-4" />
                                  
                                  {product.features && product.features.length < 1 ? 
                                    <>
                                    <Empty>
                                        <EmptyHeader>
                                            <EmptyMedia variant="icon"><IconFolderCode /></EmptyMedia>
                                            <EmptyTitle>No Itinerary Yet</EmptyTitle>
                                            <EmptyDescription>
                                                You haven&apos;t added itinerary to this package
                                                Add the first piece of itinerary
                                            </EmptyDescription>
                                        </EmptyHeader>
                                        <EmptyContent className="flex-row justify-center gap-2">
                                            <AddItinerary  handleAdd={addItinerary} />
                                        </EmptyContent>
                                    </Empty> 
                                    </>
                                    :
                                    <>
                                        <Accordion
                                            type="single"
                                            collapsible
                                        >
                                            {product.features.map((item)=> (
                                                <AccordionItem key={item.title} value={item.title}>
                                                    <AccordionTrigger>{item.title}</AccordionTrigger>
                                                    <AccordionContent>
                                                        <div  dangerouslySetInnerHTML={{ __html: item.description }}  />
                                                        <Separator className="my-3" />
                                                        <div className="flex items-center gap-2 ">
                                                            <AddItinerary initialData={item} />
                                                            <Button type="button" variant="destructive" onClick={()=>removeFeature(id)}><IconTrash />Remove</Button>
                                                        </div>
                                                    </AccordionContent>
                                                </AccordionItem>
                                            ))}

                                        </Accordion>
                                    </>
                                  }
                                  <br />
                                  <div className="flex items-center gap-2 justify-between">
                                    <h6>Package Extras</h6>
                                    <AddExtras />
                                  </div>
                                  <Separator className="my-4" />
                                  {product.price_variants.length < 1 ? 
                                    <>
                                        <Empty>
                                            <EmptyHeader>
                                                <EmptyMedia variant="icon"><IconFolderCode /></EmptyMedia>
                                                <EmptyTitle>No Extras Yet</EmptyTitle>
                                                <EmptyDescription>
                                                    You haven&apos;t added extras to this package
                                                    Add the first extra
                                                </EmptyDescription>
                                            </EmptyHeader>
                                            <EmptyContent className="flex-row justify-center gap-2">
                                                <AddExtras  />
                                            </EmptyContent>
                                        </Empty>  
                                    </>
                                    :
                                    <>
                                        <div className="grid grid-cols-1 gap-2 py-4">
                                            {product.price_variants.map((item)=> (
                                                <div key={item.id} className="border border-blue-600 bg-white-light rounded-md p-3">
                                                    <h6>{item.title}</h6>
                                                    <Label>{product.currency || 'Ksh'} {item.price}</Label>
                                                    <Separator className="my-3" />
                                                    <div className="flex items-center gap-2">
                                                        <AddExtras initialData={item} />
                                                        <Button type="button" variant="destructive" onClick={()=>removeVariant(item.id, 'pricing_variant')}><IconTrash />Remove</Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                  }
                                  <div>
                                        <Label>
                                            Tags
                                            <p>Enter the features separated by Commas</p>
                                        </Label>
                                        <TagInput 
                                            tags={product.tags} 
                                            setTags={(newTags)=> {
                                                updatePropertyField('tags', newTags)
                                            }} 
                                            className='sm:min-w-[450px] py-2'
                                            placeholder="e.g Travel,Safari,Kenya,Africa etc "
                                           label="Package Tags" 
                                        /> 
                                 </div>
                                <br />
                                
                            </form>
                        </div>
                    </div>
                </div>
            </div> 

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