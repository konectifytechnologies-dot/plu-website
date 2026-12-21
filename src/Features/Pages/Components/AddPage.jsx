import { useState } from "react";
import { Button } from "@/components/ui/button";
import Submitbtn from "@/components/reusable/submitbtn";
import Notiflix from 'notiflix';
import { useQueryClient } from "@tanstack/react-query";
import Pagedropdown from "@/components/Form/Pagedropdown";
import { Dialog, DialogContent,DialogDescription,DialogHeader,DialogTitle,DialogTrigger, DialogClose, DialogFooter } from "@/components/ui/dialog";
import { parseAsBoolean, parseAsString, useQueryState } from "nuqs";
import { Plus } from "lucide-react";
import { IconPlus, IconX } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import { TagInput } from "@/components/reusable/taginput";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input"; 
import RadioOptions from "@/components/reusable/radiooptions";
import ToggleSwitch from "@/components/reusable/toggleswitch";
import { queryParamsStore } from "@/stores/queryParamsStore"; 
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import useQueryParams from "@/hooks/useSearchParams";

 

export default function AddPage(){
    const queryParams = useSnapshot(queryParamsStore)
    const {siteid} = queryParams?.state
    const {params, updateParams} = useQueryParams()
    const queryClient = useQueryClient()
    const [open, handlers] = useDisclosure(false)
    //const [type, setType] = useQueryState('type', parseAsString.withDefault('main_page'))
    const [page, setPage] = useState({name:'', id:''})
    const [has_dropdown, dropdownHandlers] = useDisclosure(false);
    const [subpages, setSubPages] = useState([]);
    const [name, setName] = useState('')
    const [loading, setLoading] = useState(false);
    const types = [
        {
            label:'Main Page',
            description: "Use this option to create a main page that appears on the navbar",
            value: 'main_page'
        },
        {
            label: 'Secondary Page',
            description: "Use this option to create a sub-page that appears in a dropdown under a main page",
            value: 'sub_page'
        },
        /*{
            label: 'Splash Screen',
            description: "A Splash screen is a screen that displays first and is used for age verification",
            value: 'splash_screen'
        },*/

    ]

    const selectPage = (pg)=> {
        setPage({name:pg.slug, id:pg.id})
    }
 
    const createPage = async()=> {
        try{
            setLoading(true)
            const sentParams = {
                title:name,
                type:params?.type,
                main_page:params?.type === 'sub_page' ? page.id : '',
                has_dropdown,
                for:'website',
                sub_pages:subpages.toString()
            }
            const url = `/api/v2/page/create/${siteid}`;
            const {data} = await axios.post(url, sentParams);
            console.log(data);
            if(data.code === 3){ 
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
            }else{
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                setName('')
                setPage({name:'', id:''})
                setSubPages([])
                dropdownHandlers.close()
                queryClient.invalidateQueries(['WEBSITE_PAGES', {type:'main_page', belongs_to:'website', id:siteid}]);
                setLoading(false)
            }
            

        }catch(error){
            console.log(error.message)
        }
    }
    
    return(
        <>
            <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button type="button" className="w-full"><Plus />Add Page</Button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                    <DialogTitle className="border-b px-6 py-4 text-base">
                        Create a New Page
                    </DialogTitle>
                    <div className="overflow-y-auto">
                        <DialogDescription asChild>
                        <div className="px-6 py-4">
                            <form action="#">
                                <div>
                                    <Label>
                                        <strong>Page Type</strong>
                                        <p>Select the type of page you want to create</p>
                                    </Label>
                                    <RadioOptions defaultvalue={params?.type} value={params?.type} onchange={(value)=> updateParams({type:value})} options={types} />
                                </div>
                                <div>
                                    <Label>Page Name</Label>
                                    <Input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
                                </div>
                                {params?.type === 'sub_page' && (
                                    <div className="py-4">
                                        <Label>
                                            <strong>Select Page</strong>
                                            <p className="pb-2">Select a main page to add this page to</p>
                                        </Label>
                                        <Pagedropdown page={page.name} setPage={(pg)=>selectPage(pg)} />
                                    </div>
                                )}
                                {params?.type === 'main_page' && 
                                <ToggleSwitch title="Add Dropdown" description="Add a dropdown of sub-pages" isChecked={has_dropdown} onchange={()=>dropdownHandlers.toggle()} />}
                                {has_dropdown && params?.type === 'main_page' && (
                                    <div className="py-2">
                                        <Label className="py-1">
                                            <strong>Add Pages</strong>
                                            <p className="pb-2">Add a list of sub-pages to appear in the dropdown, serparated by commas e.g our team, about us</p>
                                        </Label>
                                        
                                        <TagInput 
                                            tags={subpages} 
                                            setTags={(newTags)=> {
                                                setSubPages(newTags)
                                            }} 
                                            className='sm:min-w-112.5 py-2'
                                            placeholder="e.g About us, Our team, etc"
                                            label="Sub-pages" 
                                        /> 
                                    </div>
                                )} 
                               
                            </form>
                        </div>
                        </DialogDescription>
                    </div>
                    </DialogHeader>
                        <DialogFooter className="px-6 pb-6 sm:justify-start bg-white-light py-2">
                            {<Submitbtn text="Create Page"  loading={loading} type="button" btnfn={createPage} /> }
                            <DialogClose asChild>
                                <Button type="button" variant="destructive"><IconX />Cancel</Button>
                            </DialogClose>
                        </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}