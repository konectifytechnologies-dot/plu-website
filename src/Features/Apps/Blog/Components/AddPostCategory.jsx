import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { IconPlus } from "@tabler/icons-react";
import Submitbtn from "@/components/reusable/submitbtn";
import { Label } from "@/components/ui/label";
import Notiflix from "notiflix";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger } from "@/components/ui/dialog";
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";
import { useDisclosure } from "@mantine/hooks";

export default function AddpostCategory({initialData}){
    const isEditMode = Boolean(initialData)
    const {params,updateParams, removeParams,} = useQueryParams();
    const queryClient = useQueryClient()
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState('');
    const [open, handlers] = useDisclosure(false);


    const uploadcategory = async()=> {
            try{
                setLoading(true)
                
                const sendParams = {
                    name,
                    featured:false,
                    image:'',
                    belongs_to:'blog',
                    app_id:params?.app_id ?? 'zGPpTrAEksM0FZBBLFkdJ'
                }
                const url = isEditMode ? `/api/v2/category/${initialData?.id}` : `/api/v2/category/${params?.siteid}`;
                const method = isEditMode ? 'patch' : 'post'
                const {data} = await axios({method, url, data:sendParams})
                console.log(data); 
                if(data.code === 3){
                    setLoading(false);
                    Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                }else{
                    Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                    queryClient.invalidateQueries(['BLOG_CATEGORIES', {id:params?.siteid, type:'blog'}])
                    setLoading(false)
                    updateParams({categoryid:data.data.id, category:data.data.name})
                    setName('')
                    handlers.toggle()
                }  
    
            }catch(error){
                console.log(error);
            }
        }
    return(
        <>
            <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <form>
                <DialogTrigger asChild>
                    <Button><IconPlus />Add  Category</Button>
                </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Add Article Category</DialogTitle>
                        <DialogDescription>
                            Add a new Article category
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label>Category Name</Label>
                            <Input  type="text" value={name} onChange={(e)=> setName(e.target.value)} />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Submitbtn text="Add category" type="button" btnfn={uploadcategory} fullwidth={false} loading={loading} />
                    </DialogFooter>
                    </DialogContent>
                </form>
            </Dialog>
        </>
    )
}