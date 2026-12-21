import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";
import axios from "@/lib/axios";
import useQueryParams from "@/hooks/useSearchParams";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Notiflix from "notiflix";

export default function PaymentIntegrationToggle({method}){
    const isActive = method.active;
    const {params} = useQueryParams()
    const queryClient = useQueryClient();
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const handleActive = async()=> {
        try{
            setLoading(false);
            const url = `/api/v2/shop/payment_integration/status/${method.id}`
            const sendData = {
                active: !isActive
            }
            const {data} = await axios.patch(url, sendData);
            if(data.code === 3){
                setLoading(false)
                setError(data.error)
            }else{
                setLoading(false)
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                queryClient.invalidateQueries(['PAYMENT_METHODS', {id:params?.siteid}])
            }
        }catch(error){
            console.log(error);
        }
    }
    return(
        <>
            <Button type="button" variant={loading ? 'outline' : (isActive ? 'destructive' : 'default')} onClick={handleActive}>
                {loading ? <><Spinner className="text-primary" />Loading.. </>: <>{isActive ? 'Deactivate' : 'Activate'}</>}
            </Button>
        </>
    )
}