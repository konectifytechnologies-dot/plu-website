import { Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger, } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { useState } from "react"
import { IconPhoto } from "@tabler/icons-react";
import Submitbtn from "@/components/reusable/submitbtn";
import { useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import Notiflix from "notiflix";
import { useDisclosure } from "@mantine/hooks";
import axios from "@/lib/axios";

export default function EditLocation({id, name, address, image}){
     const queryClient = useQueryClient()
     const [router] = useSearchParams();
     const siteid = router.get('siteid');
    const [file, setFile] = useState(image);
    const [loading, setLoading] = useState(false);
    const [opened, handlers] = useDisclosure(false);

    const handleSelect = (img)=> {
        setFile(img.file_path)
    }
    const editlocation = async()=> {
            try{
                setLoading(true)
                const url = `/api/patch/map-locations?id=${id}`;
                const params = {
                    image:file
                }
                const {data} = await axios.get(url, params);
                if(data.code === 3){
                    setLoading(false);
                    Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                }else{
                    queryClient.invalidateQueries(['map-locations', {id:siteid}])
                    setLoading(false);
                    Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                    handlers.toggle()
                }
                
    
            }catch(error){
                console.log(error.message)
            }
        }
    return(
        <>
        <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
                <Button size="sm">Change Image</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                <DialogTitle>Location Image</DialogTitle>
                <DialogDescription>
                    Change The Location Image of {name}- {address}
                </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    {file && <img src={file} className="w-48" />}
                    <ChangeImage handleSelect={handleSelect} >
                        <Button><IconPhoto /> Select a Picture</Button>
                    </ChangeImage>
                </div>
                <DialogFooter>
                    <Submitbtn text="Save Changes" type="button" btnfn={editlocation} loading={false} />
                </DialogFooter>
            </DialogContent>
        </Dialog>
        </>
    )
}