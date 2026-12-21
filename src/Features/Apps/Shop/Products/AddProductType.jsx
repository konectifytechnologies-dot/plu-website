import { Button } from "@/components/ui/button"
import { IconPencil, IconPlus } from "@tabler/icons-react"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useDisclosure, useToggle } from "@mantine/hooks"
import { Input } from "@/components/ui/input"
import Submitbtn from "@/components/reusable/submitbtn"
import { useQueryClient } from "@tanstack/react-query"
import Notiflix from "notiflix"
import { useSnapshot } from "valtio"
import axios from "@/lib/axios"
import useQueryParams from "@/hooks/useSearchParams"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


export default function AddProductType({label, initialData}){
    const isEditMode = Boolean(initialData)
    const {params,updateParams, removeParams,} = useQueryParams();
    const queryClient = useQueryClient();
    const [file, setFile] = useState(isEditMode ? initialData.picture : '')
    const [name, setName] = useState(isEditMode ? initialData.name : '')
    const [loading, setLoading] = useState(false);
    const [open, toggle] = useToggle([false, true])
    const [opened, handlers] = useDisclosure(false);
    
    const btn_text = isEditMode ? 'Save Changes' : `Add ${label}`;

    const addnew = async()=> {
        try{
            setLoading(true)
            const sendParams = {
                name,
                picture:file
            }
            const url = isEditMode ? `/api/v2/products/type/${initialData.id}` :`/api/v2/products/type/${params?.siteid}`;
            const method = isEditMode ? 'patch' : 'post';
            const {data} = await axios({method, url, data:sendParams})
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top', timeout:5000});
            }else{ 
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                !isEditMode && setName('');
                !isEditMode && setFile(null)
                queryClient.invalidateQueries(['PRODUCT_TYPES,', {id:params?.siteid}])
            } 

        }catch(error){
            console.log(error.message)
        }
    }

    return(
        <>
            <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button type="button"><IconPlus />Add {label}</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-300">
                    <DialogHeader>
                        <DialogTitle className="font-bebas text-base font-medium">Add A New Service</DialogTitle>
                        <DialogDescription className="font-figtree text-sm font-medium">Add a New service, area of practice or program</DialogDescription>
                    </DialogHeader>
                        <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                        <form action="">
                            {file && <img src={file} className="w-full h-auto min-h-[20vh] max-h-[20vh] object-cover my-4" />}
                            <div className="flex flex-col gap-2">
                                <Label>Picture</Label>
                                <ChangeImage handleSelect={(img)=> setFile(img.file_path)} >
                                    <Button type="button" className="w-fit" size="lg">Select Picture <IconPlus /></Button>
                                </ChangeImage>
                            </div>
                            <div className="py-4">
                                <Label>Name</Label>
                                <Input type="text" value={name} onChange={(e)=> setName(e.target.value)} />
                            </div>              
                        </form>
                        </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Close</Button>
                        </DialogClose>
                        <Submitbtn text={btn_text}  type="button" btnfn={addnew} loading={loading} /> 
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            
        </>
    )
}