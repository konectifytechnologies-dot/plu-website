import { Dialog,  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,  } from "@/components/ui/dialog"
import { Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader, 
  CardTitle, } from "@/components/ui/card"
import { useDisclosure } from "@mantine/hooks"
import { IconSettings2, IconDotsVertical } from "@tabler/icons-react"
import { Input } from "@/components/ui/input"
import TextInput from "@/components/ui/textinput"
import { useState, useEffect } from "react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { Label } from "@/components/ui/label"
import Submitbtn from "@/components/reusable/submitbtn"
import Notiflix from "notiflix"
import { useSnapshot } from "valtio"
import axios from "@/lib/axios"
import CustomModal from "@/components/reusable/custom-modal"
import { GenerateWithAi } from "@/Features/Sections/Components/SiteMetadata"



export default function PageMetadata(){
    const queryClient = useQueryClient();
    const [open, handlers] = useDisclosure(false)
    const params = useSnapshot(queryParamsStore)
    const {name, siteid, pagename, page} = params?.state;
    const [title, setTitle] = useState(name);
    const [description, setDescription] = useState('')
    const [loading, setLoading] = useState(false)
    const [url, setUrl] = useState('')

    const {data, isLoading} = useQuery({
        queryKey:['page', {id: page}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/website/page/${page}`)
            return data;
        },
        enabled:!!page && !!open,
    });

    
    useEffect(()=> {
        if(data){
            const metadata = {
                title: data.meta_data ? data.meta_data.title : pagename,
                description : data.meta_data ? data.meta_data.description : '',
                url: data.meta_data ? (data.meta_data.url ? data.meta_data.url.replace(/^https?:\/\//, '') : ''  ): ''
            }
            setTitle(metadata.title)
            setDescription(metadata.description)
            setUrl(metadata.url)
        }
    },[data])

    const updateMetadata = async()=> {
            try{
                setLoading(true)
                const posturl = `/api/v2/page/metadata/${page}`
                const params = {
                    title,
                    description,
                    url:'https://'+ url
                }
                console.log(params);
                const {data} = await axios.patch(posturl, {meta_data:params});
                if(data.code === 3){
                    setLoading(false)
                    Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                }else{
                    setLoading(false)
                    queryClient.invalidateQueries(['page', {id:page}])
                    Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                    handlers.toggle()
                }
    
            }catch(error){
                console.log(error.message)
            }
        }
    return(
        <>
            <p onClick={()=>handlers.toggle()} className='flex flex-col  cursor-pointer p-0.5 items-center hover:shadow-md hover:border text-primary  hover:border-primary rounded-sm hover:bg-white-light transition-all ease-in-out duration-300' >
                <IconSettings2 stroke={1}  />
                <span className='font-figtree text-center text-[10px] 2xl:text-xs hover:text-dark'>Page Metadata</span>
            </p>
            <CustomModal isOpen={open} onClose={()=>handlers.toggle()}>
                <div className="overflow-y-auto">
                          <div className="px-6 py-4">
                            <Card className="w-full">
                                <CardHeader>
                                    <CardTitle>Page Meta Data</CardTitle>
                                    <CardDescription>
                                        <div className="flex items-start justify-between">
                                            <p>Edit This Pages Meta Data. This is important for SEO</p>
                                            {data && <GenerateWithAi setTitle={setTitle} setDescription={setDescription} page={data.title} />}
                                        </div>
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form action="#">
                                        <div>
                                            <Label> Title</Label>
                                            <Input type="text" value={title} onChange={(e)=> setTitle(e.target.value)}  /> 
                                        </div>
                                        {<div className="*:not-first:mt-2 py-2">
                                            <Label >Page Url</Label>
                                            <div className="relative">
                                                <Input
                                                    className="peer ps-16"
                                                    placeholder="google.com"
                                                    value={url}
                                                    onChange={(e)=> setUrl(e.target.value)}
                                                    type="text"
                                                />
                                                <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-sm text-muted-foreground peer-disabled:opacity-50">
                                                https://
                                                </span>
                                            </div>
                                        </div>}
                                        <div className="py-4">
                                            <Label> Description</Label>
                                            <TextInput maxLength="155" value={description} setValue={setDescription} />
                                        </div>
            
                                    </form>
                                    <Label>Preview</Label>
                                    <div className="rounded-md shadow-md bg-white-light py-4 px-2 w-full">
                                        <span className="font-text text-base font-medium text-muted-foreground flex items-center gap-2"><p>yoursite.url</p> <IconDotsVertical size={20} /> </span>
                                        <h6 className="text-primary font-figtree font-text py-2 font-bold">{title}</h6>
                                        <p className="font-text font-medium font-figtree text-primary text-sm">{description}</p>
                                    </div>
                                </CardContent>
                            </Card>
                          </div>
                     {<Submitbtn text="Save Changes" type="button" btnfn={updateMetadata} fullwidth={true} loading={loading} />}
                </div>
            </CustomModal>

        </> 
    )
}