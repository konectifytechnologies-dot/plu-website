import {  Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { IconPlus } from "@tabler/icons-react"
import { useRouter } from "next/router"
import { Input } from "@/components/ui/input"
import { useInputState, useDisclosure } from "@mantine/hooks"
import { sendFormData } from "@/utils/utilFns"
import Submitbtn from "@/components/reusable/submitbtn"
import { Label } from "@/components/ui/label"
import Notiflix from "notiflix"
import { useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import useQueryParams from "@/hooks/useSearchParams"

export default function AddResourceCategory(){
    const {params} = useQueryParams()
    const queryClient = useQueryClient()
    //const {siteid} = router.query;
    const [name, setName] = useInputState('')
    const [opened, handlers] = useDisclosure(false);
    const [loading, setLoading] = useState(false)

    const addCategory = async()=> {
        try{
            setLoading(true)
            const url = `/api/shop/post/category?id=${params?.siteid}`;
            const params = {
                name,
                featured:false,
                image:'',
                belongs_to:'resources'
            }
            const data = await sendFormData(params, url, 'POST')
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                queryClient.invalidateQueries(['resource-categories', {id:siteid, type:'resources'}])
                setLoading(false)
            }

        }catch(error){
            console.log(error);
        }
    }

    return(
        <>
        <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
                <Button><IconPlus /> Add Category</Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                    Add Resource Category
                </DialogTitle>
                <div className="overflow-y-auto">
                    <DialogDescription asChild>
                    <div className="px-6 py-4">
                        <div className="py-4">
                            <Label>Category Name</Label>
                            <Input type="text" value={name} onChange={setName} />
                        </div>
                        <Submitbtn text="Add Category" type="button" btnfn={addCategory} loading={loading}/>
                    </div>
                    </DialogDescription>
                    <DialogFooter className="px-6 pb-6 sm:justify-start">
                    
                    </DialogFooter>
                </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>

        </>
    )
}