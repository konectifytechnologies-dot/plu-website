import {  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { IconPencil, IconPlus } from "@tabler/icons-react"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useSetState, useDisclosure, useToggle } from "@mantine/hooks"
import { Input } from "@/components/ui/input"
import TextInput from "@/components/ui/textinput"
import { cn } from "@/lib/utils"
import { Switch } from "@/components/ui/switch"
import Pagedropdown from "@/components/Form/Pagedropdown"
import Submitbtn from "@/components/reusable/submitbtn"
import { useQueryClient } from "@tanstack/react-query"
import Notiflix from "notiflix"
import axios from "@/lib/axios"

export default function UpdateLocation({id, name, image, page_id, description, query}){
    const queryClient = useQueryClient();
    const {siteid, search_query} = queryParamsStore.state
    const [file, setFile] = useState(image)
    const [location, setLocation] = useSetState({name, description})
    const [isPage, handlers] = useDisclosure(page_id ? true : false)
    const [page, setPage] = useSetState({name:'', id:page_id})
    const [loading, setLoading] = useState(false);
    const [open, toggle] = useToggle([false, true])

    const editlocation = async()=> {
            setLoading(true);
            const params = {
                name:location.name,
                image:file,
                isPage,
                main_page_id: page.id,
                belongs_to:'',
                page_type:'sub_page',
                description:location.description
            }
            const url = `/api/v2/location/${id}`
            const {data} = await axios.patch(url, params);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top', timeout:5000});
            }else{ 
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                queryClient.invalidateQueries(query)
                toggle()
            }
    }
    return(
        <>
            <Dialog open={open} onOpenChange={()=>toggle()}>
                <DialogTrigger asChild>
                    <Button size="lg"><IconPencil />Edit</Button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:hidden">
                    <div className="overflow-y-auto">
                    <DialogHeader className="contents space-y-0 text-left">
                        <DialogTitle className="px-6 pt-6 text-base">
                            Edit {name} Location
                        </DialogTitle>
                        <DialogDescription asChild>
                            <div className="p-6">
                                <form action="">
                                    {file && <img src={file} className="w-full h-auto min-h-[20vh] max-h-[20vh] object-cover my-4" />}
                                    <div className="flex flex-col gap-2">
                                        <Label>Location Picture</Label>
                                        <ChangeImage handleSelect={(img)=> setFile(img.file_path)} >
                                            <Button type="button" className="w-fit" size="lg">Change Picture <IconPlus /></Button>
                                        </ChangeImage>
                                    </div>
                                    <div className="py-4">
                                        <Label>Location Name</Label>
                                        <Input type="text" value={location.name} onChange={(e)=> setLocation({name:e.target.value})} />
                                    </div>
                                    <div> 
                                        <Label>Location Description</Label>
                                        <TextInput maxLength="155" value={location.description} setValue={(newValue)=> setLocation({description:newValue})} />
                                    </div>
                                    <div className={cn("flex items-center space-x-2 p-2 rounded-md border border-input", isPage && 'shadow-md border-primary bg-green-100')}>
                                                <Switch  
                                                    id="isPage" 
                                                    checked={isPage}
                                                    onCheckedChange={()=> handlers.toggle()}
                                                />
                                                <div>
                                                    <Label htmlFor="isPage" className="cursor-pointer">
                                                        <span>Turn To Page</span>
                                                        <p>Make this Location into a Website Page to be displayed on your websites Navbar</p>
                                                    </Label>
                                                </div>
                                            </div>
                                            {isPage && <div className="py-4">
                                                <Label>
                                                    <strong>Select Page</strong>
                                                    <p className="pb-2">Select a main page to add this page to</p>
                                                </Label>
                                                <Pagedropdown page={page.name} setPage={(pg)=>setPage({name:pg.slug, id:pg.id})} />
                                            </div>}
                                        </form>
                                    </div>
                                    </DialogDescription>
                                </DialogHeader>
                                </div>
                                <DialogFooter className="border-t px-6 py-4">
                                <DialogClose asChild>
                                    <Button type="button" variant="outline">
                                    Cancel
                                    </Button>
                                </DialogClose>
                                <Submitbtn text="Save Changes" type="button" btnfn={editlocation}   loading={loading} />
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
        </>
    )
}