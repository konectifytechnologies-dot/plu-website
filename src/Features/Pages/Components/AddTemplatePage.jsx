import { Button } from "@/components/ui/button"
import { Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog"
import { IconPlus, IconX } from "@tabler/icons-react"
import { sendFormData } from "@/utils/utilFns"
import { useState } from "react"
import { cn } from "@/lib/utils"
import Submitbtn from "@/components/reusable/submitbtn"
import Notiflix from "notiflix"
import { useQueryClient } from "@tanstack/react-query"
import { queryParamsStore } from "@/stores/queryParamsStore"


export default function AddTemplatePage(){
    const {siteid} = queryParamsStore.state;
    const queryClient = useQueryClient()
    const [selectedPage, setSelectedPage] = useState(null)
    const [loading, setLoading] = useState(false)
    const pages = [
        {
            title: 'Blog Post',
            description: 'The template page for displaying individual blog articles'
        }
    ]
    const createPage = async()=> {
        
            try{
                setLoading(true)
                const params = {
                    title:selectedPage,
                    type:'template_page',
                    main_page:'',
                    has_dropdown:false,
                    for:'',
                    sub_pages:''
                }
                const url = `/api/post/page?id=${siteid}`;
                const data = await sendFormData(params, url, 'POST')
                if(data.code === 3){ 
                    setLoading(false)
                    Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
                }else{
                    Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                    setSelectedPage(null)
                    queryClient.invalidateQueries(['template-pages', {id:siteid}]);
                    setLoading(false)
                }
                
    
            }catch(error){
                console.log(error.message)
            }
        }
    return(
        <>
        <Dialog>
            <DialogTrigger asChild>
                <Button><IconPlus />Add Template Page</Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                    Add a New Template Page
                </DialogTitle>
                <div className="overflow-y-auto">
                    <DialogDescription asChild>
                    <div className="px-6 py-4">
                        <div className="gap-2" >
                            {pages.map((page, index)=> {
                                const isSelected = page.title === selectedPage;
                                return(
                                    <button 
                                        key={index}
                                        onClick={()=> setSelectedPage(page.title)}
                                        className={cn('flex gap-2 flex-col items-start border border-input py-2 px-4 w-full rounded-md hover:bg-white-light', isSelected && 'shadow-md bg-green-100')}
                                    >
                                        <label className="font-text font-medium text-primary text-lg">{page.title}</label>
                                        <p className="font-text  text-base font-medium text-muted-foreground">{page.description}</p>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                    </DialogDescription>
                    <DialogFooter className="px-6 pb-6 sm:justify-start">
                    <DialogClose asChild>
                        <Button type="button" variant="destructive"><IconX />Close</Button>
                    </DialogClose>
                    <Submitbtn text="Add Page" type="button" loading={loading} btnfn={createPage} />
                    </DialogFooter>
                </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
        </>
    )
}