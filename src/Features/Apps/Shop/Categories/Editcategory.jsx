import { queryParamsStore } from "@/stores/queryParamsStore";
import { useDisclosure, useToggle } from "@mantine/hooks"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSetState } from "@mantine/hooks";
import { Button } from "@/components/shadcn-ui/button";
import { Label } from "@/components/shadcn-ui/label";
import { Pencil } from "lucide-react";
import Submitbtn from "@/components/reusable/submitbtn";
import { useState } from "react";
import { Input } from "@/components/shadcn-ui/shad-input";
import { Plus } from "lucide-react";
import Notiflix from "notiflix";
import Pagedropdown from "@/components/Form/Pagedropdown";
import RadioOptions from "@/components/reusable/radiooptions";
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage";
import TextInput from "@/components/shadcn-ui/Textinput";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/shadcn-ui/dialog";
import { IconPlus } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/shadcn-ui/switch";
import { pageTypes } from "@/utils/pageLinks";
import axios from "@/lib/axios";





export default function Editcategory({ id, page_id, is_page, name, description, picture, meta_data }) {
    const queryClient = useQueryClient();
    const { siteid, count, isFeatured, search_query } = queryParamsStore.state
    const [isPage, handlers] = useDisclosure(is_page);
    const [file, setFile] = useState(picture)
    const [pageType, setPageType] = useState('main_page')
    const [page, setPage] = useSetState({ name: '', id: page_id })
    const [loading, setLoading] = useState(false);
    const [open, toggle] = useToggle([false, true])
    const [category, setCategory] = useSetState({ name, description: meta_data.description || '' })




    async function editcategory() {
        try {
            setLoading(true)
            const params = {
                name: category.name,
                picture: file,
                isPage,
                page_id: page.id,
                belongs_to: '',
                page_type: pageType,
                description: category.description
            }
            console.log(params)
            const { data } = await axios.post(`/api/shop/patch/category?id=${id}`, params);
            console.log(data)
            if (data.code === 3) {
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top', timeout: 5000 });
            } else {
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' });
                queryClient.invalidateQueries(['categories', { count: count ? count : 1, value: null, filter: null }])
                toggle()
            }
        } catch (error) {
            console.log(error.message)
        }
    }

    return (
        <>
            <Dialog open={open} onOpenChange={toggle}>
                <DialogTrigger asChild>
                    <Button><Pencil size={18} />Edit Category</Button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                        <DialogTitle className="border-b px-6 py-4 text-base">
                            Edit Category
                        </DialogTitle>
                        <div className="overflow-y-auto">
                            <DialogDescription asChild>
                                <div className="px-6 py-4">
                                    <form action="#" encType="multipart/form-data">
                                        {file && <img src={file} className="w-full h-auto min-h-[20vh] max-h-[20vh] object-cover my-4" />}
                                        <div className="flex flex-col gap-2">
                                            <Label>Category Picture</Label>
                                            <ChangeImage handleSelect={(img) => setFile(img.file_path)} >
                                                <Button type="button" className="w-fit" size="lg">Change Picture <IconPlus /></Button>
                                            </ChangeImage>
                                        </div>
                                        <div className="py-4">
                                            <label>Name of Category</label>
                                            <Input type="text" value={category.name} onChange={(e) => setCategory({ name: e.target.value })} />
                                        </div>
                                        <div>
                                            <Label>Category Description</Label>
                                            <TextInput maxLength="155" value={category.description} setValue={(newValue) => setCategory({ description: newValue })} />
                                        </div>
                                        <div className={cn("flex items-center space-x-2 p-2 rounded-md border border-input")}>
                                            <Switch
                                                id="isPage"
                                                checked={isPage}
                                                onCheckedChange={() => handlers.toggle()}
                                            />
                                            <div>
                                                <Label htmlFor="isPage" className="cursor-pointer">
                                                    <span>Turn To Page</span>
                                                    <p>Make this Category into a Website Page to be displayed on your websites Navbar</p>
                                                </Label>
                                            </div>
                                        </div>
                                        {isPage && (
                                            <div className="py-3">
                                                <Label>
                                                    <span>Page Type</span>
                                                    <p>Select The type of page you want to create for this Category</p>
                                                </Label>
                                                <RadioOptions defaultvalue={pageType} value={pageType} onchange={setPageType} options={pageTypes} />
                                                {pageType === 'sub_page' && (
                                                    <div className="py-4">
                                                        <Label>
                                                            <strong>Select Page</strong>
                                                            <p className="pb-2">Select a main page to add this page to</p>
                                                        </Label>
                                                        <Pagedropdown page={page.name} setPage={(pg) => setPage({ name: pg.slug, id: pg.id })} />
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                        <br />
                                        <Submitbtn text="Save Category" type="button" btnfn={editcategory} icon={<Plus />} loading={loading} />
                                    </form>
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