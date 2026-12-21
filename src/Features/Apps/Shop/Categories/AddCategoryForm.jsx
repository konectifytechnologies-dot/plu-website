import { Input } from "@/components/ui/input"
import Submitbtn from "@/components/reusable/submitbtn"
import { Plus } from "lucide-react"
import {  useQueryClient } from "@tanstack/react-query"
import Notiflix from "notiflix"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import {IconPencil, IconPlus } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useState, useRef } from "react"
import { Switch } from "@/components/ui/switch"
import { useDisclosure, useSetState } from "@mantine/hooks"
import { cn } from "@/lib/utils"
import { pageTypes } from "@/lib/pagelinks"
import RadioOptions from "@/components/reusable/radiooptions"
import Pagedropdown from "@/components/Form/Pagedropdown"
import TextInput from "@/components/ui/textinput"
import { Checkbox } from "@/components/ui/checkbox"
import {Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle, } from "@/components/ui/field"
import useQueryParams from "@/hooks/useSearchParams"
import axios from "@/lib/axios"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ImagePickerModal } from "@/Features/Sections/Editor/Components/ImagePickerModal"





export default function AddCategoryForm({initialData, handleSelect=null}){
    const isEditMode = Boolean(initialData)
    const {params,updateParams, removeParams,} = useQueryParams();
    const queryClient = useQueryClient()
    const [file, setFile]  = useState(isEditMode ? initialData.picture : null)
    const [isPage, handlers] = useDisclosure(isEditMode ? initialData.is_page : false);
    const [pageType, setPageType] = useState(isEditMode ? initialData.page_type : 'main_page')
    const [page, setPage] = useSetState({name:'', id:''})
    const [category, setCategory] = useSetState({
        name:isEditMode ? initialData.name : '', 
        description: isEditMode ? initialData.description : ''
    })
    const [loading, setLoading] = useState(false)
    const btn_text = isEditMode ? 'Save Changes' : 'Add Category';
    const [hasMetaData, setHasMetaData] = useState(isEditMode ? initialData.hasMetaData : false)
    const [meta_data, setMetaData] = useSetState(isEditMode ? initialData.meta_data : {title:'', description:''})
    const [open, openHandlers] = useDisclosure(false)

    const handleSetFile = (file)=> {
        const pic = file.file_path ? file.file_path : file
        setFile(pic)
    }
    
    
    async function addcategory() {
        try{
            setLoading(true)
            const catParams = {
                name:category.name,
                picture:file,
                isPage,
                page_id: page.id,
                belongs_to:'',
                page_type:pageType,
                description:category.description,
                app_id:params?.app_id,
                meta_data,
            }
            const url = isEditMode ? `/api/v2/categories/edit/${initialData.id}` : `/api/v2/category/create/${params?.siteid}`;
            const method = isEditMode ? 'patch' : 'post';
            const {data} = await axios({method, url, data:catParams});
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top', timeout:5000});
            }else{ 
                !isEditMode && setFile(null);
                !isEditMode && setCategory({name:'', description: ''})
                !isEditMode && setMetaData({title:'', description: ''})
                handleSelect && handleSelect(data.data)
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                queryClient.invalidateQueries(['APP_CATEGORIES', {
                    siteid:params?.siteid, 
                    page:params?.count ? params?.count : 1, 
                    term:params?.search_query ? params?.search_query : null, 
                    app_id:params?.app_id
                }])
                isEditMode && openHandlers.toggle() 
            }

        }catch(error){
            return error.message;
        } 
    }
    
    return(
        <>  
        <Dialog open={open} onOpenChange={()=>openHandlers.toggle()}>
            <DialogTrigger asChild>
                <Button type="button">
                    {isEditMode ? <IconPencil /> : <IconPlus />}
                    {isEditMode ? 'Edit Category' : 'Add Category'}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-300">
                <DialogHeader>
                    <DialogTitle className="font-figtree text-base font-medium">{isEditMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
                </DialogHeader>
                <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                   <form action="#" encType="multipart/form-data">
                        {file && <img src={file} className="w-48 h-48 object-cover rounded-md" />}
                        <div className="flex flex-col gap-2">
                            <Label className="font-figtree text-primary">Category Picture</Label>
                            <ImagePickerModal handleSelect={(img)=> handleSetFile(img)} >
                                <Button type="button" className="w-fit font-figtree" size="lg">{isEditMode ? 'Change Picture' : 'Add Picture'} <IconPlus /></Button>
                            </ImagePickerModal>
                        </div>
                        <div className="py-4">
                            <label className="font-figtree text-primary">Name of Category</label>
                            <Input type="text" value={category.name} onChange={(e)=> setCategory({name:e.target.value})} />
                        </div> 
                        <div className={cn("flex items-center space-x-2 p-2 rounded-md border border-input", isPage && 'shadow-md border-primary bg-green-100')}>
                            <Switch  
                                id="isPage" 
                                checked={isPage}
                                onCheckedChange={()=> handlers.toggle()}
                            />
                            <div>
                                <Label htmlFor="isPage" className="cursor-pointer grid grid-cols-1 gap-2">
                                    <span className="font-figtree font-medium text-sm">Turn To Page</span>
                                    <p className="font-figtree font-medium text-sm">Make this Category into a Website Page to be displayed on your websites Navbar</p>
                                </Label>
                            </div>
                        </div>
                        {isPage && (
                            <div className="py-3">
                                <Label className="grid grid-cols-1 gap-0.5">
                                    <span className="font-figtree text-sm font-medium">Page Type</span>
                                    <p className="font-figtree text-sm font-medium">Select The type of page you want to create for this Category</p>
                                </Label>
                                <RadioOptions defaultvalue={pageType} value={pageType} onchange={setPageType} options={pageTypes} />
                                {pageType === 'sub_page' && (
                                    <div className="py-4">
                                        <Label> 
                                            <strong className="font-figtree">Select Page</strong>
                                            <p className="pb-2 font-figtree">Select a main page to add this page to</p>
                                        </Label>
                                        <Pagedropdown page={page.name} setPage={(pg)=>setPage({name:pg.slug, id:pg.id})} />
                                    </div>
                                )}
                            </div>
                        )}
                         <h2 className="font-figtree font-medium">Advanced</h2>
                            <FieldLabel>
                                <Field orientation="horizontal">
                                <Checkbox id="hasMetadata" name="hasMetaData" checked={hasMetaData} onCheckedChange={setHasMetaData}  />
                                <FieldContent>
                                    <FieldTitle className="font-figtree text-sm font-medium">Add Meta Data</FieldTitle>
                                    <FieldDescription className="font-figtree text-sm">
                                        Add a Meta Data title and Meta Data Description for this category. These two are important for SEO
                                    </FieldDescription>
                                </FieldContent>
                                </Field>
                            </FieldLabel>
                            {hasMetaData && (
                                <div className="grid grid-cols-1 gap-2 py-2">
                                    <Field>
                                        <FieldLabel className="font-figtree text-sm">Meta Title</FieldLabel>
                                        <Input type="text" value={meta_data.title} onChange={(e)=> setMetaData({title:e.target.value})} />
                                    </Field>
                                    <Field>
                                        <FieldLabel className="font-figtree text-sm">Meta Description</FieldLabel>
                                        <TextInput maxLength="155" value={meta_data.description} setValue={(newValue)=> setMetaData({description:newValue})} />
                                    </Field>
                                </div>
                            )}
                   </form>     
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                            <Button variant="outline">Close</Button>
                    </DialogClose>
                    <Submitbtn text={isEditMode ? 'Save Changes' : 'Add Category'} type="button" btnfn={addcategory} loading={loading} />
                </DialogFooter>
            </DialogContent>
        </Dialog>
        </>
    )
}