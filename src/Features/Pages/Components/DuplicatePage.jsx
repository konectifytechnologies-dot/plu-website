import { queryParamsStore } from "@/stores/queryParamsStore";
import axios from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import Submitbtn from "@/components/reusable/submitbtn";
import { useState } from "react";
import { useSnapshot } from "valtio";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router";
import Notiflix from "notiflix";



export default function DuplicatePage({page, onClose}){
    const navigate = useNavigate();
    const params = useSnapshot(queryParamsStore)
    const {siteid, name} = params?.state
    const [pageName, setPageName] = useState('')
    const [loading, setLoading] = useState(false);

    const handleDuplicate = async()=> {
        try{
            setLoading(true)
            const url = `/api/v2/duplicate/page/${page.id}`
            const params = {name:pageName}
            const {data}= await axios.post(url, params);
            console.log(data);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                navigate(`/editor?siteid=${siteid}&page=${data.page.id}&name=${name}&pagename=${data.page.title}`)
            }
        }catch(error){
            console.log(error);
        }
    }
   
    return(
        <>
           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                       <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl border border-gray-100">
                           <h3 className="text-lg font-semibold text-gray-900 mb-2">Add Subpage / Dropdown</h3>
                           <p className="text-sm text-gray-500 mb-4">
                            Create a duplicate page from <span className="font-medium text-gray-700">"{page.title}"</span>.
                           </p> 
                         <div>
                            <Label className="font-figtree">Give Your New Page A Name</Label>
                            <input
                                type="text"
                                placeholder="e.g. Portfolio"
                                value={pageName}
                                onChange={(e) => setPageName(e.target.value)}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                autoFocus
                            />
                         </div>
                           <div className="mt-5 flex justify-end gap-3">
                               <button
                               type="button"
                               onClick={onClose}
                               className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                               >
                               Cancel
                               </button>
                               <Submitbtn text="Add Duplicate Page" loading={loading} type="button" btnfn={handleDuplicate} />
                           </div>
                       </div>
                   </div> 
                
            
        </>
    )
}