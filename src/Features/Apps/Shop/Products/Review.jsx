import { Rating, Loader } from "@mantine/core";
import { Button } from "@/components/ui/button";
import { ArrowsUpFromLine, Trash } from 'lucide-react';
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export default function Review({id, rating, onclose, productID, review, created_at, name, publish_status, query}){
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false)
    const handlepublish = async()=> {
        try{
            setLoading(true)
            const status = publish_status ? false : true;
            const url = `/api/shop/patch/product-review?id=${id}&status=${status}`;
            const res = await fetch(url, {
                method: 'POST',
                headers: {'content-type': 'application/json'}
            });
            const data = await res.json(); 
            console.log(data);
            if(data.code === 3){
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
            } else{
                setLoading(false);
                if(onclose){onclose()}
                queryClient.invalidateQueries(query)
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                 
                
            }

        }catch(error){
            Notiflix.Notify.success(`${error.message}`, {position: 'center-top'});
        }
    }
    return(
        <>
            <div className="border-b border-slate-200 py-4 my-2">
                <div className="pb-4">
                    <Rating defaultValue={rating} size="lg" />
                </div>
                <strong>{name}</strong>
                <p>{review}</p>
                <small className="py-4">{created_at}</small>
            </div>
            <Button 
                variant={publish_status ? 'destructive' : 'default'}
                type="button" 
                onClick={handlepublish} className="flex items-center gap-2"
            >
                {loading ?
                    <>
                        <span className="flex items-center gap-2">Loading <Loader type="dots" /></span>
                    </>
                    :
                    <>
                        {publish_status ? <Trash /> :<ArrowsUpFromLine />}
                        <span>{publish_status ? 'Remove' : 'Publish'}</span>
                    </>
                }
            </Button>
        </>
    )
}