import { useDisclosure } from "@mantine/hooks"
import { PanelTopOpen } from 'lucide-react';
import { useSearchParams } from "react-router";
import { Dialog, DialogTrigger, DialogTitle, DialogDescription, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/reusable/taginput";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import Submitbtn from "@/components/reusable/submitbtn";
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";
import axios from "@/lib/axios";


export default function AddPageDropdown({parentPage, onClose}){
    const queryClient = useQueryClient()
    const [router] = useSearchParams();
    const siteid = router.get('siteid');
    const [subpages, setSubPages] = useState([])
    const [loading, setLoading] = useState(false);

    const addDropdown = async()=> {
        try{
            if(subpages.length < 1){
                Notiflix.Notify.failure(`The pages field cannot be empty, enter a list of pages serparated by commas`, {position:'center-top'})
            }
            setLoading(true)
            const url = `/api/v2/website/page/subpages/${parentPage.id}`
            const params = {
                pages:subpages.join(',')
            }
            const {data} = await axios.patch(url, params)
            console.log(data); 
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'})
                onClose()
                queryClient.invalidateQueries(['WEBSITE_PAGES', {type:'main_page', belongs_to:null, id:siteid}]);
            }

        }catch(error){
            console.log(error.message)
        }
    }

    return(
        <>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Add Subpage / Dropdown</h3>
                <p className="text-sm text-gray-500 mb-4">
                Create a new sub-page item inside <span className="font-medium text-gray-700">"{parentPage.title}". Separated By Commas e.g Gallery,Resources, etc</span>.
                </p> 
              
                     <TagInput 
                        tags={subpages} 
                        setTags={(newTags)=> {
                            setSubPages(newTags)
                        }} 
                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        placeholder="e.g About us, Our team, etc"
                        label="Sub-pages" 
                    /> 
                <div className="mt-5 flex justify-end gap-3">
                    <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                    Cancel
                    </button>
                    <Submitbtn text="Add Sub-pages" loading={loading} type="button" btnfn={addDropdown} />
                </div>
            </div>
        </div>
        </>
    )
}