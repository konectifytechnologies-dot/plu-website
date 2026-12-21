import { Button } from "@/Components/shadcn-ui/button";
import { IconTrash, IconPencil, IconPhoto } from "@tabler/icons-react";
import {  Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger } from "@/components/shadcn-ui/dialog";
import { useSetState, useDisclosure } from "@mantine/hooks";
import { Label } from "@/components/shadcn-ui/label";
import { Input } from "@/components/shadcn-ui/input";
import { useQuery } from "@tanstack/react-query";
import { getsocials } from "@/utils/utilFns";
import { Dropdown } from "@/components/shadcn-ui/dropdown"; 
import { useState } from "react";
import { IconPlus, IconEdit  } from "@tabler/icons-react";
import iconMap from "../../Utils/socialicons";
import IconPicker from "@/components/Reusable/IconPicker";
import RadioOptions from "@/components/Reusable/RadioOptions";
import ChangeImage from "./ChangeImage"; 
import { queryParamsStore } from "@/stores/queryParamsStore";
import { updateSubsectionLogoListItem, updateElementListItem } from "@/utils/localdbFetch";





export default function ListTypeEditor({element}){ 
    const {siteid, selectedelement, subsection, sectionid} = queryParamsStore.state
    const values = element.data.list
    const {fontFamily, fontSize} = element.styles;


    return(
        <>
           
           {<ul>
                {values.map((item, index)=> {
                    const isImage = item.icon && item.icon.includes('https://disqav.s3.eu-west-1.amazonaws.com/disqav/')
                    const IconComponent = iconMap[item.icon];
                    return(
                    <li key={index} className="flex items-center justify-between gap-2 border border-slate-300 my-2 rounded-md px-2 py-2 bg-white">
                        <div className="flex items-center gap-2">
                            {item.icon && <>{isImage ? <img src={item.icon} alt={item.title + 'icon'} className="w-6"/> : <IconComponent stroke={1.2}  /> }</>}
                            <div className="flex flex-col gap-1">
                                <span style={{fontFamily}}>{item.title}</span>
                                {element.type === 'list' &&  <span style={{fontFamily}}>{item.value}</span>}
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <EditItem item={item} type={element.type} index={index} />
                            <button className="text-destructive" onClick={()=>handleDelete(index)}><IconTrash stroke={1.2} /></button>
                        </div>
                    </li>
                    )
                })}
            </ul>}
            {/*element?.type === 'socialmediaicons' && <AddSocialMediaIcons addSocialIcon={addSocialIcon} />*/}
        </>
    )
}

const EditItem = ({item, type, index})=> {
    const {sectionid, subsection, selectedelement} = queryParamsStore.state
    const isImage = item.icon && item.icon.includes('https://assets.disqav.com/disqav/')
    const [variant, setVariant] = useState(isImage ? 'image' : 'icon')
    const [value, setValue] = useSetState(item)
    const [open, handlers] = useDisclosure(false)

    const handleSave = async()=> {
        console.log(value);
        const data = subsection ? await updateSubsectionLogoListItem({
            sectionid,
            subsectionid:subsection,
            elementid:selectedelement,
            index,
            updates:value
        }) 
        :
        await updateLogoListItem({
            sectionid, 
            elementid:selectedelement, 
            index,
            updates:value 
        })
        console.log(data);
        handlers.toggle();
        
               
    }
    

    const types = [
        {
            label:'Icon',
            description: "Select an Icon",
            value: 'icon'
        },
        {
            label: 'Picture',
            description: "Or select a picture instead",
            value: 'image'
        }
    ]

    const handleSelect = (img)=> {
        setValue({icon:img.file_path})
    }


    
    return(  
        <>
            {<Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <button><IconEdit  /></button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                    <DialogTitle className="border-b px-6 py-4 text-base">
                        Edit 
                    </DialogTitle>
                    <div className="overflow-y-auto">
                        <DialogDescription asChild>
                        <div className="px-6 py-4">
                                <form action="">
                                <RadioOptions defaultvalue={variant} value={variant} onchange={setVariant} options={types} />
                                {variant === 'icon' ? 
                                <IconPicker setIcon={(item)=>setValue({icon:item})} icon={item.icon} />
                                :
                                <ChangeImage handleSelect={handleSelect}>
                                    <Button><IconPhoto />Select Picture</Button>
                                </ChangeImage>
                                }
                                <div className="py-4">
                                    <Label>{type === 'socialmediaicons' ? 'Social Media Name' : 'Title'}</Label>
                                    <Input type="text" value={value.title} onChange={(e)=> setValue({title:e.target.value})} />
                                </div>
                                <div className="py-4">
                                    <Label>{type === 'socialmediaicons' ? 'Social Media Link' : 'Text'}</Label>
                                    <Input type="text" value={value.value} onChange={(e)=> setValue({value:e.target.value})} />
                                </div>
                            </form>
                        </div>
                        </DialogDescription>
                        <DialogFooter className="px-6 pb-6 sm:justify-start">
                            <DialogClose asChild>
                                <Button type="button" onClick={handleSave}>Save</Button>
                            </DialogClose>
                        </DialogFooter>
                    </div>
                    </DialogHeader>
                </DialogContent>
            </Dialog>}
        </>
    )
}

const AddSocialMedia = ({item, values, handlers})=> {
    const {updateFunction} = useSectionContext()
    const [socialmedia, setSocialmedia] = useSetState({title:'', icon:null, value:''})
    const [name, setName] = useState(socialmedia.title)
    

    const {data:socials, isPending, isLoading, isError, error} = useQuery({
        queryKey:['social_media'], 
        queryFn:getsocials,
    });
    
    const list = socials && socials?.map((item, index)=> {
        return {label:item.name, value:item.logo}
    })
    const handleSelect = (obj)=> {
        setSocialmedia({icon: obj.value})
        setSocialmedia({title:obj.label})
        //handlers.setItemProp(index, 'icon', 'https://disqav.s3.eu-west-1.amazonaws.com/disqav/'+ obj.value)
    }

    const addNew = ()=> {
        //handlers.prepend(socialmedia)
        values.push(socialmedia)
        updateFunction('data', 'list', values)
        setSocialmedia({title:'', icon:null, value:''})
    }

    return(
        <>
            <Dialog>
                <DialogTrigger asChild>
                    <Button className="w-full"><IconPlus />Add New</Button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                    <DialogTitle className="border-b px-6 py-4 text-base">
                        Add New
                    </DialogTitle>
                    <div className="overflow-y-auto">
                        <DialogDescription asChild>
                        <div className="px-6 py-4">
                            {socials && <Dropdown items={list} isOpen={false} selected={name} setSelected={setName} onValueChange={handleSelect} />}
                            <div className="py-2">
                                <Label>Social Media Link</Label>
                                <Input type="text" value={socialmedia.value} onChange={(e)=> setSocialmedia({value:e.currentTarget.value})} />
                            </div>  
                        </div>
                        </DialogDescription>
                        <DialogFooter className="px-6 pb-6 sm:justify-start">
                            <DialogClose asChild>
                                <Button type="button" onClick={addNew}>Save</Button>
                            </DialogClose>
                        </DialogFooter>
                    </div>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
             
        </>
    )
}