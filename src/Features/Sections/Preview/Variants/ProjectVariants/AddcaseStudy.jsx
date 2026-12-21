import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/components/ui/button"
import { IconPencil, IconPhoto, IconX, IconPlus } from "@tabler/icons-react"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { Input } from "@/components/ui/input"
import QuillTextEditor from "@/components/reusable/quilltexteditor"
import { useState } from "react"
import { Label } from "@/components/ui/label"
import Submitbtn from "@/components/reusable/submitbtn"
import { queryParamsStore } from "@/stores/queryParamsStore"
import TextInput from "@/components/ui/textinput"
import Notiflix from "notiflix"
import { useQueryClient } from "@tanstack/react-query"
import { useSnapshot } from "valtio"
import axios from "@/lib/axios"




export default function AddCaseStudy({initialData}) {
    const isEditMode = Boolean(initialData)
    const params = useSnapshot(queryParamsStore)
    const { siteid } = params?.state
    const queryClient = useQueryClient()
    const [open, handlers] = useDisclosure(false);
    const [content, setContent] = useState(isEditMode ? initialData.text : '')
    const [file, setFile] = useState(isEditMode ? initialData.picture : '')
    const [title, setTitle] = useState(isEditMode ? initialData.title : '')
    const [snippet, setSnippet] = useState(isEditMode ? initialData.snippet : '')
    const [subtitle, setSubtitle] = useState(isEditMode ? initialData.subtitle : '')
    const [loading, setLoading] = useState(false)
    const textTitle = isEditMode ? 'Edit Project' : 'Add Project'
    const btntext = isEditMode ? 'Edit Project' : 'Add Project'

    const addCaseStudy = async () => {
        setLoading(true)
        const sendParams = {
            title,
            subtitle,
            snippet,
            text: content,
            picture:file
        }
        const url = isEditMode ? `/api/v2/casestudy/edit/${initialData.id}` : `/api/v2/casestudy/create/${params?.siteid}`;
        const method = isEditMode ? 'patch' : 'post';
        const {data} = await axios({method, url, data:sendParams});
        console.log(data)
        if (data.code === 3) {
            setLoading(false);
            Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
        } else {
            //queryClient.invalidateQueries('WEBSITE_SERVICES', { id: siteid })
            setLoading(false)
            Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
            setContent('')
            setFile(null)
            setSnippet('')
            setName('')
            handlers.toggle()
        }

    }

    return (
        <>
            <Button 
            type="button" 
            onClick={(e) => {
                e.stopPropagation()
                handlers.toggle()
            }}
            >
                {isEditMode ? <IconPencil /> : <IconPlus />}
                {btntext}
            </Button>
            {open && 
            <div className="fixed inset-0 z-50 flex items-center overflow-scroll justify-center bg-slate-500/40 bg-opacity-20">
                <div
                    className="relative w-full max-w-5xl p-8 bg-white rounded-lg shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div>
                    <div>
                        <h6 className='font-bold font-figtree text-lg'>{textTitle}</h6>
                    </div>
                    <button
                        onClick={()=>handlers.toggle()}
                        className="absolute cursor-pointer top-4 bg-primary  w-10 h-10 grid place-items-center rounded-full right-4 text-gray-500 hover:text-black text-2xl"
                    >
                        <IconX stroke={1}/> 
                    </button>
                    </div>
                    <div>
                <div>
                        <div>
                            {file && <img src={file} className="w-37.5 h-auto object-cover" widht={400} height={400} />}
                            <Label>Project Picture</Label>
                            <br />
                            <ChangeImage handleSelect={(img) => setFile(img.file_path)} >
                                <Button><IconPhoto />Select Picture</Button>
                            </ChangeImage>
                            <div className="py-4">
                                <Label> Name</Label>
                                <Input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                            </div>
                            <div className="py-4">
                                <Label>Snippet (a short description of the project )</Label>
                                <TextInput maxLength="155" value={snippet} setValue={setSnippet} />
                            </div>
                            <div>
                                <Label>Description (a Longer description of this project )</Label>
                                <QuillTextEditor value={content} onChange={(value) => setContent(value)} placeholder="Service description" />
                            </div>
                            </div>
                                
                            </div>
                        </div>
                    <div className="absolute bottom-0 flex items-center gap-2">
                        <Button type="button" variant="outline" onClick={() => handlers.toggle()}>Cancel</Button>
                        <Submitbtn text={btntext} type="button" btnfn={addCaseStudy} loading={loading} />
                    </div>
                </div>
            </div> 
            }
            
        </>
    )
}