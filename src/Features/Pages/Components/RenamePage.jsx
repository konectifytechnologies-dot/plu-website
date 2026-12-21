import Notiflix from "notiflix";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { useDisclosure } from "@mantine/hooks";
import { SquarePen , Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogTitle, DialogDescription, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Submitbtn from "@/components/reusable/submitbtn";
import { useFormik } from "formik";
import axios from "@/lib/axios";



export default function RenamePageModal({page, onClose}){
    const queryClient = useQueryClient() 
    const [router] = useSearchParams();
    const siteid = router.get('siteid');
    const {id, metadescription, meta_img, title, type, has_dropdown} = page;
    const [opened, handlers] = useDisclosure(false);
    const url = `/api/v2/page/edit/${id}`

   

    const {mutateAsync:editPageMutation, isPending} = useMutation({
        mutationFn: async (values) => {
            const {data} = await axios.patch(url, { title: values.name });
            return data; // ✅ return only the data
        },
        onSuccess:(data)=>{ 
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
            }else{
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                onClose()
                queryClient.invalidateQueries(['WEBSITE_PAGES', {type:'main_page', belongs_to:null, id:siteid}]);
            }
        }
    })

    const formik = useFormik({
        initialValues:{name:title},
        onSubmit:editPageMutation
    });
    
    return(
        <>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Rename Page</h3>
                <p className="text-sm text-gray-500 mb-4">
                    Enter a new display title for <span className="font-medium text-gray-700">"{page.title}"</span>.
                </p>
                <form action="#" onSubmit={formik.handleSubmit} >
                <input
                    type="text"
                    value={formik.values.name} 
                    {...formik.getFieldProps('name')}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    autoFocus
                />
                <div className="mt-5 flex justify-end gap-3">
                    <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                    Cancel
                    </button>
                    <Submitbtn text="Save Changes" type="submit"  loading={isPending} />
                </div>
                </form>
            </div>
        </div>
        </>
    )
}