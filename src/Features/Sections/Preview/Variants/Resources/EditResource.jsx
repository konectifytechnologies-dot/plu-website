import { useQueryClient } from "@tanstack/react-query"
import { useDisclosure, useSetState } from "@mantine/hooks"
import { Button } from "@/components/ui/button"
import Submitbtn from "@/components/reusable/submitbtn"
import Notiflix from "notiflix"
import { useState } from "react"
import { useQueryState, parseAsInteger, parseAsString } from "nuqs"
//import FileDropZone from "@/components/Reusable/FileDropZone"
import { IconPlus, IconPhoto, IconFile, IconPencil } from "@tabler/icons-react"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import Resourcecategory from "./ResourceCategories"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import TextInput from "@/components/ui/textinput"
import { TagInput } from "@/components/reusable/taginput"
import { queryParamsStore } from "@/stores/queryParamsStore"
import axios from "@/lib/axios"



export default function EditResource({ id, file_link, title, original_name, picture, resource_category, tag, subtitle, type, description, category_id }) {
    const queryClient = useQueryClient()
    const { siteid, page } = queryParamsStore.state
    const [category, setCategory] = useQueryState('category', parseAsString.withDefault(category_id))
    const [count, setCount] = useQueryState('count', parseAsInteger.withDefault(1));
    const [opened, handlers] = useDisclosure(false);
    const [file, setFile] = useSetState({ file: file_link, name: original_name })
    const [resource, setResource] = useSetState({ file_link, title, subtitle, category: category_id, description, image: picture, file: null, tags: tag.split(',') })
    const [image, setImage] = useState(picture)
    const [initialFiles, setinitialFiles] = useState([])
    const [attributes, setAttributes] = useSetState({ original_name, file_size: null })
    const [selected, setSelected] = useState(resource_category)



    const onUpdate = (data) => {
        console.log(data);
        setResource({ file_link: data.file_path })
        setAttributes({ original_name: data.original_name, file_size: data.file_size })
    }

    const handleSelect = (img) => {
        setResource({ image: img.file_path })
    }

    const handleCategory = (item) => {
        setResource({ category: item.value })
    }

    async function editresource() {
        try {
            const params = {
                title: resource.title,
                subtitle: resource.subtitle,
                page_id: '',
                description: resource.description,
                file_link: resource.file_link,
                tag: resource.tags.join(),
                picture: resource.image,
                category_id: resource.category
            }
            const url = `/api/v2/resource/edit/${id}`;
            const { data } = await axios.patch(url, params)
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
                //setResource({file_link:null, title:'', category:'', description:'', image:null, file:null, tags:[]})
                queryClient.invalidateQueries(['resources', { id: siteid, category, count }])
                setinitialFiles([])
                handlers.toggle()
            }
        } catch (error) {
            return error.message;
        }
    }


    /*const {mutateAsync:editresMutation, isPending:pending} = useMutation({
        mutationFn:(values)=>editresource(values, file.file, file.name, image.file),
        onSuccess:(data)=>{
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top', timeout: 1923});
            }else{
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top', timeout: 1923,});
                close()
                queryClient.invalidateQueries(['resources', {id:pageid}]);
            }
        }
    })

    const formik = useFormik({
        initialValues:{
            id,
            file_link,
            title,
            description,
            tag,
            picture
        },
        onSubmit:editresMutation
    });*/

    return (
        <>

            <Dialog open={opened} onOpenChange={() => handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button className="flex items-center gap-2" type="button">
                        <IconPencil />
                        <span>Edit Resource</span>
                    </Button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                        <DialogTitle className="border-b px-6 py-4 text-base">
                            Edit Resource
                        </DialogTitle>
                        <div className="overflow-y-auto">
                            <DialogDescription asChild>
                                <div className="px-6 py-4">
                                    <div>
                                        {/*<FileDropZone onUpdate={onUpdate} initialFiles={initialFiles}/>*/}
                                        <br />
                                        {resource.file_link && <div className="flex items-center gap-2 rounded-md border border-input bg-white-light py-2 px-4">
                                            <div className="grid place-items-center w-16 h-16 rounded-full border border-primary"><IconFile /></div>
                                            <div>
                                                <h6>{attributes.original_name}</h6>
                                                <p>{attributes.file_size} MB</p>
                                            </div>
                                        </div>}
                                    </div>
                                    <div className="py-4">
                                        {resource.image || picture && <img src={resource.image ?? picture} className="w-32" />}
                                        <Label className="block">Add Picture (Optional)</Label>
                                        <br />
                                        <ChangeImage handleSelect={handleSelect} >
                                            <Button><IconPhoto />Select Picture</Button>
                                        </ChangeImage>
                                    </div>
                                    <div className="py-4">
                                        <Label>Resource Title</Label>
                                        <Input type="text" value={resource.title} onChange={(e) => setResource({ title: e.target.value })} />
                                    </div>
                                    <div className="py-4">
                                        <Label>Resource Sub-Title</Label>
                                        <Input type="text" value={resource.subtitle} onChange={(e) => setResource({ subtitle: e.target.value })} />
                                    </div>
                                    <Resourcecategory selected={selected} setSelected={setSelected} handleCategory={handleCategory} />
                                    <div className="py-4">
                                        <Label>Resource Description (Give this resource a brief description )</Label>
                                        <TextInput maxLength={400} value={resource.description} setValue={(value) => setResource({ description: value })} />
                                    </div>
                                    <Label>Tags</Label>
                                    <TagInput
                                        tags={resource.tags}
                                        setTags={(newTags) => {
                                            setResource({ tags: newTags })
                                        }}
                                        className='sm:min-w-[450px] py-2'
                                        placeholder="e.g About us, Our team, etc"
                                        label="Resource Tags"
                                    />
                                    <br />
                                    {<Submitbtn text="Save Changes" type="button" loading={false} btnfn={editresource} />}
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