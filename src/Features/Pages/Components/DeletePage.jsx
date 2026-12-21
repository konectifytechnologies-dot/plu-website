import { queryParamsStore } from "@/stores/queryParamsStore"
import Notiflix from "notiflix"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import Submitbtn from "@/components/reusable/submitbtn"
import { useDisclosure } from "@mantine/hooks"
import axios from "@/lib/axios"

export default function DeletePage({page, onClose}){
    const {siteid} = queryParamsStore.state
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false)
    const query =['WEBSITE_PAGES', {type:'main_page', belongs_to:'null', id:siteid}]
    const [open, handlers] = useDisclosure(false)

    const handleDelete = async()=> {
        try{
            setLoading(true);
            const url = `/api/v2/page/${page.id}`
            const {data} = await axios.delete(url);
            console.log(data);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                queryClient.invalidateQueries(query)
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setLoading(false);
                onClose()
            }

        }catch(error){
            console.log(error.message)
        }
    }

    return(
        <>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Delete Page
                </h3>
                <p className="text-sm text-gray-500 mb-4 font-figtree">
                    Are you Sure You want to delete the <strong>{page.title}</strong> page? This action cannot be reversed
                </p>
                <div className="mt-5 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <Submitbtn text="Delete Page" type="button" btnfn={handleDelete} loading={loading} />
                    </div>
                </div>
        </div>
        </>
    )
}