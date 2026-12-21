import { DropdownMenu,DropdownMenuContent,DropdownMenuGroup,DropdownMenuItem,DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/shadcn-ui/button"
import { IconDotsVertical, IconPencil } from '@tabler/icons-react';
import {  Dialog,DialogClose,DialogContent,DialogDescription,DialogFooter,DialogHeader,DialogTitle,DialogTrigger } from "@/components/ui/dialog"
import { useDisclosure, useSetState } from "@mantine/hooks";
import Resourcecategory from "@/Features/Sections/Editor/Templates/Resources/ResourceCategories";
import { TagInput } from "@/components/reusable/taginput";
import { useState } from "react";
import FileDropZone from "@/components/reusable/filedropzone";
import { Label } from "@/components/ui/label";
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage";
import { IconPhoto } from "@tabler/icons-react";
import { Input } from "@/components/ui/shad-input";
import TextInput from "@/components/ui/Textinput";
import { sendFormData } from "@/utils/utilFns";
import Submitbtn from "@/components/reusable/submitbtn";
import { useQueryClient } from "@tanstack/react-query";
import { parseAsInteger, parseAsString, useQueryState } from "nuqs"
import Notiflix from "notiflix";
import { useRouter } from "next/router";

export default function ResourceAction({item}){
    return(
        <>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex justify-end">
          <Button
            size="icon"
            variant="ghost"
            className="shadow-none"
            aria-label="Edit item"
          >
            <IconDotsVertical size={16} aria-hidden="true" />
          </Button>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <EditResource {...item} />
          </DropdownMenuItem>
          
        </DropdownMenuGroup>
        <DropdownMenuItem className="text-destructive focus:text-destructive">
          <span>Delete</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
        </>
    )
}

const EditResource = ({id, file_link, category_id, description, title, subtitle, tag, resource_category, picture, original_name})=> {
  const router = useRouter();
  const {siteid} = router.query;
  const queryClient = useQueryClient()
  const [opened, handlers] = useDisclosure(false);
  const [resource, setResource] = useSetState({file_link, title, subtitle, category:category_id, description, image:picture, file:null, tags:tag ? tag.split(',') : []})
  const[selected, setSelected] = useState(resource_category)
  const [category, setCategory] = useQueryState('category', parseAsString.withDefault('null'))
  const [count, setCount] = useQueryState('count', parseAsInteger.withDefault(1));
  const [loading, setLoading] = useState(false);

  const initialFiles = [
    {
      name: original_name || "document.pdf",
      size: 1528737,
      type: "application/pdf",
      url: file_link,
      id
    },
  ]

  const handleSelect = (img)=> {
    setResource({image:img.file_path})
}

  const onUpdate = (data)=> {
    console.log(data);
    setResource({file_link:data.file_path})
  }

  const handleCategory = (item)=> {
    setResource({category:item.value})
  } 

  const editresource = async()=> {
    try{
      setLoading(true)
      const url = `/api/patch/resource?id=${id}`;
      const params = {
        title:resource.title,
        subtitle:resource.subtitle,
        description:resource.description,
        file_link:resource.file_link,
        tag:resource.tags.join(),
        picture:resource.image,
        category_id:resource.category
    }
    const data = await sendFormData(params, url, 'POST');
    if(data.code === 3){
      setLoading(false)
      Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
    }else{
      setLoading(false);
      Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
      queryClient.invalidateQueries(['resources', {id:siteid, category, count}])
      handlers.toggle()
    }

    }catch(error){
      console.log(error.message);
    }
  }
  return(
    <>
      <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
                        <DialogTrigger asChild>
                            <Button variant="ghost" className="w-full"><IconPencil stroke={1.2} /> Edit</Button>
                        </DialogTrigger>
                        <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                            <DialogHeader className="contents space-y-0 text-left">
                            <DialogTitle className="border-b px-6 py-4 text-base">
                                Edit Resource
                            </DialogTitle>
                            <div className="overflow-y-auto">
                                <DialogDescription asChild>
                                {<div className="px-6 py-4">
                                    <div>
                                        <FileDropZone onUpdate={onUpdate} initialFiles={initialFiles}/>
                                    </div>
                                    <div className="py-4">
                                        {resource.image && <img src={resource.image} className="w-32"/>}
                                        <Label className="block">Add Picture (Optional)</Label>
                                        <ChangeImage handleSelect={handleSelect} >
                                            <Button><IconPhoto />Change Picture</Button>
                                        </ChangeImage>
                                    </div>
                                    <div className="py-4">
                                        <Label>Resource Title</Label>
                                        <Input type="text" value={resource.title} onChange={(e)=>setResource({title:e.target.value})} />
                                    </div>
                                    <div className="py-4">
                                        <Label>Resource Sub-Title</Label>
                                        <Input type="text" value={resource.subtitle} onChange={(e)=>setResource({subtitle:e.target.value})} />
                                    </div>
                                    <Resourcecategory selected={selected} setSelected={setSelected} handleCategory={handleCategory} />
                                    <div className="py-4">
                                        <Label>Resource Description (Give this resource a brief description )</Label>
                                        <TextInput maxLength={400} value={resource.description} setValue={(value)=>setResource({description:value})} />
                                    </div>
                                    <Label>Tags</Label>
                                    <TagInput 
                                       tags={resource.tags} 
                                       setTags={(newTags)=> {
                                         setResource({tags:newTags})
                                       }} 
                                       className='sm:min-w-[450px] py-2'
                                       placeholder="e.g About us, Our team, etc"
                                       label="Resource Tags" 
                                    /> 
                                    <br />
                                    {<Submitbtn text="Edit Resource" type="button" loading={loading} btnfn={editresource} />}
                                </div>}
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