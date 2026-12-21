import { useTiptapEditor } from "../Hooks/useTiptapEditor"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { Label } from "@/components/ui/label";
import Categoriesdropdown from "@/components/reusable/LandlordsDropdown";
import Addnew from "@/components/reusable/addnew";
import AddCategoryForm from "../../Shop/Categories/AddCategoryForm";
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import TextInput from "@/components/ui/textinput";
import { IconPhotoFilled, IconArrowNarrowLeft, IconPhotoEdit, IconClick } from "@tabler/icons-react";
import { TiptapEditorContent } from "../Hooks/useTiptapEditor";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import useQueryParams from "@/hooks/useSearchParams";
import Submitbtn from "@/components/reusable/submitbtn";
import TiptapToolbar from "./Toolbar";

export default function AddPostForm({values, loading, submitForm, setFieldValue, handleChange, handleBlur}){
    
    const editor = useTiptapEditor(values.content, (value)=>setFieldValue('content', value));
    const { params, updateParams, removeParams, } = useQueryParams();
    const handleSetFile = (file)=> {
        const pic = file.file_path ? file.file_path : file
        setFieldValue('picture', pic)
    } 

    return(
        <>
        <header className="sticky top-0 z-50 bg-gray-50 h-16 shrink-0 gap-2 border-b px-4">
            <div className="flex justify-between py-2 px-6  mx-auto gap-4">
                <Link to={`/blog/articles?siteid=${params?.siteid}&app_id=${params?.app_id}`} className="flex items-center gap-2 font-figtree text-sm border border-primary rounded-full px-4 py-2 font-text hover:bg-white-light transition-all duration-200">
                    <IconArrowNarrowLeft /> Back To Articles
                </Link>
                <TiptapToolbar editor={editor} />
                <Submitbtn text="Publish Article" size="lg" type="button" btnfn={submitForm} loading={loading} />
            </div>
        </header>
        <div className="mx-auto max-w-7xl py-4 px-4">
        {values.picture ?
            <div className="relative h-[40vh] w-full">
               <div className="absolute top-6 z-10 right-0 mx-4"><Button type="button" onClick={() => setFieldValue('picture', null)}><IconPhotoEdit />Change Image</Button></div>
                <img src={values.picture} fill className="w-full h-full object-cover" alt="Article Cover Image" />
            </div>
            :
            <ChangeImage handleSelect={(file) => handleSetFile(file)}>
                <div className="flex cursor-pointer flex-col gap-2 border border-dashed rounded-xl bg-white-light py-8 border-input">
                    <div className="flex flex-col items-center justify-center px-4 py-6 text-center">
                        <IconPhotoFilled size={100} className="opacity-60" />
                        <p className="mb-1.5 text-sm font-figtree font-medium">Add A Cover Image To Your Article</p>
                        <p className="text-muted-foreground font-figtree text-xs">
                            SVG, PNG, JPEG, JPG or GIF (max. 4 MB)
                        </p>
                        <p className="flex font-figtree items-center gap-2 border border-primary rounded-full py-2 px-8 font-text font-medium my-4 hover:bg-white transition-all duration-200">
                            <IconClick /> <span>Select Picture</span>
                        </p>
                    </div>
                </div>
            </ChangeImage>
        }
        <Field className="py-2">
            <FieldLabel className="font-figtree text-sm">Article Ttitle</FieldLabel>
            <Textarea
                type="text"
                value={values.title}
                onChange={(e) => setFieldValue('title', e.currentTarget.value)}
                placeholder="Article Title"
                autoFocus
            />
        </Field>
        <div className="py-3">
            <Label className="font-figtree text-sm">Post Category</Label>
            <div className="grid grid-cols-4 gap-2">
                <div className="col-span-3">
                    <Categoriesdropdown 
                        category={values?.category ?? ''}
                        handleSelect={(item)=> {
                            setFieldValue('category_id', item.id)
                            setFieldValue('category', item.name)
                        }}
                    />
                </div>
                <div>
                  
                        <AddCategoryForm 
                            handleSelect={(item)=> {
                                setFieldValue('category_id', item.id)
                                setFieldValue('category', item.name)
                            }} 
                        />
                </div>
            </div>
        </div>
        <div className="py-2">
            <Label>
                <p className="font-figtree text-sm">Article Snippet</p>
                <span className="font-figtree text-sm">A short snippet that gives users and Search Engines an overview of what this article is about</span>
            </Label>
            <TextInput maxLength="155" value={values.snippet} setValue={(newValue)=> setFieldValue('snippet', newValue)} />
       </div>
       {values.content && <TiptapEditorContent editor={editor} />}
        </div>
        </>
    )
}