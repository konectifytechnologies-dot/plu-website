import { useSessionStorage } from '@mantine/hooks';
import axios from '@/lib/axios';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useDidUpdate } from '@mantine/hooks';
import useQueryParams from '@/hooks/useSearchParams';
import { useEffect } from 'react';


export function useToursEditor() {
  const {params} = useQueryParams()
  //const {package_id} = router.query;
  //const {siteid} = queryParamsStore.state
  const [product, setProduct, removeValue] = useSessionStorage({
    key: `tour-editor-${params?.siteid}`,
    defaultValue: {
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
      product_features:[],
      tags:[],
      additional_data: {
        start_date:null,
        end_date:null,
        start_location:null,
        end_location:null,
        duration:null
      }
    },
  });

    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['TOUR_PACKAGE', {id:params?.package_id}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/single/product/${params?.package_id}`)
            return data;
        },
        enabled:!!params?.package_id
    });

    useEffect(()=> {
      if(!params?.package_id){
        removeValue()
      }
    },[params])

    useEffect(()=> {  
        if(data && params?.package_id){
            setProduct({
              picture: data.picture,
              category: data.product_category,
              category_id: data.categoryID,
              location:data.location,
             location_id:data.location_id,
             product_location: data.product_location,
             name: data.name,
            description: data.description,
            //product_features:data.product_options,
                        snippet:data.snippet,
                        currency_name:data.currency_name,
                        currency:data.currency,
                        price: data.formatted_price,
                        pictures: data.pictures ? data.pictures : [],
                        features:data.product_options,
                        price_variants:data.price_variants,
                        tags:data.tags,
                        additional_data: data.additional_data
            })
        }
    }, [data, params?.package_id])

  // --------------------------
  //  GENERAL FIELD UPDATER
  // --------------------------
  const updatePropertyField = (field, value) => {
    setProduct(prev => ({
      ...prev,
      [field]: value,
    }));
  };

const updateAdditionalData = (key,value) => {
  setProduct((prev) => ({
    ...prev,
    additional_data: {
      ...prev.additional_data,
      [key]: value,
    },
  }))
}

  // --------------------------
  //  PICTURES
  // --------------------------
  const addPicture = (pictureUrl) => {
    setProduct(prev => ({
      ...prev,
      pictures: [...prev.pictures, pictureUrl],
    }));
  };

  const removePicture = (picture) => {
    setProduct(prev => ({
      ...prev,
      pictures: prev.pictures.filter(p => p !== picture),
    }));
  };

  // --------------------------
  //  FEATURES
  // --------------------------
  const addFeature = (feature) => {
    setProduct(prev => ({
      ...prev,
      features: [...prev.features, feature],
    }));
  };

  const updateFeature = (id, updatedFeature) => {
    setProduct(prev => ({
      ...prev,
      features: prev.features.map(feature =>
        feature.id === id
          ? { ...feature, ...updatedFeature }
          : feature
      ),
    }));
  };

  const removeFeature = (feature) => {
    setProduct(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature),
    }));
  };

  // --------------------------
  //  UPDATE ITEM FIELD (options array)
  // --------------------------
  const addVariant = (variant, type) => {
    setProduct(prev => ({
      ...prev,
      [type]: [...prev[type], variant],
    }));
  };



  const removeVariants = (id, type) => {
    setProduct(prev => ({
      ...prev,
      [type]: prev[type].filter(v => v.id !== id),
    }));
  };



    const updateVariants = (id, type, updates) => {
        setProduct(prev => ({
            ...prev,
            [type]: prev[type].map(v =>
                v.id === id
                ? { ...v, ...updates }
                : v
            )
        }))
    };

  const updatePricingVariants = (id, field, newValue) => {
    setProduct(prev => ({
      ...prev,
      variants: prev.options.map(item =>
        item.id === id
          ? { ...item, [field]: newValue }
          : item
      ),
    })); 
  };

  

  return {
    product,
    setProduct,
    updatePropertyField,
    addPicture,
    removePicture,
    addFeature,
    removeFeature,
    updateVariants,
    updatePricingVariants,
    addVariant,
    removeVariants,
    updateAdditionalData,
    updateFeature,
    removeValue
  };
}
