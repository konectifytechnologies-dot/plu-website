import { useSetState, randomId, useDisclosure } from "@mantine/hooks"
import {  Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger, } from "@/components/shadcn-ui/dialog"
import { Button } from "@/components/shadcn-ui/button"
import RadioOptions from "@/components/Reusable/RadioOptions"
import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getsocials } from "@/utils/utilFns"
import ChangeImage from "./ChangeImage"
import { IconShare } from "@tabler/icons-react"
import { Label } from "@/components/shadcn-ui/label"
import IconPicker from "@/components/Reusable/IconPicker"

export default function AddSocialMediaIcons({addSocialIcon}){
    const [opened, handlers] = useDisclosure(false)
    const [type, setType] = useState('picture')
    const [socialIcon, setSocialIcon] = useSetState({id:randomId(), title:'', icon:null, value:''})
    const [name, setName] = useState(socialIcon.title)
    const [icon, setIcon] = useState(null)
    const {data:socials, isPending, isLoading, isError, error} = useQuery({
        queryKey:['social_media'], 
        queryFn:getsocials,
    });
    const types = [
        {
            label:'Social Media Icon Picture',
            description: "Use this option to use an image for this social media icon",
            value: 'picture'
        },
        {
            label: 'Social Media Icon',
            description: "Use this option to use an icon for this social media link",
            value: 'icon'
        }
    ]
    const list = socials && socials?.map((item, index)=> {
        return {label:item.name, value:item.logo}
    })
    const handleSelect = (obj)=> {
        setSocialIcon({icon: obj.value})
        setSocialIcon({title:obj.label})
    }

    const handleSelectImg = (file) => {
        setSocialIcon({icon:file.file_path})
    }

    const addnewicon = ()=> {
        addSocialIcon({id:socialIcon.id, title:socialIcon.title, icon, value:socialIcon.value})
        setSocialIcon({id:randomId(), title:'', icon:null, value:''})
    }
   
    return(
        <>
        <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
                <Button>Add Social Media icon</Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                    Add a New Social Media Icon
                </DialogTitle>
                <div className="overflow-y-auto">
                    <DialogDescription asChild>
                    <div className="px-6 py-4">
                        <RadioOptions defaultvalue={type} value={type} onchange={setType} options={types} />
                        {type === 'picture' ? 
                        <>
                            {socialIcon.icon &&  <img src={socialIcon.icon} className="w-24 py-4" />}
                            <ChangeImage handleSelect={handleSelectImg} >
                                <Button><IconShare />Select Social Media Icon Picture</Button>
                            </ChangeImage>
                            <br />
                            <div className="py-4">
                                <Label>Social Media Icon Name</Label>
                                <input
                                    type="text"
                                    placeholder="e.g Facebook, Instagram etc"
                                    value={socialIcon.title}
                                    onChange={(e) => setSocialIcon({ title: e.target.value })}
                                    className="p-2 border border-gray-300 rounded w-full"
                                />
                            </div>
                        </> 
                        : 
                        <>
                            {socials && <IconPicker setIcon={setIcon} icon={icon} />}
                        </>
                        }
                        <div>
                            <Label>Social Media Link</Label>
                            <input
                                type="text"
                                placeholder=""
                                value={socialIcon.value}
                                onChange={(e) => setSocialIcon({ value: e.target.value })}
                                className="p-2 border border-gray-300 rounded w-full"
                            />
                        </div>
                    </div>
                    </DialogDescription>
                    <DialogFooter className="px-6 pb-6 sm:justify-start">
                    <DialogClose asChild>
                        <Button type="button" onClick={addnewicon}>Add Social Media icon</Button>
                    </DialogClose>
                    </DialogFooter>
                </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
        </>
    )
}