import { useSessionStorage } from '@mantine/hooks';
import { propertyOptions } from '@/lib/pagelinks';
import { useQuery } from '@tanstack/react-query';
import useQueryParams from '@/hooks/useSearchParams';
import { useEffect } from 'react';
import axios from '@/lib/axios';

export function usePropertyEditor() {
  const {params} = useQueryParams()
  const [property, setProperty, removeValue] = useSessionStorage({
    key: `property-editor-${params?.siteid}`,
    defaultValue: {
      image: null,
      category: '',
      location: '',
      type: '',
      location_id: '', 
      category_id: '',
      property_location:'',
      type_id: '',
      name: '',
      description: '',
      snippet: '',
      price: '',
      options: propertyOptions,
      pictures: [],
      features: [],
    },
  });

    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['SINGLE_PROPERTY', {id:params?.property_id}], 
        queryFn:async()=> {
          const {data} = await axios.get(`/api/v2/property/${params?.property_id}`)
          return data;
        },
        enabled:!!params?.property_id
    });

    useEffect(()=> {
        //removeValue()
        if(data){
            setProperty({
                image: data.picture,
                category: data.product_category,
                location: data.location,
                type: data.product_type,
                location_id: data.location_id,
                category_id: data.categoryID,
                property_location:data.product_location,
                type_id: data.type_id,
                name: data.name,
                description: data.description,
                snippet: data.meta_data ? data.meta_data.description : '',
                price: data.formatted_price,
                options: data.options,
                pictures: data.pictures,
                features: data.features,
            })
        }
    }, [data, params?.property_id])

  // --------------------------
  //  GENERAL FIELD UPDATER
  // --------------------------
  const updatePropertyField = (field, value) => {
    setProperty(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  // --------------------------
  //  PICTURES
  // --------------------------
  const addPicture = (pictureUrl) => {
    setProperty(prev => ({
      ...prev,
      pictures: [...prev.pictures, pictureUrl],
    }));
  };

  const removePicture = (picture) => {
    setProperty(prev => ({
      ...prev,
      pictures: prev.pictures.filter(p => p !== picture),
    }));
  };

  // --------------------------
  //  FEATURES
  // --------------------------
  const addFeature = (feature) => {
    setProperty(prev => ({
      ...prev,
      features: [...prev.features, feature],
    }));
  };

  const removeFeature = (feature) => {
    setProperty(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature),
    }));
  };

  // --------------------------
  //  UPDATE ITEM FIELD (options array)
  // --------------------------
  const updateItemField = (id, field, newValue) => {
    setProperty(prev => ({
      ...prev,
      options: prev.options.map(item =>
        item.id === id
          ? { ...item, [field]: newValue }
          : item
      ),
    })); 
  };

  return {
    property,
    setProperty,
    updatePropertyField,
    addPicture,
    removePicture,
    addFeature,
    removeFeature,
    updateItemField,
    removeValue
  };
}
