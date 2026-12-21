import { useDisclosure } from "@mantine/hooks"
import { Dialog, DialogTrigger, DialogTitle, DialogDescription, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import Submitbtn from "@/components/reusable/submitbtn";
import Notiflix from "notiflix";
import { Trash } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import RadioOptions from "@/components/reusable/radiooptions";
import { useLocation } from "react-router";
import axios from "@/lib/axios";
import useQueryParams from "@/hooks/useSearchParams";


export default function RemoveDropdown({title, id}){
    const queryClient = useQueryClient()
    const params = useQueryParams();
    const router = useLocation();
    const path = router.pathname
    const isShop = path.includes('shop');
    const isFor = isShop ? 'shop' : 'website';
    const [opened, handlers] = useDisclosure(false)
    const [subpages, setSubPages] = useState([])
    const [loading, setLoading] = useState(false);
    const [option, setOption] = useState('dropdown_only')
    const options = [
        {
            label:'Remove Dropdown Only',
            description: "Remove the dropdown only, and retain the sub-pages under this page",
            value: "dropdown_only"
        },
        {
            label:'Remove Dropdown & Sub-Pages',
            description: "Remove the dropdown and also delete all the  sub-pages under this page",
            value: "dropdown_subpages"
        }
    ]

    const addDropdown = async()=> {
        try{
            setLoading(true)
            //const url = `/api/patch/page-dropdown?id=${id}&option=${option}&action=remove`
            const url = `/api/v2/page/remove-dropdown/${id}?option=${option}`
            
            const {data} = await axios.patch(url);
            console.log(data);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'})
                handlers.toggle()
                queryClient.invalidateQueries(['WEBSITE_PAGES', { type: 'main_page', belongs_to: 'null', id: params?.siteid }]);
            }

        }catch(error){
            console.log(error.message)
        }
    }

    return(
        <>
            <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button variant="ghost" className="w-full text-left"><Trash   />Remove Dropdown</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle> Remove Dropdown</DialogTitle>
                        <DialogDescription>Remove the dropdown of sub-pages from the {title} page</DialogDescription>
                    </DialogHeader>
                    <form action="#" >
                        <div>
                            <RadioOptions defaultvalue={option} value={option} onchange={setOption} options={options} />
                        </div>
                        <br />
                     
                        <Submitbtn text="Remove Dropdown" loading={loading} type="button" btnfn={addDropdown} />
                      
                    </form>
                </DialogContent>
            </Dialog>
        </>
    )
}