import DynamicLogos from "../Variants/Logos/DynamicLogos";
import { IconPhoto, IconPlus, IconX } from "@tabler/icons-react";
import Submitbtn from "@/components/reusable/submitbtn";
import { useDisclosure, useSetState } from "@mantine/hooks";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { queryParamsStore } from "@/stores/queryParamsStore";
import Notiflix from "notiflix";
import { useState } from "react";
import { insertSubsection } from "@/db/dbPost";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ImagePickerModal } from "../../Editor/Components/ImagePickerModal";
import ClientLogoDialog from "../Variants/Logos/AddANewLogo";





export default function Logoslider({ section }) {
    const params = useSnapshot(queryParamsStore)
    const { editor } = params?.state
    const logos = section.section_subsections;
    const logo = 'https://disqav.s3.eu-west-1.amazonaws.com/disqav/dummy-logo.svg'
    return (
        <>
            <div>
                {<div className="flex items-center justify-center py-4">
                    <ClientLogoDialog logo={logos[0]} number={logos.length + 1} />
                </div>}
                <DynamicLogos section={section} />
                {<div className="flex items-center justify-center py-4">
                    <AddLogo logo={logos[0]} number={logos.length + 1} />
                </div>}

            </div>
        </>
    )
}

const AddLogo = ({ logo, number }) => {
    const params = useSnapshot(queryParamsStore)
    const { page, sectionid, siteid, subsection } = params?.state
    const [item, setItem] = useSetState({ img: null, link: null, name: '' })
    const [loading, setLoading] = useState(false);
    const [open, handlers] = useDisclosure(false)
    const uploadLogo = async () => {
        try {
            setLoading(true)
            //const media = logo && logo.section_elements.find((el)=> el.type === 'media')
            //const button = logo && logo.section_elements.find((el)=> el.type === 'button')
            const params = {
                page_id: page,
                section_id: sectionid,
                type: 'custom',
                elements: [
                    {
                        data: { alt: item.name + 'Logo', url: item.img, link: item.link || '', type: 'image', filetype: 'logo' },
                        type: 'media',
                        position: number,
                        content: null,

                    },
                ]
            }
            const url = `/api/v2/create/subsection/${siteid}`;
            const { data } = await axios.post(url, params)
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                const newSection = await insertSubsection(data.data);
                setItem({ img: null, link: null })
                Notiflix.Notify.success(`Logo added successfully`, { position: 'center-top' })
                setLoading(false)
            }

        } catch (error) {
            console.log(error)
        }
    }
    return (
        <>
            <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button type="button" onClick={() => handlers.toggle()}>Add Logo <IconPlus /></Button>
                </DialogTrigger>
                 <DialogContent className="sm:max-w-[720px] max-h-[95vh] flex flex-col p-0 gap-0 z-50">
                    <DialogHeader className="px-6 py-4 border-b flex-row items-center justify-between">
                        <DialogTitle className="text-base font-semibold">
                            Add a New Logo
                        </DialogTitle>
                    </DialogHeader>
                    <div className="px-6 py-4">
                        {item.img && <div className="py-4">
                            <img src={item.img} className="w-[150px]" />
                        </div>}
                        <ImagePickerModal handleSelect={(file) => setItem({ img: file.file_path })}>
                            <Button size="lg"><IconPhoto stroke={1.2} />Select Logo</Button>
                        </ImagePickerModal>
                        <div className="py-6">
                            <Label>Name</Label>
                            <Input type="text" value={item.name} onChange={(e) => setItem({ name: e.target.value })} />
                        </div>
                        <div className="py-6">
                            <Label>Redirect Link <small>Optional</small></Label>
                            <Input type="text" placeholder="e.g https://example.com" value={item.link} onChange={(e) => setItem({ link: e.target.value })} />
                        </div>
                        <br />
                        <Submitbtn text="Add Logo" type="button" btnfn={uploadLogo} loading={loading} />
                    </div>
                 </DialogContent>
            </Dialog>
        </>
    )
}