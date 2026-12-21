 import { useState } from "react"
 import {
   Upload,
   Image as ImageIcon,
   Video,
   FileText,
   Check,
   Search,
   Loader2,
   Play,
   FileIcon,
   User,
 } from "lucide-react"
 import { Formik, Form } from "formik"
 import { Button } from "@/components/ui/button"
 import { useSearchParams } from "react-router"
 import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
   DialogFooter,
   DialogTrigger,
   DialogClose
 } from "@/components/ui/dialog"
 import { useDisclosure } from "@mantine/hooks"
 import QuillTextEditor from "@/components/reusable/quilltexteditor"
import { ImagePickerModal } from "@/Features/Sections/Editor/Components/ImagePickerModal"
import { IconCancel, IconClick, IconPhotoEdit,IconPhotoFilled } from "@tabler/icons-react"
import Submitbtn from "@/components/reusable/submitbtn"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import axios from "@/lib/axios"
import Notiflix from "notiflix"
import { insertSubsection } from "@/db/dbPost"

 export default function AddMember({member}){
    const params = useSnapshot(queryParamsStore)
    const { page, sectionid, siteid, subsection } = params?.state
    const [loading, setLoading] = useState(false);
    const [open, handlers] = useDisclosure(false);
    const [initialValues, setInitialValues] = useState({
        picture:null,
        name:'',
        position:'',
        bio:''
    }) 

    const handleSubmit = async(values, {resetForm})=> {
       try{
        setLoading(true);
        const name = member.section_elements.find((el)=> el.data.style === 'h1')
        const position = member.section_elements.find((el)=> el.data.style === 'h6')
        const content = member.section_elements.find((el)=> el.type === 'content')
            const params = {
                  page_id: page,
                  section_id: sectionid,
                  type: 'custom',
                  elements: [
                      {
                        data: { 
                            alt: values.name + 'Profile Picture', 
                            url: values.picture,
                            link:null,
                            type: 'image', 
                            filetype: 'picture' 
                        },
                        type: 'media',
                        position: 1,
                        content: null,
                      },
                      {
                        type:'text',
                        content:null,
                        position:2,
                        data:{
                            ...name.data,
                            text:values.name
                        },
                        styles:{...name.styles},
                        mobileStyles:{...name.mobileStyles},
                      },
                      {
                        type:'text',
                        content:null,
                        position:3,
                        data:{
                            ...position.data,
                            text:values.position
                        },
                        styles:{...position.styles},
                        mobileStyles:{...position.mobileStyles},
                      },
                      {
                        type:'content',
                        content:values.bio,
                        position:3,
                        data:content.data,
                        styles:{...content.styles},
                        mobileStyles:{...content.mobileStyles},
                      }
                  ]
            }
            const url = `/api/v2/create/subsection/${siteid}`
            const {data} = await axios.post(url, params);
            console.log(data);           
            if(data.code === 3){
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                await insertSubsection(data.data);
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setLoading(false) 
                handlers.close()
            }

       }catch(error){
        console.log(error);
       }
    }

    return(
        <>
            <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button size="lg" className="bg-blue-600 rounded-md font-figtree"><User />Add New</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[720px]">
                <DialogHeader>
                    <DialogTitle>Add A New member</DialogTitle>
                    <DialogDescription>
                        Add a new profile to this section
                    </DialogDescription>
                </DialogHeader>
                    <Formik
                        initialValues={initialValues}
                        onSubmit={handleSubmit}
                        enableReinitialize
                    >
                        {({submitForm,values,setFieldValue,touched,handleChange,handleBlur,isSubmitting})=> (
                            <Form>
                            <div className="-mx-4 max-h-[50vh] overflow-y-auto px-4">
                                {values.picture ? 
                                <div className="relative h-48 w-48">
                                    <div className="absolute top-6 z-10 right-0 mx-1"><Button type="button" onClick={()=> setFieldValue('picture',null)}><IconPhotoEdit />Change Picture</Button></div>
                                    <img src={values.picture} fill className="w-full h-full object-cover rounded-lg" alt="Article Cover Image"/>
                                </div>
                                :
                                <ImagePickerModal 
                                    handleSelect={(file)=> {
                                        const pic = file.file_path ? file.file_path : file
                                        setFieldValue('picture', pic)
                                    }}
                                >
                                    <div className="flex cursor-pointer flex-col gap-2 border border-dashed rounded-xl bg-white-light py-4 md:py-8 border-input">
                                        <div className="flex flex-col items-center justify-center px-4 py-6 text-center">
                                            <IconPhotoFilled   className="opacity-60" />
                                            <p className="mb-1.5 text-sm font-medium">Select A Picture</p>
                                            <p className="text-muted-foreground text-xs">SVG, PNG, JPEG, JPG or GIF (max. 4 MB)</p>
                                            <p className="flex items-center gap-2 border border-primary rounded-full py-2 px-8 font-text font-medium my-4 hover:bg-white transition-all duration-200">
                                                <IconClick /> <span>Select Picture</span>
                                            </p>
                                        </div>
                                    </div>
                                </ImagePickerModal>
                                }
                                <div>
                                    <label
                                        htmlFor="team-member-name"
                                        className="mb-2 block text-sm font-medium text-gray-700"
                                    >
                                        Name
                                    </label>

                                    <input
                                        id="team-member-name"
                                        type="text"
                                        name="name"
                                        value={values.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="e.g. John Doe"
                                        required
                                        className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                                <div className="py-4">
                                    <label
                                        htmlFor="team-member-position"
                                        className="mb-2 block text-sm font-medium text-gray-700"
                                    >
                                        Position
                                    </label>

                                    <input
                                        id="team-member-position"
                                        name="position"
                                        type="text"
                                        value={values.position}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="e.g. Managing Director"
                                        required
                                        className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">Short Bio</label>
                                    <QuillTextEditor  value={values.bio} onChange={(value) => setFieldValue('bio', value)} placeholder="Property description" />
                                </div>
                                <DialogFooter className="px-6 py-3 border-t bg-card flex items-center justify-between">
                                    <DialogClose><Button><IconCancel />Cancel</Button></DialogClose>
                                    <Submitbtn text="Add Member" type="submit" loading={loading} />
                                </DialogFooter>
                            </div>
                            </Form>
                        )}
                        

                    </Formik>
                </DialogContent>
            </Dialog>
        </>
    )
 }