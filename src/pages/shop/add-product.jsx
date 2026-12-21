import { useState, useEffect } from 'react';
import {Package, FileText,  RefreshCw, HardDrive } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Form, Formik } from 'formik';
import { ImagePickerModal } from '@/Features/Sections/Editor/Components/ImagePickerModal';
import { useMediaQuery } from '@mantine/hooks';
import { IconPhotoFilled, IconPhotoEdit, IconClick} from "@tabler/icons-react";
import { Button } from '@/components/ui/button';
import CurrencyDropdown from '@/components/reusable/currencydropdown';
import { Switch } from '@/components/ui/switch';
import TextInput from '@/components/ui/textinput';
import Categoriesdropdown from "@/components/reusable/categorydropdown";
import AddCategoryForm from '@/Features/Apps/Shop/Categories/AddCategoryForm';
import QuillTextEditor from '@/components/reusable/quilltexteditor';
import ProductPictures from '@/Features/Apps/Shop/Products/Productpictures';
import Productvariants from '@/Features/Apps/Shop/Products/AddProduct/ProductVariants';
import FileDropZone from '@/components/reusable/filedropzone';
import useQueryParams from '@/hooks/useSearchParams';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Notiflix from 'notiflix';
import { Spinner } from '@/components/ui/spinner';
import { Link } from 'react-router';

const ProductUploadPage = () => {
  const {params} = useQueryParams()
  const queryClient = useQueryClient()
  const isDesktop =  useMediaQuery('(min-width: 56.25em)');
  const [productType, setProductType] = useState('physical');
  const [picture, setPicture] = useState(null)
  const [attributes, setAttributes] = useState(null)
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    currency: 'KSh',
    currency_name:'Kenyan Shilling',
    price: '',
    salePrice:'',
    onSale:false,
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
    tags:[],
    custom_message:false,
    message_title:''
  });



  const handleSetFile = (file)=> {
    const pic = file.file_path ? file.file_path : file
    setPicture(pic) 
  } 
  

  const onUpdate = (data) => {
        console.log(data);
        //setResource({ file_link: data.file_path })
        setAttributes(data)
    }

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
                setFormData({
                category: data.product_category,
                category_id: data.categoryID,
                subcategory:data.product_subcategory,
                subcategory_id:data.subcategoryID,
                name: data.name,
                description: data.description,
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
                custom_message:data.custom_message,
                message_title:data.message_title ? data.message_title : '',
                tags:[],
                })
                setAttributes(data.file)
                setProductType(data.type)
                setPicture(data.picture)
            }
        },[params?.product_id, data])

  const handleSubmit = async(values, {resetForm}) => {
    setLoading(true)
    const product = {
      picture,
      name:values.name.trim(),
      product_type:productType,
      category_id:values.category_id,
      subcategory_id:values.subcategory_id,
      pictures:values.pictures,
      description:values.description,
      snippet:values.snippet,
      price:values.price,
      salePrice:values.salePrice,
      onSale:values.onSale,
      currency_name:values.currency_name.trim(),
      currency:values.currency.trim(),
      features:values.features,
      price_variants:values.price_variants,
      custom_message:values.custom_message,
      message_title:values.message_title,
      file_id:attributes ? attributes.id : '',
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
      if(!params?.product_id){
        setPicture(null)
        setAttributes(null)
      }
      setLoading(false)
      //if(params?.package_id){navigate(backUrl);}
    }
  };

  return (
    <div className="bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-figtree font-bold text-gray-900">
              {params?.product_id ? 'Edit Product' : 'Add New Product'}
            </h1>
            <p className="mt-1 font-figtree text-sm text-gray-500">
              {params?.product_id ? 'Edit this Product' : 'Create a new Product for your store.'}
            </p>
          </div>
        </div>

        {/* Type Switching Tabs */}
        <div className="bg-white rounded-lg shadow-sm p-1 mb-6 flex border border-gray-200">
          <button
            type="button"
            onClick={() => setProductType('physical')}
            className={cn('flex-1 text-gray-600 hover:text-gray-900 hover:bg-gray-50 flex cursor-pointer items-center justify-center gap-2 py-3 px-4 rounded-md font-medium text-sm transition-all', 
                productType === 'physical' &&  'bg-indigo-600 text-white shadow-sm'
            )}
          >
            <Package className="w-4 h-4" />
            Physical Product
          </button>
          <button
            type="button"
            onClick={() => setProductType('digital')}
            className={cn('flex-1 text-gray-600 hover:text-gray-900 hover:bg-gray-50 flex cursor-pointer items-center justify-center gap-2 py-3 px-4 rounded-md font-medium text-sm transition-all', 
                productType === 'digital' &&  'bg-indigo-600 text-white shadow-sm'
            )}
            
          >
            <FileText className="w-4 h-4" />
            Digital Product
          </button>
        </div>
        <Formik
          initialValues={formData}
          onSubmit={handleSubmit}
          enableReinitialize
                
        >
        {({submitForm,values,setFieldValue,touched,handleChange,handleBlur,isSubmitting})=> (
        <Form>
          {/* General Information */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900 border-b pb-3">Basic Information</h2>
            <div>
              {picture ? 
                <div className="relative h-[40vh] w-full">
                  <div className="absolute top-6 z-10 right-0 mx-4"><Button type="button" onClick={()=> setPicture(null)}><IconPhotoEdit />Change Image</Button></div>
                  <img src={picture} fill className="w-full h-full object-cover rounded-lg" alt="Article Cover Image"/>
                </div>
                  :
                <ImagePickerModal handleSelect={(file)=> handleSetFile(file)}>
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
                </ImagePickerModal>
              }
            </div>
            <div>
              <label className="block text-sm font-figtree font-medium text-gray-700 mb-1">Product Name</label>
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={productType === 'physical' ? "e.g., Wireless Headphones" : "e.g., E-Book: React Masterclass"}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div >
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Currency</label>
                  <CurrencyDropdown 
                    currency={values.currency} 
                    currency_name={values.currency_name}
                    onChange={(item)=> {
                      setFieldValue('currency', item.symbol)
                      setFieldValue('currency_name', item.currency_name)
                    }} 
                  />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price ({`${values.currency}`})</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-1 flex items-center text-gray-400">
                    {values.currency}
                  </span>
                  <input
                    type="text"
                    name="price"
                    inputMode="decimal"
                    value={values.price}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^\d.]/g, "");
                      setFieldValue("price", value);
                    }}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            <label 
              htmlFor="on-sale-toggle" 
              className={cn("flex cursor-pointer items-center justify-between rounded-lg border border-border bg-card p-4 shadow-sm",
                values.onSale && 'border border-blue-600 bg-blue-50'
              )}
            >
                <div className="space-y-0.5">
                  <h6 className="text-sm font-semibold text-foreground cursor-pointer">
                    Put Product on Sale
                  </h6>
                  <p className="text-xs text-muted-foreground">
                    Enable a promotional discount badge and sale pricing options.
                  </p>
                </div>

                <Switch
                  id="on-sale-toggle"
                  checked={values.onSale}
                  onCheckedChange={(checked) => {
                    setFieldValue('onSale', checked);
                  }}
                />
            </label>
            {values.onSale && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sale Price ({`${values.currency}`})</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    {values.currency}
                  </span>
                  <input
                    type="text"
                    name="salePrice"
                    inputMode="decimal"
                    value={values.salePrice}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^\d.]/g, "");
                      setFieldValue("salePrice", value);
                    }}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}       
            
            <div className="space-y-1.5 w-full">
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Category</label>
                <div className="flex flex-col items-start gap-2 w-full">
                  <Categoriesdropdown 
                    value={values.category} 
                    handleSelect={(item)=> {
                      console.log(item);
                      setFieldValue('category_id', item.id)
                      setFieldValue('category', item.name)
                    }} 
                  />
                  <AddCategoryForm 
                    handleSelect={(item)=> {
                      setFieldValue('category_id', item.id)
                      setFieldValue('category', item.name)
                    }} 
                  />
                </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <TextInput maxLength="155" value={values.snippet} setValue={(newValue)=> setFieldValue('snippet', newValue)} />
            </div>
            <div className="py-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
              <QuillTextEditor  value={values.description} onChange={(value) => setFieldValue('description', value)} placeholder="Property description" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border my-2 border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h2>
            <label 
              htmlFor="custom_message" 
              className={cn("flex cursor-pointer items-center justify-between rounded-lg border border-border bg-card p-4 shadow-sm",
                values.custom_message && 'border border-blue-600 bg-blue-50'
              )}
            >
                <div className="space-y-0.5">
                  <h6 className="text-sm font-semibold text-foreground cursor-pointer">
                    Add a Custom Message
                  </h6>
                  <p className="text-xs text-muted-foreground">
                    Add A section for customers to add a message to accompany their purshase e.g for gifts
                  </p>
                </div>

                <Switch
                  id="custom_message"
                  checked={values.custom_message}
                  onCheckedChange={(checked) => {
                    setFieldValue('custom_message', checked);
                  }}
                />
            </label>
            {values.custom_message && (
              <div className="py-2">
                  <label className="block text-sm font-figtree font-medium text-gray-700 mb-1">Message Title</label>
                  <input
                    type="text"
                    name="message_title"
                    value={values.message_title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g Gift card message"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
              </div>
            )}
          </div>
          

          {/* Media Section */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Product Images</h2>
              <ProductPictures 
                values={values}
                setFieldValue={setFieldValue}
                handleBlur={handleBlur}
                handleChange={handleChange}
              /> 
          </div>

          {/* Dynamic Section based on Product Type */}
          {productType === 'digital' && (
            <div className='my-2'>
              {attributes ? 
                <>
                <div className="rounded-lg border border-gray-200 bg-white p-4 transition-all">
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 min-w-0">
                            <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-2.5 text-indigo-600 shrink-0">
                                <FileText className="h-6 w-6" />
                            </div>
                            <div className="space-y-1 min-w-0">
                              <p className="text-sm font-semibold font-figtree text-gray-900 truncate">{attributes.original_name}</p>
                              <div className="flex font-figtree flex-wrap items-center gap-2 text-xs text-gray-500">
                                  <span className="inline-flex items-center gap-1 font-medium bg-gray-100 px-2 py-0.5 rounded text-gray-700 uppercase">
                                      {attributes.file_type}
                                  </span>
                                  <span>•</span>
                                  <span className="inline-flex items-center gap-1">
                                    <HardDrive className="h-3 w-3 text-gray-400" />
                                    {attributes.file_size} MB
                                  </span>
                                  <span>•</span>
                                  <span className="font-mono text-gray-400 text-[11px] truncate">
                                    {attributes.file_name}
                                  </span>
                              </div>
                            </div>
                        </div>
                        <div>
                          <button
                            type="button"
                            onClick={()=>setAttributes(null)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-600 bg-white border border-red-200 rounded-md hover:bg-red-50 shadow-sm transition-colors"
                          >
                              <RefreshCw className="h-3.5 w-3.5" />
                              Change File
                          </button>
                        </div>
                    </div>
                </div>
                </>
                :
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900 border-b pb-3">Digital Delivery</h2>
                  <FileDropZone onUpdate={onUpdate} initialFiles={[]} />
                </div>
              }
            </div>
          )}
          {productType === 'physical' && <Productvariants values={values} setFieldValue={setFieldValue} handleBlur={handleBlur} handleChange={handleChange} /> }

          {/* Submit Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Link
              to={`/shop/dashboard?siteid=${params.siteid}&app_id=${params.app_id}&label=products`}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Back To Products
            </Link>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {loading ? <span className='flex items-center gap-2'><Spinner /> Loading...</span> : 'Publish Product'}
            </button>
          </div>
        </Form>
          )}
        </Formik>
        
      </div>
    </div>
  );
};

export default ProductUploadPage;