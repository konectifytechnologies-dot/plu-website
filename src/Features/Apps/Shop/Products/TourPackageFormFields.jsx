//import { Field } from "formik";
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage";
import { Input } from "@/components/ui/input";
import {Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle} from "@/components/ui/field";
import DatePicker from "@/components/reusable/date-picker";
import LocationDropdown from "@/components/reusable/locationdropdown";
import Categoriesdropdown from "@/components/reusable/categorydropdown";
import { Label } from "@/components/ui/label";
import QuillTextEditor from "@/components/reusable/quilltexteditor";
import TextInput from "@/components/ui/textinput";
import { IconPhotoFilled, IconPhotoEdit, IconClick} from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";
import CurrencyDropdown from "@/components/reusable/currencydropdown";
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/reusable/taginput";
import Subcategoriesdropdown from "@/components/reusable/PropertiesDropdown";
import { Switch } from "@/components/ui/switch"
import AddCategoryForm from "../Categories/AddCategoryForm";
import PropertyTypesDropdown from "../../Properties/Components/PropertyTypesDropdown";


const TourPackageFormFields = ({values, title=null, setFieldValue, handleChange, handleBlur})=> {
    const isDesktop =  useMediaQuery('(min-width: 56.25em)');
    const isTour = title && title.includes('Tour');
    const isProperty = title && title.includes('Property');
    const handleSetFile = (file)=> {
        const pic = file.file_path ? file.file_path : file
        setFieldValue('picture', pic)
    } 

    return(
        <>
            <div>
                {values.picture ? 
                    <div className="relative h-[40vh] w-full">
                        <div className="absolute top-6 z-10 right-0 mx-4"><Button type="button" onClick={()=> setFieldValue('picture', null)}><IconPhotoEdit />Change Image</Button></div>
                        <img src={values.picture} fill className="w-full h-full object-cover rounded-lg" alt="Article Cover Image"/>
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
                    <FieldLabel>{title} Name</FieldLabel>
                    <Input 
                        type="text" 
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                </Field>
                <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6">
                    <div className="col-span-full sm:col-span-2">
                        <Field className="gap-2" >
                            <FieldLabel>Select Currency</FieldLabel>
                            <CurrencyDropdown 
                                currency={values.currency} 
                                currency_name={values.currency_name}
                                onChange={(item)=> {
                                    setFieldValue('currency', item.symbol)
                                    setFieldValue('currency_name', item.currency_name)
                                }} 
                            />
                        </Field>
                    </div>
                    <div className="col-span-full sm:col-span-2">
                        <Field className="gap-2" >
                            <FieldLabel>{title} Price</FieldLabel>
                            <Input
                                type="text"
                                name="price"
                                inputMode="decimal"
                                value={values.price}
                                onChange={(e) => {
                                    const value = e.target.value.replace(/[^\d.]/g, "");
                                    setFieldValue("price", value);
                                }}
                            /> 
                        </Field>
                    </div>
            
                    {isProperty && <div className="col-span-full sm:col-span-2">
                        <Field className="gap-2" >
                            <FieldLabel>Per (optional)</FieldLabel>
                            <Input
                                type="text"
                                name="price_per"
                                placeholder="e.g Per Month"
                                value={values.price_per}
                                onChange={(e) => {
                                    setFieldValue("price_per", e.target.value);
                                }}
                            /> 
                        </Field>
                    </div>}
                </div>
                 <FieldLabel htmlFor="switch-share" className="my-3">
                        <Field orientation="horizontal">
                        <FieldContent>
                            <FieldTitle>Is this {title ? title : 'Product'} on Sale</FieldTitle>
                            <FieldDescription>
                                Set this {title ? title : 'Product'} as on sale and set a sale price
                            </FieldDescription>
                        </FieldContent>
                        <Switch 
                            id="switch-share"
                            checked={values.onSale}
                            onCheckedChange={(checked) => {
                                setFieldValue('onSale', checked);
                            }}
                        />
                        </Field>
                </FieldLabel>
                {values.onSale && (
                    <Field className="gap-2" >
                        <FieldLabel>Sale Price</FieldLabel>
                        <Input
                            type="text"
                            name="salePrice"
                            inputMode="decimal"
                            value={values.salePrice}
                            onChange={(e) => {
                                const value = e.target.value.replace(/[^\d.]/g, "");
                                setFieldValue("salePrice", value);
                            }}
                        /> 
                    </Field>
                )}
                {isTour && <div className="grid grid-cols-1 w-full gap-x-4 gap-y-6 sm:grid-cols-6 py-4">
                    <div className="col-span-full sm:col-span-3">
                        <Field className="gap-2" >
                            <FieldLabel>Start Date</FieldLabel>
                            {<DatePicker value={values.start_date} onChange={(value)=> setFieldValue('start_date', value)} />}
                        </Field>
                    </div>
                    <div className="col-span-full sm:col-span-3">
                        <Field className="gap-2" >
                            <FieldLabel>End Date</FieldLabel>
                            {<DatePicker value={values.end_date} onChange={(value)=> setFieldValue('end_date', value)} />}
                        </Field>
                    </div>
                </div>}
                {isTour && <div className="gap-2" >
                    <FieldLabel>Tour/Event Duration</FieldLabel>
                    <Input 
                        type="text" 
                        name="tour_duration"
                        value={values.tour_duration}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g 2 days"
                    />
                </div>}
                 <br />
                {isTour || isProperty  && <Field className="gap-2" >
                    <FieldLabel>{title} Location</FieldLabel>
                    <Input 
                        type="text" 
                        name="tour_location"
                        value={values.tour_location}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g Naivasha, Nanyuki etc"
                    />
                </Field>}
                <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-6 py-4">
                        {isTour || isProperty && <div className="col-span-full sm:col-span-3">
                            {<Field className="gap-2" >
                                <FieldLabel>{isProperty ? 'Location' : 'Destination'}</FieldLabel>
                                <LocationDropdown 
                                    value={values.location} 
                                    handleSelect={(item)=> {
                                        setFieldValue('location_id', item.value)
                                        setFieldValue('location', item.label)
                                    }} 
                                />
                            </Field>}
                        </div>}
                        <div className="col-span-full sm:col-span-3">
                                <Field className="gap-2 py-2" >
                                <FieldLabel>Select Category</FieldLabel>
                                    <Categoriesdropdown 
                                        value={values.category} 
                                        handleSelect={(item)=> {
                                            setFieldValue('category_id', item.id)
                                            setFieldValue('category', item.name)
                                        }} 
                                    />
                                </Field>
                                   <AddCategoryForm 
                                        handleSelect={(item)=> {
                                            setFieldValue('category_id', item.id)
                                            setFieldValue('category', item.name)
                                        }} 
                                   />
                        </div>
                        {!isTour || !isProperty && <div className="col-span-full sm:col-span-3">
                                <Field className="gap-2" >
                                <FieldLabel>Select Subcategory</FieldLabel>
                                    <Subcategoriesdropdown 
                                        value={values.subcategory} 
                                        category={values.category_id}
                                        handleSelect={(item)=> {
                                            setFieldValue('subcategory_id', item.id)
                                            setFieldValue('subcategory', item.name)
                                        }} 
                                />
                                </Field>
                        </div>}
                </div> 
                {isProperty && 
                <div className="py-2">
                    <Field className="gap-2" >
                        <FieldLabel>Select Property Type</FieldLabel>
                            <PropertyTypesDropdown 
                                    type={values.type}
                                    handleSelect={(item)=> {
                                        setFieldValue('type_id', item.id)
                                        setFieldValue('type', item.name)
                                }} 
                            />
                    </Field>
                </div>}
                <div className="py-4">
                    <Label>{title} Snippet (A small description about this {title})</Label>
                    <TextInput maxLength="155" value={values.snippet} setValue={(newValue)=> setFieldValue('snippet', newValue)} />
                </div>
                <div className="py-4">
                    <Label>Detailed {title} Description</Label>
                    <QuillTextEditor  value={values.description} onChange={(value) => setFieldValue('description', value)} placeholder="Property description" />
                </div>
                {isTour || isProperty && <div className="py-3">
                    <label className="grid grid-cols-1 gap-1">
                        <h6 className="font-bebas text-primary font-base">{isProperty ? 'Property Features' : 'Tags'}</h6>
                        <p className="font-figtree text-muted-foreground text-base">
                            Enter {isProperty ? 'Features' : 'Tags'} separated by Commas
                        </p>
                    </label>
                    <TagInput 
                        tags={values.tags} 
                        setTags={(newTags)=> {
                          setFieldValue('tags', newTags)
                        }} 
                        className='sm:min-w-112.5 py-2'
                        placeholder={isProperty ? "Ample Parking, Spacious Rooms,etc" : "e.g Travel,Safari,Kenya,Africa etc"}
                        label={isProperty ? 'Features' : 'Tags'} 
                    /> 
                    {isProperty && ( 
                        <div className="w-full py-3">
                            <label>Enter A valid Google Map Embed Link</label>
                            <textarea
                                value={values.google_map_url}
                                rows={8}
                                className="w-full rounded-lg border p-4"
                                onChange={(e) => setFieldValue('google_map_url', e.target.value)}
                                onKeyDown={(e)=> {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        setFieldValue('google_map_url', e.target.value)
                                    }
                                }}  
                            />
                        </div>
                    )}
                </div> }                 
            </div>
        </>
    )
}

export default TourPackageFormFields;