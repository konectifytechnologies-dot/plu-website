import axios from "@/lib/axios"
import { ChevronRight } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import Notiflix from "notiflix"

export default function MarkAsFulfilled({id, query}){
    const [loading, setLoading] = useState(false)
    const queryClient = useQueryClient()

    const handleFullfiled = async()=> {
        try{
            setLoading(true)
            const {data} = await axios.patch(`/api/v2/order/fulfilled/${id}`);
            if (data.code === 3) {
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                //setError(data.error);
            }else {
                Notiflix.Notify.success(data.message || 'Marked as Fullfilled  successfully.', {
                    position: 'center-top',
                });
                queryClient.invalidateQueries(query);
                setLoading(false);
            }

        }catch(error){
            console.log(error)
        }
    }
    return(
        <>
            <button
                type="button"
                onClick={handleFullfiled}
                className="text-sm font-bold cursor-pointer bg-slate-900 text-white px-3.5 py-2 rounded-xl hover:bg-slate-800 transition flex items-center gap-1"
            >
                {loading ? <span><Spinner />Loading...</span> : <>Fulfill Order<ChevronRight className="w-3.5 h-3.5" /></>}
            </button>
        </>
    )
}