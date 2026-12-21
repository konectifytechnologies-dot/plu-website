import { Button } from "@/components/ui/button"
import { IconPlus, IconPencil } from "@tabler/icons-react"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useSetState, useDisclosure } from "@mantine/hooks"
import { Input } from "@/components/ui/input"
import TextInput from "@/components/ui/textinput"
import { cn } from "@/lib/utils"
import { Switch } from "@/components/ui/switch"
import Pagedropdown from "@/components/Form/Pagedropdown"
import Submitbtn from "@/components/reusable/submitbtn"
import { useQueryClient } from "@tanstack/react-query"
import Notiflix from "notiflix"
import { useSearchParams } from "react-router"
import axios from "@/lib/axios"
import CustomModal from "@/components/reusable/custom-modal"


export default function AddLocation({initialData}){
    const isEditmode = Boolean(initialData)
    const [router] = useSearchParams();
    const siteid = router.get('siteid')
    const app_id = router.get('app_id')
    const queryClient = useQueryClient();
    const [open, openHandlers] = useDisclosure(false)
    const {search_query} = queryParamsStore.state
    const [file, setFile] = useState(isEditmode ? initialData.image : null)
    const [location, setLocation] = useSetState({
        name:isEditmode ? initialData.name :'', 
        description: isEditmode ? initialData.description : ''
    })
    const [isPage, handlers] = useDisclosure(isEditmode ? initialData.isPage : false)
    const [page, setPage] = useSetState({
        name: '', 
        id:isEditmode ? initialData.page_id : ''
    })
    const [loading, setLoading] = useState(false);

    const createLocation = async()=> {
        setLoading(true);
        const params = {
            name:location.name, 
            image:file,
            isPage,
            main_page_id: page.id,
            belongs_to:'',
            page_type:'sub_page', 
            description:location.description,
            app_id
        }
        const url = isEditmode ? `/api/v2/location/${initialData.id}` : `/api/v2/website/map/location/${siteid}`;
        const method = isEditmode ? 'patch' : 'post';
        const {data} = await axios({method, url, data:params});
        console.log(data)
        if(data.code === 3){
            setLoading(false);
            Notiflix.Notify.failure(`${data.error}`, {position: 'center-top', timeout:5000});
        }else{ 
            !isEditmode && setFile(null); 
            !isEditmode && handlers.close();
            !isEditmode && setLocation({name:'', description: ''})
            setLoading(false);
            Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
            queryClient.invalidateQueries(['locations,', {id:siteid, term:search_query ? search_query : null}])
        }
    }
    return(
        <>
        <Button type="button" onClick={()=>openHandlers.toggle()}>
            {isEditmode ? <IconPencil /> : <IconPlus />} 
            {isEditmode ? 'Edit Location' : 'Add Location'}
        </Button>
        <CustomModal isOpen={open} onClose={()=>openHandlers.toggle()}>
         <form action="#">
            {file && <img src={file} className="object-cover my-4" width={400} height={400} />}
            <div className="flex flex-col gap-2">
                <Label>Location Picture</Label>
                <ChangeImage handleSelect={(img)=> setFile(img.file_path)} >
                    <Button type="button" className="w-fit font-figtree" size="lg">{isEditmode ? 'Change Picture' : 'Add Picture'} <IconPlus /></Button>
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
                    <Label htmlFor="isPage" className="cursor-pointer grid grid-cols-1 gap-0.5">
                        <span className="font-figtree font-medium">Turn To Page</span>
                        <p className="font-figtree font-medium">Make this Location into a Website Page to be displayed on your websites Navbar</p>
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
            <br />
           <Submitbtn text="Save Location" type="button" btnfn={createLocation}   loading={loading} />
        </form>
        </CustomModal>           
        </>
    )
}