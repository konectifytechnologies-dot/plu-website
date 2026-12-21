import { useSessionStorage } from '@mantine/hooks';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import axios from '@/lib/axios';
import useQueryParams from '@/hooks/useSearchParams';


export function useProductEditor() {
  const {params} = useQueryParams()
  const [product, setProduct, removeValue] = useSessionStorage({
    key: `property-editor-${params?.siteid}`,
    defaultValue: {
      picture: null,
      category: '',
      subcategory: '',
      offer: '',
      collection:'', 
      category_id: null,
      subcategory_id:'',
      offer_id: '',
      collection_id:'',
      name: '',
      snippet:'',
      description: '',
      featuredCategory: false,
      price: '',
      onSale:false,
      salePrice:0,
      options: [],
      pictures: [],
      variants: [],
      features:[],
      pricing_variants:[],
      tags:[]
    },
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
        if(data){
            setProduct({
                picture: data.picture,
                category: data.product_category,
                subcategory: data.product_subcategory,
                offer: data.offer ? data.offer : '',
                collection:'', 
                category_id: data.categoryID,
                subcategory_id:data.subcategoryID,
                offer_id: data.offerID,
                collection_id:data.collectionsID,
                name: data.name,
                snippet:data.snippet,
                description: data.description,
                featuredCategory: false,
                price: data.price,
                onSale:data.onSale || false,
                salePrice:data.salePrice ? data.salePrice : 0,
                options: data.options ? data.options : [],
                pictures: data.pictures,
                variants: data.product_variants,
                features:data.features,
                pricing_variants:data.price_variants,
                tags:data.tags
            })
        }
    }, [data, params?.product_id])

  // --------------------------
  //  GENERAL FIELD UPDATER
  // --------------------------
  const updatePropertyField = (field, value) => {
    setProduct(prev => ({
      ...prev,
      [field]: value,
    }));
  };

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
    removeValue
  };
}
