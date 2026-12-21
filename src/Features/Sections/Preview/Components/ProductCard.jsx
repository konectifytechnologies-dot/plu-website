import { queryParamsStore } from "@/stores/queryParamsStore";
import DynamicProductCard from "../Variants/ProductCard/Productcard";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Submitbtn from "@/components/reusable/submitbtn";
import { IconPhoto, IconPlus, IconX } from "@tabler/icons-react";
import styles from "@/lib/defaultStyles";
import { useState } from "react";
import ChangeImage from "../../Editor/Components/ChangeImage";
import { Input } from "@/components/ui/input";
import { elementStyles, } from "@/lib/defaultStyles";
import Notiflix from "notiflix";
import { sectionStore } from "@/stores/sectionStore";
import { useSnapshot } from "valtio";

export default function ProductCard({ section }) {
    const outlets = section.section_subsections;
    return (
        <>
            <section>
                <div className="flex items-center justify-center py-4">
                    <AddOutlet outlets={outlets} type={section.type} />
                </div>
                <div>
                    {<DynamicProductCard section={section} />}
                </div>
                <div className="flex items-center justify-center py-4">
                    <AddOutlet outlets={outlets} type={section.type} />
                </div>
            </section>
        </>
    )
}

const AddOutlet = ({ outlets, type }) => {
    const params = useSnapshot(queryParamsStore)
    const { page, sectionid, siteid, subsection } = params?.state;
    const outlet = outlets.length >= 1 ? outlets[0] : null
    const elementstyles = elementStyles.media.styles
    const [link, setLink] = useState('');
    const [bgcolor, setBgcolor] = useState('')
    const [file, setFile] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleSave = async () => {
        setLoading(true)
        const logo = outlet && outlet.section_elements.find((el) => el.type === 'media')
        const params = {
            page_id: page,
            section_id: outlet ? outlet.section_id : sectionid,
            section_type_id: outlet ? outlet.section_type_id : '-E1W92uvhNzNY3zqLXQNs',
            media_link: '',
            styles: outlet ? { ...outlet.styles, bg_color: bgcolor } : { ...styles[type].styles, bg_color: bgcolor },
            mobileStyles: outlet ? { ...outlet.mobileStyles } : styles[type].outlets,
            elements: [
                {
                    type: 'media',
                    content: null,
                    data: {
                        alt: '',
                        url: file,
                        link,
                        filetype: 'logo'
                    },
                    styles: logo ? { ...logo.styles, background: 'transparent' } : { ...elementstyles, background: 'transparent' },
                    mobileStyles: logo ? { ...logo.mobileStyles, background: 'transparent' } : { ...elementstyles, background: 'transparent' },
                },

            ]
        }
        const url = `/api/v2/create/subsection/${siteid}`
        const { data } = await axios.post(url, params);
        console.log(data);
        if (data.code === 3) {
            setLoading(false)
            Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
        } else {
            const section = sectionStore.sections.find((sec) => sec.id === data.data.section_id);
            const subsections = section.section_subsections
            subsections.push(data.data)
            Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
            setLink('')
            setFile(null)
            setBgcolor('')
        }
    }
    return (
        <>
            <Dialog>
                <DialogTrigger asChild>
                    <Button size="lg"><IconPlus stroke={1.2} />Add New</Button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                        <DialogTitle className="border-b px-6 py-4 text-base">
                            Add a new Outlet
                        </DialogTitle>
                        <div className="overflow-y-auto">
                            <DialogDescription asChild>
                                <div className="px-6 py-4">
                                    {file && <img src={file} className="w-[150px]" />}
                                    <ChangeImage handleSelect={(value) => setFile(value.file_path)} >
                                        <Button><IconPhoto /> Add Outlet Logo</Button>
                                    </ChangeImage>
                                    <div className="py-4">
                                        <Label>Outlet URL/Link</Label>
                                        <Input type="text" placeholder="e.g https://outlet.com" value={link} onChange={(e) => setLink(e.target.value)} />
                                    </div>
                                    <div>

                                    </div>
                                </div>
                            </DialogDescription>
                            <DialogFooter className="px-6 pb-6 sm:justify-between">
                                <DialogClose asChild>
                                    <Button type="button" variant="destructive"><IconX />Cancel</Button>
                                </DialogClose>
                                {<Submitbtn type="button" text="Add Outlet" loading={loading} btnfn={handleSave} />}
                            </DialogFooter>
                        </div>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </>
    )
}