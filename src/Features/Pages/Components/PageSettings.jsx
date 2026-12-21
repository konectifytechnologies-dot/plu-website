import { useDisclosure, useInputState, useSetState } from "@mantine/hooks"
import { Dialog, DialogTrigger, DialogContent, DialogHeader } from "@/components/ui/dialog"
import { Settings } from "lucide-react"
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog"
import { SidebarMenuButton } from "@/components/shadcn-ui/sidebar"
import { Card, CardContent,CardDescription,CardFooter,CardHeader,CardTitle, } from "@/components/ui/card"
import { Separator } from "@/components/shadcn-ui/shad-separator"
import { useState } from "react"
import Submitbtn from "@/components/reusable/submitbtn"
import Notiflix from "notiflix"
import { useQueryClient } from "@tanstack/react-query"



export default function PageSettings({id, title, page_data}){
    const queryClient = useQueryClient()
    /*const {siteid} = router.query;
    const [open, handlers] = useDisclosure(false);
    //const [meta_title, setMetatitle] = useInputState(page_data ? '' : page_data.meta_title)
    //const [meta_description, setMetadescription] = useInputState(page_data === null ? '' : page_data.meta_description)
    const [loading, setLoading] = useState(false)
    
   
    const addMetadata = async()=> {
        try{
            setLoading(true);
            const url = `/api/patch/page-metadata?id=${id}`;
            const params = {meta_title, meta_description, meta_image:''}
            const data = await sendFormData(params, url, 'POST');
           if(data.code){
            setLoading(false)
            Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
           }else{ 
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setLoading(false)
                queryClient.invalidateQueries(['pages', {type:'main_page', belongs_to:'website', id:siteid}]);

           }

        }catch(error){
            console.log(error)
        }
    }*/
    return(
        <>
        {/*<Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <SidebarMenuButton><Settings  />Page Settings</SidebarMenuButton>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="border-b px-2 py-2 text-base">
                        <DialogTitle className="font-text text-base font-medium">Page SEO Settings</DialogTitle>
                        <DialogDescription></DialogDescription>
                    </DialogHeader>
                   <div className="overflow-y-auto p-2">
                   <Card>
                        <CardHeader>
                            <CardTitle>Page MetaData</CardTitle>
                            <CardDescription>This is a title and description used to tell Search Engines like Google what this page is about</CardDescription>
                        </CardHeader>
                        <Separator className="my-3" />
                        <CardContent>
                            {/*<form action="#">
                                <div className="[--ring:var(--color-indigo-300)] *:not-first:mt-2 in-[.dark]:[--ring:var(--color-indigo-900)] py-4">
                                    <Label htmlFor="page_title">
                                        Meta Title
                                        <p className="font-text text-medium text-sm">A title that tells search engines like Google about this page <br /> e.g: About Us – Discover Our Mission & Team</p>
                                    </Label>
                                    <Input id="page_title" value={meta_title} onChange={setMetatitle} placeholder="e.g About us" type="text" />
                                </div>
                                <div className="[--ring:var(--color-indigo-300)] *:not-first:mt-2 in-[.dark]:[--ring:var(--color-indigo-900)] flex flex-col gap-2">
                                    <Label>
                                        <strong>Meta Description</strong>
                                        <p className="text-muted-foreground text-sm">This should be a short engaging description of this page with a clear call to action and not exceeding 120 characters</p>
                                    </Label>
                                    <TextInput maxLength={120} value={meta_description} setValue={setMetadescription} />
                                </div>
                               <Submitbtn text="Save Changes" loading={loading} type="button" btnfn={addMetadata} />
                            </form>
                            <br />
                            <h6 className="font-text text-muted-foreground text-sm py-2">Preview</h6>
                            <div className="shadow-sm border bg-transparent border-gray-200 rounded-md p-2">
                                <span>yoursite.url</span>
                                <h3 className="text-blue-400 font-text text-medium py-2">{meta_title}</h3>
                                <p className="font-text text-sm">{meta_description}</p>
                            </div>}
                        </CardContent>
                   </Card>
                   <br />
                   <Card>
                        <CardHeader>
                            <CardTitle>Page Meta Image</CardTitle>
                            <CardDescription>This is a title and description used to tell Search Engines like Google what this page is about</CardDescription>
                        </CardHeader>
                        <Separator className="my-1" />
                        <div className="p-2">
                            <PageMetaImage pagedata={page_data} title={title} url={`/api/patch/page-metadata?id=${id}`} />
                        </div>
                   </Card>
                   </div>
                </DialogContent>
        </Dialog>*/}
        </>
    )
}

function PageMetaImage({pagedata, title, url}){
    const queryClient = useQueryClient()
    const metaimg = pagedata ? links.IMG_URL + pagedata.meta_image : null
    const {siteid} = router.query;
    const [selectedImage, setSelectedImage] = useSetState({image:null, loading:false, uploadedImagePath:metaimg})


    const addMetaImg = async()=> {
        try{
            setSelectedImage({loading:true})
            if(selectedImage.image === null){
                Notiflix.Notify.failure('Please select an image to upload', {position:'center-top'})
                setLoading(false);
            }
            const uploaded = selectedImage.image && await uploadToS3(selectedImage.image);
            const params = {
                meta_title:pagedata ? pagedata.meta_title : title,
                meta_description:pagedata ? pagedata.meta_description : title + 'description',
                meta_image:uploaded.fileurl.split("/").pop()
            }
            const data = await sendFormData(params, url, 'POST' );
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                setSelectedImage({loading:false})
            }else{
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setSelectedImage({loading:false})
                queryClient.invalidateQueries(['pages', {type:'main_page', belongs_to:'website', id:siteid}]);
            }
            
        }catch(error){
            console.log(error.message)
        }
    }
    return(
        <>
            <Imagedropzone selectedImage={selectedImage} setSelectedImage={setSelectedImage} defaultimg={metaimg}/> 
            <br />
            <Submitbtn text="Save Image" loading={selectedImage.loading} btnfn={addMetaImg} type="button" />
        </>
    )
}