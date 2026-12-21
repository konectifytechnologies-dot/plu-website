import { useMutation, useQueryClient } from "@tanstack/react-query"
import Submitbtn from "@/components/reusable/submitbtn"
import { Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useDisclosure, useSetState } from "@mantine/hooks"
import { Button } from "@/components/ui/button"
import Notiflix from "notiflix"
import { Label } from "@/components/ui/label"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { IconPlus, IconPencil } from "@tabler/icons-react"
import { useState } from "react" 
import Categoriesdropdown from "@/components/reusable/categorydropdown"
import useQueryParams from "@/hooks/useSearchParams"
import axios from "@/lib/axios"
import CustomModal from "@/components/reusable/custom-modal"
import { ImagePickerModal } from "@/Features/Sections/Editor/Components/ImagePickerModal"




export default function AddSubcategory({initialData}){
    const isEditMode = Boolean(initialData)
    const {params} = useQueryParams();
    const [open, handlers] = useDisclosure(false);
    const queryClient = useQueryClient();
    const [category, setCategory] = useSetState({
        name:isEditMode ? initialData.category : '',
        id:isEditMode ? initialData.categoryID : ''
    })
    const [file, setFile]  = useState(isEditMode ? initialData.picture : null)
    const [name, setName] = useState(isEditMode ? initialData.name : '')
    const [loading, setLoading] = useState(false);
    const btn_text = isEditMode ? 'Save Changes' : 'Add Subcategory'

    const handleSelect = (item) => {
        console.log(item);
        setCategory({name:item.name, id:item.id})
    }

    const handleSetFile = (file)=> {
        const pic = file.file_path ? file.file_path : file
        setFile(pic)
    }

   async function subcategoryMutation(){
    try{
        setLoading(true)
        const sendParams = {
            name, 
            category_id:category.id, 
            picture:file,
            category
        }
        console.log(params);
        const url = isEditMode ? `/api/v2/subcategories/edit/${initialData.id}` : `/api/v2/subcategories/create/${params?.siteid}`
        const method = isEditMode ? 'patch' : 'post'
        const {data} = await axios({method, url, data:sendParams})
        console.log(data);
        if(data.code === 3){
            setLoading(false)
            Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
        } else{
            !isEditMode && setFile(null);
            Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
            queryClient.invalidateQueries(['WEBSITE_SUBCATEGORIES', 
                {
                    id:params?.siteid, 
                    page:params?.count ? params?.count : 1, 
                    term:params?.search_query ? params?.search_query : null,
                    category:params?.category ? params?.category : null
                }
            ])
            setLoading(false)
        }

    }catch(error){
        return error.message;
    }
}
    return(
        <>
        <Button type="button" onClick={()=>handlers.toggle()}>
            {isEditMode ? <IconPencil /> : <IconPlus />} 
            {isEditMode ? 'Edit Sub-Category' : 'Add Sub-Category'}
        </Button>
        <CustomModal isOpen={open} onClose={()=>handlers.close()}>
        <form encType="multipart/form-data">
            {file && <img src={file} className="w-full h-auto min-h-[20vh] max-h-[20vh] object-cover my-4" />}
            <div className="flex flex-col gap-2">
                <Label>Category Picture</Label>
                <ImagePickerModal handleSelect={(img)=> handleSetFile(img)} >
                    <Button type="button" className="w-fit" size="lg">{isEditMode ? 'Change Picture' : 'Select Picture'} <IconPlus /></Button>
                </ImagePickerModal>
            </div>
            <div className="py-4">
                <label htmlFor="name">Subcategory Name</label>
                <Input id="name" value={name} onChange={(e)=>setName(e.target.value)} />
            </div>
            <div className="py-4">
                <Label>Main Category</Label>
                <Categoriesdropdown handleSelect={handleSelect} value={category.name} appid={params?.app_id || null} />
            </div>
            <Submitbtn text={btn_text} type="button" btnfn={subcategoryMutation} fullwidth={false} size="md" icon={<Plus />} loading={loading} />
        </form>
        </CustomModal>
        </>
    )
}