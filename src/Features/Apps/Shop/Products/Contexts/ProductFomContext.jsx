import { createContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import Notiflix from "notiflix";
import { useInputState, useSetState, useListState } from "@mantine/hooks";
import { useDidUpdate } from "@mantine/hooks";
import { useFormik } from "formik";
import { updateRouterQuery } from "@/utils/utilFns";
import { sendImageData, sendFormData } from "@/utils/utilFns";
import { getproduct } from "@/utils/utilFns";
import links from "@/utils/globalinks";
import { useQueryState } from "nuqs";




export const ProductFormContext = createContext(null);

export default function ProductFormContextProvider({children}){
    const router = useRouter();
    const queryClient = useQueryClient();
    const {isFeaturedHome, isFeaturedCat, selectedcat, isOnSale, subcategoryID,categoryID, productID} = router.query;
    const [variants, handlers] = useListState([]);
    const[priceVariants, priceHandlers] = useListState([])
    const[productFeatures, featuresHandlers] = useListState([]);
    const [content, setContent] = useState('')
    const [file, setFile] = useSetState({file:false, imageUrl:null})
    const [tags, setTags] = useState([])
  

    const {data:product, isLoading, isError, error} = useQuery({
        queryKey:['single-product', {id:productID}], 
        queryFn:getproduct,
        initialData:()=>{
            return queryClient.getQueryData(['single-product,', {id:productID}]);
        },
        enabled: !!productID 
    });



    const [featured, setFeatured]= useSetState({
        home:isFeaturedHome === 'true' ? true : false, 
        category:isFeaturedCat === 'true' ? true : false
    })

    useDidUpdate(()=> {
        const query = {...router.query, isFeaturedHome:featured.home, isFeaturedCat:featured.category}
        updateRouterQuery(query, router)
    },[featured])

    async function addproduct(values) {
        try{
            const img = file.file && await sendImageData(file.file)
            const params = { 
                name:values.name,
                catID:categoryID,
                subID:subcategoryID,
                image:file.file ? img.picture : product.picture,
                price:values.price,
                onSale:Boolean(isOnSale),
                salePrice:values.salePrice,
                fhome:Boolean(isFeaturedHome),
                fcat:Boolean(isFeaturedCat),
                description:content,
                options:variants,
                tags:tags.join(','),
                price_variants:priceVariants,
                product_features:productFeatures
            }
            const url = productID ? `/api/shop/patch/product?id=${productID}` : '/api/shop/post/product'
            const data = await sendFormData(params, url, 'POST');
            return data;
        }catch(error){
            return error.message;
        }
    }

    const {mutateAsync: addproductMutation, isPending} = useMutation({
        mutationFn:(values)=>addproduct(values),
        onSuccess:(data)=> {
            console.log(data); 
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
            } else{
                if(productID === undefined){
                    const query = {...router.query, isFeaturedHome:false, isFeaturedCat:false}
                    updateRouterQuery(query, router)
                    formik.resetForm(); 
                    setFile({file:null, imageUrl:null});
                    handlers.setState([])
                    priceHandlers.setState([])
                    featuresHandlers.setState([])
                    setTags([])
                    setContent('')
                }
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                 
                
            }
        }
    })

    const formik = useFormik({
        initialValues:{
            name: "",
            price: 0,
            salePrice: 0,
            tags: '',
            offer:null,
            collection:null
        },
        onSubmit: addproductMutation
    })
    

    useEffect(()=> {
        if(product){
            setTags(product.tags)
            setContent(product.description)
            setFile({file:false, imageUrl:links.IMG_URL + product.picture})
            formik.setFieldValue('name', product.name)
            formik.setFieldValue('price', product.price)
            formik.setFieldValue('salePrice', product.salePrice)
            if(product.product_variants.length >= 1){
                handlers.setState(product.product_variants)
            }
        }else{
            //setContent('Your product description goes here')
        }
    },[product])

    const updatevariant = async(variant)=> {
        try{
            const res = await sendFormData({product_id:variant.productID, label:variant.label, options:variant.options}, `/api/shop/patch/productvariant?id=${variant.id}`, 'POST' )
            return res;

        }catch(error){
            return {error:error.message, code:3}
        }
    }

    const removevariant = async(variant)=> {
        try{
            const res = await sendFormData(variant, `/api/shop/delete/productvariant?id=${variant.id}`, 'POST' )
            return res;
        }catch(error){
            return {error:error.message, code:3}
        }
    }

    const contextValues = {
        formik,
        featured,
        setFeatured, 
        tags,
        setTags,
        file,
        setFile,
        content,
        setContent,
        variants,
        handlers,
        isPending,
        removevariant,
        updatevariant,
        priceVariants, 
        priceHandlers,
        productFeatures, 
        featuresHandlers
    }
    return(
        <ProductFormContext.Provider value={contextValues}>{children}</ProductFormContext.Provider>
    )
}