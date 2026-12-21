import { Button } from "@/components/ui/button";
import { IconEyeFilled } from '@tabler/icons-react';
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useState } from "react";
import axios from "@/lib/axios";
import Submitbtn from "@/components/reusable/submitbtn";

export default function HidePageModal({page, onClose}){
    const {siteid} = queryParamsStore.state
    const queryClient = useQueryClient()
    const [loading, setLoading] = useState(false)

    if (!page) return null;

    const isHiding = page.display;
    
    const handleDisplay = async()=> {
        try{
            setLoading(true);
            const url = `/api/v2/page/display/${page.id}?display=${!page.display}`;
            const {data} = await axios.patch(url);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                queryClient.invalidateQueries(['pages', {type:'main_page', belongs_to:'null', id:siteid}])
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
                {isHiding ? 'Hide Page' : 'Show Page'}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                {isHiding
                    ? `Hiding "${page.title}" will remove it from the site's navigation menu. Visitors won't be able to see it directly.`
                    : `Showing "${page.title}" will make it visible in your site's navigation menu.`}
                </p>
                <div className="mt-5 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                    Cancel
                </button>
                <Submitbtn text={isHiding ? 'Hide Page' : 'Show Page'} type="button" btnfn={handleDisplay} loading={loading} />
                
                </div>
            </div>
        </div>

        </>
    )
}