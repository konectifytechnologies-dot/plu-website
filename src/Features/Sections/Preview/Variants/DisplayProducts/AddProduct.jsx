import { Separator } from "@/components/ui/separator"
import { useDisclosure, useInputState, useSetState } from "@mantine/hooks"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { IconPhoto, IconBrandProducthunt, IconTrash, IconBasket, IconBuildingStore, IconPlus, IconPencil } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import EmptyState from "@/components/placeholders/EmptyList"
import Notiflix from "notiflix"
import Submitbtn from "@/components/reusable/submitbtn"
import { useSnapshot } from "valtio"
import { sectionStore } from "@/stores/sectionStore"
import { useQueryClient } from "@tanstack/react-query"
import { insertSubsection } from "@/db/dbPost"

export default function AddProduct() {
    const queryClient = useQueryClient()
    const { siteid, sectionid, page } = queryParamsStore.state
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [description, setDescription] = useState('')
    const [file, setFile] = useState(null);
    const [list, setList] = useState([])
    const snap = useSnapshot(sectionStore)
    const fonts = snap?.fonts;
    const isEmpty = list.length < 1;
    const icons = [IconBrandProducthunt, IconBasket, IconBuildingStore]
    const [loading, setLoading] = useState(false)
    const [open, handlers] = useDisclosure(false)

    const secFonts = Array.isArray(fonts)
        ? fonts.map((font) => ({
            name: font.font_name,
            for: font.for,
        }))
        : [];

    console.log(list);
    const addNewProduct = async () => {
        try {
            setLoading(true)
            const textFont = secFonts?.find((font) => font.for === 'text')
            const titleFont = secFonts?.find((font) => font.for === 'headers')

            const subsections = []
            list.map((li, index) => {
                const image = {
                    type: 'media',
                    data: { alt: '', url: li.logo, link: li.link, filetype: 'logo' },
                    styles: { align: 'left', width: '150', height: '40', paddingBlock: '2', paddingInline: '2', borderRadius: '0', background: li.background },
                    mobileStyles: { align: 'left', width: '150', height: '40', paddingBlock: '2', paddingInline: '2', borderRadius: '0', background: li.background },
                }
                const link = {
                    type: 'button',
                    data: { link: li.link, text: li.link, variant: 'link', redirect_to: 'custom', newTabRedirect: true },
                    styles: { color: '#000000', bg_color: 'transparent', fontSize: '16', fontFamily: textFont.name, textAlign: 'left', paddingBlock: '2' },
                    mobileStyles: { color: '#000000', bg_color: 'transparent', fontSize: '16', fontFamily: textFont.name, textAlign: 'left', paddingBlock: '2' },
                }
                const sub = {
                    name: `Logo- ${index + 1}`,
                    styles: { bg_color: li.background, type: 'solid', height: '5', opacity: 1, align: 'left', imgurl: null },
                    mobileStyles: { bg_color: li.background, type: 'solid', height: '5', opacity: 1, align: 'left', imgurl: null },
                    section_elements: [image, link]
                }
                subsections.push(sub)
            })
            const params = {
                shop_id: siteid,
                page_id: page,
                subsections,
                name,
                picture: file,
                price,
                description,
            }
            const url = `/api/v2/section/product/${sectionid}`
            const { data } = await axios.post(url, params);
            console.log(data);
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' });
                const section = sectionStore.sections.find((sec) => sec.id === sectionid);
                const newSection = await insertSubsection(data.data);
                if (newSection.success) { subsections.push(data.data); }
                setName('')
                setFile(''),
                    setDescription(''),
                    setList([]),
                    setPrice('')
                queryClient.invalidateQueries('pages', { type: 'main_page', belongs_to: 'website', id: siteid })

            }

        } catch (error) {
            console.log(error);
        }
    }


    const handleSelect = (img) => {
        setFile(img.file_path)
    }

    const removeItem = (index) => {
        setList((prevList) => prevList.filter((_, i) => i !== index));
    };

    return (
        <>
            <div className="py-2 px-2">
                <h2>Add New Product</h2>
                <Separator className="my-3" />
                <div>
                    <div className="py-2">
                        {file && <img src={file} className="w-48" />}
                        <ChangeImage handleSelect={handleSelect} >
                            <Button type="button"><IconPhoto /> Product Picture</Button>
                        </ChangeImage>
                    </div>
                    <div className="py-2">
                        <Label>Product Name</Label>
                        <Input type="text" className="bg-white" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="py-2">
                        <Label>Product Description <small>(optional)</small></Label>
                        <Textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Type a short product description..."
                            className="w-full px-4 py-2 border border-gray-300 bg-white rounded-md  focus:outline-none focus:ring-1 focus:ring-blue-500"

                        />
                    </div>
                    {/*<div>
                            <Label>Product Price <small>(optional)</small></Label>
                            <Input type="text" className="bg-white" value={price} onChange={(e)=>setPrice(e.target.value)} />
                        </div>*/}
                </div>
                <div className="py-2">
                    <h2>Outlets</h2>
                    <p>Add Outlets where this product is sold</p>
                </div>
                <Separator className="my-3" />
                <div className="py-2">
                    {isEmpty ?
                        <>
                            {open ?
                                <AddOutlets list={list} setList={setList} handlers={handlers} />
                                :
                                <div className="flex items-center flex-col justify-center mx-auto gap-2">
                                    <EmptyState title="No Outlets Added" description="Add an outlet where this product is sold" icons={icons} />
                                    <Button type="button" onClick={() => handlers.toggle()}>Add Outlet <IconPlus /></Button>
                                </div>
                            }
                        </>
                        :
                        <>
                            <Button type="button" onClick={() => handlers.toggle()}>Add Outlet <IconPlus /></Button>
                            {open && (<AddOutlets list={list} setList={setList} handlers={handlers} />)}
                            <ul>
                                {list.map((item, index) => (
                                    <li key={index} style={{ background: item.background }} className="my-2 border border-input flex items-center justify-between px-1  shadow-sm rounded-md py-2 w-full">
                                        <img src={item.logo} className="w-48" />
                                        <div>
                                            <Button variant="destructive" type="button" onClick={() => removeItem(index)}><IconTrash /></Button>
                                        </div>
                                    </li>
                                ))}
                                <li><Button type="button" className="w-full bg-secondary" onClick={() => handlers.toggle()}>Add Outlet <IconPlus /></Button></li>
                            </ul>
                            <br />

                        </>
                    }
                </div>
                <Submitbtn text="Add Product" type="button" btnfn={addNewProduct} loading={loading} fullwidth={true} />
            </div>
        </>
    )
}

export const AddOutlets = ({ list, setList, handlers }) => {
    const [opened, colorhandlers] = useDisclosure(false)
    const [value, setValue] = useSetState({ logo: null, link: '', background: '' })
    const [background, setBackground] = useState('')


    const handleSelect = (img) => {
        setValue({ logo: img.file_path })
    }

    const handlechange = (item) => {
        setValue({ background: item })
        colorhandlers.toggle()
    }

    const addToList = () => {
        console.log(value)
        setList((prevList) => [...prevList, { ...value, background }]);
        setValue({ logo: null, link: '', background: '' })
        handlers.toggle()
    };

    return (
        <>
            <div className="py-2 px-1 bg-white">
                {value.logo && <img src={value.logo} className="w-48" />}
                <ChangeImage handleSelect={handleSelect} >
                    <Button type="button" ><IconPhoto />Outlet Logo</Button>
                </ChangeImage>
                <div>
                    <Label>Website Link</Label>
                    <Input type="text" value={value.link} onChange={(e) => setValue({ link: e.target.value })} />
                </div>
                <div className="py-2">
                    <Label>Background Color</Label>

                </div>
                <Button type="submit" onClick={addToList} className="w-full">Add Outlet <IconPlus /></Button>
            </div>
            <Separator className="my-3" />

        </>
    )
}